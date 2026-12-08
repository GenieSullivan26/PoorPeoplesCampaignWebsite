#!/usr/bin/env node
/**
 * Reusable Playwright archiver for California Poor People's Campaign updates.
 * Paginates through all pages of https://www.poorpeoplescampaign.org/updates/?state=california
 * using a real Chromium browser with polite delays and retry logic, then writes
 * deduplicated newest-to-oldest JSON to src/data/california-updates.json.
 *
 * Usage:
 *   npm install -D playwright
 *   node scripts/scrape-ca-updates.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/california-updates.json');
const BASE_URL = 'https://www.poorpeoplescampaign.org/updates/';
const DELAY_MS = 1200;
const MAX_RETRIES = 3;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function classifyCategory(title) {
    const t = title.toLowerCase();
    if (t.includes('newsletter')) return 'Newsletter';
    if (t.includes('press release') || t.includes('statement')) return 'Press Release';
    if (/(march|rally|assembly|vigil|hearing|forum|action|day of|mobilization)/.test(t)) {
        return 'Action & Event';
    }
    return 'Update';
}

function toIsoDate(dateText) {
    const parsed = new Date(dateText);
    if (Number.isNaN(parsed.getTime())) return '';
    return parsed.toISOString().slice(0, 10);
}

async function gotoWithRetry(page, url) {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
            if (resp && resp.status() === 200) {
                await page.waitForSelector('article, .entry-title', { timeout: 15000 });
                return;
            }
            console.warn(`Attempt ${attempt} for ${url} returned HTTP ${resp?.status()}`);
        } catch (err) {
            console.warn(`Attempt ${attempt} failed for ${url}: ${err.message}`);
        }
        await sleep(DELAY_MS * attempt);
    }
    throw new Error(`Failed to load ${url} after ${MAX_RETRIES} attempts`);
}

async function main() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        const firstUrl = `${BASE_URL}?state=california`;
        console.log(`Loading ${firstUrl}...`);
        await gotoWithRetry(page, firstUrl);

        const totalPages = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('.pagination a, .nav-links a, a.page-numbers'));
            const nums = links
                .map((a) => parseInt(a.textContent.replace(/[^0-9]/g, ''), 10))
                .filter((n) => !Number.isNaN(n));
            return nums.length ? Math.max(...nums) : 1;
        });

        console.log(`Detected ${totalPages} pages of California updates.`);

        const seen = new Set();
        const updates = [];

        for (let p = 1; p <= totalPages; p++) {
            const pageUrl = p === 1 ? firstUrl : `${BASE_URL}page/${p}/?state=california`;
            if (p > 1) {
                await sleep(DELAY_MS);
                console.log(`Scraping page ${p}/${totalPages}: ${pageUrl}`);
                await gotoWithRetry(page, pageUrl);
            }

            const items = await page.evaluate(() => {
                return Array.from(document.querySelectorAll('article')).map((el) => {
                    const titleLink = el.querySelector('h2.entry-title a, h3.entry-title a, .entry-title a');
                    const timeEl = el.querySelector('time.updated, time');
                    const excerptEl = el.querySelector('.entry-summary, .entry-content p');
                    const imgEl = el.querySelector('img');
                    return {
                        title: titleLink ? titleLink.textContent.trim() : '',
                        url: titleLink ? titleLink.href : '',
                        displayDate: timeEl ? timeEl.textContent.trim() : '',
                        isoAttr: timeEl ? (timeEl.getAttribute('datetime') || '').slice(0, 10) : '',
                        excerpt: excerptEl ? excerptEl.textContent.trim() : '',
                        image: imgEl ? imgEl.src : ''
                    };
                });
            });

            for (const item of items) {
                if (!item.url || seen.has(item.url)) continue;
                seen.add(item.url);
                updates.push({
                    title: item.title,
                    date: item.isoAttr || toIsoDate(item.displayDate),
                    displayDate: item.displayDate,
                    excerpt: item.excerpt,
                    url: item.url,
                    image: item.image,
                    category: classifyCategory(item.title)
                });
            }
        }

        updates.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

        fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
        fs.writeFileSync(OUTPUT_PATH, JSON.stringify(updates, null, 2) + '\n', 'utf-8');
        console.log(`Saved ${updates.length} unique updates to ${OUTPUT_PATH}`);
    } finally {
        await browser.close();
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});

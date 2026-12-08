/**
 * CA Poor People's Campaign - Mobilization Web Application
 * Comprehensive Data & Interactive Controller
 * Brand Palette: Yellow (#FFCC00), Stark Black (#000000), Red (#E31837), Crisp White (#FFFFFF)
 */

// ==========================================
// 1. DATA REPOSITORY
// ==========================================

const partnerDirectoryData = [
    // --- FAITH PARTNERS ---
    {
        id: "p-fai-pico",
        name: "PICO California",
        city: "Statewide Network",
        county: "Oakland / Sacramento / Los Angeles",
        sector: "faith",
        sectorLabel: "Faith & Justice",
        description: "California's largest faith-based community organizing network, unifying multi-faith congregations for racial, economic, and immigrant justice.",
        links: [
            { type: "website", label: "Website", url: "https://www.picocalifornia.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/PICOCalifornia/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/PICOCalifornia" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/pico_california/" }
        ]
    },
    {
        id: "p-fai-clue",
        name: "CLUE (Clergy and Laity United for Economic Justice)",
        city: "Los Angeles & Orange County",
        county: "Southern California Regional",
        sector: "faith",
        sectorLabel: "Faith & Worker Justice",
        description: "Mobilizing interfaith leaders and people of faith to stand alongside low-wage workers and immigrant families in the struggle for economic dignity.",
        links: [
            { type: "website", label: "Website", url: "https://www.cluejustice.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/cluejustice/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/cluejustice" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/cluejustice/" }
        ]
    },
    {
        id: "p-fai-imhi",
        name: "Interfaith Movement for Human Integrity",
        city: "Oakland / San Francisco / LA",
        county: "Statewide Network",
        sector: "faith",
        sectorLabel: "Faith & Immigrant Justice",
        description: "Mobilizing faith communities to stand for immigrant rights, racial justice, and ending mass incarceration and detention across California.",
        links: [
            { type: "website", label: "Website", url: "https://www.im4humanintegrity.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/im4humanintegrity/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/IM4HI" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/im4humanintegrity/" }
        ]
    },

    // --- LABOR PARTNERS ---
    {
        id: "p-lab-seiu721",
        name: "SEIU Local 721",
        city: "Los Angeles / Southern CA",
        county: "Southern California Regional",
        sector: "labor",
        sectorLabel: "Labor & Public Workers",
        description: "Representing over 95,000 public service employees, healthcare, and mental health workers across Southern California fighting for worker justice.",
        links: [
            { type: "website", label: "Website", url: "https://www.seiu721.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/seiu721/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/seiu721" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/seiu721/" }
        ]
    },
    {
        id: "p-lab-seiu1000",
        name: "SEIU Local 1000",
        city: "Sacramento / Statewide",
        county: "Statewide Network",
        sector: "labor",
        sectorLabel: "Labor & State Employees",
        description: "Representing nearly 100,000 California state workers fighting for fair living wages, healthcare, workplace dignity, and economic justice.",
        links: [
            { type: "website", label: "Website", url: "https://www.seiu1000.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/seiu1000/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/seiu1000" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/seiu1000/" }
        ]
    },
    {
        id: "p-lab-unitehere",
        name: "UNITE HERE (California Locals)",
        city: "Los Angeles / San Francisco",
        county: "Statewide Network",
        sector: "labor",
        sectorLabel: "Labor & Hospitality",
        description: "Representing hospitality, gaming, food service, and airport workers across California, organizing for living wages and immigrant worker rights.",
        links: [
            { type: "website", label: "Website", url: "https://unitehere.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/unitehere/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/unitehere" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/unitehere/" }
        ]
    },

    // --- COMMUNITY PARTNERS ---
    {
        id: "p-com-accfb",
        name: "Alameda County Community Food Bank",
        city: "Oakland",
        county: "Alameda County",
        sector: "community",
        sectorLabel: "Food & Anti-Poverty",
        description: "Distributing millions of pounds of healthy food annually while advocating for systemic policies to eliminate poverty and hunger in Alameda County.",
        links: [
            { type: "website", label: "Website", url: "https://www.accfb.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/ACCFB/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/accfb" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/accfb/" }
        ]
    },
    {
        id: "p-com-unionvecinos",
        name: "Union de Vecinos",
        city: "Boyle Heights / East LA",
        county: "Los Angeles County",
        sector: "community",
        sectorLabel: "Tenant Rights & Power",
        description: "Neighborhood movement in East Los Angeles organizing tenants, defending against displacement, and building community power for housing justice.",
        links: [
            { type: "website", label: "Website", url: "https://www.uniondevecinos.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/UniondeVecinos/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/uniondevecinos/" }
        ]
    },
    {
        id: "p-com-cahomeless",
        name: "California Union of the Homeless",
        city: "Statewide Network",
        county: "Los Angeles / Sacramento / Bay Area",
        sector: "community",
        sectorLabel: "Unsheltered Civil Rights",
        description: "Organization led by unhoused people dedicated to securing housing, civil rights, and human dignity under the banner 'You Only Get What You're Organized to Take'.",
        links: [
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/CaliforniaUnionoftheHomeless/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/homelessunionca" }
        ]
    },
    {
        id: "p-com-latu",
        name: "LA Tenants Union (LATU)",
        city: "Los Angeles",
        county: "Los Angeles County",
        sector: "community",
        sectorLabel: "Housing Justice",
        description: "Autonomous, member-led tenant union organizing tenants across Los Angeles to fight rent hikes, evictions, and gentrification through collective action.",
        links: [
            { type: "website", label: "Website", url: "https://latenantsunion.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/latenantsunion/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/LATenantsUnion" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/latenantsunion/" }
        ]
    },
    {
        id: "p-com-gws",
        name: "Global Women’s Strike",
        city: "Los Angeles / San Francisco",
        county: "Statewide & Global",
        sector: "community",
        sectorLabel: "Gender & Care Work",
        description: "International network advocating for an unwaged work income, valuing all caregiving labor, and ending poverty, militarism, and systemic oppression.",
        links: [
            { type: "website", label: "Website", url: "https://globalwomenstrike.net/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/globalwomenstrike/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/womenstrike" }
        ]
    },
    {
        id: "p-com-lacan",
        name: "LA CAN (Los Angeles Community Action Network)",
        city: "Skid Row / Downtown LA",
        county: "Los Angeles County",
        sector: "community",
        sectorLabel: "Human Rights & Housing",
        description: "Grassroots organization in Skid Row organizing extremely low-income residents for housing justice, civil rights, health equity, and women's leadership.",
        links: [
            { type: "website", label: "Website", url: "https://cangress.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LACANSkidRow/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/LACANSkidRow" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lacan_skidrow/" }
        ]
    },
    {
        id: "p-com-wrap",
        name: "Western Regional Advocacy Project (WRAP)",
        city: "San Francisco",
        county: "West Coast Regional",
        sector: "community",
        sectorLabel: "Human Rights & Housing",
        description: "Regional coalition organizing unhoused and poor people's organizations to restore federal funding for affordable housing and end criminalization.",
        links: [
            { type: "website", label: "Website", url: "https://wraphome.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/wraphome/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/wraphome" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/wraphome/" }
        ]
    },
    {
        id: "p-com-alexandria",
        name: "Alexandria House",
        city: "Los Angeles",
        county: "Los Angeles County",
        sector: "community",
        sectorLabel: "Women & Children Shelter",
        description: "Transitional residence and community center in Los Angeles providing safe housing and supportive services for women and children moving from crisis to stability.",
        links: [
            { type: "website", label: "Website", url: "https://www.alexandriahouse.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/AlexandriaHouseLA/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/alexandriahousela/" }
        ]
    },
    {
        id: "p-com-mfso",
        name: "Military Families Speak Out",
        city: "Statewide Network",
        county: "Statewide / National",
        sector: "community",
        sectorLabel: "Anti-Militarism & Veterans",
        description: "Organization of military families opposing unjust wars, demanding resources for veterans and care programs, and advocating to redirect military spending to human needs.",
        links: [
            { type: "website", label: "Website", url: "https://militaryfamiliesspeakout.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/MilitaryFamiliesSpeakOut/" }
        ]
    },
    {
        id: "p-com-feelthebern",
        name: "Feel the Bern",
        city: "Statewide Network",
        county: "Statewide Network",
        sector: "community",
        sectorLabel: "Grassroots Progressive",
        description: "Grassroots progressive volunteer organization advancing policies for Medicare for All, living wages, climate justice, and expanding voting rights.",
        links: [
            { type: "website", label: "Website", url: "https://feelthebern.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/feelthebern/" }
        ]
    },
    {
        id: "p-lab-1",
        name: "Alameda Labor Council (AFL-CIO)",
        city: "Oakland",
        county: "Alameda County",
        sector: "labor",
        sectorLabel: "Labor",
        description: "Representing over 130,000 union workers in Alameda County, organizing for economic dignity, worker rights, and voter turnout.",
        links: [
            { type: "website", label: "Website", url: "https://alamedalabor.org/events/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/alamedalaborcouncil/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/AlamedaLabor" }
        ]
    },
    {
        id: "p-lab-2",
        name: "Contra Costa Labor Council (AFL-CIO)",
        city: "Martinez / Countywide",
        county: "Contra Costa County",
        sector: "labor",
        sectorLabel: "Labor",
        description: "Uniting local labor unions across Contra Costa County to advance working-class electoral power and solidarity.",
        links: [
            { type: "website", label: "Website", url: "https://www.cclabor.net/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/ContraCostaLaborCouncil/" }
        ]
    },
    {
        id: "p-lab-3",
        name: "San Francisco Labor Council (AFL-CIO)",
        city: "San Francisco",
        county: "San Francisco County",
        sector: "labor",
        sectorLabel: "Labor",
        description: "The central labor body for San Francisco union locals, leading civic engagement, worker education, and electoral mobilization.",
        links: [
            { type: "website", label: "Website", url: "https://www.sflaborcouncil.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/sflaborcouncil/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/sflaborcouncil" }
        ]
    },
    {
        id: "p-lab-4",
        name: "Working Partnerships USA",
        city: "San Jose",
        county: "Santa Clara County",
        sector: "labor",
        sectorLabel: "Labor / Community",
        description: "Action organization driving economic justice, housing rights, and grassroots worker power in Silicon Valley.",
        links: [
            { type: "website", label: "Website", url: "https://wpusa.org/volunteer/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/workingpartnershipsusa/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/wpusa" },
            { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/working-partnerships-usa/" }
        ]
    },
    {
        id: "p-lab-5",
        name: "Napa-Solano Central Labor Council (AFL-CIO)",
        city: "Vallejo / Benicia",
        county: "Solano & Napa Counties",
        sector: "labor",
        sectorLabel: "Labor",
        description: "Fighting for working people, fair wages, and nonpartisan voter turn-out across Napa and Solano counties.",
        links: [
            { type: "website", label: "Website", url: "https://napasolanoclc.org/2026-general-election-field-schedule/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/napasolanoclc/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/NapaSolanoCLC" },
            { type: "youtube", label: "YouTube", url: "https://www.youtube.com" }
        ]
    },
    {
        id: "p-lab-6",
        name: "North Bay Organizing Project",
        city: "Santa Rosa",
        county: "Sonoma County",
        sector: "labor",
        sectorLabel: "Faith / Labor / Community",
        description: "Regional multi-racial alliance of labor, faith, and grassroots groups organizing for systemic equity in the North Bay.",
        links: [
            { type: "website", label: "Website", url: "https://www.northbayop.org/calendar" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/northbayop/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/NorthBayOrganizingProject/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/NorthBayOP" },
            { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/north-bay-organizing-project/" }
        ]
    },

    // --- FAITH SECTOR ---
    {
        id: "p-fai-1",
        name: "Faith in Action East Bay",
        city: "Oakland",
        county: "Alameda County",
        sector: "faith",
        sectorLabel: "Faith / Community",
        description: "Federation of interfaith congregations organizing to end gun violence, housing insecurity, and systemic racism.",
        links: [
            { type: "website", label: "Website", url: "https://fiaeastbay.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/FIAEastBay/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/fiaeastbay/" }
        ]
    },
    {
        id: "p-fai-2",
        name: "Faith in Action Bay Area (San Francisco)",
        city: "San Francisco",
        county: "San Francisco County",
        sector: "faith",
        sectorLabel: "Faith / Community",
        description: "Empowering faith leaders and congregations to advocate for immigrant justice, economic dignity, and voting rights.",
        links: [
            { type: "website", label: "Website", url: "https://www.faithinactionba.org/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/faithinactionbayarea/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/faithinactionba/" }
        ]
    },
    {
        id: "p-fai-3",
        name: "Faith in Action Bay Area (Regional HQ)",
        city: "San Carlos / Redwood City",
        county: "San Mateo County",
        sector: "faith",
        sectorLabel: "Faith / Regional HQ",
        description: "Leading the 'Voting is Sacred' nonpartisan faith voter engagement initiative across the Bay Area.",
        links: [
            { type: "website", label: "Website", url: "https://www.faithinactionba.org/" },
            { type: "website", label: "Voting Is Sacred", url: "https://picocalifornia.org/votingissacred/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/faithinactionbayarea/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/faithinactionba/" }
        ]
    },
    {
        id: "p-fai-4",
        name: "North Bay Organizing Project (Faith Wing)",
        city: "Santa Rosa",
        county: "Sonoma & North Bay",
        sector: "faith",
        sectorLabel: "Faith / Labor / Community",
        description: "Mobilizing faith congregations for moral action, climate justice, and voter registration across Sonoma and North Bay counties.",
        links: [
            { type: "website", label: "Website", url: "https://www.northbayop.org/calendar" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/northbayop/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/NorthBayOrganizingProject/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/NorthBayOP" },
            { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/north-bay-organizing-project/" }
        ]
    },

    // --- COMMUNITY & CIVIC SECTOR ---
    {
        id: "p-com-1",
        name: "Oakland Rising",
        city: "Oakland",
        county: "Alameda County",
        sector: "community",
        sectorLabel: "Community / Electoral Alliance",
        description: "A multilingual voter engagement alliance building political power in low-income working-class neighborhoods of color.",
        links: [
            { type: "website", label: "Website", url: "https://www.oaklandrising.org/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/oaklandrising/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/OaklandRising/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/oaklandrising" }
        ]
    },
    {
        id: "p-com-2",
        name: "League of Women Voters of Oakland",
        city: "Oakland",
        county: "Alameda County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Empowering voters and defending democracy through nonpartisan voter education, easy voter guides, and forums.",
        links: [
            { type: "website", label: "Website", url: "https://www.lwvoakland.org/content.aspx?page_id=4001&club_id=204077" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVOakland/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvoakland/" }
        ]
    },
    {
        id: "p-com-3",
        name: "Care 4 Community",
        city: "Oakland",
        county: "Alameda County",
        sector: "community",
        sectorLabel: "Community",
        description: "Grassroots organization conducting tenant outreach, voter registration, and neighborhood mutual aid.",
        links: [
            { type: "website", label: "Website", url: "https://volunteer.care4communityaction.org/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/care4communityoakland/" }
        ]
    },
    {
        id: "p-com-4",
        name: "League of Women Voters of Berkeley, Albany, Emeryville",
        city: "Berkeley / Albany / Emeryville",
        county: "Alameda County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Promoting informed, active civic participation in Berkeley, Albany, and Emeryville municipal elections.",
        links: [
            { type: "website", label: "Website", url: "https://www.lwvbae.org/calendar/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVBAE/" }
        ]
    },
    {
        id: "p-com-5",
        name: "Indivisible Resisters Contra Costa",
        city: "Concord",
        county: "Contra Costa County",
        sector: "community",
        sectorLabel: "Community / Civic",
        description: "Grassroots mobilization network holding rallies, phone banks, and voter registration drives across Contra Costa.",
        links: [
            { type: "website", label: "Website", url: "https://www.indivisibleresisters.org/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/indivisibleresisterscoco/" }
        ]
    },
    {
        id: "p-com-6",
        name: "League of Women Voters of Diablo Valley",
        city: "Countywide",
        county: "Contra Costa County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Providing unbiased analysis of state and local ballot measures across central and east Contra Costa County.",
        links: [
            { type: "website", label: "Website", url: "https://my.lwv.org/california/diablo-valley/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVDiabloValley/" }
        ]
    },
    {
        id: "p-com-7",
        name: "San Francisco Rising & SF Rising Action Fund",
        city: "San Francisco",
        county: "San Francisco County",
        sector: "community",
        sectorLabel: "Community Alliance",
        description: "Grassroots movement building racial and economic justice through community organizing and voter turn-out.",
        links: [
            { type: "website", label: "SF Rising", url: "https://www.sfrising.org/get-involved/#volunteer" },
            { type: "website", label: "Action Fund", url: "https://www.sfrisingaction.org/connect/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/sfrising/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/sanfranciscorising/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/SFRising" }
        ]
    },
    {
        id: "p-com-8",
        name: "League of Women Voters of San Francisco",
        city: "San Francisco",
        county: "San Francisco County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Empowering San Francisco voters through candidate debates, Pros & Cons guides, and election monitoring.",
        links: [
            { type: "website", label: "Website", url: "https://lwvsf.org/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvsf/" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsf/" },
            { type: "bluesky", label: "Bluesky", url: "https://bsky.app/profile/lwvsf.bsky.social" },
            { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/lwvsf/" }
        ]
    },
    {
        id: "p-com-9",
        name: "Bay Resistance",
        city: "San Francisco",
        county: "Bay Area Regional",
        sector: "community",
        sectorLabel: "Community Defense",
        description: "Bay Area network organizing direct action, poll monitoring, and community protection against authoritarian threats.",
        links: [
            { type: "website", label: "Website", url: "https://www.bayresistance.org/events" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bayresistance/" }
        ]
    },
    {
        id: "p-com-10",
        name: "League of Women Voters of North & Central San Mateo County",
        city: "San Mateo / Burlingame",
        county: "San Mateo County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Dedicated to voter registration, policy forums, and transparent governance in northern San Mateo County.",
        links: [
            { type: "website", label: "Website", url: "https://www.lwvncsmc.org/about-us/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVNCSMC/" }
        ]
    },
    {
        id: "p-com-11",
        name: "League of Women Voters of South San Mateo County",
        city: "East Palo Alto / Menlo Park",
        county: "San Mateo County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Fostering community engagement and voter education in East Palo Alto, Menlo Park, and Redwood City.",
        links: [
            { type: "website", label: "Website", url: "https://my.lwv.org/california/south-san-mateo-county/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVSSMC/" }
        ]
    },
    {
        id: "p-com-12",
        name: "Working Partnerships USA (Community Wing)",
        city: "San Jose",
        county: "Santa Clara County",
        sector: "community",
        sectorLabel: "Labor / Community",
        description: "Engaging low-income families in Santa Clara County for equitable housing, living wages, and voting power.",
        links: [
            { type: "website", label: "Website", url: "https://wpusa.org/volunteer/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/workingpartnershipsusa/" },
            { type: "twitter", label: "X/Twitter", url: "https://twitter.com/wpusa" },
            { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/working-partnerships-usa/" }
        ]
    },
    {
        id: "p-com-13",
        name: "League of Women Voters of San Jose / Santa Clara",
        city: "San Jose / Santa Clara",
        county: "Santa Clara County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Serving Silicon Valley voters with candidate debates, ballot measure forums, and registration drives.",
        links: [
            { type: "website", label: "Website", url: "https://my.lwv.org/california/santa-clara-county/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsjsc/" }
        ]
    },
    {
        id: "p-com-14",
        name: "League of Women Voters of Solano County",
        city: "Fairfield / Vallejo",
        county: "Solano County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Providing accessible nonpartisan voter guides and hosting community forums across Solano County.",
        links: [
            { type: "website", label: "Website", url: "https://my.lwv.org/california/solano-county/upcoming-fall-events" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVSolano/" }
        ]
    },
    {
        id: "p-com-15",
        name: "League of Women Voters of Napa County",
        city: "Napa",
        county: "Napa County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Organizing student voter registration and ballot measure presentations in Napa Valley communities.",
        links: [
            { type: "website", label: "Website", url: "https://www.lwvnapa.org/calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVNapa/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvnapacounty/" }
        ]
    },
    {
        id: "p-com-16",
        name: "League of Women Voters of Sonoma County",
        city: "Santa Rosa",
        county: "Sonoma County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Mobilizing voters across Sonoma County through debates, Easy Voter Guides, and high school civics outreach.",
        links: [
            { type: "website", label: "Website", url: "https://www.lwvsonoma.org/content.aspx?page_id=4001&club_id=720180" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsonoma/" }
        ]
    },
    {
        id: "p-com-17",
        name: "League of Women Voters of Marin County",
        city: "San Rafael / Novato",
        county: "Marin County",
        sector: "community",
        sectorLabel: "Nonpartisan Civic",
        description: "Defending democratic processes, educating voters, and advocating for civic equality across Marin County.",
        links: [
            { type: "website", label: "Website", url: "https://www.marinlwv.org/league-calendar" },
            { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVMarin/" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvmarin/" }
        ]
    }
];

const caRegionsInfo = {
    norcal: {
        title: "Northern California Region",
        tagline: "Bay Area, Sacramento Valley, North Coast, & Central Valley",
        countiesCount: 48,
        activeHubs: ["San Francisco / Bay Area", "Sacramento", "Santa Rosa / North Bay", "Stockton / Central Valley", "Eureka"],
        stats: {
            organizers: "14,500+",
            keyPriorities: "Housing Affordability, Minimum Wage, Environmental Justice, Immigrant Defense"
        },
        description: "Northern California leads aggressive grassroots organizing against systemic poverty and displacement. From union halls in Oakland and San Francisco to farmworker alliances in the Central Valley, we are fighting for living wages, healthcare, and voting rights."
    },
    socal: {
        title: "Southern California Region",
        tagline: "Greater Los Angeles, Inland Empire, Orange County, & San Diego",
        countiesCount: 10,
        activeHubs: ["Downtown Los Angeles", "San Bernardino / Inland Empire", "Santa Ana / Orange County", "San Diego"],
        stats: {
            organizers: "22,000+",
            keyPriorities: "Tenant Protections, Warehouse Worker Justice, Healthcare for All, Criminal Justice Reform"
        },
        description: "Southern California represents a powerhouse of multi-racial, multi-generational community organizing. Our committees unite warehouse workers, faith leaders, and youth activists demanding an end to poverty wages and systemic racism."
    }
};


// ==========================================
// 2. APPLICATION CONTROLLER & STATE
// ==========================================

const state = {
    currentTab: 'home',
    currentSector: 'all',
    directorySearchQuery: '',
    eventsSearchQuery: '',
    selectedRegion: 'norcal'
};

// Global Switch Tab Function
window.switchTab = function(tabId, updateHash = true) {
    state.currentTab = tabId;
    
    // Hide all view sections
    const views = document.querySelectorAll('.app-view');
    views.forEach(v => v.classList.add('hidden'));

    // Show target view section
    // Show target view section
    const targetView = document.getElementById(`view-${tabId}`);
    if (targetView) {
        targetView.classList.remove('hidden');
    } else {
        const homeView = document.getElementById('view-home');
        if (homeView) homeView.classList.remove('hidden');
    }

    // Update active nav button styles
    const navButtons = document.querySelectorAll('.nav-link');
    navButtons.forEach(btn => {
        const btnTab = btn.getAttribute('data-tab');
        if (btnTab === tabId) {
            btn.classList.add('active');
            btn.setAttribute('aria-current', 'page');
        } else {
            btn.classList.remove('active');
            btn.removeAttribute('aria-current');
        }
    });

    // Update header state for home vs. sub-views
    updateHeaderState();

    // Update Hash URL
    if (updateHash) {
        window.location.hash = tabId;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function updateHeaderState() {
    const header = document.getElementById('site-header');
    const mobileMenu = document.getElementById('mobile-menu');
    const isMenuOpen = mobileMenu && !mobileMenu.classList.contains('hidden');
    const isSubView = state.currentTab !== 'home';

    document.body.classList.toggle('has-solid-header', isSubView);

    if (header) {
        header.classList.toggle('menu-open', Boolean(isMenuOpen));
    }
}

let clipboardToastTimer = null;

window.copyEmailAddress = function(event, triggerEl) {
    if (event) event.preventDefault();
    const email = (triggerEl && triggerEl.getAttribute('data-email')) || 'california@poorpeoplescampaign.org';

    const showFeedback = () => {
        if (triggerEl) {
            const icon = triggerEl.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-envelope');
                icon.classList.add('fa-check');
                setTimeout(() => {
                    icon.classList.remove('fa-check');
                    icon.classList.add('fa-envelope');
                }, 2000);
            }
        }

        const toast = document.getElementById('clipboard-toast');
        const toastText = document.getElementById('clipboard-toast-text');
        if (toast) {
            if (toastText) toastText.textContent = `Copied ${email} to clipboard!`;
            toast.classList.remove('hidden');
            toast.classList.add('flex');
            if (clipboardToastTimer) clearTimeout(clipboardToastTimer);
            clipboardToastTimer = setTimeout(() => {
                toast.classList.add('hidden');
                toast.classList.remove('flex');
            }, 2600);
        }
    };

    const fallbackCopy = () => {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
        } finally {
            document.body.removeChild(textarea);
        }
        showFeedback();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showFeedback).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }

    return false;
};

// Global Accordion Toggle
window.toggleAccordion = function(headerEl) {
    const item = headerEl.parentElement;
    if (item) {
        item.classList.toggle('active');
    }
};

// About Page: Foundations of the Movement 5-Tab Switcher
window.switchAboutDocTab = function(tabKey) {
    const tabs = document.querySelectorAll('.about-doc-tab');
    const panels = document.querySelectorAll('.about-doc-panel');

    tabs.forEach(tab => {
        const isActive = tab.getAttribute('data-doc-tab') === tabKey;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    panels.forEach(panel => {
        const isMatch = panel.id === `about-doc-${tabKey}`;
        panel.classList.toggle('hidden', !isMatch);
    });
};

// Global Modal Controller
window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('hidden');
};

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
};


// ==========================================
// 3. INITIALIZATION ON DOM READY
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initAccessibility();
    renderPartnerDirectory();
    initPressArchive();
    initModals();
    handleInitialRoute();
});

// ==========================================
// PRESS & CALIFORNIA UPDATES ARCHIVE
// ==========================================

const pressState = {
    allUpdates: [],
    selectedYear: 'all',
    searchQuery: '',
    currentPage: 1,
    perPage: 12
};

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getPressFallbackExcerpt(item) {
    if (item.excerpt && item.excerpt.trim()) return item.excerpt.trim();
    if (item.category === 'Newsletter') {
        return `Weekly dispatch from the California Poor People’s Campaign (${item.displayDate}) covering statewide organizing calls, actions, and movement updates.`;
    }
    return `Official update from the California Poor People’s Campaign published ${item.displayDate}.`;
}

function getPressVisualMarkup(item, isFeatured = false) {
    const year = (item.date || '').slice(0, 4) || 'CA PPC';
    const monthLabel = item.displayDate ? item.displayDate.split(' ')[0].toUpperCase() : 'UPDATE';
    const fallbackHtml = `
        <div class="press-fallback-art w-full h-full bg-[#0D0D0D] text-white relative overflow-hidden flex flex-col items-center justify-center p-5 text-center select-none">
            <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(#F6DA18 1px, transparent 1px); background-size: 16px 16px;" aria-hidden="true"></div>
            <img src="images/ca-ppc-emblem-transparent.png" alt="" aria-hidden="true" loading="lazy" class="${isFeatured ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-20 h-20'} object-contain relative z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]">
            <div class="relative z-10 mt-2.5 flex items-center gap-2">
                <span class="bg-[#F6DA18] text-black font-condensed font-bold text-[11px] uppercase tracking-widest px-2.5 py-0.5 rounded">${escapeHtml(monthLabel)} ${escapeHtml(year)}</span>
                <span class="bg-white/10 text-white border border-white/25 font-condensed font-bold text-[11px] uppercase tracking-widest px-2.5 py-0.5 rounded">${escapeHtml(item.category || 'Update')}</span>
            </div>
        </div>
    `;

    if (item.image) {
        return `
            <div class="relative w-full h-full bg-[#0D0D0D] overflow-hidden">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy"
                     class="w-full h-full object-cover"
                     onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');">
                <div class="hidden w-full h-full">${fallbackHtml}</div>
            </div>
        `;
    }

    return fallbackHtml;
}

async function initPressArchive() {
    const searchInput = document.getElementById('press-search-input');
    const clearBtn = document.getElementById('press-search-clear');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            pressState.searchQuery = e.target.value.trim().toLowerCase();
            pressState.currentPage = 1;
            if (clearBtn) clearBtn.classList.toggle('hidden', !pressState.searchQuery);
            renderPressArchive();
        });
    }

    try {
        const res = await fetch('src/data/california-updates.json?v=2');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        pressState.allUpdates = Array.isArray(data) ? data : [];
        renderPressFeatured();
        renderPressYearPills();
        renderPressArchive();
    } catch (err) {
        const grid = document.getElementById('press-updates-grid');
        const featured = document.getElementById('press-featured-container');
        if (featured) featured.innerHTML = '';
        if (grid) {
            grid.innerHTML = `
                <div class="col-span-full bg-white rounded-2xl border-3 border-black p-8 text-center">
                    <p class="font-bold text-black text-lg">Unable to load the California updates archive right now.</p>
                    <a href="https://www.poorpeoplescampaign.org/updates/?state=california" target="_blank" rel="noopener noreferrer"
                       class="inline-flex items-center gap-2 mt-4 bg-[#F6DA18] text-black font-condensed font-bold uppercase px-5 py-2.5 rounded-lg border-2 border-black">
                        Visit National Archive <i class="fas fa-external-link-alt text-xs"></i>
                    </a>
                </div>
            `;
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closePressReader();
        }
    });
}

function getPressItemTargetUrl(item) {
    return item.localPdfUrl || item.url || '#';
}

function formatPdfSize(sizeKB) {
    if (!sizeKB) return '';
    if (sizeKB >= 1024) return `${(sizeKB / 1024).toFixed(1)} MB PDF`;
    return `${sizeKB} KB PDF`;
}

function renderPressFeatured() {
    const container = document.getElementById('press-featured-container');
    if (!container || !pressState.allUpdates.length) return;

    const latest = pressState.allUpdates[0];
    const excerpt = getPressFallbackExcerpt(latest);
    const targetUrl = getPressItemTargetUrl(latest);
    const hasLocalPdf = Boolean(latest.localPdfUrl);
    const ctaLabel = hasLocalPdf ? 'Read Newsletter' : 'Read Update';
    const sizeLabel = formatPdfSize(latest.pdfSizeKB);

    container.innerHTML = `
        <article class="bg-white rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000000] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, 0)"
               class="lg:col-span-5 min-h-[220px] lg:min-h-[280px] border-b-4 lg:border-b-0 lg:border-r-4 border-black block">
                ${getPressVisualMarkup(latest, true)}
            </a>
            <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                    <div class="flex flex-wrap items-center gap-2.5 mb-3">
                        <span class="bg-[#F6DA18] text-black font-condensed font-bold text-xs uppercase tracking-widest px-3 py-1 rounded border-2 border-black">
                            <i class="fas fa-bolt mr-1" aria-hidden="true"></i> Featured Latest Update
                        </span>
                        <span class="bg-black text-white font-condensed font-bold text-xs uppercase tracking-wider px-3 py-1 rounded">
                            <i class="far fa-calendar-alt text-[#F6DA18] mr-1.5" aria-hidden="true"></i>${escapeHtml(latest.displayDate || latest.date)}
                        </span>
                        ${sizeLabel ? `<span class="bg-gray-100 text-black border border-black font-condensed font-bold text-xs uppercase tracking-wider px-2.5 py-1 rounded"><i class="fas fa-file-pdf text-ppc-red mr-1" aria-hidden="true"></i>${escapeHtml(sizeLabel)}</span>` : ''}
                    </div>
                    <h2 class="text-2xl sm:text-4xl font-black uppercase text-black leading-tight">
                        <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, 0)" class="hover:text-ppc-red transition-colors">
                            ${escapeHtml(latest.title)}
                        </a>
                    </h2>
                    <p class="text-gray-700 text-sm sm:text-base mt-3 leading-relaxed">
                        ${escapeHtml(excerpt)}
                    </p>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-gray-200">
                    <span class="text-xs font-bold uppercase tracking-wider text-gray-500">
                        <i class="fas fa-newspaper text-ppc-red mr-1" aria-hidden="true"></i> ${escapeHtml(latest.category || 'Newsletter')} &bull; Hosted on CA PPC
                    </span>
                    <div class="flex flex-wrap items-center gap-2.5">
                        ${hasLocalPdf ? `
                            <a href="${escapeHtml(targetUrl)}" download
                               class="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-black font-condensed font-bold text-sm uppercase tracking-wider px-4 py-3 rounded-xl border-2 border-black transition-colors">
                                <i class="fas fa-download text-xs" aria-hidden="true"></i>
                                <span>Download</span>
                            </a>
                        ` : ''}
                        <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, 0)"
                           class="inline-flex items-center gap-2 bg-[#F6DA18] hover:bg-yellow-400 text-black font-condensed font-bold text-base uppercase tracking-wider px-6 py-3 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000000] hover:translate-y-[-1px] transition-all">
                            <span>${ctaLabel}</span>
                            <i class="fas fa-arrow-right text-sm" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    `;
}

function renderPressYearPills() {
    const container = document.getElementById('press-year-pills');
    if (!container) return;

    const counts = {};
    pressState.allUpdates.forEach(item => {
        const y = (item.date || '').slice(0, 4);
        if (y) counts[y] = (counts[y] || 0) + 1;
    });

    const years = Object.keys(counts).sort((a, b) => b.localeCompare(a));
    const pills = [
        `<button type="button" role="tab" aria-selected="${pressState.selectedYear === 'all'}" onclick="window.selectPressYear('all')" class="press-year-pill ${pressState.selectedYear === 'all' ? 'active' : ''}">All (${pressState.allUpdates.length})</button>`,
        ...years.map(y => `
            <button type="button" role="tab" aria-selected="${pressState.selectedYear === y}" onclick="window.selectPressYear('${y}')" class="press-year-pill ${pressState.selectedYear === y ? 'active' : ''}">
                ${y} (${counts[y]})
            </button>
        `)
    ];

    container.innerHTML = pills.join('');
}

function getFilteredPressUpdates() {
    return pressState.allUpdates
        .map((item, globalIndex) => ({ item, globalIndex }))
        .filter(({ item }) => {
            const matchesYear = pressState.selectedYear === 'all' || (item.date || '').startsWith(pressState.selectedYear);
            if (!matchesYear) return false;
            if (!pressState.searchQuery) return true;
            const haystack = `${item.title} ${item.displayDate} ${item.date} ${item.excerpt} ${item.category}`.toLowerCase();
            return haystack.includes(pressState.searchQuery);
        });
}

function renderPressArchive() {
    const grid = document.getElementById('press-updates-grid');
    const countEl = document.getElementById('press-result-count');
    const pagEl = document.getElementById('press-pagination');
    if (!grid) return;

    const filtered = getFilteredPressUpdates();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pressState.perPage));
    if (pressState.currentPage > totalPages) pressState.currentPage = totalPages;

    const startIdx = (pressState.currentPage - 1) * pressState.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + pressState.perPage);

    if (countEl) {
        if (total === 0) {
            countEl.textContent = `Showing 0 of ${pressState.allUpdates.length} updates`;
        } else {
            const endIdx = Math.min(startIdx + pageItems.length, total);
            countEl.textContent = `Showing ${startIdx + 1}–${endIdx} of ${total} updates`;
        }
    }

    if (!pageItems.length) {
        grid.innerHTML = `
            <div class="col-span-full bg-white rounded-2xl border-3 border-black shadow-[4px_4px_0px_#000000] p-10 text-center space-y-3">
                <i class="fas fa-search text-3xl text-gray-400" aria-hidden="true"></i>
                <h3 class="text-xl font-black uppercase text-black">No matching updates found</h3>
                <p class="text-sm text-gray-600">Try clearing your search or selecting a different year.</p>
                <button type="button" onclick="window.clearPressSearch(); window.selectPressYear('all');"
                        class="inline-flex items-center gap-2 bg-[#F6DA18] text-black font-condensed font-bold text-sm uppercase px-5 py-2.5 rounded-lg border-2 border-black">
                    Reset Filters
                </button>
            </div>
        `;
        if (pagEl) pagEl.innerHTML = '';
        return;
    }

    grid.innerHTML = pageItems.map(({ item, globalIndex }) => {
        const targetUrl = getPressItemTargetUrl(item);
        const hasLocalPdf = Boolean(item.localPdfUrl);
        const ctaLabel = hasLocalPdf ? 'Read Newsletter' : 'Read Update';
        const sizeLabel = formatPdfSize(item.pdfSizeKB);

        return `
        <article class="bg-white rounded-2xl border-3 border-black shadow-[6px_6px_0px_#000000] hover:translate-y-[-2px] transition-all overflow-hidden flex flex-col justify-between group">
            <div>
                <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, ${globalIndex})" class="block h-44 border-b-3 border-black overflow-hidden">
                    ${getPressVisualMarkup(item, false)}
                </a>
                <div class="p-5">
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center gap-1.5 bg-black text-[#F6DA18] font-condensed font-bold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded">
                            <i class="far fa-calendar-alt" aria-hidden="true"></i>${escapeHtml(item.displayDate || item.date)}
                        </span>
                        <span class="text-[11px] font-bold uppercase tracking-wider text-ppc-red">${escapeHtml(sizeLabel || item.category || 'Update')}</span>
                    </div>
                    <h3 class="font-condensed text-xl font-black uppercase text-black leading-snug group-hover:text-ppc-red transition-colors">
                        <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, ${globalIndex})">
                            ${escapeHtml(item.title)}
                        </a>
                    </h3>
                    <p class="text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                        ${escapeHtml(getPressFallbackExcerpt(item))}
                    </p>
                </div>
            </div>
            <div class="px-5 pb-5 pt-2">
                <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" onclick="return window.openPressReader(event, ${globalIndex})"
                   class="inline-flex items-center justify-between w-full bg-gray-100 group-hover:bg-[#F6DA18] text-black font-condensed font-bold text-sm uppercase tracking-wider px-4 py-2.5 rounded-xl border-2 border-black transition-colors">
                    <span>${ctaLabel}</span>
                    <i class="fas fa-arrow-right text-xs group-hover:translate-x-0.5 transition-transform" aria-hidden="true"></i>
                </a>
            </div>
        </article>
    `;
    }).join('');

    renderPressPagination(totalPages);
}

window.openPressReader = function(event, globalIndex) {
    // Allow modifier-click / middle-click to open the local PDF directly in a new tab
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1)) {
        return true;
    }

    const item = pressState.allUpdates[globalIndex];
    const modal = document.getElementById('modal-press-reader');
    if (!item || !modal) return true;

    if (!item.localPdfUrl && !item.content) {
        return true; // Fall back to external URL link
    }

    if (event) event.preventDefault();

    const titleEl = document.getElementById('press-reader-title');
    const dateEl = document.getElementById('press-reader-date');
    const sizeEl = document.getElementById('press-reader-size');
    const downloadEl = document.getElementById('press-reader-download');
    const newtabEl = document.getElementById('press-reader-newtab');
    const bodyEl = document.getElementById('press-reader-body');

    if (titleEl) titleEl.textContent = item.title || 'California PPC Newsletter';
    if (dateEl) dateEl.textContent = item.displayDate || item.date || '';
    if (sizeEl) sizeEl.textContent = formatPdfSize(item.pdfSizeKB);

    if (item.localPdfUrl) {
        if (downloadEl) {
            downloadEl.href = item.localPdfUrl;
            downloadEl.classList.remove('hidden');
        }
        if (newtabEl) {
            newtabEl.href = item.localPdfUrl;
            newtabEl.classList.remove('hidden');
        }
        if (bodyEl) {
            bodyEl.innerHTML = `
                <iframe src="${escapeHtml(item.localPdfUrl)}#view=FitH" title="${escapeHtml(item.title)}"
                        class="w-full h-full border-0 bg-gray-200"></iframe>
            `;
        }
    } else if (item.content) {
        if (downloadEl) downloadEl.classList.add('hidden');
        if (newtabEl) {
            newtabEl.href = item.url || '#';
            newtabEl.classList.toggle('hidden', !item.url);
        }
        if (bodyEl) {
            bodyEl.innerHTML = `
                <div class="h-full overflow-y-auto p-6 sm:p-10 bg-white">
                    <div class="max-w-3xl mx-auto text-gray-800 text-base leading-relaxed whitespace-pre-line">
                        ${escapeHtml(item.content)}
                    </div>
                </div>
            `;
        }
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    return false;
};

window.closePressReader = function() {
    const modal = document.getElementById('modal-press-reader');
    const bodyEl = document.getElementById('press-reader-body');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (bodyEl) bodyEl.innerHTML = '';
    document.body.style.overflow = '';
};

function renderPressPagination(totalPages) {
    const pagEl = document.getElementById('press-pagination');
    if (!pagEl) return;

    if (totalPages <= 1) {
        pagEl.innerHTML = '';
        return;
    }

    const cur = pressState.currentPage;
    const pages = [];
    for (let p = 1; p <= totalPages; p++) {
        if (p === 1 || p === totalPages || Math.abs(p - cur) <= 1) {
            pages.push(p);
        } else if (pages[pages.length - 1] !== '...') {
            pages.push('...');
        }
    }

    pagEl.innerHTML = `
        <button type="button" class="press-page-btn" ${cur === 1 ? 'disabled' : ''} onclick="window.setPressPage(${cur - 1})" aria-label="Previous page">
            <i class="fas fa-chevron-left mr-1.5 text-xs" aria-hidden="true"></i> Prev
        </button>
        ${pages.map(p => p === '...'
            ? `<span class="px-2 font-bold text-gray-500">…</span>`
            : `<button type="button" class="press-page-btn ${p === cur ? 'active' : ''}" onclick="window.setPressPage(${p})" aria-label="Page ${p}" ${p === cur ? 'aria-current="page"' : ''}>${p}</button>`
        ).join('')}
        <button type="button" class="press-page-btn" ${cur === totalPages ? 'disabled' : ''} onclick="window.setPressPage(${cur + 1})" aria-label="Next page">
            Next <i class="fas fa-chevron-right ml-1.5 text-xs" aria-hidden="true"></i>
        </button>
    `;
}

window.selectPressYear = function(year) {
    pressState.selectedYear = year;
    pressState.currentPage = 1;
    renderPressYearPills();
    renderPressArchive();
};

window.setPressPage = function(pageNum) {
    pressState.currentPage = pageNum;
    renderPressArchive();
    const toolbar = document.getElementById('press-search-input');
    if (toolbar) toolbar.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.clearPressSearch = function() {
    const input = document.getElementById('press-search-input');
    const clearBtn = document.getElementById('press-search-clear');
    if (input) input.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    pressState.searchQuery = '';
    pressState.currentPage = 1;
    renderPressArchive();
};

// ==========================================
// ACCESSIBILITY & LANGUAGE CONTROLLER
// ==========================================

const A11Y_STORAGE_KEY = 'cappc_a11y_prefs_v1';
const defaultA11yPrefs = {
    lang: 'en',
    fontScale: 100,
    highContrast: false,
    readableFont: false,
    highlightLinks: false,
    reduceMotion: false,
    grayscale: false
};

let a11yPrefs = { ...defaultA11yPrefs };

function initAccessibility() {
    try {
        const saved = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) || 'null');
        if (saved && typeof saved === 'object') {
            a11yPrefs = { ...defaultA11yPrefs, ...saved };
        }
    } catch (_) {
        a11yPrefs = { ...defaultA11yPrefs };
    }

    applyA11yPrefs();

    if (a11yPrefs.lang && a11yPrefs.lang !== 'en') {
        applyGoogleTranslateLanguage(a11yPrefs.lang, false);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeA11yPanel();
        }
    });

    document.addEventListener('click', (e) => {
        const panel = document.getElementById('a11y-panel');
        const desktopBtn = document.getElementById('a11y-menu-btn');
        const mobileBtn = document.getElementById('mobile-a11y-btn');
        if (!panel || panel.classList.contains('hidden')) return;
        const clickedInside = panel.contains(e.target) ||
                              (desktopBtn && desktopBtn.contains(e.target)) ||
                              (mobileBtn && mobileBtn.contains(e.target));
        if (!clickedInside) {
            window.closeA11yPanel();
        }
    });
}

function saveA11yPrefs() {
    try {
        localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(a11yPrefs));
    } catch (_) {}
}

function applyA11yPrefs() {
    const root = document.documentElement;
    root.style.fontSize = `${a11yPrefs.fontScale}%`;
    root.lang = a11yPrefs.lang || 'en';
    root.dir = a11yPrefs.lang === 'ar' ? 'rtl' : 'ltr';

    root.classList.toggle('a11y-high-contrast', Boolean(a11yPrefs.highContrast));
    root.classList.toggle('a11y-readable-font', Boolean(a11yPrefs.readableFont));
    root.classList.toggle('a11y-highlight-links', Boolean(a11yPrefs.highlightLinks));
    root.classList.toggle('a11y-reduce-motion', Boolean(a11yPrefs.reduceMotion));
    root.classList.toggle('a11y-grayscale', Boolean(a11yPrefs.grayscale));

    const scaleLabel = document.getElementById('a11y-font-scale-label');
    if (scaleLabel) scaleLabel.textContent = `${a11yPrefs.fontScale}%`;

    const headerSelect = document.getElementById('header-language-select');
    const panelSelect = document.getElementById('panel-language-select');
    if (headerSelect) headerSelect.value = a11yPrefs.lang;
    if (panelSelect) panelSelect.value = a11yPrefs.lang;

    const toggleMap = {
        highContrast: 'a11y-toggle-contrast',
        readableFont: 'a11y-toggle-readable',
        highlightLinks: 'a11y-toggle-links',
        reduceMotion: 'a11y-toggle-motion',
        grayscale: 'a11y-toggle-grayscale'
    };

    Object.entries(toggleMap).forEach(([key, id]) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        const active = Boolean(a11yPrefs[key]);
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
        const pill = btn.querySelector('.a11y-pill');
        if (pill) pill.textContent = active ? 'On' : 'Off';
    });
}

window.toggleA11yPanel = function() {
    const panel = document.getElementById('a11y-panel');
    if (!panel) return;
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    ['a11y-menu-btn', 'mobile-a11y-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
};

window.closeA11yPanel = function() {
    const panel = document.getElementById('a11y-panel');
    if (!panel || panel.classList.contains('hidden')) return;
    panel.classList.add('hidden');
    ['a11y-menu-btn', 'mobile-a11y-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
};

window.adjustFontSize = function(delta) {
    a11yPrefs.fontScale = Math.max(90, Math.min(130, a11yPrefs.fontScale + delta));
    saveA11yPrefs();
    applyA11yPrefs();
};

window.resetFontSize = function() {
    a11yPrefs.fontScale = 100;
    saveA11yPrefs();
    applyA11yPrefs();
};

window.toggleA11yOption = function(key) {
    if (key in a11yPrefs) {
        a11yPrefs[key] = !a11yPrefs[key];
        saveA11yPrefs();
        applyA11yPrefs();
    }
};

function applyGoogleTranslateLanguage(langCode, allowRetry = true) {
    const cookieVal = langCode === 'en' ? '/en/en' : `/en/${langCode}`;
    document.cookie = `googtrans=${cookieVal}; path=/`;
    if (window.location.hostname && window.location.hostname.includes('.')) {
        document.cookie = `googtrans=${cookieVal}; path=/; domain=.${window.location.hostname}`;
    }

    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
        combo.value = langCode;
        combo.dispatchEvent(new Event('change'));
    } else if (allowRetry) {
        let attempts = 0;
        const interval = setInterval(() => {
            attempts += 1;
            const c = document.querySelector('.goog-te-combo');
            if (c) {
                clearInterval(interval);
                c.value = langCode;
                c.dispatchEvent(new Event('change'));
            } else if (attempts >= 15) {
                clearInterval(interval);
            }
        }, 250);
    }
}

window.changeSiteLanguage = function(langCode) {
    a11yPrefs.lang = langCode || 'en';
    saveA11yPrefs();
    applyA11yPrefs();
    applyGoogleTranslateLanguage(a11yPrefs.lang, true);
};

window.resetAllA11y = function() {
    const prevLang = a11yPrefs.lang;
    a11yPrefs = { ...defaultA11yPrefs };
    saveA11yPrefs();
    applyA11yPrefs();
    if (prevLang !== 'en') {
        applyGoogleTranslateLanguage('en', true);
    }
};

function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-link');
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = btn.getAttribute('data-tab');
            if (targetTab) {
                window.switchTab(targetTab);
                closeMobileMenu();
            }
        });
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
            updateHeaderState();
        });
    }

    updateHeaderState();

    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash && ['home', 'directory', 'about', 'action', 'press', 'donate'].includes(hash)) {
            window.switchTab(hash, false);
        }
    });
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    updateHeaderState();
}

function handleInitialRoute() {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'news') {
        window.switchTab('press', false);
    } else if (hash && ['home', 'directory', 'about', 'action', 'press', 'donate'].includes(hash)) {
        window.switchTab(hash, false);
    } else {
        window.switchTab('home', false);
    }
}

function renderPartnerDirectory() {
    const container = document.getElementById('directory-cards-container');
    const searchInput = document.getElementById('directory-search-input');
    const tabButtons = document.querySelectorAll('.sector-tab-btn');

    if (!container) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentSector = btn.getAttribute('data-sector');
            filterAndRenderDirectory();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.directorySearchQuery = e.target.value.toLowerCase().trim();
            filterAndRenderDirectory();
        });
    }

    filterAndRenderDirectory();
}

function filterAndRenderDirectory() {
    const container = document.getElementById('directory-cards-container');
    const countBadge = document.getElementById('directory-count-badge');
    if (!container) return;

    const sector = state.currentSector;
    const query = state.directorySearchQuery;

    const filtered = partnerDirectoryData.filter(partner => {
        const matchesSector = sector === 'all' || partner.sector === sector;
        const matchesQuery = !query || 
                             partner.name.toLowerCase().includes(query) ||
                             partner.city.toLowerCase().includes(query) ||
                             partner.county.toLowerCase().includes(query) ||
                             partner.description.toLowerCase().includes(query) ||
                             partner.sectorLabel.toLowerCase().includes(query);
        return matchesSector && matchesQuery;
    });

    if (countBadge) {
        countBadge.textContent = `${filtered.length} Partner Organizations`;
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full bg-gray-50 border-2 border-black p-10 rounded-xl text-center">
                <i class="fas fa-users-slash text-4xl text-gray-400 mb-3"></i>
                <h3 class="text-xl font-bold uppercase text-black">No Partner Organizations Found</h3>
                <p class="text-gray-600 text-sm mt-1">Try clearing your search query or selecting a different sector tab.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(partner => `
        <div class="partner-card bg-white rounded-xl p-6 flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${getSectorBadgeStyle(partner.sector)}">
                        ${getCanonicalSectorLabel(partner.sector || partner.sectorLabel)}
                    </span>
                    <span class="text-xs font-bold text-gray-500">
                        <i class="fas fa-map-marker-alt text-ppc-red mr-1"></i> ${partner.city}
                    </span>
                </div>
                <h3 class="text-xl font-bold text-black uppercase mb-2 leading-snug">${partner.name}</h3>
                <p class="text-xs text-gray-500 font-bold uppercase mb-3">${partner.county}</p>
                <p class="text-sm text-gray-700 leading-relaxed mb-6 font-normal">${partner.description}</p>
            </div>

            <div class="pt-4 border-t border-gray-200">
                <span class="text-xs font-bold uppercase text-gray-500 block mb-2">Connect & Take Action:</span>
                <div class="flex flex-wrap gap-2">
                    ${partner.links.map(link => `
                        <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
                           title="${link.label}"
                           class="w-10 h-10 rounded-lg border-2 border-black bg-gray-50 hover:bg-ppc-yellow text-black flex items-center justify-center text-lg transition-all shadow-[2px_2px_0px_#000000] hover:translate-y-[-2px]">
                            ${getSocialIcon(link.type)}
                        </a>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function getCanonicalSectorLabel(sector) {
    const s = (sector || '').toLowerCase();
    if (s.includes('labor')) return 'Labor';
    if (s.includes('faith')) return 'Faith';
    return 'Community';
}

function getSectorBadgeStyle(sector) {
    const s = (sector || '').toLowerCase();
    if (s.includes('labor')) return 'bg-blue-100 text-blue-900 border border-blue-300';
    if (s.includes('faith')) return 'bg-purple-100 text-purple-900 border border-purple-300';
    return 'bg-emerald-100 text-emerald-900 border border-emerald-300';
}

function getSocialIcon(type) {
    switch (type.toLowerCase()) {
        case 'website':
            return '<i class="fas fa-globe"></i>';
        case 'facebook':
            return '<i class="fab fa-facebook-f"></i>';
        case 'twitter':
        case 'x':
        case 'x/twitter':
            return '<i class="fab fa-x-twitter"></i>';
        case 'instagram':
            return '<i class="fab fa-instagram"></i>';
        case 'linkedin':
            return '<i class="fab fa-linkedin-in"></i>';
        case 'youtube':
            return '<i class="fab fa-youtube"></i>';
        case 'bluesky':
            return '<i class="fas fa-cloud"></i>';
        default:
            return '<i class="fas fa-external-link-alt"></i>';
    }
}

function initModals() {
    const closeButtons = document.querySelectorAll('.close-modal-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) modal.classList.add('hidden');
        });
    });

    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(m => {
        m.addEventListener('click', (e) => {
            if (e.target === m) m.classList.add('hidden');
        });
    });
}

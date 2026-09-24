/**
 * CA Poor People's Campaign - GOTV & Mobilization Web Application
 * Comprehensive Data & Interactive Controller
 * Brand Palette: Yellow (#FFCC00), Stark Black (#000000), Red (#E31837), Crisp White (#FFFFFF)
 */

// ==========================================
// 1. DATA REPOSITORY
// ==========================================

const criticalDates = [
    {
        date: "OCT 5, 2026",
        badgeColor: "bg-ppc-yellow text-black border-2 border-black",
        title: "Vote-by-Mail & Drop Boxes Open",
        description: "First day Vote-by-Mail ballots are distributed to all registered voters & 24-hour ballot drop boxes open across CA. Early in-person voting begins at county registrar offices."
    },
    {
        date: "OCT 19, 2026",
        badgeColor: "bg-ppc-red text-white border-2 border-black animate-pulse",
        title: "Voter Registration Deadline",
        description: "Last day to register to vote online or by mail for the Nov 3 election. (Same-day/Conditional voter registration remains available at Vote Centers through Election Day)."
    },
    {
        date: "OCT 24, 2026",
        badgeColor: "bg-black text-ppc-yellow border-2 border-ppc-yellow",
        title: "11-Day Vote Centers Open",
        description: "Select 11-Day Vote Centers open across participating Bay Area counties from 9am to 5pm for early voting, ballot drop-off, and voter assistance."
    },
    {
        date: "OCT 31, 2026",
        badgeColor: "bg-black text-white border-2 border-white",
        title: "4-Day Vote Centers Open",
        description: "Full network of 4-Day Vote Centers open across all precincts. Join Halloween GOTV precinct walks and door-knocking mobilizations!"
    }
];

const regionalEventsData = [
    {
        id: "alameda",
        county: "Alameda County",
        cities: "Oakland, Berkeley, Albany, Emeryville",
        organizations: [
            {
                name: "Alameda Labor Council (AFL-CIO)",
                city: "Oakland",
                sector: "Labor",
                events: [
                    {
                        title: 'Statewide Phone Bank - "Clean Up the House!"',
                        date: "Thursday, October 1, 2026 | 5:30pm - 8:00pm",
                        location: "Virtual / Union Hall (Oakland)",
                        description: "Mobilizing union members and working family voters across East Bay to elect pro-worker champions."
                    }
                ],
                links: [
                    { type: "website", label: "Labor Events", url: "https://alamedalabor.org/events/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/alamedalaborcouncil/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/AlamedaLabor" }
                ]
            },
            {
                name: "League of Women Voters of Oakland",
                city: "Oakland",
                sector: "Community / Civic",
                events: [
                    {
                        title: "In-Person Candidate Forums (Day 2 of 2)",
                        date: "Saturday, October 3, 2026 | 10:00am - 2:00pm",
                        location: "Oakland Public Library Main Branch",
                        description: "Hear directly from local candidates regarding housing, municipal budget, and equity."
                    },
                    {
                        title: "Easy Voter Guide: Packing & Distribution",
                        date: "Sunday, October 4, 2026 | 2:00pm - 4:00pm",
                        location: "LWVO Office, Oakland",
                        description: "Packaging multilingual voting guides for distribution to local food banks and community centers."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://www.lwvoakland.org/content.aspx?page_id=4001&club_id=204077" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVOakland/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvoakland/" }
                ]
            },
            {
                name: "Care 4 Community Action",
                city: "Oakland",
                sector: "Community",
                events: [
                    {
                        title: "Door Knocking for Housing Affordability (Weekly Canvass)",
                        date: "Saturdays: Oct 10, Oct 17, and Oct 24 | 10:00am - 1:00pm",
                        location: "East Oakland Organizing Hub",
                        description: "Knocking doors in tenant-heavy neighborhoods to provide voter registration and measure guides."
                    },
                    {
                        title: "Halloween GOTV Canvass & Block Party",
                        date: "Saturday, October 31, 2026 | 10:00am - 1:00pm",
                        location: "C4C Office, 428 13th St, 8th Floor, Oakland",
                        description: "Costume canvass! Turn out voters while handing out voter guides and treats."
                    }
                ],
                links: [
                    { type: "website", label: "Volunteer Portal", url: "https://volunteer.care4communityaction.org/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/care4communityoakland/" }
                ]
            },
            {
                name: "Bay Resistance",
                city: "Oakland & East Bay",
                sector: "Community",
                events: [
                    {
                        title: "Nonviolent Direct Action Training (Election Defense)",
                        date: "Saturday, October 3, 2026 | 1:00pm - 4:00pm",
                        location: "Movement Hub, 570 14th St, Oakland",
                        description: "De-escalation and voter protection training to keep polling places safe."
                    },
                    {
                        title: "Monthly Resistance Meeting - East Bay",
                        date: "Tuesday, October 13, 2026 | 6:00pm - 7:00pm",
                        location: "Virtual / Movement Hub",
                        description: "Coordinating rapid-response poll monitoring and voter turn-out squads."
                    },
                    {
                        title: "Defend Democracy Art Build",
                        date: "Thursday, October 22, 2026 | 6:00pm - 8:00pm",
                        location: "Movement Hub, 570 14th St, Oakland",
                        description: "Screenprinting signs, banners, and street art for final GOTV weekend."
                    }
                ],
                links: [
                    { type: "website", label: "Events Calendar", url: "https://www.bayresistance.org/events" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bayresistance/" }
                ]
            },
            {
                name: "Faith in Action East Bay",
                city: "Oakland",
                sector: "Faith",
                events: [
                    {
                        title: "Community Ceasefire & Voter Action Walks",
                        date: "Ongoing Fridays | 6:00pm - 8:00pm",
                        location: "Various Faith Congregations, Oakland",
                        description: "Clergy-led peacemaking walks combined with voter registration and nonpartisan civic outreach."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://fiaeastbay.org/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/FIAEastBay/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/fiaeastbay/" }
                ]
            },
            {
                name: "Oakland Rising",
                city: "Oakland",
                sector: "Community / Electoral Alliance",
                events: [
                    {
                        title: "Electoral Justice Canvassing & Community Organizing",
                        date: "Ongoing Weekends throughout October",
                        location: "East & West Oakland Neighborhoods",
                        description: "Multilingual voter outreach targeting working-class communities of color."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://www.oaklandrising.org/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/oaklandrising/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/OaklandRising/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/oaklandrising" }
                ]
            },
            {
                name: "League of Women Voters of Berkeley, Albany, Emeryville (LWVBAE)",
                city: "Berkeley, Albany, & Emeryville",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Albany City Council and School Board Forum",
                        date: "Thursday, October 1, 2026 | 7:00pm - 9:00pm",
                        location: "Albany City Hall, 1000 San Pablo Ave, Albany",
                        description: "Nonpartisan candidate forum for Albany City Council and School Board races."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.lwvbae.org/calendar/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVBAE/" }
                ]
            }
        ]
    },
    {
        id: "contracosta",
        county: "Contra Costa County",
        cities: "Concord, Walnut Creek, Martinez, Richmond",
        organizations: [
            {
                name: "Indivisible Resisters Contra Costa (IRCC)",
                city: "Concord & Walnut Creek",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Saturday Voter Visibility Protest (Honk & Wave)",
                        date: "Saturday, October 3, 2026 | 11:00am - 1:00pm",
                        location: "Federal Immigration Court, 1855 Gateway Blvd, Concord",
                        description: "High-visibility rally and voter registration drive."
                    },
                    {
                        title: "Saturday Voter Visibility Rally",
                        date: "Saturday, October 10, 2026 | 11:00am - 1:00pm",
                        location: "Liberty Bell Plaza, Walnut Creek",
                        description: "Mobilizing voters and distributing local election guides."
                    },
                    {
                        title: 'NO KINGS - National Day of Action ("VOTE EARLY" Theme)',
                        date: "Saturday, October 17, 2026 | 10:00am - 2:00pm",
                        location: "Countywide Visibility Mobilization",
                        description: "Day of action emphasizing early voting and defending democratic institutions."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.indivisibleresisters.org/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/indivisibleresisterscoco/" }
                ]
            },
            {
                name: "League of Women Voters of Diablo Valley",
                city: "Countywide",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Get the Lowdown on 2026 California Propositions",
                        date: "Thursday, October 1, 2026 | 1:00pm - 2:00pm",
                        location: "Virtual / Zoom Webinar",
                        description: "In-depth nonpartisan breakdown of statewide ballot initiatives."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://my.lwv.org/california/diablo-valley/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVDiabloValley/" }
                ]
            },
            {
                name: "Contra Costa Labor Council (AFL-CIO)",
                city: "Martinez & Countywide",
                sector: "Labor",
                events: [
                    {
                        title: "Labor Canvass & Precinct Operations",
                        date: "Ongoing Field Schedule throughout October",
                        location: "Labor Council HQ, Martinez, CA",
                        description: "Member-to-member precinct walks and phone banks targeting working family households."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.cclabor.net/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/ContraCostaLaborCouncil/" }
                ]
            }
        ]
    },
    {
        id: "sanfrancisco",
        county: "San Francisco County",
        cities: "San Francisco",
        organizations: [
            {
                name: "League of Women Voters of San Francisco (LWVSF)",
                city: "San Francisco",
                sector: "Community / Civic",
                events: [
                    {
                        title: "District 10 Candidates Forum",
                        date: "Monday, October 5, 2026 | 6:00pm",
                        location: "Providence Baptist Church, 1601 McKinnon Ave, SF",
                        description: "Community candidate forum focusing on District 10 priorities."
                    },
                    {
                        title: "Training to Observe Government Meetings",
                        date: "Wednesday, October 7, 2026 | 12:00pm (Noon)",
                        location: "Virtual / Zoom",
                        description: "Training citizens on open government and election observation."
                    },
                    {
                        title: "Money in San Francisco Politics: Who's Spending Big?",
                        date: "Thursday, October 8, 2026 | 6:00pm",
                        location: "Internet Archive, 300 Funston Ave, SF",
                        description: "Panel discussion exposing campaign financing and independent expenditures."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://lwvsf.org/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvsf/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsf/" },
                    { type: "bluesky", label: "Bluesky", url: "https://bsky.app/profile/lwvsf.bsky.social" },
                    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/lwvsf/" }
                ]
            },
            {
                name: "Bay Resistance",
                city: "San Francisco",
                sector: "Community",
                events: [
                    {
                        title: "Monthly Resistance Meeting - SF",
                        date: "Thursday, October 8, 2026 | 6:00pm - 7:00pm",
                        location: "San Francisco Hub / Virtual",
                        description: "Organizing neighborhood GOTV and voter defense networks."
                    },
                    {
                        title: "Orientation for New Pod Members & Facilitators",
                        date: "Monday, October 19, 2026 | 6:30pm - 7:30pm",
                        location: "Virtual",
                        description: "Training organizers for poll watching and rapid response."
                    }
                ],
                links: [
                    { type: "website", label: "Events", url: "https://www.bayresistance.org/events" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bayresistance/" }
                ]
            },
            {
                name: "San Francisco Rising & SF Rising Action Fund",
                city: "San Francisco",
                sector: "Community / Electoral",
                events: [
                    {
                        title: "Grassroots GOTV Phone Banks & Canvassing",
                        date: "Daily Operations throughout October",
                        location: "SF Rising Office & Virtual",
                        description: "Multilingual outreach in Cantonese, Spanish, and English across SF working class neighborhoods."
                    }
                ],
                links: [
                    { type: "website", label: "Volunteer Portal", url: "https://www.sfrising.org/get-involved/#volunteer" },
                    { type: "website", label: "Action Fund", url: "https://www.sfrisingaction.org/connect/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/sfrising/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/sanfranciscorising/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/SFRising" }
                ]
            },
            {
                name: "Faith in Action Bay Area (San Francisco Chapter)",
                city: "San Francisco",
                sector: "Faith",
                events: [
                    {
                        title: "Faith & Democracy Voter Mobilization",
                        date: "Sundays throughout October",
                        location: "San Francisco Congregations",
                        description: "Souls to the Polls and voter education drives."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://www.faithinactionba.org/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/faithinactionbayarea/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/faithinactionba/" }
                ]
            },
            {
                name: "San Francisco Labor Council (AFL-CIO)",
                city: "San Francisco",
                sector: "Labor",
                events: [
                    {
                        title: "Labor Election Action Nights",
                        date: "Tuesdays & Thursdays in October | 5:00pm - 8:00pm",
                        location: "SF Labor Council HQ, 1188 Franklin St",
                        description: "Union phone banking and voter registration turn-out."
                    }
                ],
                links: [
                    { type: "website", label: "Website", url: "https://www.sflaborcouncil.org/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/sflaborcouncil/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/sflaborcouncil" }
                ]
            }
        ]
    },
    {
        id: "sanmateo",
        county: "San Mateo County",
        cities: "San Mateo, Burlingame, San Carlos, Redwood City, East Palo Alto, Menlo Park",
        organizations: [
            {
                name: "League of Women Voters of North & Central San Mateo County",
                city: "San Mateo & Burlingame",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Election Event with Thrive Alliance",
                        date: "Thursday, October 8, 2026 | 1:00pm - 2:30pm",
                        location: "Virtual / Zoom",
                        description: "Nonprofit sector roundtable on ballot measures and community voting access."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.lwvncsmc.org/about-us/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVNCSMC/" }
                ]
            },
            {
                name: "Faith in Action Bay Area (Regional HQ)",
                city: "San Carlos & Redwood City",
                sector: "Faith",
                events: [
                    {
                        title: '"Voting is Sacred" Campaign Canvasses',
                        date: "Saturdays & Sundays in October",
                        location: "Peninsula Faith Communities",
                        description: "Congregational voter registration and nonpartisan education across Peninsula communities."
                    }
                ],
                links: [
                    { type: "website", label: "Main Website", url: "https://www.faithinactionba.org/" },
                    { type: "website", label: "Voting Is Sacred", url: "https://picocalifornia.org/votingissacred/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/faithinactionbayarea/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/faithinactionba/" }
                ]
            },
            {
                name: "League of Women Voters of South San Mateo County",
                city: "East Palo Alto & Menlo Park",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Multilingual Voter Outreach & Guide Distribution",
                        date: "Saturdays in October | 10:00am - 1:00pm",
                        location: "East Palo Alto Community Farmers Market & Centers",
                        description: "Providing voter registration support in Spanish and Pacific Islander languages."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://my.lwv.org/california/south-san-mateo-county/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVSSMC/" }
                ]
            }
        ]
    },
    {
        id: "santaclara",
        county: "Santa Clara County",
        cities: "San Jose, Santa Clara, Los Gatos, Saratoga",
        organizations: [
            {
                name: "League of Women Voters of San Jose/Santa Clara & Valley",
                city: "San Jose & Santa Clara",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Town of Los Gatos Council Candidate Forum",
                        date: "Thursday, October 1, 2026 | 7:00pm - 8:30pm",
                        location: "Los Gatos Adult Recreation Center / Virtual",
                        description: "Nonpartisan candidate debate for town council."
                    },
                    {
                        title: "City of Saratoga Council Candidate Forum",
                        date: "Thursday, October 8, 2026 | 7:00pm - 8:30pm",
                        location: "Saratoga City Hall Council Chambers",
                        description: "Community candidate forum."
                    },
                    {
                        title: "Saratoga Union School District Candidate Forum",
                        date: "Tuesday, October 13, 2026 | 7:00pm - 8:30pm",
                        location: "Virtual",
                        description: "School board candidate forum."
                    },
                    {
                        title: "Los Gatos-Saratoga Union HSD Candidate Forum",
                        date: "Thursday, October 15, 2026 | 7:00pm - 8:30pm",
                        location: "Virtual",
                        description: "High school district candidate debate."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://my.lwv.org/california/santa-clara-county/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsjsc/" }
                ]
            },
            {
                name: "Working Partnerships USA",
                city: "San Jose",
                sector: "Labor / Community",
                events: [
                    {
                        title: "South Bay Workers' Canvass & Phone Banking",
                        date: "Saturdays & Sundays | 9:30am - 1:30pm",
                        location: "WPUSA HQ, 2102 Almaden Rd, San Jose",
                        description: "Mobilizing working-class residents around housing security and economic justice."
                    }
                ],
                links: [
                    { type: "website", label: "Volunteer Portal", url: "https://wpusa.org/volunteer/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/workingpartnershipsusa/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/wpusa" },
                    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/working-partnerships-usa/" }
                ]
            }
        ]
    },
    {
        id: "northbay",
        county: "North Bay Region",
        cities: "Solano, Napa, Sonoma, & Marin Counties (Santa Rosa, Vallejo, San Rafael, Novato)",
        organizations: [
            {
                name: "League of Women Voters of Marin County",
                city: "Marin County (San Rafael, Novato, Larkspur)",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Election 2026 Webinar: Rapid Response Communication",
                        date: "Thursday, October 1, 2026 | 1:00pm - 2:00pm",
                        location: "Virtual / Zoom",
                        description: "Webinar on countering disinformation and defending election integrity."
                    },
                    {
                        title: "Candidate Forum -- Larkspur City Council",
                        date: "Thursday, October 1, 2026 | 5:30pm - 7:30pm",
                        location: "Drake's Landing, Greenbrae",
                        description: "Live candidate forum."
                    },
                    {
                        title: "Pros & Cons Presentation - CA Ballot Measures",
                        date: "Thursday, October 1, 2026 | 7:00pm - 9:00pm",
                        location: "Tam Valley Community Center, Mill Valley",
                        description: "Neutral analysis of state propositions."
                    },
                    {
                        title: "October Member Meeting: CA State Measures Explained",
                        date: "Monday, October 5, 2026 | 11:30am - 1:00pm",
                        location: "San Rafael Community Center",
                        description: "In-depth briefing on key state ballot initiatives."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.marinlwv.org/league-calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVMarin/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvmarin/" }
                ]
            },
            {
                name: "League of Women Voters of Sonoma County",
                city: "Santa Rosa / Sonoma",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Municipal Election Community Info Meeting",
                        date: "Friday, October 9, 2026 | 10:30am - 12:00pm",
                        location: "Santa Rosa City Hall / Hosted by Los Cien & City of Santa Rosa",
                        description: "Discussion on Measure L and Santa Rosa City Council Candidates."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.lwvsonoma.org/content.aspx?page_id=4001&club_id=720180" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/lwvsonoma/" }
                ]
            },
            {
                name: "North Bay Organizing Project (NBOP)",
                city: "Santa Rosa / Sonoma",
                sector: "Faith / Labor / Community",
                events: [
                    {
                        title: "Multiracial Democratic Coalition Canvassing",
                        date: "Saturdays throughout October | 10:00am - 2:00pm",
                        location: "NBOP Office, Santa Rosa",
                        description: "Bilingual community canvasses focusing on tenant rights, environmental justice, and voting access."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.northbayop.org/calendar" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/northbayop/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/NorthBayOrganizingProject/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/NorthBayOP" },
                    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/north-bay-organizing-project/" }
                ]
            },
            {
                name: "Napa-Solano Central Labor Council (AFL-CIO)",
                city: "Vallejo, Benicia, Fairfield, Napa",
                sector: "Labor",
                events: [
                    {
                        title: "General Election Field Schedule & Precinct Walks",
                        date: "Saturdays & Sundays in October",
                        location: "Labor Headquarters, Vallejo / Benicia",
                        description: "Union member mobilization and door knocking."
                    }
                ],
                links: [
                    { type: "website", label: "Field Schedule", url: "https://napasolanoclc.org/2026-general-election-field-schedule/" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/napasolanoclc/" },
                    { type: "twitter", label: "X/Twitter", url: "https://twitter.com/NapaSolanoCLC" },
                    { type: "youtube", label: "YouTube", url: "https://www.youtube.com" }
                ]
            },
            {
                name: "League of Women Voters of Solano County",
                city: "Fairfield & Vallejo",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Fall Election Workshops & Candidate Debates",
                        date: "Mid-October Schedule",
                        location: "Fairfield Civic Center Library",
                        description: "Voter registration workshops and candidate forums."
                    }
                ],
                links: [
                    { type: "website", label: "Events", url: "https://my.lwv.org/california/solano-county/upcoming-fall-events" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVSolano/" }
                ]
            },
            {
                name: "League of Women Voters of Napa County",
                city: "Napa County",
                sector: "Community / Civic",
                events: [
                    {
                        title: "Voter Registration Drives & Community Education",
                        date: "Ongoing Market Days in October",
                        location: "Napa Farmers Market & Public Libraries",
                        description: "Registering young and first-time voters."
                    }
                ],
                links: [
                    { type: "website", label: "Calendar", url: "https://www.lwvnapa.org/calendar" },
                    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/LWVNapa/" },
                    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/lwvnapacounty/" }
                ]
            }
        ]
    }
];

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

    // --- COMMUNITY & CIVIC PARTNERS ---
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

    // Update Hash URL
    if (updateHash) {
        window.location.hash = tabId;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Global Region Selector
window.selectRegion = function(regionKey) {
    state.selectedRegion = regionKey;
    const regionData = caRegionsInfo[regionKey];

    const norcalPath = document.getElementById('map-path-norcal');
    const socalPath = document.getElementById('map-path-socal');
    const norcalBtn = document.getElementById('btn-region-norcal');
    const socalBtn = document.getElementById('btn-region-socal');

    if (norcalPath && socalPath) {
        if (regionKey === 'norcal') {
            norcalPath.classList.add('active-region');
            socalPath.classList.remove('active-region');
        } else {
            socalPath.classList.add('active-region');
            norcalPath.classList.remove('active-region');
        }
    }

    if (norcalBtn && socalBtn) {
        if (regionKey === 'norcal') {
            norcalBtn.className = "px-5 py-2.5 font-condensed font-bold uppercase text-base rounded-lg bg-ppc-yellow text-black border-2 border-black shadow-md transition-all";
            socalBtn.className = "px-5 py-2.5 font-condensed font-bold uppercase text-base rounded-lg bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200 transition-all";
        } else {
            socalBtn.className = "px-5 py-2.5 font-condensed font-bold uppercase text-base rounded-lg bg-ppc-yellow text-black border-2 border-black shadow-md transition-all";
            norcalBtn.className = "px-5 py-2.5 font-condensed font-bold uppercase text-base rounded-lg bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200 transition-all";
        }
    }

    // Update Region Card Text
    const titleEl = document.getElementById('region-title');
    const taglineEl = document.getElementById('region-tagline');
    const descEl = document.getElementById('region-description');
    const statsContainer = document.getElementById('region-stats-container');

    if (titleEl) titleEl.textContent = regionData.title;
    if (taglineEl) taglineEl.textContent = regionData.tagline;
    if (descEl) descEl.textContent = regionData.description;

    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="bg-gray-50 p-4 rounded-lg border-l-4 border-black">
                <span class="text-xs text-gray-500 font-bold uppercase block">Counties Covered</span>
                <span class="text-2xl font-black text-black">${regionData.countiesCount} Counties</span>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg border-l-4 border-ppc-yellow">
                <span class="text-xs text-gray-500 font-bold uppercase block">Grassroots Organizers</span>
                <span class="text-2xl font-black text-black">${regionData.stats.organizers}</span>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg border-l-4 border-ppc-red md:col-span-2">
                <span class="text-xs text-gray-500 font-bold uppercase block">Key Priorities</span>
                <span class="text-sm font-bold text-gray-800">${regionData.stats.keyPriorities}</span>
            </div>
            <div class="bg-black text-white p-4 rounded-lg md:col-span-2 flex items-center justify-between">
                <div>
                    <span class="text-xs text-ppc-yellow font-bold uppercase block">Organizing Hubs</span>
                    <span class="text-sm font-medium">${regionData.activeHubs.join(' • ')}</span>
                </div>
                <button onclick="window.switchTab('gotv')" class="bg-ppc-yellow text-black hover:bg-yellow-400 font-bold px-3 py-1.5 rounded text-xs uppercase transition-colors whitespace-nowrap ml-2">
                    View Events <i class="fas fa-arrow-right ml-1"></i>
                </button>
            </div>
        `;
    }
};

// Global Accordion Toggle
window.toggleAccordion = function(headerEl) {
    const item = headerEl.parentElement;
    if (item) {
        item.classList.toggle('active');
    }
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
    renderCriticalDates();
    renderRegionalEvents();
    renderPartnerDirectory();
    initCaliforniaMap();
    initModals();
    handleInitialRoute();
});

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
        });
    }

    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash && ['home', 'gotv', 'directory', 'about', 'learn', 'action', 'press', 'reconstruction', 'donate'].includes(hash)) {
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
}

function handleInitialRoute() {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['home', 'gotv', 'directory', 'about', 'learn', 'action', 'press', 'reconstruction', 'donate'].includes(hash)) {
        window.switchTab(hash, false);
    } else {
        window.switchTab('home', false);
    }
}

function initCaliforniaMap() {
    const norcalPath = document.getElementById('map-path-norcal');
    const socalPath = document.getElementById('map-path-socal');
    const norcalBtn = document.getElementById('btn-region-norcal');
    const socalBtn = document.getElementById('btn-region-socal');

    if (norcalPath && socalPath) {
        norcalPath.addEventListener('click', () => window.selectRegion('norcal'));
        socalPath.addEventListener('click', () => window.selectRegion('socal'));
    }

    if (norcalBtn && socalBtn) {
        norcalBtn.addEventListener('click', () => window.selectRegion('norcal'));
        socalBtn.addEventListener('click', () => window.selectRegion('socal'));
    }

    window.selectRegion('norcal');
}

function renderCriticalDates() {
    const container = document.getElementById('critical-dates-container');
    if (!container) return;

    container.innerHTML = criticalDates.map(item => `
        <div class="bg-white rounded-xl border-3 border-black p-5 shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            <div>
                <div class="inline-block px-3 py-1 rounded font-bold text-xs font-condensed tracking-wider mb-3 ${item.badgeColor}">
                    ${item.date}
                </div>
                <h4 class="text-lg font-bold text-black uppercase mb-2">${item.title}</h4>
                <p class="text-sm text-gray-700 leading-relaxed font-normal">${item.description}</p>
            </div>
        </div>
    `).join('');
}

function renderRegionalEvents() {
    const container = document.getElementById('events-accordion-container');
    const searchInput = document.getElementById('events-search-input');
    if (!container) return;

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.eventsSearchQuery = e.target.value.toLowerCase().trim();
            filterAndRenderEvents();
        });
    }

    filterAndRenderEvents();
}

function filterAndRenderEvents() {
    const container = document.getElementById('events-accordion-container');
    if (!container) return;

    const query = state.eventsSearchQuery;

    const filteredData = regionalEventsData.map(countyItem => {
        const matchingOrgs = countyItem.organizations.filter(org => {
            const matchesOrg = org.name.toLowerCase().includes(query) ||
                               org.city.toLowerCase().includes(query) ||
                               org.sector.toLowerCase().includes(query);
            const matchesEvent = org.events.some(ev => 
                ev.title.toLowerCase().includes(query) || 
                (ev.description && ev.description.toLowerCase().includes(query)) ||
                (ev.location && ev.location.toLowerCase().includes(query))
            );
            return matchesOrg || matchesEvent;
        });

        return {
            ...countyItem,
            organizations: matchingOrgs
        };
    }).filter(countyItem => countyItem.organizations.length > 0);

    if (filteredData.length === 0) {
        container.innerHTML = `
            <div class="bg-yellow-50 border-2 border-black p-8 rounded-xl text-center">
                <i class="fas fa-search-location text-4xl text-gray-400 mb-3"></i>
                <h3 class="text-xl font-bold uppercase text-black">No events match "${query}"</h3>
                <p class="text-gray-600 text-sm mt-1">Try searching for a different city, county, or organization name.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredData.map((countyItem, index) => {
        const isDefaultOpen = index === 0 || query.length > 0;
        return `
            <div class="accordion-item bg-white rounded-xl border-3 border-black shadow-[4px_4px_0px_#000000] overflow-hidden ${isDefaultOpen ? 'active' : ''}">
                <div class="accordion-header bg-ppc-yellow px-6 py-4 flex items-center justify-between border-b-2 border-black cursor-pointer" onclick="window.toggleAccordion(this)">
                    <div>
                        <span class="bg-black text-white px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider mr-2">County Hub</span>
                        <h3 class="text-xl font-black text-black inline uppercase tracking-tight">${countyItem.county}</h3>
                        <p class="text-xs font-bold text-gray-800 mt-0.5">${countyItem.cities}</p>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center accordion-icon transition-transform">
                        <i class="fas fa-chevron-down"></i>
                    </div>
                </div>

                <div class="accordion-body px-6 py-4">
                    <div class="space-y-6 divide-y divide-gray-200">
                        ${countyItem.organizations.map(org => `
                            <div class="pt-4 first:pt-0">
                                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                                    <div>
                                        <h4 class="text-lg font-bold text-black uppercase flex items-center gap-2">
                                            <i class="fas fa-building text-ppc-red"></i> ${org.name}
                                        </h4>
                                        <span class="text-xs font-bold text-gray-600 uppercase">
                                            <i class="fas fa-map-marker-alt text-gray-400 mr-1"></i> ${org.city} &bull; <span class="bg-gray-200 px-1.5 py-0.5 rounded">${org.sector}</span>
                                        </span>
                                    </div>
                                    <div class="flex flex-wrap gap-2">
                                        ${org.links.map(link => `
                                            <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
                                               class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase rounded bg-gray-100 text-black border border-black hover:bg-ppc-yellow transition-colors">
                                                ${getSocialIcon(link.type)} ${link.label}
                                            </a>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                    ${org.events.map(ev => `
                                        <div class="bg-gray-50 border border-gray-300 rounded-lg p-3 border-l-4 border-l-ppc-red">
                                            <h5 class="font-bold text-black text-sm uppercase mb-1">${ev.title}</h5>
                                            <div class="text-xs text-gray-700 space-y-1">
                                                <p><i class="far fa-calendar-alt text-ppc-red mr-1"></i> <strong>${ev.date}</strong></p>
                                                ${ev.location ? `<p><i class="fas fa-map-pin text-gray-500 mr-1"></i> ${ev.location}</p>` : ''}
                                                ${ev.description ? `<p class="mt-1 text-gray-600 italic">${ev.description}</p>` : ''}
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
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

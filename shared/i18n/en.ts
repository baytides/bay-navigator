/**
 * English (source) translations for Bay Navigator
 * This is the source of truth - edit this file to update translations
 */

import type { TranslationData, ProgramTranslations } from './types';

export const ui: TranslationData = {
  common: {
    siteName: 'Bay Navigator',
    siteTagline: 'Your guide to local savings & benefits',
    search: 'Search',
    searchPlaceholder: 'Search programs...',
    loading: 'Loading...',
    error: 'Error',
    close: 'Close',
    learnMore: 'Learn more',
    viewAll: 'View all',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    save: 'Save',
    cancel: 'Cancel',
    apply: 'Apply',
    clear: 'Clear',
    clearFilters: 'Clear filters',
    filter: 'Show filters',
    sort: 'Sort',
    share: 'Share',
    print: 'Print',
    download: 'Download',
  },
  nav: {
    home: 'Home',
    directory: 'Directory',
    map: 'Map',
    transit: 'Transit',
    sports: 'Sports',
    eligibility: 'Eligibility',
    about: 'About',
    favorites: 'Favorites',
    myFavorites: 'My Favorites',
    settings: 'Settings',
    accessibility: 'Accessibility',
    privacy: 'Privacy',
    privacyPolicy: 'Privacy Policy',
    terms: 'Terms',
    termsOfService: 'Terms of Service',
    eligibilityGuides: 'Eligibility Guides',
    downloadApp: 'Download App',
    partnerships: 'Partnerships',
    glossary: 'Glossary',
    credits: 'Credits',
    sustainability: 'Sustainability',
    developers: 'Developers',
  },
  search: {
    smartSearch: 'Smart search',
    smartSearchTooltip:
      'Smart Search uses AI to understand your question and find relevant programs. Turn it off for simple keyword matching.',
    noResults: 'No programs found matching your search.',
    browseAll: 'Browse All Programs',
    trySearching: 'Popular searches:',
    orAskQuestion: 'Or ask a question:',
    resultsCount: '{count} program{s} found',
    aiPowered: 'AI-powered',
  },
  fallback: {
    cantFind: "Can't find what you need? Try these resources:",
    call211: 'Call 2-1-1',
    call211Desc: 'Free referrals to local services 24/7',
    legalAid: 'Bay Area Legal Aid',
    legalAidDesc: 'Free legal help: 1-800-551-5554',
    calfresh: 'GetCalFresh.org',
    calfreshDesc: 'Apply for food assistance online',
    benefitsCal: 'BenefitsCal',
    benefitsCalDesc: 'Apply for CA benefits (CalFresh, Medi-Cal)',
  },
  home: {
    heroTitle: 'Find programs, services, and resources in the San Francisco Bay Area',
    heroSubtitle:
      'Discover free and low-cost resources for food, housing, healthcare, utilities, and more.',
    programsFound: 'programs found',
    clearSearch: 'Clear search',
    viewAllDirectory: 'View all programs in directory →',
    browseByCategory: 'Browse by Category',
    selectCategory: 'Select a category to find programs and services',
  },
  about: {
    title: 'About Bay Navigator',
    subtitle: 'A community resource connecting Bay Area residents with free and low-cost programs',
    inPlainEnglish: 'In Plain English',
    summary:
      "This website lists free and discounted programs in the Bay Area. It's made by Bay Tides, a nonprofit that protects the San Francisco Bay. We don't charge anything, we don't sell your information, and we don't get paid for any listings.",
    stats: {
      programsListed: 'Programs Listed',
      bayAreaCounties: 'Bay Area Counties',
      verified: 'Verified',
      costToUse: 'Cost to Use',
    },
    whyWeBuiltThis: 'Why We Built This',
    whyWeBuiltThisDesc:
      'Cost often determines choices. When sustainable options are more expensive, people pick what they can afford. The programs listed here help close that gap.',
    whoThisIsFor: 'Who This Is For',
    whoThisIsForDesc:
      'Anyone in the Bay Area who wants to save money. Low-income households, seniors, veterans, students, people with disabilities, families—there are programs for everyone.',
    environmentalCase: 'The Environmental Case',
    environmentalCaseDesc: 'Many of these programs have environmental benefits:',
    envBenefitTransit: '<strong>Transit discounts</strong> reduce car trips',
    envBenefitLibraries: '<strong>Libraries</strong> mean less manufactured waste',
    envBenefitFood: '<strong>Food assistance</strong> reduces food waste',
    envBenefitUtility: '<strong>Utility programs</strong> improve efficiency',
    envBenefitParks: '<strong>Free park access</strong> connects people to nature',
    ourPrinciples: 'Our Principles',
    principlePrivacy: 'Privacy-first',
    principlePrivacyDesc: 'No tracking, no cookies, no personal data collection. Works offline.',
    principleNoPaidListings: 'No paid listings',
    principleNoPaidListingsDesc: 'We never take money for placement or inclusion.',
    principleAccessible: 'Accessible',
    principleAccessibleDesc:
      'WCAG 2.2 Level AAA compliant. <a href="/accessibility" class="text-primary-700 dark:text-primary-300 hover:underline">Learn more</a>',
    principleCommunity: 'Community maintained',
    principleCommunityDesc: 'Updated regularly. Corrections welcome.',
    principleDisasterReady: 'Disaster-ready',
    principleDisasterReadyDesc:
      'After your first visit, all data is cached offline for emergencies.',
    principleOpenSource: 'Open source',
    principleOpenSourceDesc:
      '<a href="https://github.com/baytides/baynavigator" class="text-primary-700 dark:text-primary-300 hover:underline font-medium">View on GitHub</a>',
    howWereDifferent: "How We're Different",
    howWereDifferentDesc:
      'Compare to other directories like <a href="https://211bayarea.org" class="text-primary-700 dark:text-primary-300 hover:underline font-medium">211 Bay Area</a>',
    diffZeroBurden: 'Zero burden on agencies',
    diffZeroBurdenDesc:
      "We pull from existing government open data APIs. Organizations don't need to apply or submit forms.",
    diffFederalBenefits: 'Federal benefits included',
    diffFederalBenefitsDesc: "We integrate USA.gov's Benefit Finder data for nationwide programs.",
    diffAiSearch: 'AI-powered search',
    diffAiSearchDesc:
      'Natural language queries like "I\'m a 68-year-old senior who needs help with bills" work seamlessly.',
    diffOfflineFirst: 'Offline-first',
    diffOfflineFirstDesc:
      'Works without internet once installed—critical during emergencies when networks are down.',
    dataProblem: 'The Problem with Social Services Data',
    aboutBayTides: 'About Bay Tides',
    aboutBayTidesDesc:
      "Bay Tides is a 501(c)(3) nonprofit founded in 2023 in Redwood City, California. We work to protect the Bay Area's shoreline through education, advocacy, and hands-on conservation.",
    getInvolved: 'Get Involved',
    getInvolvedDesc: 'Want to help? Report errors, suggest programs, or support our work.',
    reportIssue: 'Report Issue',
    donate: 'Donate',
    volunteer: 'Volunteer',
    backToAllPrograms: 'Back to All Programs',
  },
  directory: {
    title: 'Find programs',
    browseAll: 'Browse all',
    programsAvailable: 'free and low-cost programs across the nine Bay Area counties.',
    category: 'Category',
    authenticatedOnly: 'Official sources only',
    filterByGroup: 'Who it is for',
    noMatchingPrograms: 'No programs match these filters',
    tryAdjusting: 'Remove a filter, choose a different county, or search for a broader need.',
    clearAllFilters: 'Clear all filters',
    verifyNotice: 'Programs change. Confirm details with the program before you apply.',
    reportOutdated: 'Report outdated information',
  },
  categories: {
    all: 'All categories',
    food: 'Food',
    health: 'Health',
    housing: 'Housing',
    utilities: 'Utilities',
    transportation: 'Transportation',
    education: 'Education',
    legal: 'Legal',
    finance: 'Finance',
    technology: 'Technology',
    recreation: 'Recreation',
    community: 'Community',
  },
  groups: {
    seniors: 'Seniors',
    veterans: 'Veterans',
    families: 'Families',
    youth: 'Youth',
    disabled: 'People with Disabilities',
    lowIncome: 'Low-Income',
    students: 'Students',
    immigrants: 'Immigrants',
    lgbtq: 'LGBTQ+',
  },
  program: {
    eligibility: 'Eligibility',
    howToApply: 'How to Apply',
    whatTheyOffer: 'What they offer',
    howToGetIt: 'How to get it',
    website: 'Website',
    phone: 'Phone',
    address: 'Address',
    hours: 'Hours',
    verified: 'Verified',
    lastUpdated: 'Last updated',
    directions: 'Get directions',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    needsReview: 'Needs review',
    dataOutdated: 'Data may be outdated:',
    learnMore: 'Learn More',
    visitWebsite: 'Visit website',
    verifiedBy: 'Verified by {source}',
    verifiedDaysAgo: 'Verified {days} days ago',
    verifiedMonthsAgo: 'Last verified {months} months ago',
    verifiedStale: 'Last verified {months} months ago - may need updating',
    verificationUnknown: 'Verification date unknown',
  },
  favorites: {
    title: 'My Favorites',
    savedCount: '{count} of 50 saved programs',
    print: 'Print',
    exportCsv: 'Export CSV',
    clearAll: 'Clear All',
    noFavorites: 'No favorites yet',
    noFavoritesDesc:
      "Save programs you're interested in by clicking the heart icon on any program card.",
    browseDirectory: 'Browse Directory',
    privacyFirst: 'Privacy First',
    privacyNotice:
      "Your favorites are stored only on this device in your browser's local storage. We never send this data to any server.",
    exportedSuccess: 'Favorites exported to CSV',
    removedFromFavorites: 'Removed from favorites',
    clearedAll: 'All favorites cleared',
    confirmClearAll: 'Are you sure you want to remove all favorites? This cannot be undone.',
  },
  download: {
    title: 'Download Bay Navigator',
    openSource: 'Open Source',
    directDownload: 'Direct download for Android devices. No Google Play required.',
    downloadApk: 'Download APK',
    installInstructions: 'Installation Instructions',
    installStep1: 'Download the APK file to your Android device',
    installStep2: 'Open the file (you may need to allow installation from unknown sources)',
    installStep3: 'Follow the on-screen prompts to install',
    otherOptions: 'Other Options',
    comingSoon: 'Coming soon',
    whyOpenSource: 'Why Open Source?',
    noTracking:
      '<strong>No tracking</strong> - The FOSS version has no analytics or crash reporting',
    transparent: '<strong>Transparent</strong> - View the source code and verify what the app does',
    noGoogleServices:
      '<strong>No Google services</strong> - Works without Google Play Services installed',
    communityMaintained:
      '<strong>Community maintained</strong> - Anyone can contribute improvements',
    viewAllReleases: 'View all releases on GitHub',
    backToHome: 'Back to Home',
  },
  safety: {
    quickExit: 'Quick Exit',
    quickExitTooltip: 'Press ESC or click to quickly leave this site',
    needHelp: 'Need immediate help?',
    call911: 'Call 911',
    call988: 'Call/Text 988',
    chatOnline: 'Chat Online',
    youreNotAlone: "You're not alone.",
    crisisSupport: 'Free, confidential 24/7 support. Veterans press 1, Spanish press 2.',
  },
  accessibility: {
    skipToContent: 'Skip to main content',
    skipToNav: 'Skip to navigation',
    textSize: 'Text Size',
    contrast: 'Contrast',
    colorblindMode: 'Colorblind Mode',
    reducedMotion: 'Reduced Motion',
  },
  accessibilityPage: {
    title: 'Accessibility Statement',
    subtitle:
      'Bay Navigator is committed to ensuring digital accessibility for people of all abilities. We continuously improve the user experience for everyone.',
    dashboard: 'Accessibility Dashboard',
    ourCommitment: 'Our Commitment',
    features: 'Accessibility Features',
    visualAccessibility: 'Visual Accessibility',
    motorAccessibility: 'Motor Accessibility',
    screenReaderSupport: 'Screen Reader Support',
    cognitiveAccessibility: 'Cognitive Accessibility',
    technicalStandards: 'Technical Standards',
    testingValidation: 'Testing & Validation',
    knownLimitations: 'Known Limitations',
    assistiveTech: 'Assistive Technology Compatibility',
    learnMore: 'Learn More',
    feedback: 'Accessibility Feedback',
    feedbackDesc:
      'We welcome your feedback on the accessibility of Bay Navigator. If you encounter any barriers or have suggestions for improvement, please let us know.',
  },
  offline: {
    youreOffline: "You're offline",
    offlineMessage: 'Some features may be limited. Connect to the internet for full functionality.',
    smartSearchDisabled: 'Connect to the internet to use smart search.',
  },
  print: {
    scanQR: 'Scan to view this page online or share with others',
  },
  footer: {
    madeWith: 'Made with',
    forBayArea: 'for the Bay Area',
    dataFrom: 'Data from 511.org, Caltrans & Azure Maps',
    copyright: '© 2026 Bay Tides. Open source under MIT license.',
    madeIn: 'Made with 💚 in the San Francisco Bay Area',
    description:
      'A community resource by Bay Tides. Connecting Bay Area residents with free and low-cost programs for food, housing, healthcare, utilities, and more.',
    resources: 'Resources',
    legalAndMore: 'Legal & More',
  },
  developers: {
    title: 'Open Data API',
    subtitle: 'Free, open access to Bay Area community resource data. No API key required.',
    stats: {
      programs: 'Programs',
      categories: 'Categories',
      counties: 'Counties',
      forever: 'Forever',
    },
    openByDesign: 'Open by Design',
    openByDesignDesc:
      'Bay Navigator is an open source project. Our API is freely accessible without registration or API keys. We believe community resource data should be available to everyone building tools to help their communities.',
    baseUrl: 'Base URL',
    endpoints: 'Endpoints',
    programsDesc:
      'All programs with full details including descriptions, contact info, and eligibility.',
    singleProgramDesc: 'Single program by ID. Returns 404 if not found.',
    categoriesDesc: 'Program categories (Food, Health, Transportation, etc.) with program counts.',
    groupsDesc:
      'Eligibility groups (Seniors, Veterans, Income-Eligible, etc.) with program counts.',
    areasDesc:
      'Geographic areas (9 Bay Area counties plus Statewide/Nationwide) with program counts.',
    metadataDesc:
      'API version, last update timestamp, and total program count. Useful for cache invalidation.',
    viewSchema: 'View response schema',
    example: 'Example:',
    quickStart: 'Quick Start',
    dataFreshness: 'Data Freshness',
    freshnessDaily: 'Data is regenerated on every deployment (typically daily)',
    freshnessMetadata: 'Check /api/metadata.json for the generatedAt timestamp',
    freshnessLastUpdated: 'Each program has a lastUpdated field showing when it was last verified',
    freshnessCdn: 'Responses are cached at the CDN layer (Cloudflare) for fast global access',
    corsRateLimits: 'CORS & Rate Limits',
    corsEnabled:
      '<strong>CORS enabled</strong> - Call from any origin (browser, mobile app, server)',
    noRateLimits: '<strong>No rate limits</strong> - Static JSON files, but please be reasonable',
    noAuth: '<strong>No authentication</strong> - No API keys or tokens needed',
    stayUpdated: 'Stay Updated',
    stayUpdatedDesc: 'Want to be notified about API changes, new fields, or breaking changes?',
    watchReleases: 'Watch Releases on GitHub',
    viewSource: 'View Source Code',
    contributing: 'Contributing',
    contributingDesc:
      'Bay Navigator is open source and community-driven. We welcome contributions:',
    contributeAddPrograms: 'Add new programs to the database',
    contributeUpdateInfo: 'Update outdated program information',
    contributeReportBugs: 'Report bugs or suggest features',
    contributeImprove: 'Improve the website or mobile apps',
    readContributingGuide: 'Read the contributing guide',
    license: 'Data and code licensed under AGPL-3.0',
  },
};

export const programs: ProgramTranslations = {
  '211-bay-area': {
    name: '2-1-1 Bay Area',
    description:
      '2-1-1 Bay Area, a program of United Way Bay Area, is a free, confidential helpline connecting residents to essential community services 24 hours a day, 7 days a week, in multiple languages.',
    what_they_offer:
      '- Free 24/7 helpline (call or text 2-1-1)\n- Referrals to food assistance programs\n- Housing and shelter resources\n- Legal help connections\n- Health care navigation\n- Utility assistance referrals',
    how_to_get_it:
      '1. Call or text 2-1-1 from any phone\n2. Speak with a trained specialist\n3. Describe your needs\n4. Receive personalized referrals\n5. Follow up on the resources provided',
    timeframe: 'Ongoing',
    link_text: 'Call 2-1-1',
  },
  'czi-community-space': {
    name: 'CZI Community Space',
    description:
      'The Chan Zuckerberg Community Space in downtown Redwood City provides free meeting and event space for nonprofits serving San Mateo County, plus Redwood City and San Mateo County government agencies.',
    what_they_offer:
      '- Free event space (The Grove) for up to 200 people\n- Two conference rooms (up to 20 and 12 people)\n- Free WiFi, microphones, screens, and videoconferencing tools\n- Multiple event layouts (theater, banquet, mix and mingle)\n- Weekday day and evening events\n- Members can book up to one year in advance',
    how_to_get_it:
      '1. Be a Bay Area nonprofit that serves San Mateo County, or a Redwood City/San Mateo County government agency\n2. Contact CZI through the Community Space website about membership\n3. Once a member, check room availability on the online calendar\n4. Submit a meeting request (up to one year in advance)\n5. Follow the Community Space guidelines for your event',
    timeframe: 'Ongoing (Mon-Fri: day events 9am-5pm, evening events 12-8pm)',
    link_text: 'Apply for Access',
  },
  'dolly-parton-library': {
    name: 'Dolly Parton Imagination Library',
    description:
      "Dolly Parton's Imagination Library sends a free, high-quality book every month to registered children from birth to age five, regardless of family income. The Imagination Library of California is expanding county by county with State of California matching funds (42 counties as of March 2026).",
    what_they_offer:
      '- Free book mailed monthly\n- For children birth to age 5\n- High-quality, age-appropriate books\n- English or bilingual English/Spanish books\n- Build library of up to 60 books\n- Delivered directly to your home',
    how_to_get_it:
      "1. Visit the Imagination Library of California page\n2. Check availability for your address and register (takes under 5 minutes)\n3. Enter your child's information and mailing address\n4. Register each eligible child separately\n5. First book arrives within 8-12 weeks\n6. Books continue monthly until age 5",
    timeframe: 'Ongoing (monthly until age 5)',
    link_text: 'Enroll',
  },
  'generation-thrive-spaces': {
    name: 'Generation Thrive',
    description:
      "Generation Thrive, from the Warriors Community Foundation and Kaiser Permanente, provides free meeting and coworking space to registered Bay Area nonprofits at two sites: downtown Oakland (1011 Broadway, in the Oakland Marriott City Center) and San Francisco (1725 3rd St, in Chase Center's Thrive City).",
    what_they_offer:
      '- Free conference rooms for up to 40 guests\n- Single-day coworking reservations (up to 5 people, once a week)\n- Free high-speed WiFi and hybrid meeting setup\n- Outside food and drinks allowed (no alcohol)\n- Non-grantees can book conference rooms once a month (up to 2 days)\n- Priority for Warriors Community Foundation and select Kaiser grantees',
    how_to_get_it:
      '1. Must be a registered Bay Area 501(c)(3) nonprofit\n2. Submit a space request on the Generation Thrive website (one request per day of use)\n3. Describe your organization and meeting needs\n4. A tour may be required for larger or complex events\n5. Wait for approval and confirmation\n6. Share your guest list before the event; all guests check in on arrival',
    timeframe: 'Ongoing (Mon-Fri, 9am-5pm)',
    link_text: 'Request Meeting Space',
  },
  'google-community-space': {
    name: 'Google Community Space',
    description:
      'Google Community Space offers free event space in San Francisco to member Bay Area nonprofits and local city and county government departments. The space is temporarily closed to prepare for a move to a new home, and new bookings are paused.',
    what_they_offer:
      '- Free event space: Main Room for up to 48 people plus a 12-person workshop room\n- Screens, handheld and lapel microphones included\n- Free membership for approved organizations\n- Google-hosted programming for members (when available)\n- One event per business quarter\n- No kitchen on site (catering allowed)',
    how_to_get_it:
      '1. Must be a registered 501(c)(3) in good standing or a local city/county government department in the 9 Bay Area counties\n2. Apply for membership on the Google Community Space website (nonprofits are verified through Benevity)\n3. Once accepted, log in to the Member Portal to request a date\n4. Book up to 90 days in advance, Monday-Friday 9am-5pm\n5. Upload a certificate of insurance (COI) and submit a guest list for each event\n6. Schedule space (max once per quarter)',
    timeframe: 'Temporarily closed for relocation; new bookings are paused',
    link_text: 'Apply for Access',
  },
  'ohana-floor-salesforce': {
    name: 'Salesforce Ohana Floor',
    description:
      "Salesforce opens its 61st-floor 'Ohana Floor at Salesforce Tower, with 360-degree Bay Area views, to nonprofits and charitable organizations for fundraisers, receptions, and special events. The space is provided at no charge, but event costs such as catering, security, and A/V are paid by the host.",
    what_they_offer:
      '- Event space on the 61st floor at no charge\n- Capacity up to 250 guests\n- 360-degree views of the Bay Area\n- Existing furniture included\n- On-site Salesforce event team to help plan\n- Available once every 12 months per organization',
    how_to_get_it:
      '1. Must be a nonprofit or charitable foundation focused on humanitarian/social causes, public education, or the environment\n2. Submit an event request on the Salesforce Tower San Francisco page\n3. Events are booked up to six months out; expect a reply in 7-10 business days\n4. Events are held on weeknight evenings, based on availability\n5. Budget for costs like building security, catering, bar, A/V, and printing (preferred vendors required)\n6. Event is confirmed once the booking agreement is signed by both parties',
    timeframe: 'Weeknight evenings (5:30-8pm), booked up to 6 months out',
    link_text: 'Request for an Event',
  },
  'season-of-sharing': {
    name: 'Season of Sharing Fund',
    description:
      'The Season of Sharing Fund provides short-term emergency financial help to Bay Area households facing an unexpected crisis, to keep them housed and prevent homelessness. Help is available in all nine Bay Area counties through local coordinating agencies.',
    what_they_offer:
      "- Help with rent or mortgage payments\n- Move-in costs (first and last month's deposit)\n- Utility payment assistance\n- Prevents eviction and homelessness\n- Short-term, one-time financial support\n- Payments made directly to landlord or utility company",
    how_to_get_it:
      '1. Must live in one of the nine Bay Area counties and be 18 or older\n2. Must be facing an emergency or unexpected event that threatens housing stability\n3. Find your county\'s coordinating agency on the Season of Sharing "Get Help" page\n4. Contact that agency to apply\n5. Funds are paid directly to your landlord or service provider\n6. For food help, contact your county food bank',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sobrato-conference-space': {
    name: 'Sobrato Nonprofit Centers Conference Space',
    description:
      'Sobrato Philanthropies provides free meeting and conference space to qualified Bay Area nonprofits at its Sobrato Centers for Nonprofits in Redwood Shores (Redwood City), San Jose, and Milpitas.',
    what_they_offer:
      '- Free meeting and conference rooms\n- Spaces for 3 to 200 people\n- Audio/visual equipment included\n- Hospitality and registration areas\n- Free on-site parking; food and drinks allowed\n- Locations in Redwood Shores, San Jose, and Milpitas',
    how_to_get_it:
      '1. Must be a qualified Bay Area nonprofit\n2. Apply through Sobrato website\n3. Select preferred location and date\n4. Describe meeting or event needs\n5. Wait for confirmation\n6. Follow facility guidelines',
    timeframe: 'Ongoing (public hours vary by center)',
    link_text: 'Apply for Access',
  },
  'tides-converge': {
    name: 'Tides Converge',
    description:
      'Tides Converge is a shared nonprofit campus in the Presidio, home to about 75 nonprofits and social enterprises, offering meeting and event room rentals, coworking, and stable, affordable office leases.',
    what_they_offer:
      '- Meeting and event room rentals (fee-based)\n- Coworking program (competitive application)\n- Affordable office leases\n- WiFi, whiteboards, and projector on request with room rentals\n- On-site organic cafe; outside catering allowed\n- Presidio location with Golden Gate Bridge views',
    how_to_get_it:
      '1. Must be a nonprofit or social enterprise (for coworking and leases)\n2. For meeting rooms, call 415-561-6300 to check availability and rates\n3. Room renters must provide a certificate of insurance\n4. For coworking, contact Tides about the application process\n5. For office leases, contact the property manager listed on the Tides website\n6. Parking in the Presidio is $9/day; a free shuttle runs from downtown',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'bacn-boutique': {
    name: 'Bay Area Crisis Nursery - BACN Boutique',
    description:
      "BACN Boutique provides free clothing, shoes, children's furniture, toys, and essential items for families. It is located in the Bay Area Crisis Nursery lobby in Concord and is open to the public.",
    what_they_offer:
      "- Free clothing and shoes for children and parents\n- Children's furniture, books, and toys\n- Baby items for expecting parents: clothing, blankets, bottles, strollers, and equipment\n- Hygiene products for parents\n- Staff can help find items you don't see\n- Everything is free",
    how_to_get_it:
      "1. Visit the Boutique in the Nursery lobby (office hours Mon-Fri 9am-5pm)\n2. Open to the public at no cost\n3. Browse available items\n4. Ask Nursery staff if you need something you don't see\n5. Take items home at no cost\n6. Call ahead to order food and diapers to pick up at the same visit",
    timeframe: 'Ongoing',
    link_text: 'Visit',
  },
  'bacn-food-pantry-diaper': {
    name: 'Bay Area Crisis Nursery - Food Pantry & Diaper Bank',
    description:
      'Bay Area Crisis Nursery operates a food pantry and diaper bank providing free non-perishable and fresh food and diapers to families with young children. The Diaper Bank is open to the whole community.',
    what_they_offer:
      '- Free non-perishable and fresh food\n- Free diapers for babies and toddlers\n- Order by phone for pickup\n- Food pantry open daily for pickups\n- Food provided in partnership with the Food Bank of Contra Costa and Solano\n- No-cost support for families in need',
    how_to_get_it:
      "1. Call the Nursery at 925-685-8052\n2. Ask to order a food and/or diaper pickup\n3. Provide family information\n4. Arrange a pickup time\n5. Pick up at the Concord location\n6. Visit the free BACN Boutique while you're there",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'sf-diaper-bank': {
    name: 'San Francisco Diaper Bank',
    description:
      'The San Francisco Diaper Bank, a partnership between SFHSA and the nonprofit Help a Mother Out, provides free monthly diapers for children under age two to San Francisco residents who receive Medi-Cal, CalWORKs, or CalFresh. Participating does not reduce your food or cash benefits.',
    what_they_offer:
      '- Free diapers for eligible families\n- For children under age two\n- Up to two cases per child/month\n- Available to CalFresh recipients\n- Available to Medi-Cal recipients\n- Available to CalWORKs (and Cal-Learn) households',
    how_to_get_it:
      '1. Must be a San Francisco resident enrolled in CalFresh, Medi-Cal, or CalWORKs\n2. Child must be under age two\n3. Go to an SFHSA Service Center (1440 Harrison St, 170 Otis St, 3120 Mission St, or 1460 Mission St) or a partner family resource center\n4. Bring your EBT or BIC card and a valid government-issued ID\n5. Someone else can pick up for you with an SFDB Designee Form\n6. Pick up your monthly allotment',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'st-anthonys-clothing': {
    name: "St. Anthony's Free Clothing Program",
    description:
      "St. Anthony's runs San Francisco's largest free clothing program, offering new and gently used clothing in a boutique-style store. Anyone with a self-determined need is welcome; all visits are by appointment.",
    what_they_offer:
      "- Free clothing for adults and families\n- Casual wear and warm clothes\n- Business attire\n- Children's clothing\n- Individual Service (adults 18+) and Family Service (families with children under 18)\n- No eligibility or income requirements",
    how_to_get_it:
      "1. First-time guests (or those who haven't shopped in over a year) register in person with Guest Services, 1st floor of 121 Golden Gate Ave\n2. Staff may ask for ID; Family Service asks for a document showing custody of children\n3. Returning guests book an appointment every 28 days at FreeClothingSF.org (no email or phone booking)\n4. Individual Service: Mon-Fri 8:15am-12pm\n5. Family Service: Mon, Tue, Thu, Fri 1-4pm and Sat 8:30am-3pm\n6. Shop on the 2nd floor at your appointment time",
    timeframe: 'Ongoing (by appointment)',
    link_text: 'Schedule Visit',
  },
  'california-grants-portal': {
    name: 'California Grants Portal',
    description:
      'The California Grants Portal, a project of the California State Library, is a free, searchable one-stop site for grants and loans offered on a competitive or first-come basis by California state agencies, helping nonprofits, tribes, public agencies, and others find funding.',
    what_they_offer:
      '- Free searchable grant database\n- Competitive and first-come state grants and loans\n- Filter by category and deadline\n- Filter by applicant type\n- Application information included\n- Email updates for new grants',
    how_to_get_it:
      '1. Visit grants.ca.gov\n2. Subscribe to updates (optional)\n3. Search grants by keyword or category\n4. Filter by applicant type and deadline\n5. Review grant requirements\n6. Follow links to apply with the state agency offering the grant',
    timeframe: 'Ongoing',
    link_text: 'Search Grants',
  },
  'lifemoves-services': {
    name: 'LifeMoves Opportunity Services Center',
    description:
      'The LifeMoves Opportunity Services Center (OSC) is a low-barrier drop-in center in Palo Alto serving mainly single adults experiencing homelessness, with meals, showers, laundry, and case management. LifeMoves also runs a Palo Alto outreach team out of OSC.',
    what_they_offer:
      '- Daily breakfast and lunch\n- Showers and laundry\n- Mailboxes and personal lockers\n- Case management and resource navigation\n- Connections to shelter and housing\n- Palo Alto street outreach team',
    how_to_get_it:
      "1. Drop in Monday-Friday, 8am-4pm (call to confirm hours)\n2. No appointment needed\n3. Use meals, showers, laundry, and other services\n4. Ask staff about case management\n5. For shelter in Santa Clara County, use the county's Coordinated Entry System or dial 2-1-1",
    timeframe: 'Ongoing (Mon-Fri, 8am-4pm)',
    link_text: 'Get Help',
  },
  'haven-family-house': {
    name: 'Haven Family House (LifeMoves)',
    description:
      'Haven Family House is a LifeMoves interim housing facility in Menlo Park providing shelter and comprehensive services for families experiencing homelessness, with dedicated capacity for veteran families.',
    what_they_offer:
      '- Interim shelter for 23 families\n- Dedicated veteran family capacity (9 families)\n- Supportive services included\n- Case management\n- Housing placement assistance\n- Family-focused environment',
    how_to_get_it:
      "1. Go through San Mateo County's Coordinated Entry System by contacting the Core Service Agency for your city (the county's Coordinated Entry access points; Samaritan House is 650-347-3648)\n2. Complete intake assessment\n3. Demonstrate family homelessness\n4. Veteran families may be placed in the 9 units reserved for veterans\n5. Accept shelter placement if available\n6. Work with case manager on housing plan",
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'friendly-voices-seniors': {
    name: 'Friendly Voices Phone Buddies for Seniors',
    description:
      'Friendly Voices, now part of the older-adult nonprofit Avenidas, connects isolated seniors age 60+ in the San Francisco Bay Area and beyond with a trained volunteer phone buddy for weekly friendly conversations, reducing loneliness and providing social connection.',
    what_they_offer:
      '- Weekly volunteer phone calls\n- Supportive listening\n- Confidential, HIPAA-compliant calls\n- Matched 1:1 with the same phone buddy over many months\n- Cantonese, Hindi, or Mandarin-speaking volunteers on request\n- Free service for seniors 60+',
    how_to_get_it:
      '1. Visit Friendly Voices website\n2. Click "Sign Up an Older Adult" (seniors, family, or caregivers can sign up)\n3. Complete the sign-up form\n4. Get matched with a screened, trained volunteer buddy\n5. Receive weekly phone calls\n6. Build ongoing friendship',
    timeframe: 'Ongoing',
    link_text: 'Sign Up',
  },
  'smc-fixit-clinics': {
    name: 'Fixit Clinics',
    description:
      "San Mateo County's Fixit Clinics are free community repair events where volunteer coaches help residents fix broken items, reducing waste and saving money on replacements.",
    what_they_offer:
      '- Free repair assistance\n- Electronics repair help\n- Appliance troubleshooting\n- Computer and device fixes\n- Toy and small item repair\n- Sewing machine and textile mending',
    how_to_get_it:
      '1. Check event schedule online\n2. Find Fixit Clinic near you\n3. Bring broken items to event\n4. Work with volunteer coach\n5. Learn repair skills\n6. Take fixed items home',
    timeframe: 'Ongoing (check schedule)',
    link_text: 'Find Events',
  },
  'smc-library-sewing': {
    name: 'San Mateo County Library Open Sewing Programs',
    description:
      'Public libraries across San Mateo County offer free open sewing and mending programs, where you can use library sewing machines, repair clothing, and share sewing skills with neighbors. Programs are open to everyone, not just city residents.',
    what_they_offer:
      '- Free sewing and mending programs\n- Library sewing machines available\n- Foster City and Half Moon Bay (Open Sewing)\n- Millbrae and Redwood City (Open Sewing; embroidery machine in Redwood City)\n- San Mateo (Afternoon Sewing) and South San Francisco (Mending Hour)\n- Open to everyone',
    how_to_get_it:
      "1. Check the schedule on the County Sustainability Department's Fixit Clinics page\n2. Click the program link for your library for current dates\n3. Bring items needing repair\n4. Attend during program hours\n5. Mend and sew alongside neighbors\n6. Learn sewing skills",
    timeframe: 'Ongoing (varies by location)',
    link_text: 'Find Schedule',
  },
  recyclestuff: {
    name: 'Recyclestuff.org',
    description:
      'Recyclestuff.org is a free online search tool for San Mateo County and Santa Clara County residents to find the right place to recycle, donate, or properly dispose of household items. It is run by the San Jose Conservation Corps with the two counties.',
    what_they_offer:
      '- Free online search engine\n- Find donation locations\n- Find recycling centers\n- Household hazardous waste drop-off appointments\n- City and county recycling program info\n- Help from local recycling experts by phone or email',
    how_to_get_it:
      '1. Visit recyclestuff.org\n2. Search for the item you want to get rid of\n3. Choose your city or county\n4. View nearby options\n5. Choose appropriate location\n6. Drop off, or schedule a household hazardous waste appointment',
    timeframe: 'Ongoing',
    link_text: 'Search',
  },
  'acs-discovery-shop-oakland': {
    name: 'American Cancer Society: Discovery Shop (Oakland)',
    description:
      'The American Cancer Society Discovery Shop in Oakland is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 127 41st St, Oakland\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (510) 601-0100 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-napa': {
    name: 'American Cancer Society: Discovery Shop (Napa)',
    description:
      'The American Cancer Society Discovery Shop in Napa is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 1380 Trancas St, Napa\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (707) 224-4398 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-novato': {
    name: 'American Cancer Society: Discovery Shop (Novato)',
    description:
      'The American Cancer Society Discovery Shop in Novato is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 930 Diablo Ave, Novato\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (415) 408-5722 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-pleasanton': {
    name: 'American Cancer Society: Discovery Shop (Pleasanton)',
    description:
      'The American Cancer Society Discovery Shop in Pleasanton has two locations in the same shopping center, selling quality secondhand and vintage items with proceeds supporting cancer research.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit either location at Santa Rita Rd, Pleasanton\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sun 10am-6pm\n5. Call (925) 462-7374 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-walnut-creek': {
    name: 'American Cancer Society: Discovery Shop (Walnut Creek)',
    description:
      'The American Cancer Society Discovery Shop in Walnut Creek is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 1538 Locust St, Walnut Creek\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (925) 944-1991 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-san-jose': {
    name: 'American Cancer Society: Discovery Shop (San Jose)',
    description:
      'The American Cancer Society Discovery Shop in San Jose is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 1103 Branham Ln, San Jose\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (408) 265-5535 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-los-gatos': {
    name: 'American Cancer Society: Discovery Shop (Los Gatos)',
    description:
      'The American Cancer Society Discovery Shop in Los Gatos is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 150 W Main St, Los Gatos\n2. Donate gently used items\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 9am-4pm\n5. Call (408) 354-5917 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'acs-discovery-shop-sunnyvale': {
    name: 'American Cancer Society: Discovery Shop (Sunnyvale)',
    description:
      'The American Cancer Society Discovery Shop in Sunnyvale is a thrift store selling quality secondhand and vintage items, with proceeds supporting cancer research and patient programs.',
    what_they_offer:
      '- Accept clothing donations\n- Accept accessories and housewares\n- Accept linens and furniture\n- Accept collectibles and vintage items\n- Affordable thrift shopping\n- Proceeds fund cancer research',
    how_to_get_it:
      '1. Visit the Discovery Shop at 1659 Hollenbeck Ave, Sunnyvale\n2. Donate gently used items (call ahead for donation hours)\n3. Or shop for affordable goods\n4. Open Mon-Sat 10am-6pm, Sun 10am-5pm\n5. Call (408) 737-7707 for info',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'ehp-donations': {
    name: 'Ecumenical Hunger Program Donations',
    description:
      'The Ecumenical Hunger Program (EHP) accepts donations of clothing, household items, food, and furniture to support its food and basic-needs services for low-income families in East Palo Alto and surrounding communities.',
    what_they_offer:
      '- Accept clean, gently used clothing and linens (bedding and linens especially needed)\n- Accept household items\n- Accept food and new items such as toys\n- Accept furniture (call first)\n- Online form to schedule a donation pick-up\n- Supports community food programs',
    how_to_get_it:
      '1. Drop off donations Monday-Thursday, 9am-5pm\n2. Make sure clothing and linens are clean and gently used\n3. For furniture, call (650) 323-7781 x1100 to see if it can be accepted\n4. Or schedule a donation pick-up on the EHP website\n5. Donations support local families\n6. Hours may change around the holidays; call ahead',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'family-connections-donations': {
    name: 'Peninsula Family Connections Donations',
    description:
      'Peninsula Family Connections provides free early childhood education, family support, and mental health services for families with young children, with program sites in Daly City, East Palo Alto, and Redwood City. You can support its work with donations; contact them to ask whether item donations are currently accepted.',
    what_they_offer:
      '- Online and mailed monetary donations\n- Stock gifts and bequests\n- Volunteer opportunities (classroom help, tutoring, site upkeep)\n- Contact to ask about current item donation needs\n- Supports free early learning classes for children birth to 5\n- Supports family support and mental health services',
    how_to_get_it:
      '1. Visit the Family Connections donate page\n2. Give online, or mail a check to Peninsula Family Connections, 3460 W. Bayshore Road, Suite 202, Palo Alto, CA 94303\n3. For stock gifts or bequests, email info@familyconnections.org or call (669) 237-8911\n4. Before bringing any items, call or email to ask what is needed\n5. To volunteer, contact them through the Get Involved page',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'goodwill-sf-sm-marin': {
    name: 'Goodwill Industries (SF, San Mateo, Marin)',
    description:
      'Goodwill Industries operates thrift stores and donation centers throughout the Bay Area, with proceeds funding job training and employment programs for people facing barriers.',
    what_they_offer:
      '- Accept clothing donations\n- Accept electronics and furniture\n- Accept housewares and books\n- Accept sporting goods\n- Multiple donation centers\n- Proceeds fund job training',
    how_to_get_it:
      '1. Find nearest donation center\n2. Bring gently used items\n3. Drop off during open hours\n4. Or shop thrift stores\n5. Support job training programs\n6. Get donation receipt',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'latino-commission-donations': {
    name: 'Latino Commission Donations',
    description:
      'The Latino Commission accepts donations of household items and clothing to support their alcohol and drug recovery programs serving the community.',
    what_they_offer:
      '- Accept clothing and shoes\n- Accept housewares\n- Accept small furniture\n- Accept small electronics\n- Supports recovery services\n- Items help program participants',
    how_to_get_it:
      '1. Contact Latino Commission\n2. Check accepted items list\n3. Bring donations to location\n4. Items support recovery programs\n5. Help community members in need\n6. Get donation receipt',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'nine-lives-foundation': {
    name: 'Nine Lives Foundation',
    description:
      'Nine Lives Foundation accepts donations of pet supplies and cat-related items to support their cat rescue, rehabilitation, and adoption programs in San Mateo County.',
    what_they_offer:
      '- Accept pet supply donations\n- Accept bedding and blankets\n- Accept cat-related items\n- Support cat rescue programs\n- Support adoption services\n- Items help rescued cats',
    how_to_get_it:
      '1. Check donation wish list\n2. Gather cat supplies to donate\n3. Drop off at shelter location\n4. Or arrange delivery\n5. Support rescued cats\n6. Consider adopting a cat',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'parca-thrift-shop': {
    name: 'PARCA Item Donations',
    description:
      'PARCA supports people with developmental disabilities and their families. Through a partnership with Savers, donations of clothing and household items dropped off at participating Savers stores raise money for PARCA programs.',
    what_they_offer:
      '- Accepts clothing, shoes, and accessories\n- Accepts small household items, linens, toys, and books\n- Drop-off at participating Savers stores, including Redwood City\n- No furniture, mattresses, or large appliances\n- Proceeds support PARCA programs',
    how_to_get_it:
      '1. Check the accepted items list on the PARCA Donate Items page\n2. Choose a participating Savers store from that page\n3. The Redwood City store is at 875 Main St, (650) 364-5545\n4. Drop off items at the Savers donation center\n5. Call PARCA at (650) 312-0730 with questions',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'peninsula-humane-society-donations': {
    name: 'Peninsula Humane Society & SPCA Donations',
    description:
      'Peninsula Humane Society & SPCA accepts shelter supplies at its Burlingame shelter. Its former Pick of the Litter thrift store is now run by partner Treasure Paws Thrift, which accepts clothing and housewares.',
    what_they_offer:
      '- Accepts animal-related items at the shelter\n- Clothing and housewares accepted by Treasure Paws Thrift\n- Treasure Paws gives 10% of gross sales to PHS/SPCA\n- Proceeds support animal rescue and adoption programs',
    how_to_get_it:
      '1. Drop off animal-related items at 1450 Rollins Road, Burlingame\n2. Bring clothing and housewares to Treasure Paws, 1127 Chula Vista Ave., Burlingame\n3. Do not leave thrift items at either animal shelter\n4. Call 650-340-7022 with questions',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'puente-de-la-costa-sur': {
    name: 'Puente de la Costa Sur',
    description:
      'Puente de la Costa Sur accepts donations of household items and building materials to support their programs serving rural South Coast San Mateo County communities.',
    what_they_offer:
      '- Accept clothing donations\n- Accept housewares and furniture\n- Accept building materials\n- Pickup available for large items\n- Serves South Coast communities\n- Support rural families in need',
    how_to_get_it:
      '1. Contact Puente de la Costa Sur\n2. Check accepted items list\n3. Bring donations to location\n4. Schedule pickup for large items\n5. Support South Coast families\n6. Get donation receipt',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'st-francis-center-rw': {
    name: 'St. Francis Center (Redwood City)',
    description:
      'St. Francis Center in Redwood City accepts donations of clothing and household items to support their programs serving low-income families in the Redwood City area.',
    what_they_offer:
      '- Accepts new or gently used clothing\n- Accepts food\n- Accepts essential household items\n- Wish list published online\n- Items support local families in need',
    how_to_get_it:
      '1. Drop off Monday through Friday, 9am to 1:30pm\n2. Go to 151 Buckingham Avenue, Redwood City\n3. Call (650) 365-7829 before bringing large donations\n4. Check the online wish list for current needs',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'st-vincent-de-paul-smc': {
    name: 'St. Vincent de Paul Society (San Mateo County)',
    description:
      'St. Vincent de Paul Society operates thrift stores and accepts donations throughout San Mateo County, with proceeds supporting homeless services and low-income assistance programs.',
    what_they_offer:
      '- Accept clothing and furniture\n- Accept housewares and appliances\n- Pickup available for large items\n- Multiple thrift store locations\n- Affordable shopping\n- Proceeds support homeless services',
    how_to_get_it:
      '1. Donate at the South San Francisco store, 344 Grand Ave., Monday through Saturday, 11am to 4pm\n2. Or donate at the San Mateo store, 40 North B St., Monday through Saturday, 10am to 5pm\n3. The Menlo Park location does not accept donations\n4. Call 650-373-0622 about large items',
    timeframe: 'Ongoing',
    link_text: 'Schedule Pickup',
  },
  'samaritan-house-donations': {
    name: 'Samaritan House Goods Donations',
    description:
      "Samaritan House provides food, health, housing, and other services to low-income residents of San Mateo County. It accepts donations of goods such as toiletries and children's clothing by appointment.",
    what_they_offer:
      "- Accepts toiletries\n- Accepts children's clothing\n- Accepts other items; ask first\n- Goods drives and vehicle donations\n- Donations support community programs",
    how_to_get_it:
      '1. Visit the Samaritan House donate page\n2. Contact Samaritan House to set up a drop-off appointment\n3. The main office is at 4031 Pacific Boulevard, San Mateo\n4. Call (650) 347-3648 with questions',
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'savers-thrift': {
    name: 'Savers Thrift Stores',
    description:
      'Savers is a for-profit thrift store chain that partners with local nonprofits, paying them for donated goods based on donation volume.',
    what_they_offer:
      '- Accept clothing donations\n- Accept housewares and books\n- Accept household items\n- Partners with local nonprofits\n- Nonprofits receive funds per donation\n- Affordable thrift shopping',
    how_to_get_it:
      '1. Find nearest Savers location\n2. Bring gently used items\n3. Donate during store hours\n4. Local nonprofit receives payment\n5. Or shop for affordable goods\n6. Support community organizations',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'south-coast-childrens': {
    name: "South Coast Children's Services",
    description:
      "South Coast Children's Services accepts donations of children's items to support their programs serving families with children on San Mateo County's South Coast.",
    what_they_offer:
      "- Accept children's item donations\n- Accept toys and books\n- Accept children's clothing\n- Serves South Coast families\n- Items go to children in need\n- Support family programs",
    how_to_get_it:
      "1. Contact South Coast Children's Services\n2. Check accepted items list\n3. Bring children's items to donate\n4. Items distributed to local families\n5. Support South Coast programs\n6. Get donation receipt",
    timeframe: 'Ongoing',
    link_text: 'Donate',
  },
  'salvation-army-smc': {
    name: 'The Salvation Army (San Mateo County)',
    description:
      'The Salvation Army operates thrift stores and accepts donations throughout San Mateo County, with proceeds funding their social services, emergency assistance, and community programs.',
    what_they_offer:
      '- Accept clothing and furniture\n- Accept housewares and electronics\n- Accept appliances\n- Free pickup for large items\n- Multiple thrift store locations\n- Proceeds fund social services',
    how_to_get_it:
      '1. Find nearest Salvation Army location\n2. Donate gently used items\n3. Schedule free pickup for large items\n4. Or shop at thrift stores\n5. Support community programs\n6. Get donation receipt',
    timeframe: 'Ongoing',
    link_text: 'Schedule Pickup',
  },
  'ucpa-golden-gate': {
    name: 'United Cerebral Palsy Association of the Golden Gate',
    description:
      'United Cerebral Palsy of the Golden Gate accepts donations of clothing and household items, with free scheduled pickup. Proceeds support people with cerebral palsy and other special needs.',
    what_they_offer:
      '- Accepts clothing and household items\n- Accepts small unupholstered furniture and working electronics\n- Free home pickup\n- No upholstered furniture or large appliances\n- Tax deduction receipt at pickup',
    how_to_get_it:
      '1. Check the accepted items list\n2. Schedule a free pickup online or call (855) 228-1190\n3. Label bags or boxes and leave them outside on pickup day\n4. Keep the tax receipt from the driver',
    timeframe: 'Ongoing',
    link_text: 'Schedule Pickup',
  },
  'exploratorium-teacher-free': {
    name: 'Exploratorium Free Teacher Admission',
    description:
      'The Exploratorium offers free admission to California public school PreK-12 teachers. Teachers apply with a form, and those who qualify receive one nontransferable general admission voucher.',
    what_they_offer:
      '- Free general admission voucher for California public school PreK-12 teachers\n- $10 discount for public school PreK-12 teachers from outside California\n- Classroom resources for educators\n- Professional learning programs',
    how_to_get_it:
      '1. Visit the Exploratorium reduced rates page\n2. Complete the teacher free admission form\n3. Receive your voucher if you qualify\n4. Bring your teacher ID to the museum',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'bay-area-writing-project': {
    name: 'Bay Area Writing Project',
    description:
      'The Bay Area Writing Project at UC Berkeley provides professional development programs for teachers, helping educators improve writing instruction and student outcomes.',
    what_they_offer:
      '- Summer Invitational Institute (4-week program)\n- Yearlong professional development\n- Teacher leadership development\n- Writing workshops and coaching\n- Classroom-tested strategies\n- Community of teacher-writers',
    how_to_get_it:
      '1. Visit BAWP website for program information\n2. Apply for Summer Invitational Institute or other programs\n3. Describe your teaching context and goals\n4. Attend program sessions\n5. Join network of teacher-consultants',
    timeframe: 'Applications in spring',
    link_text: 'Apply Now',
  },
  'sf-hsh': {
    name: 'SF Homelessness and Supportive Housing',
    description:
      "San Francisco's Department of Homelessness and Supportive Housing (HSH) coordinates the city's response to homelessness, providing shelter, housing, and supportive services.",
    what_they_offer:
      '- Adult emergency shelter reservations\n- Family shelter through family Access Points\n- Access Points for housing and homeless services\n- Permanent supportive housing\n- Rapid rehousing assistance\n- Street outreach teams',
    how_to_get_it:
      '1. Adults: join the shelter waitlist online or call 628-652-8000, Monday through Friday, 9am to 5pm\n2. Families with children: visit a family Access Point\n3. Visit an Access Point for housing and homeless services\n4. Call 628-652-7700 for general information',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'family-caregiver-alliance': {
    name: 'Family Caregiver Alliance / Bay Area Caregiver Resource Center',
    description:
      'Family Caregiver Alliance operates the Bay Area Caregiver Resource Center, providing support, education, and services to family caregivers of adults with chronic or disabling conditions.',
    what_they_offer:
      '- Free caregiver support groups\n- Respite care grants\n- Individual caregiver coaching\n- Educational workshops\n- Legal and financial consultations\n- Care planning assistance\n- Short-term counseling',
    how_to_get_it:
      '1. Call Family Caregiver Alliance\n2. Complete intake assessment\n3. Meet with care consultant\n4. Develop personalized care plan\n5. Access respite grants and services',
    timeframe: 'Ongoing',
    link_text: 'Get Support',
  },
  ihss: {
    name: 'In-Home Supportive Services (IHSS)',
    description:
      "In-Home Supportive Services (IHSS) is California's program that pays family members or others to provide in-home care for aged, blind, or disabled individuals who qualify for Medi-Cal.",
    what_they_offer:
      '- Paid caregiving by family members\n- Personal care assistance\n- Housekeeping and meal preparation\n- Medical accompaniment\n- Protective supervision\n- Respite for family caregivers',
    how_to_get_it:
      '1. Apply through county social services\n2. Must be on Medi-Cal\n3. Home assessment conducted\n4. Care hours determined by needs\n5. Choose caregiver (can be family member)\n6. Caregiver receives hourly payment',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'beyond-emancipation': {
    name: 'Beyond Emancipation',
    description:
      'Beyond Emancipation helps current and former foster youth in Alameda County transition to successful adulthood through housing, education, employment, and wellness support.',
    what_they_offer:
      '- Housing assistance and placement\n- Education support and tutoring\n- Employment training and job placement\n- Life skills development\n- Mental health services\n- Financial coaching\n- Ongoing case management',
    how_to_get_it:
      '1. Contact Beyond Emancipation\n2. Must be current or former foster youth ages 18-26\n3. Must have connection to Alameda County\n4. Complete intake assessment\n5. Develop personalized success plan\n6. Access comprehensive services',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'first-place-for-youth': {
    name: 'First Place for Youth',
    description:
      'First Place for Youth helps foster youth ages 18-25 build the skills they need to successfully transition to adulthood through housing, education, and employment programs.',
    what_they_offer:
      '- Transitional housing placement\n- Education coaching and support\n- Employment training and placement\n- Life skills workshops\n- Financial literacy education\n- Mental health resources\n- Long-term case management',
    how_to_get_it:
      '1. Contact First Place for Youth\n2. Must be current or former foster youth ages 18-25\n3. Complete application and interview\n4. Participate in intake assessment\n5. Access housing and comprehensive services',
    timeframe: 'Ongoing',
    link_text: 'Apply Now',
  },
  'chafee-grant': {
    name: 'Chafee Grant for Foster Youth',
    description:
      'The Chafee Grant provides up to $5,000 per year (up to $4,500 for 2026-27) for current and former foster youth to pay for career and technical training or college expenses.',
    what_they_offer:
      '- Up to $5,000 per academic year ($4,500 for 2026-27)\n- Covers tuition, fees, books, supplies\n- Can cover living expenses\n- Available until your 26th birthday as of July 1 of the award year\n- For vocational training or college\n- Does not have to be repaid',
    how_to_get_it:
      '1. Must be current or former foster youth\n2. Must be age 16-26\n3. Complete FAFSA or CA Dream Act application\n4. Check box for foster youth status\n5. Enroll in eligible school or training program\n6. Grant automatically considered',
    timeframe: 'Academic year',
    link_text: 'Apply Now',
  },
  'sf-casa': {
    name: 'San Francisco CASA',
    description:
      'San Francisco Court Appointed Special Advocates (CASA) trains volunteers to advocate for children and youth in the foster care system, ensuring their voices are heard in court.',
    what_they_offer:
      "- Trained volunteer advocates for foster youth\n- Court advocacy and monitoring\n- Educational advocacy\n- Connection to services and resources\n- Consistent supportive adult relationship\n- Voice for child's best interests",
    how_to_get_it:
      '1. Foster youth referred by court or social worker\n2. CASA volunteer assigned to case\n3. Advocate meets regularly with child\n4. Advocate reports to court\n5. Support continues through case',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'national-hotline-safety': {
    name: 'National Safety Hotline',
    description:
      'The National Safety Hotline provides free, confidential support 24/7 for individuals and families experiencing unsafe situations at home. Trained advocates offer crisis intervention, safety planning, and connections to local resources.',
    what_they_offer:
      '- 24/7 phone support (1-800-799-7233)\n- Text support (text START to 88788)\n- Online chat available\n- Safety planning assistance\n- Local resource referrals\n- Support in 200+ languages\n- TTY line for deaf/hard of hearing',
    how_to_get_it:
      '1. Call 1-800-799-7233 anytime\n2. Or text START to 88788\n3. Or chat online at thehotline.org\n4. Trained advocates available 24/7\n5. Completely confidential\n6. No judgment, just support',
    timeframe: '24/7',
    link_text: 'Get Support',
  },
  'ywca-silicon-valley': {
    name: 'YWCA Golden Gate Silicon Valley',
    description:
      'YWCA Golden Gate Silicon Valley supports survivors of domestic violence, sexual assault, and human trafficking with a 24/7 support line, counseling, housing programs, and advocacy. It also offers childcare and economic opportunity programs.',
    what_they_offer:
      '- 24/7 bilingual support line (English and Spanish)\n- Healing and justice services for survivors\n- Housing programs for survivors\n- Licensed childcare\n- Economic opportunity programs\n- Violence prevention education',
    how_to_get_it:
      '1. Call the 24/7 support line at 800-572-2782\n2. Speak with a trained advocate\n3. Ask about crisis counseling and housing programs\n4. For the main office in San Jose, call 408-295-4011',
    timeframe: 'Ongoing',
    link_text: 'Get Support',
  },
  'headspace-teachers-free': {
    name: 'Headspace for Educators',
    description:
      'Headspace offers free access to K-12 educators and school staff in the US, providing meditation, sleep, and mindfulness exercises to support educator well-being.',
    what_they_offer:
      '- Free Headspace subscription for K-12 educators and school staff\n- Guided meditations\n- Sleep sounds and exercises\n- Stress and anxiety tools\n- Focus music and exercises\n- Normally $69.99/year value',
    how_to_get_it:
      '1. Visit headspace.com/educators\n2. Select your school location\n3. Complete sign-up and verification\n4. Access the content with your Headspace account',
    timeframe: 'Ongoing',
    link_text: 'Get Free Access',
  },
  'caritas-center-drop-in': {
    name: 'Caritas Center Drop-In (Catholic Charities)',
    description:
      'The Caritas Center Drop-In in Santa Rosa gives people who are homeless free showers, laundry, restrooms, mail, and phone use. It is also where adults apply for Sam Jones Hall shelter.',
    what_they_offer:
      '- Free showers and laundry\n- Restrooms\n- Mail service and phone use\n- Referrals and shelter sign-up',
    how_to_get_it:
      '1. Walk in to 301 6th Street (at Morgan), Santa Rosa\n2. Call 707-308-4684 to check hours, which change during the year',
    timeframe: 'Ongoing',
    link_text: 'Sonoma County homelessness services',
  },
  'bayview-drop-in-center': {
    name: 'Bayview Drop-In Center',
    description:
      'The Bayview Drop-In Center serves people who are homeless or at risk. Showers, laundry, and lockers are open 24 hours a day, two people at a time.',
    what_they_offer:
      '- Showers, laundry, and lockers, 24/7\n- Mail service on weekdays\n- Chairs overnight, 5:30pm to 7am\n- To-go breakfast and dinner',
    how_to_get_it:
      '1. Walk in to 2111 Jennings St, San Francisco\n2. Call 415-671-1100 with questions',
    timeframe: 'Ongoing',
    link_text: 'Bayview Drop-In on SF.gov',
  },
  'svdp-alameda-community-center': {
    name: 'St. Vincent de Paul of Alameda County Community Center',
    description:
      "The St. Vincent de Paul Community Center in Oakland offers free showers, laundry, clothing, mail, and food boxes. Its Women's Children's Room gives families diapers, formula, clothing, and other baby supplies.",
    what_they_offer:
      "- Free showers and laundry at the Women's and Men's Centers\n- Diapers, formula, and baby supplies in the Women's Children's Room\n- Clothing closet and to-go food boxes\n- Mail room, help desk referrals, and a computer lab\n- DMV ID and birth certificate fee waivers when available",
    how_to_get_it:
      '1. Walk in to 2272 San Pablo Ave, Oakland, Tue to Sat\n2. Call 510-638-7600 with questions',
    timeframe: 'Ongoing',
    link_text: 'Community Center',
  },
  'oakland-town-care-cafe': {
    name: 'Town Care Cafe (Oakland MACRO)',
    description:
      "Town Care Cafe is a free weekly pop-up run by the Oakland Fire Department's MACRO team in Frank Ogawa Plaza. Anyone can stop by to charge a phone, get hygiene and harm reduction supplies, and get help finding services.",
    what_they_offer:
      '- Phone charging stations\n- Coffee and water\n- Hygiene and harm reduction supplies\n- Help finding services',
    how_to_get_it:
      '1. Go to Frank Ogawa Plaza, downtown Oakland, on Thursdays 8am to 1pm\n2. Email macro@oaklandca.gov with questions',
    timeframe: 'Weekly',
    link_text: 'Town Care Cafe',
  },
  'alameda-county-diaper-program': {
    name: 'Alameda County Diaper Bank Program',
    description:
      "Alameda County's Diaper Bank Program, run by SupplyBank.org, gives families with young children free diapers and wipes every month. Families get them through more than 50 partner sites, such as family resource centers, libraries, WIC centers, clinics, and hospitals.",
    what_they_offer: '- Free diapers and wipes every month',
    how_to_get_it:
      '1. Ask at your WIC center, family resource center, clinic, or library whether it hands out county diapers\n2. Or call SupplyBank.org at 510-569-5862 to find a partner site',
    timeframe: 'Monthly',
    link_text: 'Diaper program',
  },
  'calvet-college-fee-waiver': {
    name: 'CalVet College Fee Waiver',
    description:
      'The CalVet College Fee Waiver waives enrollment fees and tuition at California public universities (UC, CSU, and Community Colleges) for eligible dependents of disabled or deceased veterans.',
    what_they_offer:
      '- Waiver of mandatory systemwide tuition and fees at UC, CSU, and Community Colleges\n- Books, housing, and parking are not covered\n- Spouses and children of veterans who are totally disabled or whose death was service-connected (Plan A)\n- Children of veterans with any service-connected disability rating, subject to a student income limit (Plan B)\n- Dependents of certain California National Guard members (Plan C)\n- Medal of Honor recipients and their children (Plan D)',
    how_to_get_it:
      '1. Check which plan applies to your family\n2. Plan B students must meet the annual income limit ($22,941 for the 2026-27 academic year)\n3. Contact your County Veterans Service Office for help with the application\n4. Provide the veteran service and disability records and proof of relationship\n5. Submit the application to the campus you attend',
    timeframe: 'Academic year (renewable)',
    link_text: 'Apply Now',
  },
  'act-fee-waivers': {
    name: 'ACT Fee Waivers',
    description:
      'The ACT offers fee waivers for students from low-income families, removing financial barriers to college entrance testing.',
    what_they_offer:
      '- Two free ACT tests (with or without writing)\n- Free access to official ACT Self-Paced Course (Kaplan prep)\n- Send scores to your high school and up to six colleges for free\n- Ability to request college application fee waivers\n- Waived fees for late registration, standby testing, and test date changes',
    how_to_get_it:
      '1. Must be in 11th or 12th grade\n2. Must meet income eligibility guidelines\n3. Talk to your high school counselor about eligibility\n4. Counselor will provide fee waiver form\n5. Use fee waiver code when registering for ACT\n6. Present fee waiver at test center',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'ap-exam-fee-reductions': {
    name: 'AP Exam Fee Reductions',
    description:
      'The College Board offers significant fee reductions on AP (Advanced Placement) exams for students with demonstrated financial need.',
    what_they_offer:
      '- $37 College Board fee reduction per AP exam\n- Schools forgo $9 rebate, adding to the reduction\n- Final cost typically $53-62 per exam (down from $99)\n- Some California districts provide additional funding\n- Some students pay $0 for exams in participating districts',
    how_to_get_it:
      '1. Must demonstrate financial need (qualify for free/reduced lunch, etc.)\n2. Talk to your AP teacher or school counselor\n3. School will verify eligibility\n4. Fee reduction automatically applied at registration\n5. Pay reduced fee by deadline',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'california-college-promise-grant': {
    name: 'California College Promise Grant (CCPG)',
    description:
      'The California College Promise Grant (formerly BOG Fee Waiver) waives enrollment fees at all 116 California Community Colleges for eligible students.',
    what_they_offer:
      '- Waiver of enrollment fees ($46 per unit)\n- Covers entire academic year\n- Valid at all California Community Colleges\n- May qualify for additional financial aid\n- No limit on number of units covered',
    how_to_get_it:
      '1. Complete the FAFSA or California Dream Act Application\n2. Apply through CCCApply when enrolling in a community college\n3. Qualify based on income, receiving public benefits (CalFresh, TANF, etc.), or other criteria\n4. Grant automatically applied to your enrollment fees\n5. Renew each academic year',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'common-app-fee-waiver': {
    name: 'Common App Fee Waiver',
    description:
      'The Common Application offers fee waivers that eliminate college application fees at over 900 participating colleges for students with financial need.',
    what_they_offer:
      '- Waived application fees at participating colleges\n- Valid at over 900 Common App member schools\n- No limit on number of colleges\n- Covers the full application fee (typically $50-90)\n- Accepted at most selective colleges and universities',
    how_to_get_it:
      '1. Create a Common App account\n2. Complete the Profile section\n3. Answer the fee waiver questions in the Profile\n4. If eligible, fee waiver automatically applied\n5. Can also obtain fee waiver through school counselor\n6. Fee waiver travels with you to all Common App colleges',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sat-fee-waivers': {
    name: 'SAT Fee Waivers',
    description:
      'The College Board offers SAT fee waivers for low-income 11th and 12th grade students, covering test fees and providing additional benefits.',
    what_they_offer:
      '- Two free SAT tests\n- Unlimited score reports to colleges\n- Waived college application fees at many participating schools\n- Free CSS Profile for financial aid applications\n- No late registration or cancellation fees for free tests\n- Access to Khan Academy Official SAT Practice (free for all)',
    how_to_get_it:
      '1. Must be in 11th or 12th grade\n2. Must meet income eligibility guidelines (similar to free/reduced lunch)\n3. Request fee waiver from your school counselor\n4. Counselor provides fee waiver card/code\n5. Use when registering for SAT online\n6. Present at test center if requested',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cal-grant': {
    name: 'Cal Grant',
    description:
      'Cal Grants are free money from the state of California to help eligible students pay for college tuition and fees at California colleges and universities.',
    what_they_offer:
      '- Cal Grant A: Covers systemwide tuition at UC and CSU, and part of tuition at private colleges (2026-27 maximums for new students are $15,588 at UC, $6,838 at CSU, and $9,358 at private nonprofit colleges)\n- Cal Grant B: Access award for living costs ($1,648, or up to $6,000 for student parents and foster youth), plus tuition help at four-year schools\n- Cal Grant C: Help with tuition, books, and supplies for career and technical training\n- Amount depends on award type and the kind of school you attend\n- Available for up to 4 years of full-time attendance\n- No repayment required (not a loan)',
    how_to_get_it:
      '1. Complete the FAFSA or California Dream Act Application by the March 2 priority deadline (September 2 for community college students)\n2. Make sure a verified Cal Grant GPA is on file (most high schools and colleges submit it for you)\n3. Must be a California resident\n4. Must attend a Cal Grant eligible California college or career school\n5. Must meet income and asset ceilings\n6. No separate Cal Grant application is required',
    timeframe: 'Annual (apply by March 2; September 2 for community college students)',
    link_text: 'Apply Now',
  },
  'fafsa-help': {
    name: 'Free FAFSA Help',
    description:
      'Free help completing the FAFSA (Free Application for Federal Student Aid) is available through California Cash for College workshops and other programs.',
    what_they_offer:
      '- Free FAFSA completion workshops and webinars\n- Help with California Dream Act Application (CADAA)\n- Assistance with financial aid forms and next steps\n- Virtual and in-person options available\n- Aimed at high school seniors and parents, but open to returning college students and juniors\n- Help understanding financial aid awards',
    how_to_get_it:
      '1. Find a Cash for College workshop or webinar near you\n2. Bring your StudentAid.gov login (FAFSA filers), Social Security or Alien Registration Number, and tax return\n3. Parents/contributors bring their StudentAid.gov login, tax return, bank balances, and untaxed income and asset info\n4. Submit the FAFSA or CADAA by the March 2 state priority deadline (September 2 for community college students)\n5. Questions: email cashforcollege@csac.ca.gov or call CSAC Student Support',
    timeframe: 'October - March (FAFSA and CA Dream Act open October 1; March 2 priority deadline)',
    link_text: 'Find a Workshop',
  },
  'pell-grant': {
    name: 'Federal Pell Grant',
    description:
      'The Federal Pell Grant provides free money for college to undergraduate students with financial need. Unlike loans, Pell Grants do not need to be repaid.',
    what_they_offer:
      '- Up to $7,395 per year (2026-2027)\n- Free money - no repayment required\n- Can be used for tuition, fees, books, and living expenses\n- Available at most colleges and universities\n- Can be combined with other financial aid',
    how_to_get_it:
      "1. Complete the FAFSA at studentaid.gov\n2. Must demonstrate financial need (based on your Student Aid Index)\n3. Must be an undergraduate without a bachelor's degree\n4. Part-time students can qualify, but receive a smaller award\n5. Must be U.S. citizen or eligible noncitizen\n6. Amount depends on financial need, cost of attendance, and enrollment status\n7. Lifetime limit of 12 semesters (about 6 years) of Pell funding",
    timeframe: 'Annual (renew FAFSA each year)',
    link_text: 'Learn More',
  },
  'head-start-bay-area': {
    name: 'Head Start / Early Head Start',
    description:
      'Head Start provides free early childhood education, health, nutrition, and family support services to children from low-income families from birth to age 5.',
    what_they_offer:
      '- Free preschool education for children 3-5 years\n- Early Head Start for infants and toddlers (0-3)\n- Health and developmental screenings\n- Nutritious meals and snacks\n- Parent engagement and family support services\n- Disability services and inclusion support\n- Full-day and part-day options available',
    how_to_get_it:
      '1. Income must be at or below federal poverty guidelines\n2. Or child is in foster care, homeless, or receiving public assistance\n3. Contact local Head Start agency to apply\n4. Complete application and provide income documentation\n5. Children are prioritized based on need',
    timeframe: 'School year (applications accepted year-round)',
    link_text: 'Find a Program',
  },
  'ca-state-preschool': {
    name: 'California State Preschool Program (CSPP)',
    description:
      'The California State Preschool Program provides free or low-cost preschool to income-eligible 3 and 4 year olds to prepare them for kindergarten.',
    what_they_offer:
      '- Free preschool for eligible children (ages 3-4)\n- Part-day and full-day programs available\n- Developmentally appropriate curriculum\n- Nutritious meals and snacks\n- Parent involvement opportunities\n- Transition support to kindergarten',
    how_to_get_it:
      '1. Must meet income eligibility (based on State Median Income) or other eligibility criteria\n2. Child must be 3 or 4 years old\n3. Programs run by school districts, colleges, community-action agencies, and nonprofits\n4. Contact your local school district or child care resource and referral agency (call 1-800-KIDS-793)\n5. Complete application and income verification',
    timeframe: 'School year',
    link_text: 'Find a Program',
  },
  'adult-school-sf': {
    name: 'San Francisco City College Adult Education',
    description:
      'City College of San Francisco offers free adult education classes including GED preparation, ESL, citizenship, and career training.',
    what_they_offer:
      '- Free GED/HiSET and high school diploma preparation\n- Free ESL (English as a Second Language) classes\n- U.S. Citizenship test preparation\n- Basic skills, math, reading, writing, and computer literacy\n- Short-term career education certificates (business, culinary, custodial, home health aide, and more)\n- Pre-apprenticeship training and programs for adults with disabilities\n- Classes for parents, guardians, and foster parents\n- Multiple locations throughout San Francisco',
    how_to_get_it:
      '1. Visit the CCSF Adult Education website or a CCSF center\n2. Choose a program (English, high school diploma, citizenship, or job skills)\n3. Take placement assessment if required\n4. Register for noncredit classes\n5. Most adult education classes are free of charge',
    timeframe: 'Ongoing (semester-based)',
    link_text: 'Enroll Now',
  },
  'alameda-adult-school': {
    name: 'Oakland Adult & Career Education',
    description:
      'Oakland Adult & Career Education (OACE), part of Oakland Unified School District, provides classes for adults including GED and high school diploma preparation, ESL, and career training.',
    what_they_offer:
      '- GED and high school diploma programs\n- ESL (English as a Second Language) classes\n- Free ESL for OUSD parents through the Family Literacy Program\n- Healthcare training (Phlebotomy Technician, Clinical Medical Assistant, EKG Technician, Medical Billing & Coding) in partnership with CALRegional\n- Classes at multiple Oakland locations',
    how_to_get_it:
      '1. Attend a general student registration session (held before each term; registration for the Spring 2027 term opens in February)\n2. Complete registration and assessment at the OACE testing center\n3. Enroll in appropriate classes\n4. Office hours Monday-Thursday, 9am-4pm; call with questions',
    timeframe: 'Ongoing (term-based registration)',
    link_text: 'Register Now',
  },
  'smc-adult-education': {
    name: 'San Mateo Adult & Career Education',
    description:
      'San Mateo Adult & Career Education (SMACE) offers free and low-cost classes for adults including ESL, GED and high school diploma, citizenship, and career training.',
    what_they_offer:
      '- English (ESL) classes, including ESL citizenship preparation\n- Self-paced GED and high school diploma classes\n- Career technical education in high-demand fields (such as pharmacy technician), including EDD-approved courses\n- Active adult and older adult classes (such as free AI basics workshops for adults 55+)\n- Career services and job search tools',
    how_to_get_it:
      '1. Browse the course catalog on the SMACE website\n2. Enroll online or visit the campus at 789 East Poplar Ave\n3. Take placement test for ESL if needed\n4. Enroll in classes',
    timeframe: 'Ongoing (semester-based)',
    link_text: 'Enroll Now',
  },
  'scusd-adult-education': {
    name: 'Silicon Valley Adult Education (San Jose)',
    description:
      'Silicon Valley Adult Education, run by the Metropolitan Education District (MetroED), provides classes for adults in San Jose including ESL, high school diploma, GED/HiSET, and career technical education.',
    what_they_offer:
      '- ESL (English) classes\n- High school diploma program\n- GED and HiSET preparation, plus a regional testing center\n- Career and technical education courses\n- College and career planning',
    how_to_get_it:
      '1. Register online or visit the campus at 760 Hillsdale Avenue\n2. Complete registration\n3. Take placement assessment if required\n4. Enroll in appropriate classes\n5. Office hours: Monday-Thursday 8am-8:30pm, Friday 8am-4:30pm',
    timeframe: 'Ongoing (term-based)',
    link_text: 'Register Now',
  },
  'khan-academy': {
    name: 'Khan Academy',
    description:
      'Khan Academy provides free online education with video lessons and practice exercises covering math, science, humanities, SAT prep, and more.',
    what_they_offer:
      '- Free video lessons on thousands of topics\n- Practice exercises with instant feedback\n- Personalized learning dashboard\n- Test prep (including SAT practice)\n- 840+ free courses in K-12 math, science, English language arts, social studies, economics, and computing\n- Life skills courses\n- Early college-level courses',
    how_to_get_it:
      '1. Visit khanacademy.org\n2. Create a free account\n3. Start learning at your own pace\n4. Track progress on personalized dashboard\n5. Available on web and mobile apps',
    timeframe: 'Always available',
    link_text: 'Start Learning',
  },
  'free-library-tutoring': {
    name: 'Free Library Tutoring Programs',
    description:
      'Bay Area public libraries offer free tutoring and homework help programs for students of all ages, including online tutoring services available with a library card.',
    what_they_offer:
      '- Free one-on-one tutoring (in-person and online)\n- Homework help in all subjects\n- Reading and literacy support\n- Math tutoring\n- Test prep resources (varies by library)\n- Online tutoring through Brainfuse or Tutor.com (varies by library)',
    how_to_get_it:
      '1. Get a free library card from your local library\n2. Check library website for tutoring programs\n3. Many libraries offer Brainfuse HelpNow or similar online tutoring (San Francisco Public Library offers live one-on-one help from Brainfuse)\n4. In-person tutoring schedules vary by location\n5. Some programs require appointments',
    timeframe: 'Ongoing (varies by library)',
    link_text: 'Find Your Library',
  },
  'trio-upward-bound': {
    name: 'TRIO Upward Bound',
    description:
      'TRIO Upward Bound helps high school students from low-income families and first-generation college students prepare for and succeed in higher education.',
    what_they_offer:
      '- Academic tutoring and instruction\n- College campus visits and exploration\n- SAT/ACT preparation\n- Financial aid and scholarship guidance\n- Summer programs on college campuses\n- Mentoring and personal counseling\n- Help with college applications',
    how_to_get_it:
      '1. Must have completed 8th grade and be ages 13-19\n2. Must be low-income or potential first-generation college student\n3. Programs are run by colleges and community organizations; availability varies by school\n4. Contact local Upward Bound program to apply\n5. Application typically includes interview and assessment',
    timeframe: 'During school year and summer',
    link_text: 'Find a Program',
  },
  eops: {
    name: 'EOPS/CARE (Extended Opportunity Programs)',
    description:
      'EOPS provides academic and financial support to low-income community college students, while CARE offers additional support to single parents on public assistance.',
    what_they_offer:
      '- Priority registration\n- Book vouchers and supplies\n- Academic counseling\n- Transfer assistance\n- Grant aid (in addition to other financial aid)\n- CARE program: extra support services for single parents receiving public assistance\n- NextUp/Guardian Scholars: support for current and former foster youth',
    how_to_get_it:
      '1. Must be enrolled at California Community College\n2. Must meet income eligibility requirements\n3. Must be educationally disadvantaged\n4. Generally must enroll full-time (12 units; some exceptions apply)\n5. Apply through college EOPS office\n6. CARE: must be single parent receiving CalWORKs/TANF',
    timeframe: 'Ongoing',
    link_text: 'Find Your College',
  },
  'school-meals-program': {
    name: 'Free & Reduced School Meals',
    description:
      'Under California Universal Meals, public school districts, county offices of education, and charter schools must offer a free breakfast and lunch every school day to any TK-12 student who wants one, regardless of family income.',
    what_they_offer:
      '- Free breakfast and lunch each school day for all TK-12 public school students who request a meal\n- No income requirement for these two daily meals\n- Nutritious meals meeting federal nutrition standards\n- Available during school year\n- Some districts offer summer meal programs',
    how_to_get_it:
      "1. Ask for breakfast or lunch at your public or charter school - no application is needed to get the two free daily meals\n2. Still complete your school's meal application or Alternative Income Form if asked\n3. The form helps your school get funding and can qualify your family for other benefits, like SUN Bucks (Summer EBT)\n4. Children in CalFresh, CalWORKs, foster care, or experiencing homelessness are automatically eligible for free meals\n5. Private schools set their own policies - check with the school",
    timeframe: 'School year',
    link_text: 'Learn More',
  },
  'summer-meals': {
    name: 'Summer Meals for Kids',
    description:
      'Free summer meals are available for children and teens 18 and under at schools, parks, libraries, and community sites throughout the Bay Area when school is out.',
    what_they_offer:
      '- Free breakfast and/or lunch\n- No registration required at most open sites\n- No income verification at open sites\n- Available at parks, libraries, schools, community centers\n- Open to children 18 and under',
    how_to_get_it:
      "1. Check the California Department of Education's Summer Meal Service Sites list (updated each summer)\n2. Or use the CA Meals for Kids mobile app to find nearby sites\n3. Check site days and meal times before you go\n4. At most open sites, just show up - no paperwork required\n5. Sites operate during summer vacation and other school breaks",
    timeframe: 'Summer months (typically June-August; site list updated each year)',
    link_text: 'Find Sites',
  },
  ymca: {
    name: 'YMCA',
    description:
      'The YMCA provides community programs and facilities focused on youth development, healthy living, and social responsibility, with financial assistance available to ensure access for all.',
    what_they_offer:
      '- Sliding-scale membership rates\n- Fitness facilities and classes\n- Youth sports and programs\n- Childcare and after-school care\n- Swimming lessons and pools\n- Community events and activities',
    how_to_get_it:
      '1. Find your local YMCA\n2. Inquire about membership options\n3. Ask about financial assistance\n4. Complete membership application\n5. Provide income documentation if needed\n6. Receive reduced-rate membership',
    timeframe: 'Ongoing',
    link_text: 'Find Membership',
  },
  'bacn-emergency-childcare': {
    name: 'Bay Area Crisis Nursery - Emergency Childcare',
    description:
      'Bay Area Crisis Nursery provides free emergency childcare for families in crisis, offering a safe, nurturing environment for young children while parents address urgent situations.',
    what_they_offer:
      '- FREE emergency childcare\n- For children birth to age 6\n- Up to 30 days per 6 months\n- Maximum 60 days per year\n- Safe, nurturing environment\n- Helps families during crisis',
    how_to_get_it:
      "1. Call Bay Area Crisis Nursery\n2. Explain your emergency situation\n3. Complete intake process\n4. Provide child's information\n5. Drop off child during operating hours\n6. Access ongoing support as needed",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'california-state-preschool': {
    name: 'California State Preschool Program',
    description:
      'The California State Preschool Program provides free or low-cost, high-quality preschool education to income-eligible families, preparing 3- and 4-year-olds for kindergarten success.',
    what_they_offer:
      '- Free or low-cost part-day and full-day preschool\n- For children ages 3-4\n- Developmentally, culturally, and linguistically appropriate curriculum\n- Kindergarten readiness focus\n- Parent education and referrals to health and social services\n- Includes meals and snacks',
    how_to_get_it:
      '1. Check income eligibility requirements\n2. Find participating preschool providers (school districts, colleges, and community agencies)\n3. Complete application process\n4. Provide income documentation\n5. Submit required paperwork\n6. Enroll child once approved',
    timeframe: 'Ongoing',
    link_text: 'Find Providers',
  },
  'calworks-child-care': {
    name: 'CalWORKs Child Care',
    description:
      'CalWORKs Child Care provides free or subsidized childcare for families receiving CalWORKs benefits, helping parents participate in work or training activities through three progressive stages.',
    what_they_offer:
      '- Free or subsidized child care\n- Stage 1: County-administered (current CalWORKs)\n- Stage 2: Transitional (leaving CalWORKs)\n- Stage 3: Long-term subsidized care\n- Supports work and training\n- Continuous coverage through stages',
    how_to_get_it:
      '1. Must be receiving CalWORKs benefits\n2. Contact your county welfare office\n3. Request child care assistance\n4. Choose approved child care provider\n5. Complete required paperwork\n6. Transition through stages as eligible',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'childrens-council-sf': {
    name: "Children's Council San Francisco",
    description:
      "Children's Council San Francisco helps income-eligible families access subsidized childcare, providing partial or complete coverage of childcare costs through state-funded programs.",
    what_they_offer:
      '- Partial or complete childcare coverage\n- For children ages 0-13\n- State-funded subsidy programs\n- Help finding quality care\n- Ongoing support and resources\n- Multiple program options',
    how_to_get_it:
      "1. Check income eligibility requirements\n2. Contact Children's Council\n3. Complete subsidy application\n4. Provide income documentation\n5. Choose approved childcare provider\n6. Receive ongoing subsidy support",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'choices-for-children': {
    name: 'Choices for Children',
    description:
      'Choices for Children provides subsidized childcare services to income-eligible families in Santa Clara County, helping parents work or attend school while their children receive quality care.',
    what_they_offer:
      '- Subsidized child care services\n- For income-eligible families\n- Multiple childcare options\n- Quality care for children\n- Supports working parents\n- Help with childcare costs',
    how_to_get_it:
      '1. Check income eligibility requirements\n2. Contact Choices for Children\n3. Complete application process\n4. Provide income documentation\n5. Choose approved childcare provider\n6. Receive subsidy based on funding',
    timeframe: 'Ongoing (based on funding availability)',
    link_text: 'Apply',
  },
  'head-start': {
    name: 'Head Start',
    description:
      'Head Start is a federally-funded program providing free, comprehensive early childhood education, health, nutrition, and family support services to low-income children and families.',
    what_they_offer:
      '- Free preschool education for children ages 3-5\n- Early Head Start for pregnant women, infants, and toddlers\n- Comprehensive child development\n- Health and nutrition services\n- Family support programs\n- Special needs support included',
    how_to_get_it:
      '1. Families qualify with income at or below the federal poverty guidelines\n2. Families receiving TANF, SSI, or SNAP, children in foster care, and children experiencing homelessness also qualify\n3. Find a local Head Start program with the HeadStart.gov Center Locator\n4. Contact the program to apply and provide income and family documentation\n5. For help finding a program, call 1-866-763-6481',
    timeframe: 'Ongoing',
    link_text: 'Find Programs',
  },
  'a-greener-source': {
    name: 'A Greener Source',
    description:
      'A Greener Source is an office furniture decommissioning company that keeps unwanted furniture out of landfills by donating it at no cost to registered nonprofits, schools, churches, and charities.',
    what_they_offer:
      '- Free office desks and workstations\n- Chairs (office, conference, guest)\n- Filing cabinets and storage\n- Conference tables\n- Cubicle systems and panels\n- Other office furnishings as available\n- Free curbside delivery within 50 miles of the project site on the removal date',
    how_to_get_it:
      '1. Register your nonprofit organization at agreenersource.com\n2. Browse available furniture inventory online\n3. Request items through the website (keep requesting if not approved at first)\n4. Confirm approval and schedule delivery; have staff or volunteers on site to carry items inside\n5. Overstock items at the Hayward warehouse can be picked up by appointment',
    timeframe: 'Ongoing',
    link_text: 'Register',
  },
  'alameda-county-property-salvage': {
    name: 'Alameda County Property & Salvage Donations',
    description:
      "Alameda County's General Services Agency donates surplus office furnishings from its Property & Salvage warehouse to qualified nonprofits that contract with the County to provide community services. Other nonprofits and the public can buy surplus items at low prices.",
    what_they_offer:
      '- Free in-kind donations of surplus office furniture for qualified nonprofits\n- Low-cost surplus and gently used office furniture for sale ("pennies on the dollar")\n- Warehouse shopping Thursdays and Fridays, 9 am-3 pm (closed 12-12:30 pm)\n- Availability varies based on county surplus',
    how_to_get_it:
      '1. For free donations, your nonprofit must be in contract with Alameda County as a provider of community services\n2. Call the Property & Salvage office to request a donation\n3. Or visit the warehouse on Thursday or Friday to shop surplus items for sale\n4. Arrange pickup of approved or purchased items',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'building-resources': {
    name: 'Building Resources',
    description:
      'Building Resources of San Francisco is a nonprofit 501(c)(3) reuse yard that sells low-cost salvaged and donated residential, commercial, and landscaping building materials.',
    what_they_offer:
      '- Salvaged lumber and wood products\n- Doors, windows, and hardware\n- Plumbing fixtures\n- Kitchen and bathroom cabinets\n- Tile and landscaping materials\n- Reclaimed and vintage finds (stained glass, light fixtures, and more)',
    how_to_get_it:
      '1. Visit the Building Resources yard (open 9 am-4:30 pm, 7 days a week)\n2. Browse available materials in person or at shop.buildingresources.org\n3. Pay low reuse prices\n4. Transport materials yourself\n5. Donate usable materials 9 am-3 pm',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'california-federal-surplus-program': {
    name: 'California Federal Surplus Property Program',
    description:
      'The California Department of General Services\' Federal Surplus Personal Property Program (FSPP) obtains federal surplus property for qualifying public agencies and nonprofit organizations ("donees") in California, for a service and handling fee instead of the full cost.',
    what_they_offer:
      "- Federal surplus personal property for your organization's operations\n- Items may include furniture, office equipment, vehicles, electronics, tools, and more (availability varies)\n- Service and handling fee instead of purchase price (flat $100 or a percentage of original acquisition cost, e.g. 0-30% for items under $15,000)",
    how_to_get_it:
      '1. Check the federal eligibility guidelines (public agencies, schools, libraries, museums, nonprofit health providers, providers serving homeless or low-income people, programs for older adults, certain veterans and service organizations, and volunteer fire departments)\n2. Submit the donee eligibility application to DGS\n3. Once approved, request available federal surplus property\n4. Agree to use restrictions and pay the service and handling fee\n5. Pick up items directly or arrange your own pickup',
    timeframe: 'Ongoing',
    link_text: 'Apply as Donee',
  },
  'city-of-san-jose-surplus': {
    name: 'City of San José Surplus Property Donation Program',
    description:
      "Under City Council Policy 1-20, San José's Director of Public Works can donate surplus city property with an estimated value of $1,500 or less to public agencies, volunteer fire departments, and nonprofit corporations.",
    what_they_offer:
      '- Donated surplus city property valued at $1,500 or less\n- Items are posted on the Public Works surplus property page when available\n- Availability varies (the list may be empty between donations)',
    how_to_get_it:
      '1. Must be a public or government agency, volunteer fire department, or nonprofit corporation\n2. Check the Public Works surplus property page for items available for donation\n3. Submit the Donation Request and Disclaimer Form by email to the Public Works contact listed on the page\n4. Arrange pickup of approved donations',
    timeframe: 'Ongoing - subject to availability',
    link_text: 'Learn More',
  },
  'santa-clara-county-surplus-donations': {
    name: 'Santa Clara County Surplus Property Donation Program',
    description:
      'The County of Santa Clara Procurement Department donates County surplus property at no cost to public agencies in the County and private nonprofits working for public benefit in the County.',
    what_they_offer:
      '- County surplus goods such as office furniture, seating, and supplies (availability varies)\n- Items provided free of charge\n- When several organizations request the same items, recipients are chosen by random selection and quantities may be limited',
    how_to_get_it:
      '1. Must be a public agency in the County, or a private nonprofit currently working for public benefit in the County\n2. Write a letter on agency letterhead, signed by the approving authority, identifying your organization as a nonprofit and describing how the property will be used\n3. Mail it to Director of Procurement, Procurement Department, 2310 North First Street, Suite 201, San Jose, CA 95131-1040\n4. Wait for notification and arrange pickup of allocated items',
    timeframe: 'Ongoing',
    link_text: 'Request Donation',
  },
  'santa-clara-county-library-surplus': {
    name: 'Santa Clara County Library District Surplus Property Donations',
    description:
      "The Santa Clara County Library District's Donation Program gives surplus library property at no cost to local government agencies and private nonprofits working for the public benefit in Santa Clara County.",
    what_they_offer:
      "- Surplus library property for your organization's business and operational needs (availability varies)\n- Items provided at no cost\n- When several organizations request the same items, the Library decides (possibly by random selection) and may limit quantities",
    how_to_get_it:
      '1. Must be a local government agency, or a private nonprofit currently working for the public benefit in Santa Clara County\n2. Write a letter on agency letterhead identifying your organization as a nonprofit or public agency, describing how the property will be used, signed by the approving authority\n3. Send it to the Procurement Manager, Santa Clara County Library District Services & Support Center, 1370 Dell Avenue, Campbell, CA 95008\n4. Questions: SCCLDProcurement@lib.sccgov.org\n5. Arrange pickup if your request is approved',
    timeframe: 'Ongoing',
    link_text: 'Program Details',
  },
  'sf-virtual-warehouse': {
    name: 'San Francisco Virtual Warehouse',
    description:
      "San Francisco's Virtual Warehouse, run by the SF Environment Department on the Rheaply platform, lets nonprofits and schools request free surplus items from City departments.",
    what_they_offer:
      '- Surplus City items such as office furniture, supplies, and equipment (availability varies)\n- Online platform to view and request available items\n- All items free of charge',
    how_to_get_it:
      '1. Complete the Virtual Warehouse Non-Profit Sign Up Form (have your EIN, 501(c)(3) or other tax ID document, mission statement, and staff emails ready)\n2. SF Environment verifies your organization is a registered 501(c)(3) nonprofit in good standing (or school) and emails next steps within 2-3 weeks\n3. Create your Rheaply account to view and request available items\n4. Handle all pickup and transportation yourself',
    timeframe: 'Ongoing',
    link_text: 'Enrollment Instructions',
  },
  'scrap-sf': {
    name: "SCRAP (Scroungers' Center for Re-usable Art Parts)",
    description:
      'SCRAP is a San Francisco creative reuse nonprofit whose Arts & Education Materials Depot offers ever-changing, affordable donated materials for teachers, artists, students, and makers, plus free workshops and giveaways for educators.',
    what_they_offer:
      '- Fabric, yarn, and sewing notions\n- Paper, scrapbooking, and school/office supplies\n- Art and craft materials, beads, and frames\n- Wood, metal, glass, and tile in the Materials Bay\n- A free section\n- Free monthly teacher workshops (with $25 of free materials) and twice-yearly free teacher giveaways',
    how_to_get_it:
      '1. Visit the SCRAP Depot at 141 Industrial St. (Tuesday-Sunday, 10 am-6 pm)\n2. Browse and buy low-cost materials\n3. Educators can register for free teacher workshops and giveaways on Eventbrite\n4. Donate materials Tuesday-Saturday (appointment needed for more than 2 boxes)',
    timeframe: 'Ongoing',
    link_text: 'Visit SCRAP',
  },
  'smc-surplus-property': {
    name: 'San Mateo County Surplus Property Program',
    description:
      "The San Mateo County Sustainability Department's Surplus Property Program offers retired County furniture, office supplies, electronics, and more at no cost to cities, schools, and certified 501(c) nonprofits located in San Mateo County before items go to public auction.",
    what_they_offer:
      '- Office furniture (desks, chairs, tables)\n- Office supplies\n- Electronics and other equipment\n- Occasional "Shopping Days" to pick up items directly during large County moves\n- All items free of charge for eligible organizations',
    how_to_get_it:
      '1. Must be a city, school, or certified 501(c) nonprofit located in San Mateo County (nonprofits must email a current W-9 to SUST_Surplus@smcgov.org)\n2. View listings at govdeals.com/SanMateoCounty, register for a bidder account, and subscribe to the Community Partners Tier\n3. Request items for free while they are in the Community Partners Tier (or before an auction ends by emailing the item link)\n4. Looking for something not listed? Submit the Reuse Request Form and the County will contact you if it becomes available\n5. Your organization handles removal, packing, loading, and transportation',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'federal-social-security-retirement-benefits-for-child': {
    name: 'Social Security: Retirement Benefits for Children',
    description:
      'Replacement income for underaged children of qualified retirees and families receiving retirement benefits.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is 17 or younger, 18-19 and in K-12 school full time, or any age with a disability that began at age 21 or younger\n- The applicant’s marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant is the child of a person who is receiving retirement or disability benefits\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-supplemental-security-income-ssi-for-child': {
    name: 'Social Security: Supplemental Security Income (ssi) for Children',
    description:
      'Monthly cash payments to meet the basic needs of children with disabilities and caretakers with limited income, savings, or other resources. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is under 18 years\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant has a disability or impairment\n- The applicant has limited income and resources\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-centers-for-medicare-with-disability': {
    name: 'Medicare/Medicaid: Medicare with Disabilities',
    description:
      'A health insurance program for Americans aged 65 and older, and for people with disabilities.',
    what_they_offer: 'Administers Medicare, Medicaid, and the Health Insurance Exchanges.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is 65 or older, or has a qualifying disability, End-Stage Renal Disease, or ALS\n- The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veteran-s-pension-with-disability': {
    name: "VA: Veteran's Pension with Disabilities",
    description:
      'Monthly payments to wartime veterans with specific age, disability, income, or net worth.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant meets at least one of the following: is 65 or older, has a permanent and total disability, is a nursing home patient because of a disability, or receives Social Security disability or SSI benefits\n- The applicant has limited income and net worth\n- The applicant served during a wartime period\n- The applicant’s discharge was not dishonorable\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veteran-readiness-and-employment-vr-e': {
    name: 'VA: Veteran Readiness And Employment (vr&e)',
    description:
      'Employment support for service members and veterans with a disability that limits their ability to work.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The applicant did not receive a dishonorable discharge - The applicant has a VA service-connected disability rating of at least 10% - Active-duty service members need a pre-discharge (memorandum) rating of at least 20%, or a severe injury or illness\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-combat-related-special-compensation-crsc': {
    name: 'DOD: Combat-related Special Compensation (crsc)',
    description:
      'Tax-free monthly pay for military retirees with combat-related disabilities who waive part of their retired pay for VA compensation.',
    what_they_offer:
      'Restores retired pay that is offset by VA compensation for combat-related disabilities.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is entitled to military retired pay\n- The applicant has a VA disability rating of at least 10%\n- The applicant’s VA compensation is deducted from retired pay\n- The disability is combat-related\n- File a CRSC application with your branch of service\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-ticket-to-work-program': {
    name: 'Social Security: Ticket To Work Program',
    description:
      'Career development for Social Security disability beneficiaries ages 18 to 64 years who would like to work.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is between 18-64 years\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant receives Social Security disability benefits\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-supplemental-security-income-ssi': {
    name: 'Social Security: Supplemental Security Income (ssi)',
    description:
      'Financial assistance to adults with disabilities, and people 65 and older without disabilities who meet specific financial limits. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant is 65 or older, or is blind or has a disability\n- The applicant has limited income and resources\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-social-security-disability-insurance-for-child-wit': {
    name: 'Social Security: Social Security Disability Insurance for Children with Disabilities',
    description:
      'Financial assistance to adult children with disabilities who are unable to work and whose parents receive disability benefits. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is at least 18 years\n- The applicant’s marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant has a disability that began at age 21 or younger\n- The applicant is the child of a person who is receiving disability benefits\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-social-security-disability-insurance': {
    name: 'Social Security: Social Security Disability Insurance',
    description:
      'Financial assistance to people with disabilities. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- You worked and paid Social Security taxes on your earnings\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant has a disability or impairment\n- The applicant is unable to work for a year or more because of a disability\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-financial-assistance-and-social-services-fass': {
    name: 'BIA: Financial Assistance And Social Services (fass)',
    description:
      'Direct assistance to American Indians and Alaska Natives, including financial, child, burial, emergency, and adult care assistance.',
    what_they_offer:
      'The Bureau of Indian Affairs enhances the quality of life and protects and improves the trust assets of American Indians, Indian tribes, and Alaska Natives.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has limited income and resources\n- The applicant is a member of an American Indian Tribe or an Alaska Native\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-federal-retirement-thrift-savings-plan-tsp': {
    name: 'TSP: Thrift Savings Plan (tsp)',
    description:
      "A retirement savings and investment plan sponsored by the Federal Government for members of the uniformed services and federal employees. The TSP offers similar savings and tax benefits that private corporations offer under '401(k)' plans.",
    what_they_offer:
      'Helps current and former civilian employees and members of the uniformed services prepare for their retirement with the Thrift Savings Plan (TSP).',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is a federal civilian employee or a member of the uniformed services, including the Ready Reserve\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-retirement-benefits-for-parents': {
    name: 'Social Security: Retirement Benefits for Parents',
    description: 'Replacement income for qualified retirees and their families.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements: - The applicant is the spouse or ex-spouse of a person who receives retirement or disability benefits - The applicant is caring for that person’s child who is 15 or younger or has a disability - The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-centers-for-medicare-savings-programs-msp': {
    name: 'Medicare/Medicaid: Medicare Savings Programs (msp)',
    description:
      'Get help paying Medicare insurance, like deductibles, coinsurance, and copayments.',
    what_they_offer: 'Administers Medicare, Medicaid, and the Health Insurance Exchanges.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has Medicare Part A\n- The applicant has limited income and resources\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veteran-s-pension': {
    name: "VA: Veteran's Pension",
    description:
      'Monthly payments to wartime veterans with specific age, disability, income, or net worth criteria.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant meets at least one of the following: is 65 or older, has a permanent and total disability, is a nursing home patient because of a disability, or receives Social Security disability or SSI benefits\n- The applicant has limited income and net worth\n- The applicant served during a wartime period\n- The applicant’s discharge was not dishonorable\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-supplemental-security-income-ssi-for-adults': {
    name: 'Social Security: Supplemental Security Income (ssi) for Adults',
    description:
      'Financial assistance to meet basic needs for food, clothing, and shelter for people who are older or with disabilities. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is 65 or older, or is blind or has a disability\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant has limited income and resources\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-retirement-benefits': {
    name: 'Social Security: Retirement Benefits',
    description: 'Replacement income for qualified retirees and their families.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant worked and paid Social Security taxes for at least 10 years\n- The applicant is at least 62 years\n- The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-coal-miner-worker-s-compensation': {
    name: "Dept of Labor: Coal Miner Worker's Compensation",
    description:
      'Compensation to coal miners who were totally disabled by black lung disease (pneumoconiosis) or surviving spouses of miners whose deaths are attributable to this disease.&nbsp;Also provides medical coverage for treatment of related lung diseases.',
    what_they_offer:
      'Promotes and improves the welfare, working conditions, opportunities, benefits and rights of wage earners, job seekers, and retirees of the United States.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant worked in the coal mining industry\n- The applicant is totally disabled by black lung disease from coal mine work\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-coal-miner-worker-s-compensation-for-surviving-spo': {
    name: "Dept of Labor: Coal Miner Worker's Compensation For Surviving Spouse",
    description:
      'Compensation to surviving spouses of coal miners totally disabled by or whose deaths are attributable to black lung disease (pneumoconiosis).',
    what_they_offer:
      'Promotes and improves the welfare, working conditions, opportunities, benefits and rights of wage earners, job seekers, and retirees of the United States.',
    how_to_get_it:
      "Eligibility requirements:\n- The deceased worked in the coal mines and their death was due to black lung disease (pneumoconiosis)\n- The applicant's relationship to the deceased is: spouse\n\nVisit the official website or call for more information.",
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-presidential-memorial-certificate': {
    name: 'VA: Presidential Memorial Certificate',
    description:
      'An engraved Presidential Memorial Certificate (PMC) signed by the current president honoring the military service of a veteran or reservist.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The deceased was a veteran or reservist who is eligible for burial in a VA national cemetery - The applicant is the next of kin, another family member, or a close friend\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veterans-burial-allowance': {
    name: 'VA: Veterans Burial Allowance',
    description: 'Assistance with burial, funeral, and transportation costs of a deceased veteran.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The applicant paid burial costs that will not be reimbursed - The deceased did not receive a dishonorable discharge - The death is connected to service or VA: a service-connected disability, VA care or travel to it, a pending claim, or VA compensation or pension - If the death was not service-connected, file within 2 years after burial (some exceptions apply)\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-survivors-pension-for-spouse': {
    name: 'VA: Survivors Pension for Spouses',
    description:
      'Monthly payments to surviving spouses of wartime veterans with certain income and net worth limits.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      "Eligibility requirements:\n- The deceased served in the active military\n- The deceased's service status is: honorable, general or other than dishonorable discharge\n- The applicant’s marital status is unmarried or widowed\n- The applicant’s relationship to the deceased is: spouse\n\nVisit the official website or call for more information.",
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-survivors-pension-for-child-with-disabilities': {
    name: 'VA: Survivors Pension for Children with Disabilities',
    description:
      'Monthly payments to qualified unmarried dependent children with disabilities of wartime veterans with certain income and net worth limits.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased served during a wartime period\n- The deceased’s discharge was not dishonorable\n- The applicant became unable to care for themself because of a disability before age 18\n- The applicant’s marital status is unmarried\n- The applicant’s relationship to the deceased is: child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veterans-medallions': {
    name: 'VA: Veterans Medallions',
    description:
      'A headstone medallion, grave marker, and Presidential Memorial Certificate for eligible veterans buried in a private cemetery.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The deceased served in the military and was discharged under honorable conditions, or died on active duty - The deceased is buried in a private cemetery with a permanent, privately purchased headstone - The applicant is a family member, personal representative, cemetery or funeral home, or Veterans Service Organization\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-veterans-headstone-and-grave-marker': {
    name: 'VA: Veterans Headstone And Grave Marker',
    description:
      'A headstone, grave or niche marker, or medallion to honor a veteran, service member, or eligible family member.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The deceased was a veteran without a dishonorable discharge, or a service member who died on active duty - The deceased is buried in an unmarked grave, or died on or after November 1, 1990 and has a privately purchased headstone - Spouses and dependents buried in national, state, or military cemeteries may also be eligible\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-life-insurance-for-survivors-of-veterans': {
    name: 'VA: Life Insurance for Survivors Of Veterans',
    description: "Payment from a veteran's or service member's life insurance policy.",
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased served in the active military\n- The service status of the deceased is: active-duty service member, honorable, general or other than dishonorable discharge, retired from the service, or member of the National Guard/Reserves\n- The applicant’s relationship to the deceased is: spouse, child, parent, or other family member\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-dependency-and-indemnity-compensation-dic': {
    name: 'VA: Dependency And Indemnity Compensation (dic)',
    description:
      'Tax-free financial assistance to eligible dependents, spouses, or parents of service members and veterans.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The deceased served in the active military - One of the following applies to the deceased: died on active duty or in training, died from a service-connected illness or injury, or was rated totally disabled for a certain period before death - The applicant is a surviving spouse, a child (under 18, or under 23 in school), or a parent\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-civilian-health-and-medical-program-of-the-va-cham': {
    name: 'VA: Civilian Health And Medical Program Of The Va (champva)',
    description:
      'Health insurance for dependents and surviving spouses covering some health care services, supplies, and pharmacy benefits.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The veteran is rated permanently and totally disabled, or died from a service-connected disability, or was rated permanently and totally disabled at death - The applicant is the spouse, surviving spouse, or dependent child of that veteran - The applicant is not eligible for TRICARE - Some survivors of line-of-duty deaths may also qualify\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-burial-benefits': {
    name: 'DOD: Burial Benefits',
    description:
      'Burial and transport assistance for the deceased, and travel support for the spouse, children, and immediate family members of the service member.',
    what_they_offer:
      'Provides support for qualified spouses, children, and other family members of deceased service members.',
    how_to_get_it:
      "Eligibility requirements:\n- The deceased served in the active military\n- The service status of the deceased is: active-duty member\n- One of the following applies to the deceased: died on active duty\n- The applicant's relationship to the deceased is: spouse, child, parent, or other family member\n\nVisit the official website or call for more information.",
    link_text: 'Official Website',
  },
  'federal-social-security-lump-sum-death-benefit': {
    name: 'Social Security: Lump-sum Death Benefit',
    description:
      'Financial assistance of $255 to surviving spouses of a deceased person who qualified for Social Security benefits.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The deceased died within the last two years\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: spouse or child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-additional-disability-benefits-for-veterans': {
    name: 'VA: Additional Disability Benefits For Veterans',
    description:
      'Grants for people with a disability related to their military service to support with adaptive-equipment, special vehicles, clothing, dental assistance, and more.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has a disability or impairment\n- The applicant served in the active military\n- The applicant’s service status is: active-duty service member, Honorable, general or other than dishonorable discharge, or retired from the service\n- The applicant’s disability was caused or made worse by their active-duty military service\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-financial-assistance-and-social-services-fass-buri': {
    name: 'BIA: Financial Assistance And Social Services (fass) - Burial Assistance',
    description:
      'Burial assistance for deceased American Indians who do not have resources for funeral expenses or with certain income and net worth limits.',
    what_they_offer:
      'The Bureau of Indian Affairs enhances the quality of life and protects and improves the trust assets of American Indians, Indian tribes, and Alaska Natives.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased was a member of a federally recognized American Indian Tribe or an Alaska Native.\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-parents-caring-for-a-child': {
    name: 'Social Security: Survivors Benefits for Parents Caring For A Child',
    description:
      'Social Security survivors benefits to the person providing care for the child of a deceased worker.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements: - The deceased worked and paid Social Security taxes - The applicant’s marital status is unmarried or widowed - The applicant is a US citizen or an eligible non-citizen - The applicant is caring for the deceased worker’s child who is 15 or younger or has a disability\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-annuity-for-military-surviving-spouses': {
    name: 'DOD: Annuity For Military Surviving Spouses',
    description: 'Financial support for surviving spouses of members of the uniformed services.',
    what_they_offer:
      'Provides support for qualified spouses, children, and other family members of deceased service members.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased was a retired member of the uniformed services\n- The applicant was married to the deceased at the time of death and has not remarried\n- The applicant does not qualify for another military survivor annuity\n- The deceased retired before September 21, 1972 and died before March 21, 1974, or was a reservist eligible for retired pay at age 60 who died before October 1, 1978\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-education-benefits-gi-bill-for-survivors': {
    name: 'VA: Education Benefits (gi Bill) for Survivors',
    description: 'VA education benefits or job training for dependents and survivors of a veteran.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The veteran or service member died, is missing in action or captured, or is permanently and totally disabled because of service - The applicant is the spouse or child of that person\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-child-with-disabilities': {
    name: 'Social Security: Survivors Benefits for Children with Disabilities',
    description:
      'Social Security survivors benefits to a child, stepchild, grandchild, or adopted child with disabilities of eligible workers. You only need one application to apply for all SSA benefits.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      "Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The applicant is any age with a disability that began at age 21 or younger\n- The applicant's marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: child\n\nVisit the official website or call for more information.",
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-spouse-with-disabilities': {
    name: 'Social Security: Survivors Benefits for Spouses with Disabilities',
    description:
      'Benefits for surviving spouses and certain divorced spouses with disabilities. Eligible survivors must have a disability that prevents them from working for more than a year. You only need one application to apply for all SSA benefits.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The applicant is at least 50 years\n- The applicant’s marital status is widowed or divorced\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: spouse\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-public-safety-officers-educational-assistance-prog': {
    name: "DOJ: Public Safety Officers' Educational Assistance Program",
    description:
      'Financial assistance for higher education to spouses and children of police, fire, and emergency public safety officers who were killed, or permanently and totally disabled, in the line of duty.',
    what_they_offer:
      'Offers financial and educational support to help families of fallen public safety officers.',
    how_to_get_it:
      'Eligibility requirements:\n- The officer died, or was permanently and totally disabled by a catastrophic injury, in the line of duty\n- The applicant’s relationship to the officer is: spouse or child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-public-safety-officers-death-benefits': {
    name: "DOJ: Public Safety Officers' Death Benefits",
    description:
      'A one-time benefit for survivors of law enforcement officers, firefighters, and other first responders whose deaths were related to an injury sustained during the line of duty.',
    what_they_offer:
      'Offers financial and educational support to help families of fallen public safety officers.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased was a public safety officer who died in the line of duty\n- The applicant’s relationship to the deceased is: spouse, child, parent, or other family member\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-burial-flag': {
    name: 'VA: Burial Flag',
    description:
      'A United States flag for the coffin or urn in honor of the military service member.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The deceased was a veteran or reservist with qualifying service - The applicant is the next of kin or a close friend\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-home-loan-program-for-survivors': {
    name: 'VA: Home Loan Program for Survivors',
    description: 'A VA-backed home loan to surviving spouses of veterans.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - The applicant is the spouse of a veteran who is missing in action or a prisoner of war, or - The applicant is the surviving spouse of a veteran who died in service or from a service-connected disability and has not remarried (remarriage at 57 or older, or before December 16, 2003, may not disqualify), or - The applicant is the surviving spouse of a veteran who was totally disabled, in certain situations\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-child': {
    name: 'Social Security: Survivors Benefits for Children',
    description:
      'Offers Social Security survivors benefits to a child, stepchild, grandchild, or adopted child of eligible workers.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The applicant is 17 or younger, or 18-19 and in K-12 school full time\n- The applicant’s marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-survivor-benefit-plan': {
    name: 'DOD: Survivor Benefit Plan',
    description:
      "Offers up to 55% of a service member's retired pay for survivors of active duty service members and some retired and reserve members.",
    what_they_offer:
      'Provides support for qualified spouses, children, and other family members of deceased service members.',
    how_to_get_it:
      'Eligibility requirements: - The deceased was an active-duty service member, a military retiree, or a member of the National Guard or Reserves - Retirees must have elected coverage at retirement and paid premiums - Survivors of members who died on active duty or in inactive-duty training may also be covered - The applicant’s relationship to the deceased is: spouse or child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-burial-in-va-national-cemetery': {
    name: 'VA: Burial In Va National Cemetery',
    description:
      'Burial in VA national cemeteries for eligible veterans, service members, and some family members.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements: - Veterans without a dishonorable discharge, and service members who died on active duty or in training - Spouses, surviving spouses, and dependents of eligible veterans and service members - Certain National Guard and Reserve members\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-internal-revenue-tax-advantaged-retirement-plans-information': {
    name: 'IRS: Tax-advantaged Retirement Plans Information',
    description:
      'Learn about tax-advantaged retirement plans and how to manage retirement savings during changes in your life.',
    what_they_offer: 'Administers and enforces U.S. federal tax laws.',
    how_to_get_it:
      'Eligibility requirements:\n- Information is available to anyone\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-internal-revenue-tax-relief-programs-for-people-with-disabilities': {
    name: 'IRS: Tax Relief Programs For People with Disabilities',
    description:
      'Programs that help people with disabilities save money with tax-favored accounts and maintain health, independence, and quality of life',
    what_they_offer: 'Administers and enforces U.S. federal tax laws.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has a disability or impairment\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-social-security-disability-insurance-for-child': {
    name: 'Social Security: Social Security Disability Insurance for Children',
    description:
      'Financial assistance to minor children whose parents receive disability benefits. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is 17 or younger, 18-19 and in K-12 school full time, or any age with a disability that began at age 21 or younger\n- The applicant’s marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant is the child of a person who is receiving disability benefits\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-social-security-disability-insurance-for-parents': {
    name: 'Social Security: Social Security Disability Insurance for Parents',
    description:
      'Financial assistance to people with disabilities and their family members. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements: - The applicant is the spouse or ex-spouse of a person who receives disability benefits - The applicant is caring for that person’s child who is 15 or younger or has a disability - The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-social-security-disability-insurance-for-spouse': {
    name: 'Social Security: Social Security Disability Insurance for Spouses',
    description:
      'Financial assistance to people with disabilities and their family. You only need one application to apply for all disability benefits offered by SSA.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is the spouse or ex-spouse of a person who receives disability benefits\n- The applicant is at least 62, or is caring for that person’s child who is 15 or younger or has a disability\n- The marriage lasted at least 1 year (10 years for an ex-spouse)\n- The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-retirement-benefits-for-spouse': {
    name: 'Social Security: Retirement Benefits for Spouses',
    description: 'A replacement income for spouses of qualified retirees.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is the spouse or ex-spouse of a person who receives retirement or disability benefits\n- The applicant is at least 62, or is caring for that person’s child who is 15 or younger or has a disability\n- The marriage lasted at least 1 year (10 years for an ex-spouse)\n- The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-retirement-benefits-for-child-with-disabilities': {
    name: 'Social Security: Retirement Benefits for Children with Disabilities',
    description:
      'A replacement income for adult children with disabilities of qualified retirees and families receiving retirement benefits.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is any age with a disability that began at age 21 or younger\n- The applicant’s marital status is unmarried\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant is the child of a person who is receiving retirement benefits\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-public-safety-officers-disability-benefits': {
    name: "DOJ: Public Safety Officers' Disability Benefits",
    description:
      'A one-time benefit to public safety officers who were permanently and totally disabled as a result of an injury while in the line of duty.',
    what_they_offer:
      'Offers financial and educational support to help families of fallen public safety officers.',
    how_to_get_it:
      'Eligibility requirements:\n- You are a public safety officer who was catastrophically injured in the line of duty\n- The injury left you permanently and totally disabled\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-centers-for-medicare-with-retirement': {
    name: 'Medicare/Medicaid: Medicare With Retirement',
    description:
      'A health insurance program for Americans aged 65 and older, and for people with disabilities.',
    what_they_offer: 'Administers Medicare, Medicaid, and the Health Insurance Exchanges.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is at least 65 years old\n- The applicant is a US citizen or an eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-concurrent-retirement-and-disability-payments-crdp': {
    name: 'DOD: Concurrent Retirement And Disability Payments (crdp)',
    description:
      'Restores military retired pay that is reduced because of VA disability compensation. Eligibility is automatic. No application is needed.',
    what_they_offer:
      'Lets eligible retirees receive both military retired pay and VA disability compensation.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant receives military retired pay\n- The applicant has a VA disability rating of at least 50%\n- Disability (Chapter 61) retirees need at least 20 years of service\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-death-gratuity': {
    name: 'DOD: Death Gratuity',
    description:
      'Tax free payment of $100,000 to eligible survivors of members of the Armed Forces who died while on active duty or while serving in certain reserve statuses.',
    what_they_offer:
      'Provides support for qualified spouses, children, and other family members of deceased service members.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased served in the active military\n- The service status of the deceased is: active-duty service member or member of the National Guard/Reserves\n- One of the following applies to the deceased: died while on active duty or Died while on inactive-duty service training\n- The applicant’s relationship to the deceased is: spouse, child, parent, or other family member\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-disability-compensation': {
    name: 'VA: Disability Compensation',
    description:
      'A monthly tax-free payment to veterans who got sick or injured while serving in the military or whose service made an existing condition worse.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has a disability or impairment\n- The applicant served in the active military\n- The applicant’s disability was caused or made worse by their active-duty military service\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-extra-help-with-medicare-prescription-drug-plan-pa': {
    name: 'Social Security: Extra Help With Medicare Prescription Drug Plan (part D) Costs',
    description: 'Helps with the cost of prescription drugs, like deductibles and copays.&nbsp;',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has Medicare\n- The applicant has limited income and resources\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-housing-improvement-program': {
    name: 'BIA: Housing Improvement Program',
    description:
      'Helps with home repair, renovation, replacement, and new housing for American Indian and Alaska Native individuals and families with no resources for standard housing.',
    what_they_offer:
      'The Bureau of Indian Affairs enhances the quality of life and protects and improves the trust assets of American Indians, Indian tribes, and Alaska Natives.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant is a member of a federally recognized American Indian Tribe or an Alaska Native\n- The applicant’s annual income is 150% or less of the federal poverty guidelines\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-veterans-affairs-survivors-pension-for-child': {
    name: 'VA: Survivors Pension for Children',
    description:
      'Monthly payments to qualified unmarried dependent children of deceased wartime veterans.',
    what_they_offer:
      'Provides a wide range of benefits in support of veterans, service members, and their families.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased served during a wartime period\n- The deceased’s discharge was not dishonorable\n- The applicant is under 18, or under 23 and attending a VA-approved school\n- The applicant’s marital status is unmarried\n- The applicant’s relationship to the deceased is: child\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-parents': {
    name: 'Social Security: Survivors Benefits for Parents',
    description: 'Social Security survivors benefits to parents of eligible workers.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The applicant is at least 62 years\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: parent\n- The applicant was financially supported by the deceased\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-social-security-survivors-benefits-for-spouse': {
    name: 'Social Security: Survivors Benefits for Spouses',
    description:
      'Social Security survivors benefits to surviving spouses and certain divorced spouses of eligible workers.',
    what_they_offer:
      'Administers Social Security, as well as disability insurance, and other benefits.',
    how_to_get_it:
      'Eligibility requirements:\n- The deceased worked and paid Social Security taxes\n- The applicant is at least 60 years\n- The applicant’s marital status is widowed or divorced\n- The applicant is a US citizen or an eligible non-citizen\n- The applicant’s relationship to the deceased is: spouse\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-library-of-braille-and-audio-materials-service': {
    name: 'Library of Congress: Braille And Audio Materials Service',
    description:
      'Braille and audio materials and services at no cost for people who are blind or have a visual, physical, perceptual, or reading disability.',
    what_they_offer:
      'Provides Congress with research for the legislative process, administers the national copyright system, and manages the largest collection of books, recordings, photographs, maps and manuscripts in the world.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has a disability or impairment\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'federal-department-of-housing-choice-voucher-section-8': {
    name: 'HUD: Housing Choice Voucher (section 8)',
    description:
      'Learn if you are eligible for a Section 8 housing choice voucher to pay rent for private housing. Housing choice vouchers are for families with low incomes, seniors, and people with disabilities.Find your public housing agency to learn if you are eligible and apply.',
    what_they_offer:
      'Administers programs that provide housing and community development assistance and ensures fair and equal housing opportunities for everyone.',
    how_to_get_it:
      'Eligibility requirements:\n- The applicant has limited income and resources\n- The applicant is a U.S. citizen or eligible non-citizen\n\nVisit the official website or call for more information.',
    link_text: 'Official Website',
  },
  'calvet-benefits-portal': {
    name: 'CalVet Benefits & Services Portal',
    description:
      'The California Department of Veterans Affairs (CalVet) connects California veterans and their families with their earned state and federal benefits through education, advocacy, and direct services. The CalVet website helps veterans find housing, education, employment, healthcare, and financial assistance.',
    what_they_offer:
      '- myCalVet profile for customized benefits and services information\n- Home loans with competitive rates (CalVet Home Loans)\n- College fee waivers for dependents (CalVet College Fee Waiver)\n- Veterans Homes of California (8 locations statewide)\n- Employment and transition services\n- Help with VA claims through County Veterans Service Offices (CVSOs)\n- Mental health and wellness resources\n- Veteran designation on driver licenses and ID cards',
    how_to_get_it:
      '1. Visit calvet.ca.gov or call CalVet toll-free\n2. Create a myCalVet profile to get customized benefits information\n3. Find your local County Veterans Service Office (CVSO) at 1-844-737-8838 (1-844-SERV-VET) for free in-person help with claims and applications\n4. Apply for the specific programs you qualify for',
    timeframe: 'Ongoing',
    link_text: 'Explore Benefits',
  },
  'calvet-dvbe': {
    name: 'Disabled Veteran Business Enterprise (DVBE) Program',
    description:
      "California's Disabled Veteran Business Enterprise (DVBE) certification, administered by the Department of General Services' Office of Small Business and DVBE Services (OSDS), helps businesses owned and run by disabled veterans compete for state contracts. The state's goal is to award at least 3% of its overall annual contract dollars to certified DVBEs.",
    what_they_offer:
      '- DVBE certification recognized by California state agencies\n- Eligibility for the DVBE Participation Program (3% statewide contract goal)\n- "SB/DVBE Option": state agencies can contract directly with certified DVBEs (with quotes from at least two) for goods, services, IT, and public works above $5,000, up to set limits\n- Free certification workshops and outreach events',
    how_to_get_it:
      '1. The veteran must have a service-connected disability of at least 10% and live in California\n2. The business must be at least 51% owned by one or more disabled veterans (LLCs must be wholly owned) and managed day-to-day by disabled veterans\n3. The home office must be located in the U.S.\n4. Register your business on Cal eProcure and complete the online certification application\n5. Submit requested documents, including federal tax returns for the past three years',
    timeframe: 'Ongoing',
    link_text: 'Apply for DVBE',
  },
  'calvet-caltap': {
    name: 'California Transition Assistance Program (CalTAP)',
    description:
      "CalVet's California Transition Assistance Program (CalTAP) informs and connects veterans of all eras to their earned federal and state benefits, and provides continued support as their needs change, through five pathways - Core Curriculum, Education, Employment, Entrepreneurship, and Service Providers.",
    what_they_offer:
      '- Core curriculum: Veteran 101, California benefits, and financial literacy\n- Education pathway: choosing a school and using education benefits\n- Employment pathway: apprenticeships, job search, and state employment\n- Entrepreneurship pathway: DVBE certification and business resources\n- Connections to service providers (attorneys, employers, primary care, supportive housing)\n- Free virtual and in-person workshops and recorded webinars',
    how_to_get_it:
      '1. Visit the CalTAP page to find upcoming workshops or watch past webinars\n2. Submit a CalTAP Request for Response to ask about benefits, County Veterans Service Offices, or pathways\n3. Or email CalTAP@calvet.ca.gov\n4. Community partners can request CalTAP workshops, presentations, or resource tables',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'calvet-vhhp': {
    name: 'Veterans Housing and Homelessness Prevention (VHHP)',
    description:
      'The Veterans Housing and Homelessness Prevention program develops affordable permanent supportive housing for veterans and their families who are experiencing homelessness or have extremely low income. CalVet has awarded $580.5 million to 99 housing projects with over 5,190 units.',
    what_they_offer:
      '- Affordable permanent housing for veterans\n- Supportive services included\n- Priority for homeless and at-risk veterans\n- Family housing available\n- Case management and support\n- Connection to VA benefits',
    how_to_get_it:
      '1. Contact your local County Veterans Service Office\n2. Verify veteran status and eligibility\n3. Complete housing needs assessment\n4. Get referral to VHHP housing project in your area\n5. Work with case manager through application process',
    timeframe: 'Ongoing (waitlists vary by location)',
    link_text: 'Learn More',
  },
  'va-vet-centers': {
    name: 'VA Vet Centers',
    description:
      'VA Vet Centers provide confidential community-based counseling, outreach, and referral services for eligible veterans, service members, and their families outside of traditional VA medical facilities.',
    what_they_offer:
      '- Confidential mental health counseling\n- Readjustment counseling services\n- PTSD and trauma support\n- Employment assistance\n- Family counseling\n- Community outreach and referrals',
    how_to_get_it:
      '1. Locate nearest Vet Center online\n2. Call or walk in during hours\n3. No VA enrollment required\n4. Services are confidential\n5. Meet with counselor or specialist\n6. Access ongoing support as needed',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'calvet-home-loans': {
    name: 'CalVet Home Loans',
    description:
      'CalVet Home Loans provides California veterans with competitive mortgage financing to purchase homes, farms, or manufactured homes. The program often offers below-market interest rates and unique benefits not available through conventional lenders.',
    what_they_offer:
      '- Competitive fixed interest rates\n- Low or no down payment options\n- Disaster protection (fire, earthquake, flood)\n- Rehabilitation and home improvement loans\n- Farm and manufactured home loans\n- No prepayment penalties\n- Sellers may assist with closing costs',
    how_to_get_it:
      '1. Must be an eligible veteran: at least 90 days of active duty (excluding training), a discharge under honorable conditions, and no current CalVet loan\n2. Must purchase property in California\n3. Apply online at CalVet Home Loans website\n4. Get pre-qualified before house hunting\n5. Complete application with CalVet-approved lender\n6. Provide DD214, income verification, and credit check',
    timeframe: 'Ongoing',
    link_text: 'Apply Now',
  },
  'calvet-property-tax-exemption': {
    name: 'Disabled Veteran Property Tax Exemption',
    description:
      "California offers one of the nation's most valuable property tax exemptions for disabled veterans. The exemption can eliminate thousands in annual property taxes based on disability rating and income level.",
    what_they_offer:
      '- Full or partial property tax exemption\n- Basic exemption up to $180,671 (2026) and $185,889 (2027) for 100% disabled\n- Low-income exemption up to $271,009 (2026) and $278,836 (2027) for qualifying veterans\n- Applies to primary residence only\n- Unmarried surviving spouses may also qualify\n- Annual savings can be thousands of dollars',
    how_to_get_it:
      "1. Must have service-connected disability from VA\n2. Must be California resident\n3. Property must be primary residence\n4. File claim with County Assessor's Office\n5. Provide VA disability rating letter and DD214\n6. The basic exemption does not require annual filing. Claim the low-income exemption each year between January 1 and February 15, with household income of $81,131 or less for 2026 ($83,474 for 2027).",
    timeframe: 'Ongoing (low-income claims are filed annually by February 15)',
    link_text: 'Learn More',
  },
  'ca-military-retirement-tax-exclusion': {
    name: 'Military Retirement Income Tax Exclusion',
    description:
      'Starting in 2025, California veterans receiving military retirement pay can exclude up to $20,000 annually from state income taxes. Surviving spouses receiving Survivor Benefit Plan payments also qualify for this new tax break.',
    what_they_offer:
      '- Exclude up to $20,000 military retirement pay from state taxes\n- Survivor Benefit Plan payments also eligible\n- Available to military retirees of all ages\n- Surviving spouses qualify independently\n- Reduces California state income tax liability\n- Federal adjusted gross income limit of $125,000 (individual) or $250,000 (surviving spouse or joint return)',
    how_to_get_it:
      '1. Must receive military retirement pay or SBP payments and be within the income limit\n2. Must file California state income tax return\n3. Claim exclusion on California tax return (Form 540)\n4. Follow FTB instructions for military retirement exclusion\n5. Keep documentation of military retirement income',
    timeframe: 'Tax years 2025 through 2029',
    link_text: 'California FTB',
  },
  calable: {
    name: 'CalABLE',
    description:
      "CalABLE is California's tax-advantaged savings program for people with disabilities, allowing them to save money without affecting eligibility for public benefits like SSI and Medi-Cal.",
    what_they_offer:
      "- Tax-advantaged savings account (529A ABLE account)\n- Save up to $20,000 per year (2026 limit)\n- Account balances up to $100,000 don't affect SSI eligibility\n- Funds can be used for qualified disability expenses\n- Multiple investment options available\n- No California state income tax on earnings",
    how_to_get_it:
      '1. Must have qualifying disability that began before age 46\n2. Visit calable.ca.gov to open an account\n3. Complete online enrollment\n4. Choose investment options\n5. Start saving with as little as $25\n6. Manage account online',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'aarp-tax-aide': {
    name: 'AARP Foundation Tax-Aide',
    description:
      "AARP Foundation Tax-Aide is the nation's largest free volunteer-run tax assistance program, providing free tax preparation with a focus on taxpayers 50 and older with low to moderate income.",
    what_they_offer:
      '- Free tax preparation and e-filing\n- Help with federal and state returns\n- Assistance with tax credits (EITC, Child Tax Credit, etc.)\n- Special attention to seniors 50+\n- No age requirement to use the service\n- IRS-certified volunteers',
    how_to_get_it:
      '1. Use the AARP Tax-Aide locator to find a site near you\n2. Many sites require appointments; some accept walk-ins\n3. Bring all tax documents (W-2s, 1099s, ID, etc.)\n4. Meet with a volunteer preparer\n5. Review and sign your return\n6. File electronically or by mail',
    timeframe: 'January-April (varies by site)',
    link_text: 'Find Location',
  },
  'alameda-county-vita': {
    name: 'Alameda County Social Services Agency VITA',
    description:
      'Alameda County Social Services Agency offers free tax preparation through the IRS Volunteer Income Tax Assistance (VITA) program for low to moderate income residents.',
    what_they_offer:
      '- Free tax preparation for low- and moderate-income residents\n- Help claiming Earned Income Tax Credit (EITC)\n- CalEITC (California Earned Income Tax Credit) assistance\n- IRS-certified volunteer preparers\n- Document drop-off/pick-up or in-person appointments\n- E-filing with direct deposit (refund in as little as 7-10 business days)',
    how_to_get_it:
      '1. Check the Alameda County Social Services website for VITA site locations and hours (North Oakland, Hayward, and East Oakland sites)\n2. Book an appointment through the ACSSA VITA/EITC Appointment Portal (available January-April)\n3. Gather physical copies of required documents (photo ID, Social Security cards or ITIN letters, W-2s, 1099s)\n4. Attend your scheduled appointment\n5. Review and sign your return',
    timeframe: 'February 2 – April 15, 2027 (appointments open in January)',
    link_text: 'Schedule',
  },
  'community-gatepath-vita': {
    name: 'Catholic Charities of Santa Clara County Tax Ez (VITA)',
    description:
      "Catholic Charities of Santa Clara County's Tax Ez program provides free VITA tax preparation for low-to-moderate income individuals and families, in partnership with United Way Bay Area and the IRS.",
    what_they_offer:
      '- Free in-person and drop-off tax preparation\n- Federal and California returns e-filed for free\n- Help claiming EITC, CalEITC, Child Tax Credit, and other credits\n- Prior-year tax returns\n- ITIN application and renewal help\n- Interpreter services available\n- IRS-certified volunteer preparers',
    how_to_get_it:
      '1. Check the Tax Ez page for current locations and hours (main site: 2625 Zanker Road, San Jose)\n2. Make an appointment online or by emailing Taxez@ccscc.org\n3. Gather photo ID, Social Security cards or ITIN letters, and income documents\n4. Attend your appointment',
    timeframe:
      'Seasonal; the 2027 season runs from late January to mid-April (booking opens January 1, 2027)',
    link_text: 'Learn More',
  },
  'csu-east-bay-vita': {
    name: 'CSU East Bay VITA',
    description:
      "CSU East Bay's accounting students provide free virtual tax preparation through the VITA program for California taxpayers with adjusted gross income of $89,000 or less.",
    what_they_offer:
      '- Free virtual tax preparation via Zoom\n- Available for adjusted gross income up to $89,000\n- Federal and California state tax returns\n- IRS-certified student preparers supervised by faculty\n- Not available for married filing separately, digital asset transactions, or other out-of-scope returns',
    how_to_get_it:
      '1. Visit the CSU East Bay VITA website to check eligibility\n2. Email vita@csueastbay.edu to schedule an appointment\n3. Gather your tax documents (Social Security numbers/ITINs, W-2s, 1099s, 1098-T, etc.)\n4. Attend your Zoom appointment\n5. Review and sign your return electronically',
    timeframe:
      'Tax season, roughly late February to mid-April (Fridays 12-3 PM & Saturdays 9 AM-12 PM)',
    link_text: 'Schedule',
  },
  'irs-vita-locator': {
    name: 'IRS VITA Site Locator',
    description:
      'The IRS VITA (Volunteer Income Tax Assistance) program offers free tax help to people who generally make $70,244 or less, persons with disabilities, and limited English speakers.',
    what_they_offer:
      '- Free tax preparation and e-filing\n- Help with EITC, Child Tax Credit, and other credits\n- Service for income generally $70,244 or less\n- Assistance in multiple languages\n- IRS-certified volunteers\n- Available at community centers, libraries, schools',
    how_to_get_it:
      '1. Use the IRS VITA locator tool to find a site\n2. Check site requirements (appointment vs. walk-in)\n3. Bring required documents (ID, Social Security cards, W-2s, 1099s)\n4. Meet with a volunteer preparer\n5. Review, sign, and file your return',
    timeframe: 'January-April (varies by site)',
    link_text: 'Find Location',
  },
  'ebaldc-vita': {
    name: 'EBALDC VITA',
    description:
      'East Bay Asian Local Development Corporation (EBALDC) hosts free tax preparation each tax season through the IRS VITA program for low-income individuals and families in Oakland, paired with a savings initiative.',
    what_they_offer:
      '- Free tax preparation\n- Federal and state returns\n- Help with tax credits (EITC, CalEITC)\n- IRS-certified volunteer preparers\n- Savings Initiative that encourages saving part of your refund',
    how_to_get_it:
      '1. Check the EBALDC VITA page for the upcoming tax season schedule (sites are closed between seasons)\n2. Email sparkpoint@ebaldc.org with questions\n3. Make an appointment when sites open\n4. Bring required tax documents\n5. Complete your tax filing',
    timeframe: 'Seasonal, during tax season (sites closed off-season; check website)',
    link_text: 'Contact',
  },
  'samaritan-house-vita': {
    name: 'Samaritan House VITA',
    description:
      'Samaritan House provides free in-person tax preparation through the IRS VITA program for San Mateo County residents at its San Mateo headquarters.',
    what_they_offer:
      '- Free in-person tax preparation (no virtual appointments)\n- Federal and state returns\n- Help with tax credits\n- IRS-certified volunteers with a quality review before filing\n- Copy of your filed return',
    how_to_get_it:
      '1. Sign up for a tax appointment online\n2. Gather all required tax documents\n3. Bring your documents to Samaritan House headquarters and complete an intake form\n4. A preparer completes your return and a quality reviewer confirms it with you\n5. Your return is filed once you approve it',
    timeframe: 'Tax season, early February to early April (2026 season ran February 3 – April 8)',
    link_text: 'Contact',
  },
  'sf-state-vita': {
    name: 'SF State VITA',
    description:
      "San Francisco State University's VITA program provides free in-person tax preparation for eligible low-to-moderate income taxpayers, students, older adults, people with disabilities, and limited English speakers.",
    what_they_offer:
      '- Free in-person tax preparation (AGI limit $69,000)\n- DIY Facilitated Self Assistance option (AGI limit $89,000; bring your own laptop)\n- Federal and California state returns\n- IRS-certified student volunteers with faculty oversight\n- Service for students and community members, including F-1/J-1 international students',
    how_to_get_it:
      '1. Book an appointment online at calendly.com/sfsuvita (appointments required; limited walk-ins early in the season)\n2. Gather hard copies of required tax documents, photo ID, and Social Security/ITIN documents\n3. Go to SFSU Creative Arts Building #134 (weekdays) or the SF VA Medical Center auditorium (select Saturdays)\n4. Work with a volunteer preparer\n5. Review, sign, and file your return',
    timeframe: 'Tax season, late January to April 15 (2026 season ran January 29 – April 15)',
    link_text: 'Learn More',
  },
  'sparkpoint-fremont-vita': {
    name: 'SparkPoint Fremont VITA',
    description:
      'SparkPoint Fremont at the Fremont Family Resource Center offers free tax preparation for current year and back taxes for low to moderate income families.',
    what_they_offer:
      '- Free current year tax preparation (February-April)\n- Free back tax preparation (year-round)\n- Federal and state returns\n- Help with tax credits\n- IRS-certified preparers',
    how_to_get_it:
      '1. For current year taxes, book an in-person appointment online (call 510-298-1796 for scheduling help)\n2. For back taxes, call 510-574-2026 to request an appointment\n3. Gather required tax documents using the checklist on the City of Fremont website\n4. Attend your appointment at the Fremont Family Resource Center\n5. Review and sign your return',
    timeframe: 'February-April for current year; year-round for back taxes',
    link_text: 'Contact',
  },
  'united-way-bay-area-taxes': {
    name: 'United Way Bay Area',
    description:
      "United Way Bay Area's Free Tax Help coalition partners with local organizations and the IRS to provide free, high-quality tax preparation for households earning under $89,000 across the Bay Area.",
    what_they_offer:
      '- Free in-person tax preparation at sites across the Bay Area\n- Free online self-preparation through TaxSlayer, with optional Zoom help\n- Remote preparation by an online tax team through GetYourRefund\n- Help with Federal EITC, CalEITC, Child Tax Credit, and Young Child Tax Credit\n- Free ITIN assistance through VITA\n- IRS-certified volunteers',
    how_to_get_it:
      '1. Visit the United Way Bay Area Free Tax Help page\n2. Choose in-person help, remote assistance, or free self-preparation\n3. For in-person help, use the map to find a site and check its days and hours\n4. Gather required documents\n5. Get your taxes filed for free',
    timeframe: 'Tax season (January-April); federal and state deadline is April 15',
    link_text: 'Find Location',
  },
  'baec-entrepreneur-center': {
    name: 'Bay Area Entrepreneur Center',
    description:
      'The Bay Area Entrepreneur Center (BAEC) of Skyline College is a business accelerator and resource center in downtown San Bruno that helps students and community entrepreneurs turn skills and passions into businesses.',
    what_they_offer:
      '- Consultations and individual coaching to start or grow a business\n- Workshops and easy-to-use business tools and guides\n- Guidance on basic business licenses and permits\n- Maker and beauty/barbering business programs\n- Pop-up market opportunities (free booths for Skyline students)\n- Student fellowship program supporting local businesses and nonprofits',
    how_to_get_it:
      '1. Visit the Bay Area Entrepreneur Center website\n2. Choose a program that fits your business\n3. Sign up for a consultation\n4. Attend workshops and coaching sessions\n5. Access ongoing support as your business grows',
    timeframe: 'Ongoing',
    link_text: 'Get Started',
  },
  'sf-score': {
    name: 'SCORE San Francisco & East Bay',
    description:
      'SCORE is a nonprofit network of volunteer business mentors affiliated with the SBA. The San Francisco & East Bay chapter offers free, confidential mentoring plus webinars and workshops for small business owners in San Francisco, the East Bay, and Marin.',
    what_they_offer:
      '- Free one-on-one business mentoring\n- Mentors are experienced business leaders\n- Webinars, workshops, and courses on business topics\n- Online resources and templates\n- Guidance on starting, growing, or scaling a business\n- Meet by email, video, phone, or online chat',
    how_to_get_it:
      '1. Visit the SCORE San Francisco & East Bay page on score.org\n2. Browse local mentor profiles and areas of expertise\n3. Request a free mentoring session online\n4. Meet with your mentor (in-person or virtual)\n5. Continue meeting as needed—mentoring is always free',
    timeframe: 'Ongoing',
    link_text: 'Find a Mentor',
  },
  'san-mateo-sbdc': {
    name: 'San Mateo Small Business Development Center',
    description:
      'The San Mateo SBDC, part of the Northern California Small Business Development Center network, provides no-cost, confidential business advising and training to help small businesses start, grow, and succeed in San Mateo County.',
    what_they_offer:
      '- No-cost one-on-one business advising\n- Help with business planning and strategy\n- Access to capital and help with loan applications\n- Guidance on human resources, compliance, marketing, and accounting\n- Workshops and free on-demand webinars',
    how_to_get_it:
      '1. Visit the San Mateo SBDC website or call the center\n2. Sign up for SBDC advising\n3. Complete intake form describing your business needs\n4. Get matched with an advisor\n5. Meet for ongoing support as needed',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'nova-workforce': {
    name: 'NOVAworks Workforce Development',
    description:
      'NOVAworks is the workforce development board for San Mateo County and seven northwest Santa Clara County cities (Cupertino, Los Altos, Milpitas, Mountain View, Palo Alto, Santa Clara, and Sunnyvale), offering career services for job seekers and no-cost services for businesses.',
    what_they_offer:
      '- Personalized career advising and coaching\n- Skills training and financial aid for training\n- Job search resources\n- Paid internship and career exploration opportunities for young adults\n- Recruitment, outplacement, HR consulting, and employee training for businesses at no cost',
    how_to_get_it:
      '1. Visit the NOVAworks website or call 408-730-7232\n2. Contact NOVAworks to get started with services\n3. Meet with a career advisor\n4. Access training and job search services\n5. Get connected to employment opportunities',
    timeframe: 'Ongoing',
    link_text: 'Get Started',
  },
  'ibank-small-business': {
    name: 'Small Business Finance Center (IBank)',
    description:
      "California's IBank Small Business Finance Center offers loan guarantee programs that encourage lenders to provide capital to small businesses (1-750 employees) that face barriers to financing.",
    what_they_offer:
      '- Small Business Loan Guarantee Program (start-up costs, working capital, expansion, lines of credit, and more)\n- Disaster Relief Loan Guarantee Program\n- Jump Start microloans for small businesses in low-wealth communities\n- Farm Loan Program\n- Citizenship or immigration status not considered for loan guarantee eligibility\n- Focus on job creation in low- to moderate-income communities',
    how_to_get_it:
      "1. Visit the IBank website to learn about programs\n2. Determine which program fits your needs\n3. Contact one of IBank's seven partner Financial Development Corporations (FDCs) or a participating lender\n4. Submit your loan application through the lender (credit decisions follow lender criteria)\n5. The FDC processes the IBank guarantee for qualifying businesses",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  calfile: {
    name: 'CalFile – Free State Tax Filing',
    description:
      "CalFile is California's free online tax filing service from the Franchise Tax Board, allowing eligible residents to file their state income tax returns at no cost directly with the state.",
    what_they_offer:
      '- Free California state tax return filing\n- File current year plus two prior years (currently tax years 2023, 2024, and 2025)\n- Direct deposit refunds\n- Instant confirmation of filing\n- Secure, official FTB system; FTB does the math\n- Takes about 15 to 30 minutes for most filers',
    how_to_get_it:
      '1. Create a MyFTB account at ftb.ca.gov (you must have filed a California return in 1 of the last 5 years)\n2. Check the CalFile qualifications for the tax year you are filing\n3. Gather W-2s, 1099s, and other tax documents\n4. Log in and complete your return online\n5. Review and submit electronically\n6. Receive refund via direct deposit or check',
    timeframe:
      'Opens each January (January 19 in 2027); file by April 15 (automatic extension to file until October 15; payment still due April 15)',
    link_text: 'File Free',
  },
  caleitc: {
    name: 'CalEITC – California Earned Income Tax Credit',
    description:
      'The California Earned Income Tax Credit (CalEITC) provides cash back to low-income working Californians. Combined with the federal EITC, families can receive thousands of dollars in tax refunds even if they owe no taxes.',
    what_they_offer:
      '- Cash back tax credit up to $3,878 for tax year 2026 (varies by income and number of children)\n- Refundable credit – get money even if you owe no taxes\n- Young Child Tax Credit adds up to $1,229 for children under 6\n- Foster Youth Tax Credit up to $1,229 for eligible former foster youth\n- Can be combined with federal EITC for larger refund\n- Available to ITIN filers\n- Must be at least 18 or have a qualifying child',
    how_to_get_it:
      '1. Earned income must be between $1 and $34,050 (tax year 2026)\n2. File California state tax return (Form 540)\n3. Complete form FTB 3514 (California Earned Income Tax Credit)\n4. Claim Young Child Tax Credit if you have children under 6\n5. Use free tax prep services (VITA) or CalFile for help filing\n6. File by April 15; you can generally claim CalEITC for up to four prior years by filing or amending',
    timeframe: 'File by April 15 annually (prior-year claims allowed for up to four years)',
    link_text: 'Check Eligibility',
  },
  calworks: {
    name: 'CalWORKs (cash aid for families)',
    description:
      'CalWORKs gives monthly cash aid and job services to families with children who have little or no income. It also helps pay for child care and transportation while parents work or train.',
    what_they_offer:
      '- Monthly cash payments\n- Job training and employment help\n- Child care while you work or go to school\n- Help with transportation costs',
    how_to_get_it:
      'Apply online at BenefitsCal.com or at your county social services office. Families with a child under 18, or a pregnant person, can apply. Since October 1, 2026, the most a Bay Area family of three can get is $1,196 a month. Some families where every adult is exempt from work rules, for example because of a disability, can get up to $1,338. The family can own up to $12,552 in property, or $18,829 if someone in the family is 60 or older or disabled.',
    timeframe: 'Ongoing',
    link_text: 'Learn How to Apply',
  },
  'alameda-food-bank': {
    name: 'Alameda County Community Food Bank',
    description:
      'The Alameda County Community Food Bank is one of the largest food banks in the nation, distributing millions of pounds of food annually through a network of partner agencies and direct distribution programs.',
    what_they_offer:
      '- Free groceries and hot meals through 350+ partner food pantries, hot-meal programs, and senior centers\n- Emergency Food Helpline that connects callers to food the same day, in multiple languages\n- Fresh fruit, vegetables, milk, eggs, bread, and staples\n- Free summer meals for children under 18\n- CalFresh (food stamps) application assistance',
    how_to_get_it:
      'Call the Emergency Food Helpline at 510-635-3663 (Monday-Friday, 9 a.m.-4 p.m.) or visit FoodNow.net to find a food pantry or hot meal near you. If you leave a message, staff will call back the same day. Each partner site sets its own hours and guidelines.',
    timeframe: 'Ongoing',
    link_text: 'Find Food',
  },
  'alameda-meals-on-wheels': {
    name: 'Alameda Meals on Wheels',
    description:
      "Alameda Meals on Wheels is a locally funded nonprofit that delivers a hot midday meal every day to homebound Alameda residents of all ages, including people recovering from surgery or hospitalization and those who can't shop or cook for themselves.",
    what_they_offer:
      '- Hot midday meal delivered 7 days a week, including holidays\n- Serves City of Alameda residents of all ages who need help\n- Sliding fee scale based on ability to pay\n- Daily personal contact from volunteer drivers\n- Alameda Friendly Visitors program for weekly companionship visits',
    how_to_get_it:
      'Call 510-865-6131 during office hours (9 a.m.-12 noon weekdays) to ask about starting meal delivery. Service is for Alameda residents who are homebound or unable to shop or cook, such as after surgery or hospitalization.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'bernal-heights-brown-bag': {
    name: 'Bernal Heights Neighborhood Center - Food Pantries & Senior Food Boxes',
    description:
      'Bernal Heights Neighborhood Center runs weekly free food pantries with the SF-Marin Food Bank and a monthly senior food box program at its Cortland Avenue and Excelsior senior centers.',
    what_they_offer:
      '- Four weekly food pantries in partnership with SF-Marin Food Bank (one visit per week, no cost)\n- Fresh fruits, vegetables, grains, protein, and pantry items\n- Monthly food box for qualifying seniors 60+ (federal Commodity Supplemental Food Program)\n- Senior program services for adults 60+ and adults with disabilities, in English, Spanish, Mandarin, and Cantonese',
    how_to_get_it:
      'Call the senior program at (415) 289-9346 to learn about pantry days and times and whether you qualify for the monthly senior food box. Sites are at 515 Cortland Avenue and 4468 Mission Street.',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'calfresh-online': {
    name: 'CalFresh Online',
    description:
      "Through the EBT Online Purchasing Pilot, CalFresh (California's SNAP/food stamps program) households and SUN Bucks families can buy groceries online from approved retailers, making food access more convenient for those with transportation or mobility challenges.",
    what_they_offer:
      "- Online grocery ordering with EBT food benefits\n- Available only at USDA-approved online retailers (such as Amazon and Walmart)\n- Same eligible food items as in-store\n- Returns with a receipt are refunded to your EBT card\n- Food benefits can't pay delivery fees, and cash benefits can't be used online",
    how_to_get_it:
      'If you have a CalFresh EBT card, check the USDA "Stores that accept SNAP online" list (linked from the CDSS page) and choose California. Create an account with an approved retailer, add your EBT card, and shop for eligible groceries.',
    timeframe: 'Ongoing',
    link_text: 'Get Started',
  },
  'calfresh-rmp': {
    name: 'CalFresh Restaurant Meals Program (RMP)',
    description:
      'The CalFresh Restaurant Meals Program allows eligible CalFresh recipients (older adults, people with disabilities, people experiencing homelessness, and their spouses) to use their EBT food benefits for prepared meals at approved participating restaurants.',
    what_they_offer:
      '- Use CalFresh EBT food benefits to buy prepared meals\n- Hot, ready-to-eat meals at approved participating restaurants\n- Statewide program; use benefits at any participating restaurant, even outside your county\n- Online map and county lists of participating restaurants',
    how_to_get_it:
      'All members of your CalFresh household must be 60 or older, have a disability, be experiencing homelessness, or be the spouse of someone who qualifies. Use the CDSS map or county list to find participating restaurants and look for the CalFresh RMP sign in the window. For questions, call the CalFresh Information Line at 1-877-847-3663 or contact your county social services office.',
    timeframe: 'Ongoing',
    link_text: 'Find Restaurants',
  },
  'food-bank-contra-costa-solano': {
    name: 'Food Bank of Contra Costa & Solano',
    description:
      'The Food Bank of Contra Costa and Solano serves two counties with free food distribution, helping fight hunger through 245+ partner nonprofits and direct community programs.',
    what_they_offer:
      '- Free groceries at partner food pantries (each pantry sets its own eligibility and pick-up rules)\n- Mobile pantry distributions with produce, proteins, dairy, and nonperishables\n- Community Produce Program (up to 15 pounds of fresh produce twice a month)\n- Senior food program for low-income seniors 55+ (twice a month)\n- College and school pantries and weekend meals for kids\n- CalFresh enrollment assistance',
    how_to_get_it:
      'Use the online Find Food map or city list to locate a distribution site near you, or call 855-309-FOOD (3663). Bring two bags with handles. Call partner pantries to confirm hours; some require proof of address.',
    timeframe: 'Ongoing',
    link_text: 'Find Food',
  },
  'j-sei-meals-on-wheels': {
    name: 'J-Sei Meals on Wheels',
    description:
      "J-Sei, a Japanese American community center in Emeryville, delivers hot Japanese-style lunches to seniors in parts of Alameda and Contra Costa counties, designed with a registered dietitian to meet seniors' nutritional needs.",
    what_they_offer:
      '- Hot Japanese-style lunches delivered to your home\n- Meals designed with a registered dietitian (low-sugar, low-sodium, heart-conscious)\n- Voluntary contribution of $5/meal for seniors 60+\n- Monthly pantry grocery delivery for enrolled home-delivered meal clients\n- Thursday congregate lunch at J-Sei in Emeryville (reserve 2 days ahead)',
    how_to_get_it:
      'Call Sianne Susbilla, Nutrition Services Manager, at 510-654-4000 ext. 105 or email sianne@j-sei.org. You must be 60+, have some difficulty shopping, cooking, or leaving home, live within the delivery area, and complete a home visit and assessment.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'market-match': {
    name: 'Market Match',
    description:
      "Market Match is California's healthy food incentive program that matches CalFresh benefits dollar-for-dollar at participating farmers markets and other farm-direct sites, making fresh, locally grown fruits and vegetables more affordable.",
    what_they_offer:
      '- Dollar-for-dollar match of CalFresh EBT spending (most markets match up to $15; some match more)\n- Match funds for fresh fruits, vegetables, fresh-cut herbs, and edible plant starts\n- Available at 270+ sites statewide, including farmers markets, farm stands, CSAs, and mobile markets\n- At farm stands and other farm-direct outlets, usually offered as a 50% discount',
    how_to_get_it:
      "Use the Farmers' Market Finder to find a participating site. At a farmers market, go to the information booth, have staff swipe your CalFresh EBT card for the amount you choose, and receive tokens or vouchers plus matching Market Match to spend on produce. Check with your market for its match limit.",
    timeframe: 'Ongoing',
    link_text: 'Find Markets',
  },
  'mow-contra-costa': {
    name: 'Meals on Wheels Contra Costa',
    description:
      'Meals on Wheels Contra Costa is a Martinez-based nonprofit that funds home-delivered meals for homebound seniors across Contra Costa County and connects seniors with the three local partners that deliver the meals.',
    what_they_offer:
      '- Help connecting to a local meal delivery provider\n- Meals delivered by partners - Meals on Wheels Diablo Region (county-wide, 925-937-8607), J-Sei (Japanese cuisine; Concord, Pleasant Hill, Walnut Creek, El Cerrito, Richmond, Kensington; 510-654-4000 ext. 105), and Meals on Wheels West Contra Costa (Richmond, San Pablo, Pinole, Hercules, and nearby; 510-412-0166)\n- Funding that helps shorten waitlists for homebound seniors',
    how_to_get_it:
      'You must be 60 or older and homebound, unable to buy or prepare nutritious meals, with no one else to do so for you. To sign up, call the delivery partner that serves your area, or contact Meals on Wheels Contra Costa at (866) 669-6697 or info@mowcontracosta.org for help getting connected.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'mow-diablo-region': {
    name: 'Meals on Wheels Diablo Region',
    description:
      'Meals on Wheels Diablo Region serves all of Contra Costa County (West, Central, and East), delivering meals with safety checks to homebound seniors and offering grocery delivery, senior lunch cafés, and friendly visitor programs.',
    what_they_offer:
      '- Home-delivered meals with a safety check from the driver\n- Grocery Bag Program - groceries and fresh produce delivered twice a month to low-income homebound seniors 55+ (with Food Bank of Contra Costa and Solano)\n- Senior Cafés - free or low-cost lunches at senior centers in Bay Point, Brentwood, Concord, Pittsburg, Rodeo, and more (reservations required)\n- Friendly Visitors and other supportive programs\n- Voluntary contributions accepted for meals',
    how_to_get_it:
      "Home-delivered meals are for seniors 60+ who are homebound, unable to drive to get food, and don't have a caregiver who prepares their meals. Call 925-937-8311, email info@mowdr.org, or fill out the online Meals Inquiry Form. For the Grocery Bag Program, call 925-448-3694.",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'mow-san-francisco': {
    name: 'Meals on Wheels San Francisco',
    description:
      'Meals on Wheels San Francisco delivers nutritious meals, safety checks, and social work services to seniors 60+ in San Francisco and northern San Mateo County, helping them stay independent at home.',
    what_they_offer:
      '- One meal a day, 7 days a week (including holidays) in San Francisco; weekdays in northern San Mateo County\n- Hot or frozen meal plans based on your needs\n- Diabetic, low-sodium, and mechanically softened options\n- Safety check with each delivery; drivers can bring meals inside\n- Home-delivered groceries with the SF-Marin Food Bank for seniors who can cook\n- Nutrition and social work services',
    how_to_get_it:
      'You must be 60 or older and live in San Francisco or northern San Mateo County; being homebound, unable to shop or cook, or having recent health problems also factor in. San Francisco residents apply through the Department of Disability and Aging Services intake line at 415-355-6700 (Monday-Friday, 8 a.m.-5 p.m.). Northern San Mateo County residents call MOWSF intake at 415-920-1111. Note - the waitlist has been closed due to funding; call to check current status.',
    timeframe: 'Ongoing (waitlist currently closed due to funding)',
    link_text: 'Apply',
  },
  'mow-san-mateo': {
    name: 'Meals on Wheels San Mateo County (Peninsula Volunteers)',
    description:
      'Peninsula Volunteers (PVI) operates Meals on Wheels in San Mateo and Santa Clara counties, delivering over 3,000 healthy meals a week to primarily homebound seniors and disabled people who are unable to cook and shop for themselves.',
    what_they_offer:
      '- Weekday meal delivery, plus some holiday and weekend meals for eligible clients\n- Subsidized meals for eligible seniors 60+ (based on circumstance, not income)\n- Private-pay meal delivery for anyone, with no age or disability requirement\n- Safety check with each delivery\n- Nutrition counseling from a registered dietitian and in-home assessments\n- Referrals to other community resources',
    how_to_get_it:
      'Call 650-323-2022 or fill out the online form to apply. Subsidized meals are for adults 60+ who are homebound, unable to reliably shop or cook due to a health condition, or recovering from a hospital stay. An in-home assessment is required at the start of service. There may be a waiting list depending on where you live.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'project-open-hand': {
    name: 'Project Open Hand',
    description:
      'Project Open Hand provides medically tailored meals and groceries to people living with serious illnesses in San Francisco and Alameda County, plus community lunches for older adults and adults with disabilities in San Francisco.',
    what_they_offer:
      '- Wellness Program - medically tailored meals and groceries (new referrals are accepted only after recent major surgery because the program is at capacity)\n- Nutrition counseling from registered dietitians\n- Community Nutrition Program - breakfast and lunch at sites across San Francisco for adults 60+ and adults 18-59 with disabilities\n- Home-delivered meals for adults with disabilities in San Francisco\n- CalAIM Community Supports meals for eligible Medi-Cal members (SF Health Plan, Anthem Blue Cross, Alameda Alliance for Health, Contra Costa Health Plan)\n- Two grocery centers',
    how_to_get_it:
      'The Wellness Program is at capacity and is accepting new referrals only for patients who have had major surgery within the last 30 days. A licensed medical provider (RN, NP, MD, DO, RD, LCSW, or PA) must complete and sign an application. CalAIM referrals go through your Medi-Cal health plan. Any San Francisco resident 60+ or 18-59 with a disability can join community meal sites. Call 415-447-2300 (SF) or 510-622-0221 (Oakland).',
    timeframe: 'Ongoing',
    link_text: 'Get Meals',
  },
  'rainbow-grocery': {
    name: 'Rainbow Grocery',
    description:
      "Rainbow Grocery is a worker-owned cooperative grocery store in San Francisco's Mission District offering natural, organic, and vegetarian foods, with a 10% discount for seniors and volume discounts.",
    what_they_offer:
      '- 10% off everything for seniors 60+ with ID\n- Volume discounts (10% off $100+, 15% off $200+, 20% off $400+ per department) and case discounts\n- 5 cents off for each reused container in Bulk, Bakery, or Produce\n- Natural, organic, local, and vegetarian foods\n- Bulk foods to save money\n- 10% off everything for CalFresh EBT users',
    how_to_get_it:
      'Tell the cashier at the start of your transaction that you plan to use a discount and show ID for the senior discount. Discounts are in-store only and not available through delivery services. Open 9 a.m. to 9 p.m. daily except holidays.',
    timeframe: 'Ongoing',
    link_text: 'Visit Store',
  },
  'second-harvest-silicon-valley': {
    name: 'Second Harvest of Silicon Valley',
    description:
      'Second Harvest of Silicon Valley is the food bank serving all of Santa Clara and San Mateo counties, where 1 in 6 people turn to it each month for nutritious food.',
    what_they_offer:
      '- Free fresh groceries and ready-to-eat meals at sites across Santa Clara and San Mateo counties\n- Online Food Locator to find sites by day and time\n- Food Connection team to help you find food, in English, Spanish, Vietnamese, Chinese, and Tagalog\n- CalFresh enrollment assistance\n- Referrals to Meals on Wheels, senior meal programs, and WIC',
    how_to_get_it:
      'Use the online Food Locator to choose fresh groceries or ready-to-eat meals and find days and times that fit your schedule, or call the Food Connection team at 1-800-984-3663. You can also request a call back in your preferred language.',
    timeframe: 'Ongoing',
    link_text: 'Find Food',
  },
  'sf-marin-food-bank': {
    name: 'SF-Marin Food Bank',
    description:
      'The San Francisco-Marin Food Bank works to end hunger in San Francisco and Marin, distributing free groceries (more than 70% fresh produce) through 205 food pantries and partnerships with 265 community organizations.',
    what_they_offer:
      '- Free weekly groceries at 205 food pantries in a farmers market-style setting\n- Home-delivered groceries for low-income seniors, adults with disabilities, and some pregnant people and parents of infants or children with disabilities\n- Monthly USDA food box for low-income seniors 60+ (Supplemental Food Program)\n- One-time emergency food\n- CalFresh application and renewal help\n- Serves residents regardless of immigration status',
    how_to_get_it:
      'Use the online Food Locator to find weekly groceries, senior food boxes, or emergency food near you. For home-delivered groceries or CalFresh help, call 415-824-3663 (hdg@sfmfoodbank.org for grocery delivery).',
    timeframe: 'Ongoing',
    link_text: 'Find Food',
  },
  'sos-meals-on-wheels': {
    name: 'SOS Meals on Wheels',
    description:
      'SOS Meals on Wheels delivers nutritious meals to about 3,000 older adults in Oakland, Hayward, San Leandro, Castro Valley, San Lorenzo, Fremont, Newark, and Union City, along with wellness checks and friendly visits. It has served Alameda County for 60 years.',
    what_they_offer:
      '- Nutritionally balanced meals delivered Monday-Friday\n- Wellness checks and friendly visits from trained drivers\n- Referrals to other services that help seniors stay at home\n- Suggested donation of $4 per meal, but no senior is turned away',
    how_to_get_it:
      'Call 510-582-1263 (ext. 118 for Oakland, San Leandro, Hayward, Castro Valley, San Lorenzo; ext. 156 for Fremont, Newark, Union City) or fill out the Client Interest Form online. You must be 60+, unable to shop for or prepare meals, and without a reliable caregiver. Intake screening is done by phone.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sourcewise-meals-on-wheels': {
    name: 'Sourcewise Meals on Wheels',
    description:
      "Sourcewise provides Meals on Wheels throughout Santa Clara County, delivering a weekly box of frozen meals and extras to homebound seniors who can't shop or cook for themselves.",
    what_they_offer:
      "- 5 frozen meals delivered once a week, plus bread, fruit, milk, juice, and breakfast items\n- Meals meet 2/3 of daily nutritional needs for seniors and are low in sodium and sugar\n- Microwave loaned if you don't have one\n- Fixed menu (special diets can't be accommodated)\n- Suggested contribution of $3/day ($90/month), but no one is denied meals",
    how_to_get_it:
      'Call Sourcewise at 408-350-3200, option 1 (Mon-Fri 8am-5pm) or fill out the online interest form. You must be 60+, live in Santa Clara County, and be homebound and unable to shop or cook due to illness or disability. Intake is done by phone, and meals can start in about 5-7 days.',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'spectrum-mow': {
    name: 'Spectrum Community Services Meals on Wheels',
    description:
      'Spectrum Community Services delivers Meals on Wheels to homebound seniors in the Tri-Valley (Pleasanton, Livermore, Dublin, and Sunol), helping older adults stay safe, nourished, and independent at home.',
    what_they_offer:
      '- Hot meals delivered Monday-Friday\n- Frozen meals can be pre-ordered for weekends and holidays\n- Heart-healthy, diabetic-friendly menus with dietitian oversight\n- Friendly wellness check with each delivery\n- Suggested contribution of $5 per meal, but no senior is refused',
    how_to_get_it:
      'You must be 60+, homebound, and unable to prepare your own meals. For Livermore, call 510-881-0304. For Dublin, Pleasanton, and Sunol, call 510-881-0305.',
    timeframe: 'Ongoing',
    link_text: 'Contact',
  },
  'st-anthonys-dining': {
    name: "St. Anthony's Dining Room",
    description:
      "St. Anthony's Dining Room has served San Francisco's Tenderloin neighborhood since 1950, providing free hot meals daily with dignity and respect to all who are hungry, no questions asked.",
    what_they_offer:
      '- Free hot meals served 7 days a week\n- Breakfast from 7am (dine-in or to go)\n- Lunch 10am-1:30pm (dine-in)\n- Afternoon hot meal to go at 2pm, Monday-Friday\n- Weekly grocery "Farmers Market" for low-income Tenderloin residents and seniors\n- No ID, referral, or questions asked\n- Connections to other St. Anthony\'s services',
    how_to_get_it:
      'Simply show up during meal service hours at 121 Golden Gate Avenue, 1st Floor. No paperwork, ID, or appointment needed. All are welcome.',
    timeframe: 'Ongoing',
    link_text: 'Visit',
  },
  'universal-school-meals': {
    name: 'Universal School Meals',
    description:
      'California became the first state to offer universal free school meals to all public school students regardless of family income, ensuring every child has access to nutritious breakfast and lunch.',
    what_they_offer:
      '- Free breakfast for all TK-12 students\n- Free lunch for all TK-12 students\n- Available at all California public schools\n- No income verification or application required\n- Nutritious, balanced meals meeting USDA standards\n- Available every school day',
    how_to_get_it:
      "Your child automatically qualifies. Simply have them request meals at school. No forms or applications needed. Contact your school's food services if you have questions about meal times or menus.",
    timeframe: 'Ongoing (school year)',
    link_text: 'Learn More',
  },
  'wic-program': {
    name: 'WIC – Women, Infants & Children',
    description:
      "WIC is California's nutrition program for pregnant and postpartum women, infants, and children under 5, providing healthy food, nutrition education, breastfeeding support, and healthcare referrals.",
    what_they_offer:
      "- Monthly benefits for healthy foods (fruits, vegetables, whole grains, milk, eggs)\n- Infant formula and baby food\n- WIC card accepted at most grocery stores\n- Nutrition counseling\n- Breastfeeding support from trained experts\n- Use your WIC Card at select farmers' markets\n- Referrals to healthcare and social services",
    how_to_get_it:
      'Use the online eligibility check, then find and call your local WIC office for an appointment. You may qualify if you live in California, are pregnant, breastfeeding, or had a baby in the last 6 months, or care for a child under 5, and have income up to 185% of the poverty level (about $29,526/year for 1 person through June 2027). If you get Medi-Cal, CalFresh, or CalWORKs, you meet the income rule. Statewide help line 1-800-852-5770 (Mon-Fri 8am-5pm).',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'ymca-food-pantries': {
    name: 'YMCA Food Pantries',
    description:
      'The YMCA of Greater San Francisco runs weekly food pantries in San Francisco, San Mateo, and Marin counties, providing free groceries and essentials to seniors, families, and anyone struggling to make ends meet.',
    what_they_offer:
      '- Free groceries and essentials each week\n- Serves 6,900+ people weekly across its pantry sites\n- Sites include Chinatown, Mission, Richmond District, Bayview Hunters Point, Urban Services YMCA, and South San Francisco\n- Food provided in partnership with SF-Marin Food Bank and Second Harvest',
    how_to_get_it:
      'Check the website for pantry locations, days, and times. Some sites require registration first, and some are walk-in only. Contact your local YMCA branch to confirm before you go.',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'ecumenical-hunger-program': {
    name: 'Ecumenical Hunger Program',
    description:
      'The Ecumenical Hunger Program (EHP) has served East Palo Alto and surrounding communities for 50 years with food boxes, hot lunches, fresh produce, clothing, and other basic necessities.',
    what_they_offer:
      "- Nutritionally balanced emergency food boxes, Monday-Thursday\n- Food bags for people without a way to cook or store food\n- Fresh produce (Second Harvest delivery every Tuesday, plus EHP's garden)\n- Hot lunch Monday-Thursday after 11am\n- Pack the Bag snacks and light meals for children\n- Back-to-school and holiday help for families\n- Clothing and household items",
    how_to_get_it:
      'Visit EHP at 2411 Pulgas Avenue, East Palo Alto. Food box pickup is Monday-Thursday, 9am-12pm and 2pm-5pm (closed Friday-Sunday; holiday schedule in November and December). Call 650-323-7781 with questions.',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'jfcs-food-pantry': {
    name: 'JFCS Food Pantry',
    description:
      "Jewish Family and Children's Services (JFCS) runs food banks offering nutritious, high-protein food to seniors on fixed incomes, adults with disabilities, low-income young families, and others facing a temporary crisis.",
    what_they_offer:
      "- Nutritious, high-protein food\n- For seniors on fixed incomes and adults with disabilities\n- For low-income young families and people facing a temporary crisis\n- Food banks at JFCS offices in San Francisco, Marin, San Mateo, and Palo Alto\n- Volunteer grocery delivery to some clients' homes",
    how_to_get_it:
      'Call JFCS at 415-449-3700 to ask about eligibility and how to get food from your nearest JFCS Food Bank.',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'pvi-got-groceries': {
    name: 'Got Groceries Program',
    description:
      "Peninsula Volunteers' Got Groceries program provides weekly bags of free groceries to individuals and families facing food insecurity, feeding about 150 families each week.",
    what_they_offer:
      '- Full bag of groceries weekly\n- Fruits, vegetables, fresh perishables, proteins, and breads\n- Available to individuals and families\n- Pickup every Wednesday',
    how_to_get_it:
      'Register first using the "Register Here" form on PVI\'s Nutrition Services page, then pick up your groceries on Wednesdays. Call Peninsula Volunteers at 650-326-0665 for pickup location and times.',
    timeframe: 'Wednesdays',
    link_text: 'Learn More',
  },
  'usda-farmers-market-directory': {
    name: 'USDA Farmers Market Directory',
    description:
      "The USDA's national directory of thousands of farmers markets across the United States, searchable by location to find fresh, locally-grown produce and farm products near you.",
    what_they_offer:
      '- Searchable directory of farmers markets nationwide\n- Market locations and open days/months\n- Products sold at each market\n- Accepted payment methods (including SNAP/EBT)\n- Search by distance or by state',
    how_to_get_it:
      "Visit the USDA Local Food Portal's Farmers Market Directory and search by location (within 10 to 250 miles) or by state. Filter by open months, days, products, and more.",
    timeframe: 'Seasonal (most markets spring-fall)',
    link_text: 'Find Markets',
  },
  'cdfa-certified-farmers-markets': {
    name: "California Certified Farmers' Markets",
    description:
      "The official California Department of Food and Agriculture list of certified farmers' markets statewide, where California farmers sell directly to consumers.",
    what_they_offer:
      "- Hundreds of certified farmers' markets in California\n- Markets listed by county, with location, days, hours, season, and manager contact\n- Direct-from-farm produce and products\n- Certification ensures products are California-grown\n- Ask your market whether it accepts CalFresh EBT and Market Match",
    how_to_get_it:
      "View the CDFA directory (updated regularly; current list as of October 1, 2026) to find certified farmers' markets in your county, then check the market's days and hours.",
    timeframe: 'Year-round (varies by market)',
    link_text: 'View Directory (PDF)',
  },
  calfresh: {
    name: 'CalFresh (food stamps)',
    description:
      "CalFresh is California's version of SNAP, often called food stamps. It puts money for groceries on an EBT card every month for people with low incomes, including working families, seniors, students, and people without housing.",
    what_they_offer:
      '- Monthly grocery money on an EBT card, up to $306 for one person or $1,023 for four (October 2026 to September 2027)\n- Use at most grocery stores, farmers markets, and some online retailers\n- Emergency benefits within three days for people with very little money\n- Free help applying from county offices and food banks',
    how_to_get_it:
      'Apply online at BenefitsCal.com, by phone at 1-877-847-3663, or at your county social services office. You can apply on your own behalf even if you are not sure you qualify. The county will schedule a short interview and decide within 30 days. Gross monthly income must be at or below $2,660 for one person, $3,608 for two, $4,554 for three, or $5,500 for four, plus $948 for each additional person (October 2026 to September 2027). Since June 1, 2026, adults 18 to 64 without a child under 14 may have to work, volunteer, or train 20 hours a week to keep CalFresh for more than 3 months in 3 years. Veterans, people experiencing homelessness, and former foster youth no longer have an automatic exemption from this rule, and no Bay Area county has a waiver. Since April 1, 2026, refugees, asylees, and most parolees can no longer get CalFresh, but other eligible members of the household can still get it. Since November 1, 2025, a household with no member 60 or older or disabled needs its own heating or cooling bill to claim the full utility deduction.',
    timeframe: 'Ongoing',
    link_text: 'Apply for CalFresh',
  },
  'margaret-todd-senior-lunch': {
    name: 'Senior Lunch at Margaret Todd Senior Center (Novato)',
    description:
      "Adults 60 and older can eat lunch at the Margaret Todd Senior Center in Novato on Tuesdays and Thursdays through Marin County's nutrition program for older adults. There is no income requirement, and the $3 contribution is voluntary.",
    what_they_offer: '- Hot lunch on Tuesdays and Thursdays',
    how_to_get_it:
      '1. Reserve ahead by calling 415-473-4636\n2. Go to 1560 Hill Road, Novato, at 12pm',
    timeframe: 'Ongoing',
    link_text: 'Margaret Todd Senior Center',
  },
  'marin-home-delivered-meals': {
    name: 'Marin County Home-Delivered Meals for Older Adults',
    description:
      'Marin County delivers meals to adults 60 and older who are homebound or frail. There is no income requirement, and the $3.50 contribution per meal is voluntary. There may be a waitlist.',
    what_they_offer: '- Meals delivered at home',
    how_to_get_it:
      '1. Call 415-473-4636 and leave a message\n2. A social worker calls back within one or two business days',
    timeframe: 'Ongoing',
    link_text: 'Nutrition programs for older adults',
  },
  'svdp-marin-free-dining-room': {
    name: 'St. Vincent de Paul Free Dining Room (San Rafael)',
    description:
      'The St. Vincent de Paul Free Dining Room in San Rafael serves free breakfast and lunch every day of the year to anyone who is hungry. No money, ID, or proof of immigration status is needed.',
    what_they_offer:
      '- Free breakfast and lunch, every day\n- Takeout or dining in\n- A housing help desk at the same address',
    how_to_get_it:
      '1. Go to 820 B Street, San Rafael\n2. Breakfast is 7am to 8am, and lunch is 11am to 1pm',
    timeframe: 'Ongoing',
    link_text: 'Free Dining Room',
  },
  'ritter-center-full-basket': {
    name: 'Ritter Center Full Basket Community Market',
    description:
      "Ritter Center's Full Basket Community Market lets Marin County residents who are homeless or living in poverty choose free groceries.",
    what_they_offer: '- Free groceries, chosen by you',
    how_to_get_it:
      '1. Call Client Services at 415-457-8182 to check eligibility and the current market address',
    timeframe: 'Ongoing',
    link_text: 'Full Basket Community Market',
  },
  'santa-clara-county-wic': {
    name: 'Santa Clara County WIC',
    description:
      'The County of Santa Clara WIC program gives healthy food, nutrition help, and breastfeeding support to income-eligible pregnant people, new parents, infants, and children under 5. Immigration status does not affect eligibility.',
    what_they_offer:
      '- Monthly benefits for healthy food\n- Nutrition education and breastfeeding support',
    how_to_get_it:
      '1. Call 408-792-5101 or text 888-413-2698, Mon to Fri 8am to 5pm\n2. Bring ID for you and each child, proof of address, proof of income (a Medi-Cal card counts), and proof of pregnancy if you are pregnant\n3. Offices include 500 Tully Rd and 1993 McKee Rd in San Jose, Sunnyvale, Milpitas, and Gilroy; the county is merging offices, so confirm the address when you call',
    timeframe: 'Ongoing',
    link_text: 'Apply for WIC',
  },
  'calvet-veterans-homes': {
    name: 'Veterans Homes of California',
    description:
      'The Veterans Homes of California operate 8 residential care facilities across the state providing housing, healthcare, and supportive services to eligible veterans and their spouses.',
    what_they_offer:
      "- Long-term residential care (domiciliary and skilled nursing)\n- On-site medical and dental care\n- Physical therapy and rehabilitation\n- Memory care for Alzheimer's/dementia\n- Social and recreational activities\n- Three meals daily\n- Transportation to VA medical appointments",
    how_to_get_it:
      '1. Must be a California resident who served on active duty and was discharged under conditions other than dishonorable\n2. Must be 55 or older, disabled, or homeless, and covered by a medical insurance policy\n3. Apply to one of the Veterans Homes (the application can be transferred to another Home later)\n4. Submit a DD214 or equivalent proof of service\n5. Have a physician complete the medical certificate in the application\n6. Spouses and domestic partners apply jointly with the veteran',
    timeframe: 'Ongoing',
    link_text: 'Apply Now',
  },
  'crisis-text-line': {
    name: 'Crisis Text Line',
    description:
      'Crisis Text Line is a free, 24/7 text-based mental health support service connecting people in crisis with trained volunteer counselors through text messages.',
    what_they_offer:
      '- Free 24/7 crisis support via text\n- Trained volunteer crisis counselors\n- Confidential conversations\n- Support for anxiety, depression, suicidal thoughts, abuse, and more\n- Available in English and Spanish',
    how_to_get_it:
      'Text HOME to 741741 from anywhere in the US. A trained crisis counselor will respond within minutes. Free on all carriers.',
    timeframe: '24/7',
    link_text: 'Text HOME to 741741',
  },
  'sf-suicide-prevention': {
    name: 'San Francisco Suicide Prevention',
    description:
      'San Francisco Suicide Prevention provides 24/7 confidential emotional support and crisis intervention through their hotline, operated by Felton Institute.',
    what_they_offer:
      '- 24/7 crisis phone support\n- Compassionate, judgment-free listening\n- Crisis intervention and de-escalation\n- Referrals to local mental health resources\n- Support for anyone in emotional distress\n- Other 24/7 lines: HIV Nightline 415-434-2437, Drug Info Line 415-362-3400, Relapse Line 415-834-1144\n- Peer-led grief support group for people who lost someone to suicide',
    how_to_get_it:
      'Call 415-781-0500 or text 415-200-2920 anytime, day or night. Free and confidential. No appointment needed. TTY 415-227-0245.',
    timeframe: '24/7',
    link_text: 'Call 415-781-0500',
  },
  'sf-behavioral-health-access': {
    name: 'SF Behavioral Health Access Line',
    description:
      "San Francisco's 24/7 behavioral health access line gives information about mental health and substance use services and helps people access and navigate care. No referral is needed.",
    what_they_offer:
      '- Information about SF mental health and substance use services\n- Help accessing and navigating care, including benefits enrollment\n- Referrals to mental health and substance use treatment\n- Drop-in help at the Behavioral Health Access Center (1380 Howard Street)',
    how_to_get_it:
      'Call 415-255-3737 or toll-free 888-246-3333 anytime (TTY 1-888-484-7200). Or drop in at the Behavioral Health Access Center, 1380 Howard Street, 1st Floor (Mon-Fri 8am-7pm, weekends 9am-4pm). For a mental health crisis, call Comprehensive Crisis at 628-217-7000 or 988.',
    timeframe: '24/7',
    link_text: 'Call 415-255-3737',
  },
  'sf-mobile-crisis-team': {
    name: 'SF Mobile Crisis Team',
    description:
      "San Francisco Department of Public Health's Comprehensive Crisis Services (including the Mobile Crisis Team and Child Crisis) responds to mental health and substance use crises, with clinicians who can do outreach visits for adults and children.",
    what_they_offer:
      '- 24/7 crisis phone line\n- Outreach visits during a mental health crisis for adults and children\n- Crisis intervention and de-escalation\n- Connection to appropriate services',
    how_to_get_it:
      'Call Comprehensive Crisis at 628-217-7000, available 24 hours a day, 7 days a week. For a life-threatening emergency or overdose, call 911.',
    timeframe: '24/7',
    link_text: 'Call 628-217-7000',
  },
  'alameda-crisis-support': {
    name: 'Crisis Support Services of Alameda County',
    description:
      'Crisis Support Services of Alameda County is the local 988 Suicide & Crisis Lifeline center, offering 24/7 crisis support by phone, text, and chat, plus therapy and support groups.',
    what_they_offer:
      '- 24/7 crisis and suicide prevention line (call, text, or chat 988)\n- Local Alameda County crisis hotline\n- Information and referrals to Alameda County Mobile Crisis Teams\n- Therapy for youth, adults, older adults, and families\n- Support groups in Oakland and around Alameda County',
    how_to_get_it:
      'Call, text, or chat 988 anytime. Alameda County residents can also call the local crisis hotline at 1-800-309-2131. Free and confidential.',
    timeframe: '24/7',
    link_text: 'Call 1-800-309-2131',
  },
  'contra-costa-crisis-center': {
    name: 'Contra Costa Crisis Center',
    description:
      'The Contra Costa Crisis Center provides 24/7 crisis intervention, suicide prevention, and grief counseling services to Contra Costa County residents.',
    what_they_offer:
      '- 24/7 crisis and suicide hotline\n- Crisis text line (text HOPE to 20121)\n- 24-hour grief phone counseling and bereavement support groups in Walnut Creek\n- 211 information and referral to local resources\n- Free and confidential support',
    how_to_get_it:
      'Call 988 or 800-833-2900 anytime for crisis support, or text HOPE to 20121. For grief counseling, call 211 or 800-830-5380.',
    timeframe: '24/7',
    link_text: 'Call 988',
  },
  'santa-clara-suicide-crisis': {
    name: 'Santa Clara County Crisis Line',
    description:
      "Santa Clara County's 24/7 Crisis and Suicide Prevention Lifeline (988) provides immediate support for mental health and substance use crises and connects callers to county behavioral health services and mobile response teams.",
    what_they_offer:
      '- 24/7 suicide and crisis support\n- Mental health and substance use crisis intervention\n- Referrals to county behavioral health services\n- Interpretation in more than 200 languages\n- Connection to mobile crisis response teams when needed',
    how_to_get_it:
      "Call or text 988 anytime. If your phone doesn't have a 408, 650, or 669 area code, call 1-800-704-0900 to reach Santa Clara County's local counselors. The same 800 number is for non-emergency behavioral health questions. Free, anonymous, and confidential.",
    timeframe: '24/7',
    link_text: 'Call 988',
  },
  'marin-suicide-hotline': {
    name: 'Marin County Suicide Prevention Hotline',
    description:
      "Buckelew Programs (formerly Family Service Agency of Marin) runs Marin County's suicide prevention hotline as part of the 988 Suicide & Crisis Lifeline, plus free grief support groups for people who have lost someone to suicide.",
    what_they_offer:
      '- 24/7 free, confidential suicide prevention and crisis hotline (988)\n- Trained counselors for people with suicidal thoughts or emotional distress\n- Free suicide bereavement support groups on Zoom (adults, ages 14-24, and Spanish speakers)\n- Suicide prevention education for schools, workplaces, and organizations',
    how_to_get_it:
      "Call or text 988 anytime. Calls from Marin are answered by Buckelew's local 988 counselors. Marin County's resource guide also lists Buckelew's local hotline at 415-499-1100.",
    timeframe: '24/7',
    link_text: 'Call 988',
  },
  'napa-crisis-hotline': {
    name: 'Napa County Mental Health Crisis Line',
    description:
      "Napa County's 24-hour mental health crisis hotline provides immediate support for Napa County residents of all ages experiencing a mental health crisis or emergency.",
    what_they_offer:
      '- 24/7 crisis support for all ages\n- Anyone in crisis is seen and assessed regardless of eligibility\n- Crisis Stabilization Services (short-term care lasting less than 24 hours)\n- Intake and referrals to county mental health services\n- Bilingual English/Spanish services',
    how_to_get_it:
      'Call 707-253-4711, 24 hours a day. The Crisis Stabilization Services Program is at 2751 Napa Valley Corporate Way, Building B, Napa. For a life-threatening emergency, call 911.',
    timeframe: '24/7',
    link_text: 'Call 707-253-4711',
  },
  'solano-crisis-line': {
    name: 'Solano County Crisis Line',
    description:
      "Solano County Behavioral Health's 24/7 Mobile Crisis team (operated by Pacific Clinics) helps people in an urgent mental health crisis by phone, at home, or in the community.",
    what_they_offer:
      '- 24/7/365 mobile crisis hotline\n- Phone support, de-escalation, and safety planning\n- In-person response at home or in the community when needed\n- Transportation to the Crisis Stabilization Unit or emergency room if necessary\n- Anyone can call, regardless of insurance',
    how_to_get_it:
      'Call Mobile Crisis at 707-806-0866 anytime for an urgent mental health crisis, such as suicidal thoughts. For non-urgent mental health and substance use services, call the Behavioral Health Access Line at 800-547-0495. You can also call or text 988.',
    timeframe: '24/7',
    link_text: 'Call 707-806-0866',
  },
  'sf-women-against-rape': {
    name: 'San Francisco Women Against Rape (SFWAR)',
    description:
      'SFWAR provides a 24-hour crisis hotline and support services for survivors of rape and sexual assault in San Francisco.',
    what_they_offer:
      '- 24/7 crisis hotline (collect calls accepted)\n- Emotional support for survivors and their family and friends\n- Medical accompaniment at Zuckerberg San Francisco General Hospital\n- Legal and social service advocacy\n- In-person peer counseling and support groups',
    how_to_get_it:
      'Call 415-647-7273 (647-RAPE) anytime for immediate support. For advocacy and accompaniment, call 415-861-2024 ext. 319 (ext. 304 for Spanish).',
    timeframe: '24/7',
    link_text: 'Call 415-647-7273',
  },
  'friendship-line-elderly': {
    name: 'Institute on Aging Friendship Line',
    description:
      "Institute on Aging's Friendship Line is an accredited 24/7 toll-free emotional support and crisis line for Californians 60+, adults with disabilities, and caregivers, offering crisis intervention and friendly conversation.",
    what_they_offer:
      '- 24/7 emotional support and crisis intervention\n- Suicide prevention\n- Friendly conversation, plus regular check-in calls on request\n- Grief support, including virtual bereavement groups\n- Caregiver support\n- Help in English, Spanish, Cantonese, Mandarin, Tagalog, Vietnamese, Korean, and Russian',
    how_to_get_it:
      'Call 888-670-1360 anytime (toll-free in California). No appointment or application. For regular outbound check-in calls, fill out the intake form online. Other languages - Spanish 888-571-0411, Cantonese/Mandarin 888-670-2504, Tagalog 888-570-0867, Vietnamese 888-670-1361, Korean 888-560-7684, Russian 888-560-7360.',
    timeframe: '24/7',
    link_text: 'Call 888-670-1360',
  },
  'denti-cal': {
    name: 'Denti-Cal',
    description:
      "Medi-Cal Dental (formerly called Denti-Cal) is California's Medicaid dental program, providing free or low-cost dental care to Medi-Cal members of all ages.",
    what_they_offer:
      '- Preventive care (cleanings, exams, x-rays, fluoride)\n- Restorative services (fillings, crowns)\n- Extractions and oral surgery\n- Dentures and partials\n- Emergency dental services\n- Orthodontics for children under 21 (when medically necessary)',
    how_to_get_it:
      'If you have Medi-Cal, dental benefits are included. Find a Medi-Cal dentist with the online Find-A-Dentist search or call the Medi-Cal Dental Telephone Service Center at 1-800-322-6384 (free call, Mon-Fri 8am-5pm). Starting July 1, 2027, some adult members will lose full dental benefits based on immigration status (emergency dental care stays covered); children under 19, pregnant and postpartum members, and former foster youth under 26 keep full benefits.',
    timeframe: 'Ongoing',
    link_text: 'Find Provider',
  },
  'eyecare-america': {
    name: 'EyeCare America',
    description:
      'EyeCare America is a public service program of the American Academy of Ophthalmology that matches uninsured and underinsured adults 18+ with volunteer ophthalmologists for a medical eye exam at no out-of-pocket cost.',
    what_they_offer:
      '- Medical eye exam by a volunteer ophthalmologist\n- Up to one year of follow-up visits for conditions found at the first exam\n- No out-of-pocket cost for covered exam and follow-up care\n- Does NOT cover glasses, contacts, eyeglass prescriptions, surgery, medications, or tests\n- One-time referral program',
    how_to_get_it:
      'You must be 18 or older, a US citizen or legal resident, have no HMO, PPO, private insurance, or VA benefits, not have seen an ophthalmologist in 3+ years, and not have used EyeCare America before. Fill out the online referral questionnaire to get matched right away, or call 877-887-6327 (Mon-Fri 8am-2pm PT). Not for urgent eye problems.',
    timeframe: 'Ongoing',
    link_text: 'Check Eligibility',
  },
  'medi-cal': {
    name: 'Medi-Cal (Medicaid)',
    description:
      "Medi-Cal is California's Medicaid program, providing free or low-cost health coverage to millions of Californians including low-income adults, families, seniors, pregnant women, and people with disabilities.",
    what_they_offer:
      '- Doctor and hospital visits\n- Prescription medications\n- Preventive care and screenings\n- Mental health services\n- Dental care (Medi-Cal Dental)\n- Vision care\n- Substance use treatment\n- Long-term care services',
    how_to_get_it:
      'Apply online at CoveredCA.com or BenefitsCal.com, through your county social services office, or by phone with Covered California at 1-800-300-1506 (Mon-Fri 8am-6pm). Adults generally qualify with income up to 138% of the poverty level, about $1,835 a month for one person. Children qualify up to 266%, and pregnant people up to 213%. You can also qualify if you get CalFresh, SSI/SSP, or CalWORKs. You can apply any time of year and must renew at least once a year. Since January 1, 2026, adults 65 and older, people with disabilities, and Medicare Savings Program applicants can have no more than $130,000 in assets for one person, plus $65,000 for each additional person. A lower limit of $21,000 for one person or $31,000 for a couple will start no sooner than July 1, 2027. Since January 1, 2026, adults 19 and older without satisfactory immigration status cannot newly enroll in full-scope Medi-Cal. Pregnant people, former foster youth under 26, children, and current members are not affected. Full dental coverage for this group ends July 1, 2027. Starting January 1, 2027, many adults 19 to 64 who do not care for a child age 13 or younger must show 80 hours a month of work, school, or volunteering, or earn $580 a month, to keep coverage. Ask your county office about exemptions.',
    timeframe: 'Ongoing',
    link_text: 'Apply Now',
  },
  needymeds: {
    name: 'NeedyMeds',
    description:
      'NeedyMeds is a nonprofit providing a comprehensive database of patient assistance programs, helping people find affordable medications and healthcare services regardless of insurance status.',
    what_they_offer:
      '- Searchable database of patient assistance programs\n- Free drug discount card\n- Drug price and pharmacy lookup\n- Listings of free/low-cost clinics\n- Coupons and rebates for medications',
    how_to_get_it:
      'Visit needymeds.org and search programs by drug name, or search for clinics and coupons. Request the free NeedyMeds Drug Discount Card online.',
    timeframe: 'Ongoing',
    link_text: 'Search Programs',
  },
  'planned-parenthood': {
    name: 'Planned Parenthood',
    description:
      'Planned Parenthood offers sexual and reproductive health care at health centers across California and by telehealth, for patients with private insurance, Medi-Cal, or no insurance.',
    what_they_offer:
      '- Birth control and contraception counseling\n- STI testing and treatment\n- HIV testing\n- Cancer screenings (breast, cervical)\n- Pregnancy testing and options counseling\n- Abortion services\n- Gender-affirming care, including hormone therapy\n- Vasectomies, menopause services, and wellness exams\n- Telehealth visits',
    how_to_get_it:
      'Find your nearest health center online or call 1-800-230-PLAN. Appointments recommended. Many centers accept Medi-Cal and Family PACT and offer sliding scale fees if you qualify.',
    timeframe: 'Ongoing',
    link_text: 'Find Health Center',
  },
  'ryan-white-program': {
    name: 'Ryan White HIV/AIDS Program',
    description:
      'The Ryan White HIV/AIDS Program provides comprehensive care and support services for people living with HIV who are uninsured or underinsured, filling gaps in care not covered by other sources.',
    what_they_offer:
      '- Primary medical care and specialist visits\n- HIV medications and treatment\n- Mental health services\n- Substance abuse treatment\n- Case management\n- Transportation to appointments\n- Emergency financial assistance\n- Housing assistance',
    how_to_get_it:
      "Contact your local Ryan White provider or AIDS service organization. You'll need proof of HIV diagnosis, residency, and income. Use the HIV care locator to find services near you.",
    timeframe: 'Ongoing',
    link_text: 'Find HIV Care',
  },
  'samhsa-helpline': {
    name: 'SAMHSA National Helpline',
    description:
      "SAMHSA's National Helpline is a free, confidential, 24/7 treatment referral and information service for individuals and families facing mental health and/or substance use disorders.",
    what_they_offer:
      '- 24/7 confidential support\n- Treatment referrals in your area\n- Information about mental health and substance use\n- Support in English and Spanish\n- Referrals to local support groups\n- Information about state-funded treatment programs\n- Help finding sliding-scale or free treatment',
    how_to_get_it:
      'Call 1-800-662-4357 anytime, 24/7, 365 days a year. Specialists will connect you with local treatment facilities, support groups, and community organizations. TTY available at 1-800-487-4889. You can also text your ZIP code to 435748 (HELP4U) or search FindTreatment.gov. The helpline does not provide counseling.',
    timeframe: '24/7',
    link_text: 'Call Now',
  },
  'va-health-benefits': {
    name: 'VA Health Benefits',
    description:
      "VA Health Benefits provide comprehensive healthcare services to eligible veterans through the Veterans Health Administration, the nation's largest integrated healthcare system.",
    what_they_offer:
      "- Primary care and specialty care\n- Mental health services and counseling\n- Prescription medications\n- Preventive care and screenings\n- Women's health services\n- Urgent and emergency care\n- Telehealth appointments\n- Prosthetics and medical equipment",
    how_to_get_it:
      "Apply online at VA.gov, by phone at 1-877-222-8387, or in person at any VA medical center. You'll need your DD214 or other discharge documents. Most veterans who served on active duty are eligible.",
    timeframe: 'Ongoing',
    link_text: 'Apply for VA Health Care',
  },
  'wic-health': {
    name: 'WIC (Women, Infants, Children)',
    description:
      'WIC is a nutrition program providing healthy food, nutrition education, breastfeeding support, and healthcare referrals to pregnant and postpartum women, infants, and children under 5 in California.',
    what_they_offer:
      "- Monthly benefits for nutritious foods (fruits, vegetables, whole grains, milk, eggs)\n- Infant formula and baby food\n- Nutrition education and counseling\n- Breastfeeding support and breast pumps\n- Health screenings and referrals\n- Farmers' market benefits\n- WIC card accepted at most grocery stores",
    how_to_get_it:
      "Contact your local WIC office, call 1-888-942-9675 (24 hours), or call 1-800-852-5770 during business hours. You'll need proof of income (up to 185% of poverty level; families on Medi-Cal or CalFresh usually qualify automatically), residency, and identity. Pregnant women, new mothers, infants, and children under 5 may qualify, and dads, grandparents, and foster parents of young children can apply too.",
    timeframe: 'Ongoing',
    link_text: 'Find WIC Office',
  },
  'smc-bhrs': {
    name: 'Behavioral Health and Recovery Services (BHRS)',
    description:
      'San Mateo County Behavioral Health and Recovery Services provides mental health and substance use treatment, prevention, and recovery services to residents of all ages in San Mateo County.',
    what_they_offer:
      '- Mental health assessment and treatment\n- Substance use disorder treatment\n- Crisis intervention services\n- Youth and family services\n- Older adult services\n- Peer support programs\n- Prevention and early intervention\n- Housing support for clients',
    how_to_get_it:
      'Call the Access Call Center at 1-800-686-0101 (TDD 1-800-943-2833) for consultation, assessment, and referral. BHRS serves Medi-Cal members and uninsured or undocumented residents (some Medicare, HPSM, and private insurance members too), and helps people of any age in a major crisis. Pregnant and parenting women get priority for substance use services.',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'smc-aging-adult-services': {
    name: 'Aging and Disability Services',
    description:
      "San Mateo County Aging and Disability Services (formerly Aging and Adult Services) provides protective services, in-home care, case management, and nutrition programs to help older adults and people with disabilities live safely and independently. It is also the county's Area Agency on Aging.",
    what_they_offer:
      '- Adult Protective Services (abuse prevention and 24-hour emergency response)\n- In-Home Supportive Services (IHSS)\n- Public Guardian/Conservator services\n- Group dining sites and home-delivered meals for older adults\n- Case management (Linkages, CalAIM Enhanced Care Management)\n- Information and referral through the Aging and Disability Resource Connection (ADRC)',
    how_to_get_it:
      'Call the Aging and Disability Resource Connection at 888-762-2372 for information and referrals, or the main office at (650) 573-3900. To report abuse or get 24-hour emergency response, call the Aging and Disability Services Hotline at 1-844-868-0938 (711 for TDD). Services are for older adults and adults with disabilities.',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'smc-pregnancy-children-families': {
    name: 'San Mateo County Pregnancy, Children and Families',
    description:
      "San Mateo County Health's Pregnancy, Children and Families services offer prenatal support, home visiting, nutrition, and child health programs to support healthy pregnancies and child development for families throughout the county.",
    what_they_offer:
      "- Free home visiting (Nurse-Family Partnership, Healthy Families San Mateo County, Promoting First Relationships)\n- Black Infant Health program\n- Help getting prenatal care for Medi-Cal-eligible pregnant women\n- WIC nutrition program and breastfeeding support\n- California Children's Services (CCS) for children with certain medical conditions\n- Oral health program for young children on Medi-Cal\n- Lead poisoning prevention and parenting classes\n- Services in your native language",
    how_to_get_it:
      'Call (650) 573-2501 for program information. Services are free for families on Medi-Cal and on a sliding fee scale for other San Mateo County residents.',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'calrx-naloxone': {
    name: 'CalRx OTC Naloxone Nasal Spray',
    description:
      "CalRx is California's initiative to make naloxone, a life-saving medication that reverses opioid overdoses, affordable and accessible to all residents without a prescription.",
    what_they_offer:
      '- 4mg naloxone nasal spray (Narcan-equivalent)\n- Twin pack for $17.50 plus shipping and handling\n- No prescription required\n- Well below typical retail price\n- Simple nasal spray administration\n- Organizations may qualify for free naloxone through the state Naloxone Distribution Project',
    how_to_get_it:
      'Anyone living in California can order online at calrxnaloxone.com (linked from the CalRx page). Orders must ship to a California address, and the minimum order is one twin pack. Naloxone cannot be resold.',
    timeframe: 'Ongoing',
    link_text: 'Order Naloxone',
  },
  'naloxone-distribution-project': {
    name: 'Naloxone Distribution Project (NDP)',
    description:
      "California's Naloxone Distribution Project provides free naloxone and fentanyl test strips to eligible organizations working to prevent opioid overdose deaths in their communities. It does not serve individuals directly.",
    what_they_offer:
      '- Free naloxone nasal spray (generic or Narcan brand)\n- Free fentanyl test strips\n- Shipped directly to approved organizations\n- Available to eligible organizations statewide',
    how_to_get_it:
      "Organizations apply through the Department of Health Care Services' online NDP application. Eligible entities include community organizations (harm reduction groups, opioid coalitions), schools and universities, tribal entities, county public health and behavioral health departments, fire/EMS and first responders, and law enforcement. Fentanyl test strip requests require a business license, FEIN, or tax-exempt letter. Individuals can buy low-cost naloxone through CalRx.",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  adap: {
    name: 'AIDS Drug Assistance Program (ADAP)',
    description:
      "California's AIDS Drug Assistance Program provides life-saving HIV/AIDS medications and health insurance assistance to low-income Californians living with HIV who lack adequate coverage.",
    what_they_offer:
      '- Free FDA-approved HIV/AIDS medications on the ADAP formulary\n- Premium payment assistance for private health insurance (OA-HIPP)\n- Premium payment assistance for Medicare Part C and Part D plans\n- For California residents 18+ with income up to 600% FPL (MAGI)\n- For people not fully covered by Medi-Cal or other insurance',
    how_to_get_it:
      "Make an appointment with a certified ADAP Enrollment Worker at an ADAP enrollment site (use the state's site locator or call the ADAP call center at 844-421-7050, Monday-Friday 8am-5pm). You'll need proof of HIV diagnosis, California residency, income, and current insurance status. Re-enroll in person every year before your birthday.",
    timeframe: 'Ongoing',
    link_text: 'Find Enrollment Site',
  },
  'kick-it-california': {
    name: 'Kick It California (Quit Smoking Helpline)',
    description:
      "Kick It California is the state's free quit smoking and tobacco helpline, offering personalized coaching, a mobile app, and resources to help Californians quit tobacco, vaping, and marijuana.",
    what_they_offer:
      "- Free one-on-one phone coaching\n- Personalized quit plan\n- Mobile app for tracking progress\n- Text messaging program and online chat\n- Help quitting cigarettes, vapes, and smokeless tobacco\n- Marijuana coaching (ages 13-29)\n- Available in English and Spanish (Asian-language help through the Asian Smokers' Quitline)\n- Free nicotine patches for those who qualify",
    how_to_get_it:
      'Call 1-800-300-8086 (Spanish 1-800-600-8191), chat, or fill out the web form at kickitca.org to get started. Coaching is free and confidential. You can also use the Kick It mobile app.',
    timeframe: 'Ongoing',
    link_text: 'Start Today',
  },
  'black-infant-health': {
    name: 'Black Infant Health Program',
    description:
      "The Black Infant Health Program is California's free, community-based program providing group and one-on-one support to Black women and birthing people during pregnancy and after birth.",
    what_they_offer:
      '- 10 prenatal and 10 postpartum group sessions (ages 18+)\n- One-on-one support and goal setting (including ages 16-17)\n- Life skills and stress management\n- Health education on pregnancy, labor, and newborn care\n- Social support and community building\n- Referrals to medical, dental, and social services\n- Available through local health departments in participating counties',
    how_to_get_it:
      'Contact your local Black Infant Health program through the state website. Services are free and open to Black women and birthing people age 16+ who are pregnant or up to six months postpartum when they enroll, regardless of income.',
    timeframe: 'Ongoing',
    link_text: 'Find Local Program',
  },
  'california-home-visiting': {
    name: 'California Home Visiting Program',
    description:
      'The California Home Visiting Program provides free, voluntary home visits to pregnant and newly parenting families facing challenges, offering parenting support, health education, and connections to community resources.',
    what_they_offer:
      '- Regular home visits by a Public Health Nurse or trained home visitor\n- Parenting education and support\n- Child health and development support\n- Maternal health and well-being support\n- Connections to healthcare and social services\n- Visits at home or another agreed-upon location\n- Services typically last two to three years',
    how_to_get_it:
      'Contact your local health department or use the state website to find programs in your area. Serves pregnant and newly parenting families with one or more risk factors, such as low income, unstable housing, domestic violence, less than 12 years of education, substance use, or depression/mental health challenges.',
    timeframe: 'Ongoing',
    link_text: 'Find Local Program',
  },
  'vaccines-for-children': {
    name: 'Vaccines for Children (VFC) Program',
    description:
      'The Vaccines for Children program provides free vaccines to children 18 and under who might not otherwise be vaccinated because of inability to pay, ensuring all children have access to life-saving immunizations.',
    what_they_offer:
      '- Federally recommended childhood vaccines at no cost (protecting against 18 diseases)\n- Available for children from birth through age 18\n- DTaP, Polio, MMR, Hepatitis, HPV, and more\n- Flu vaccines\n- Catch-up vaccines for older children\n- Offered by enrolled doctors, clinics, hospitals, and some pharmacies',
    how_to_get_it:
      "Ask your child's doctor or clinic if they are a VFC provider, or search the My Turn Vaccine Locator (myturn.ca.gov). Children qualify if they have Medi-Cal, are uninsured, or are American Indian/Alaska Native. Underinsured children can get VFC vaccines at federally qualified health centers (FQHCs) and rural health clinics. Bring your child's immunization record.",
    timeframe: 'Ongoing',
    link_text: 'Learn About VFC',
  },
  'prep-assistance-program': {
    name: 'PrEP Assistance Program (PrEP-AP)',
    description:
      "California's PrEP Assistance Program makes HIV prevention medication accessible to residents who might not otherwise afford it, covering the cost of PrEP medication, doctor visits, and lab tests.",
    what_they_offer:
      '- Free PrEP medication (Truvada, Descovy, or generic)\n- Coverage for doctor visits and HIV testing\n- Lab work costs covered\n- Available to residents with income under 600% FPL\n- Minors ages 12-17 and adults with confidentiality concerns can enroll\n- PrEP-AP Immediate Access: One free month of PrEP for anyone\n- Available regardless of immigration status (not subject to Public Charge)\n- Helps uninsured and insured individuals',
    how_to_get_it:
      'Enroll at a PrEP-AP enrollment site, using the list of acceptable eligibility documents (proof of California residency and income). If uninsured, a minor, or concerned about confidentiality, see a provider in the PrEP-AP Clinical Provider Network; if insured, see a provider in your health plan. Anyone can get one free month by creating an account and enrolling in PrEP-AP Immediate Access.',
    timeframe: 'Ongoing',
    link_text: 'Enroll Now',
  },
  'every-woman-counts': {
    name: 'Every Woman Counts',
    description:
      'Every Woman Counts provides free breast and cervical cancer screenings to uninsured and underinsured California women, helping detect cancer early when treatment is most effective.',
    what_they_offer:
      '- Free mammograms\n- Clinical breast exams\n- Pap tests (cervical cancer screening)\n- HPV tests\n- Follow-up diagnostic testing if needed\n- Connection to free treatment through the Breast and Cervical Cancer Treatment Program (BCCTP)\n- Available at providers statewide (online provider locator)\n- Help available in English, Spanish, and many other languages',
    how_to_get_it:
      'Call 1-800-511-2300 (24/7) or use the online provider locator to find a provider and check eligibility. You must be a California resident with income at or below 200% of the federal poverty level and uninsured or underinsured for these services. Cervical screening is for ages 21+; breast screening is for ages 40+ (any age if high risk).',
    timeframe: 'Ongoing',
    link_text: 'Call to Enroll',
  },
  cpsp: {
    name: 'Comprehensive Perinatal Services Program (CPSP)',
    description:
      'The Comprehensive Perinatal Services Program provides enhanced prenatal and postpartum care to Medi-Cal recipients, offering additional support services beyond standard obstetric care to improve birth outcomes.',
    what_they_offer:
      '- Enhanced prenatal care visits\n- Nutrition counseling and education\n- Psychosocial assessment and support\n- Health education classes\n- Care coordination\n- Postpartum care through 60 days after delivery\n- Breastfeeding support\n- Referrals to community resources',
    how_to_get_it:
      "If you're pregnant and have Medi-Cal, ask your prenatal care provider if they're a CPSP provider. CPSP services are covered at no additional cost through Medi-Cal.",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'childhood-lead-poisoning-prevention': {
    name: 'Childhood Lead Poisoning Prevention Program',
    description:
      "California's Childhood Lead Poisoning Prevention Program provides screening, case management, and environmental investigation to protect children from lead exposure, which can cause learning disabilities and developmental delays.",
    what_they_offer:
      '- Blood lead screening guidance for children (testing is covered by Medi-Cal)\n- Case management for children with elevated lead levels\n- Environmental investigation of lead sources\n- Home assessment and lead hazard identification\n- Nutritional counseling\n- Connection to developmental services\n- Education for parents and caregivers',
    how_to_get_it:
      "Under updated state screening rules (effective July 6, 2026), almost all California children should get a blood lead test at ages 1 and 2 - ask your child's doctor. Contact your local health department's lead program if your child has been exposed to lead or you're concerned about lead in your home.",
    timeframe: 'Ongoing',
    link_text: 'Find County Program',
  },
  myturn: {
    name: 'MyTurn',
    description:
      "MyTurn is California's official vaccine scheduling and digital record system, making it easy to find vaccine appointments, access your immunization records, and stay up to date on recommended vaccines.",
    what_they_offer:
      '- COVID-19 vaccine appointments\n- Flu vaccine appointments (during flu season, early fall through late spring)\n- Mpox vaccine scheduling\n- Routine and back-to-school vaccine appointments\n- Vaccine Locator, including walk-in clinics and no-cost options for the uninsured\n- Link to your Digital Vaccine Record\n- Phone help in 250+ languages',
    how_to_get_it:
      'Visit myturn.ca.gov to make an appointment or use the Vaccine Locator to find clinics near you. For help, call the hotline at 833-422-4255 (Monday-Friday, 8am-5pm). Get your digital vaccine record at myvaccinerecord.cdph.ca.gov.',
    timeframe: 'Ongoing',
    link_text: 'Find Vaccines',
  },
  'sf-behavioral-health-directory': {
    name: 'SF Mental Health & Substance Use Provider Directory',
    description:
      "San Francisco's official directory of mental health and substance use disorder treatment providers, maintained by the Department of Public Health Behavioral Health Services.",
    what_they_offer:
      '- Mental health plan provider and clinician directories (reviewed monthly)\n- Substance use services (Drug Medi-Cal) provider directories\n- Shows addresses, services, languages, and whether providers accept new members\n- Available in English, Spanish, Chinese, Vietnamese, Russian, and Tagalog\n- Free paper copies and large print on request',
    how_to_get_it:
      'Download the directories online, or call the 24/7 Behavioral Health Access Line at 1-888-246-3333 or 415-255-3737 (TDD 711) for help finding services and scheduling assessments. Request printed copies at BHSMemberServices@sfdph.org.',
    timeframe: '24/7 Access Line',
    link_text: 'Search Directory',
  },
  'smc-behavioral-health-directory': {
    name: 'San Mateo County Behavioral Health Provider Directory',
    description:
      "San Mateo County's official directory of behavioral health providers, including mental health clinics, substance use treatment programs, and crisis services throughout the county.",
    what_they_offer:
      '- County programs, contracted agencies, and private providers contracted with BHRS\n- Mental health and substance use providers and programs\n- Behavioral Health Programs and Services Guide (updated annually)\n- Service descriptions, contact information, and how to request services',
    how_to_get_it:
      'Visit the online directory or call the Access Call Center at 1-800-686-0101 for help finding providers and getting assessed for services.',
    timeframe: 'Ongoing',
    link_text: 'Search Directory',
  },
  'santa-clara-behavioral-health-directory': {
    name: 'Santa Clara County Behavioral Health Provider Directory',
    description:
      "Santa Clara County's official searchable directory of behavioral health providers, updated monthly with mental health clinics, substance use programs, and community services.",
    what_they_offer:
      "- Online searchable provider database\n- Mental health outpatient clinics\n- Substance use disorder treatment\n- Children's mental health services\n- Crisis and emergency services",
    how_to_get_it:
      'Search the online directory or call 1-800-704-0900 for help accessing mental health and substance use services in Santa Clara County.',
    timeframe: 'Ongoing',
    link_text: 'Search Directory',
  },
  'alameda-behavioral-health-directory': {
    name: 'Alameda County Behavioral Health Provider Directory',
    description:
      "Alameda County Behavioral Health's First Step line and online provider directory help Medi-Cal members and uninsured residents find mental health clinics, substance use treatment, and community resources throughout the county.",
    what_they_offer:
      '- First Step: Behavioral Health Connection, Screening, and Referral (formerly ACCESS), for mental health and substance use services in one call\n- Online provider directory (acbh.my.site.com/ProviderDirectory)\n- Crisis services information\n- For Medi-Cal members and uninsured Alameda County residents',
    how_to_get_it:
      'Call First Step at 1-800-491-9099 (TTY 1-800-533-5018) for mental health and substance use services. For crisis services, call 510-891-5600.',
    timeframe: 'Ongoing',
    link_text: 'Get Referrals',
  },
  'contra-costa-behavioral-health-directory': {
    name: 'Contra Costa County Mental Health Provider Directory',
    description:
      "Contra Costa County's official mental health provider directory, updated weekly with licensed clinics, treatment programs, and crisis services for county residents.",
    what_they_offer:
      '- Weekly updated provider listings\n- Mental health treatment facilities\n- Substance use disorder services\n- Children and youth services\n- Crisis and emergency contacts',
    how_to_get_it:
      'Search the online directory or call the 24/7 Access Line at 1-888-678-7277. For crisis support, call the A3 Miles Hall Crisis Center at 844-844-5544.',
    timeframe: '24/7 Access Line',
    link_text: 'Search Directory',
  },
  'marin-behavioral-health-directory': {
    name: 'Marin County Behavioral Health Provider Directory',
    description:
      "Marin County Behavioral Health and Recovery Services' official provider directory, including Medi-Cal mental health providers and Drug Medi-Cal substance use treatment facilities.",
    what_they_offer:
      '- Medi-Cal mental health provider listings\n- Drug Medi-Cal substance use providers\n- Community mental health services\n- Crisis intervention resources\n- Recovery support services',
    how_to_get_it:
      'View the online provider directories or call the Access Line at 888-818-1115 for help finding mental health and substance use services in Marin County.',
    timeframe: 'Ongoing',
    link_text: 'View Directory',
  },
  'sonoma-behavioral-health-directory': {
    name: 'Sonoma County Behavioral Health Provider Directory',
    description:
      "Sonoma County's official behavioral health provider directories, listing mental health clinics and substance use disorder treatment providers serving county residents.",
    what_they_offer:
      '- Mental health provider directory (PDF, 2026, English and Spanish)\n- Substance use disorder provider directory (PDF, 2026, English and Spanish)\n- 24-hour Access Team for mental health screening, assessment, and referral\n- Adult (18+) and youth (0-20) outpatient mental health services for Medi-Cal members\n- Crisis services information',
    how_to_get_it:
      "Download the provider directories from the county's Medi-Cal Informing Materials page, or call the 24-hour Access Line at 707-565-6900 or toll-free 1-800-870-8786 for help finding mental health services in Sonoma County.",
    timeframe: 'Ongoing',
    link_text: 'View Directories',
  },
  'napa-behavioral-health-directory': {
    name: 'Napa County Behavioral Health Provider Directory',
    description:
      "Napa County's official partners and providers directory for behavioral health services, including mental health treatment facilities and substance use programs.",
    what_they_offer:
      '- Mental health provider listings\n- Substance use treatment providers\n- Crisis services information\n- Community resources\n- Recovery support programs',
    how_to_get_it:
      'View the online directory (English and Spanish) or call Mental Health Services Access at 707-259-8151 or 1-800-648-8650. For 24-hour crisis support, call 707-253-4711.',
    timeframe: 'Ongoing',
    link_text: 'View Directory',
  },
  'solano-behavioral-health-directory': {
    name: 'Solano County Behavioral Health Provider Directory',
    description:
      "Solano County Behavioral Health Plan's official provider directory, listing specialty mental health providers serving Medi-Cal members throughout the county.",
    what_they_offer:
      "- Mental health provider directory (PDF, English and Spanish)\n- Member handbook in English, Spanish, and Tagalog\n- Substance use providers are listed in Partnership HealthPlan's Medi-Cal directory for now (county directory adds them starting January 1, 2027)\n- Access to services information\n- Crisis resources",
    how_to_get_it:
      'View the directory online or call the Behavioral Health Access Line at 1-800-547-0495 (Monday-Friday, 8am-5pm) for mental health and co-occurring substance use services, or email BHAccess@SolanoCounty.gov.',
    timeframe: 'Mon-Fri 8am-5pm',
    link_text: 'View Directory',
  },
  'covered-california': {
    name: 'Covered California',
    description:
      'Covered California is the state health insurance marketplace. Most people who buy a plan here get financial help that lowers the monthly cost, and the same application also checks whether you qualify for free Medi-Cal.',
    what_they_offer:
      '- Compare and buy health and dental plans\n- Financial help to lower monthly premiums\n- Screening for Medi-Cal on the same application\n- Free in-person help from certified enrollers',
    how_to_get_it:
      'Apply at CoveredCA.com or call 1-800-300-1506. Open enrollment for 2027 coverage runs from November 1, 2026, to January 31, 2027. Choose a plan by December 31 for coverage that starts January 1. You can enroll at other times after a life change such as losing a job or moving. For 2027, federal help with premiums is only for household incomes up to 400% of the poverty level, which is $63,840 a year for one person or $132,000 for four. California adds its own help for incomes up to 200% of the poverty level, which is $31,920 for one person. From 2027, immigrants must be lawful permanent residents, Cuban or Haitian entrants, or COFA migrants to get federal help with premiums.',
    timeframe: 'Ongoing',
    link_text: 'Shop for Coverage',
  },
  '988-lifeline': {
    name: '988 Suicide & Crisis Lifeline',
    description:
      'The 988 Lifeline connects you with a trained counselor at any hour, free and confidential, by call, text, or chat. It is for anyone in emotional distress or a suicidal crisis, or anyone worried about someone else.',
    what_they_offer:
      '- Call or text 988 at any hour\n- Online chat at 988lifeline.org\n- Spanish-language support and interpretation in over 200 languages\n- Veterans can press 1 for the Veterans Crisis Line',
    how_to_get_it:
      'Call or text 988, or chat at 988lifeline.org. If someone is in immediate danger, call 911.',
    timeframe: 'Ongoing',
    link_text: 'Get Help Now',
  },
  'alameda-substance-use-helpline': {
    name: 'Alameda County Substance Use Access and Referral Helpline',
    description:
      'The Alameda County Substance Use Access and Referral Helpline screens adults who live in Alameda County by phone and refers them to treatment, residential programs, withdrawal management, or recovery housing.',
    what_they_offer:
      '- A 15-minute phone screening with clinical staff\n- Referrals to outpatient, residential, and withdrawal management programs\n- Referrals to recovery residences',
    how_to_get_it:
      '1. Call 1-844-682-7215 (TTY 711)\n2. Mental health needs go to the county ACCESS line, 1-800-491-9099',
    timeframe: 'Ongoing',
    link_text: 'Substance use helpline',
  },
  'cherry-hill-detox': {
    name: 'Cherry Hill Detox and Sobering Center',
    description:
      'Cherry Hill, run by Horizon Services for Alameda County, has a 24-hour detox program and a 24-hour sobering center in San Leandro. Detox usually lasts four to six days and includes medication for addiction treatment on site.',
    what_they_offer:
      '- Clinically managed withdrawal (detox), usually four to six days\n- Medication for addiction treatment on site\n- Sobering center stays of up to 23 hours',
    how_to_get_it:
      '1. Call 866-866-7496, any time\n2. Detox: 2035 Fairmont Drive, San Leandro; walk-ins accepted, and some clients need a referral\n3. Sobering: 15480 Foothill Boulevard, San Leandro',
    timeframe: 'Ongoing',
    link_text: 'Cherry Hill',
  },
  'tiburcio-vasquez-health-center': {
    name: 'Tiburcio Vasquez Health Center',
    description:
      'Tiburcio Vasquez Health Center is a community health center in Hayward that sees all patients regardless of ability to pay. Staff screen uninsured patients for HealthPAC, Medi-Cal, and Family PACT, and offer a sliding scale to people who do not qualify.',
    what_they_offer:
      '- Primary care and dental care\n- Pediatrics at the Silva Pediatric Clinic\n- Screening for HealthPAC, Medi-Cal, and Family PACT\n- Sliding-scale fees for uninsured patients\n- Spanish-speaking staff',
    how_to_get_it:
      '1. Call 510-471-5880 for an appointment\n2. Mission Health Center: 22331 Mission Blvd, Hayward (510-293-2310)\n3. Firehouse Clinic: 28300 Huntwood Ave, Hayward (510-293-2314)\n4. Silva Pediatric Clinic: 680 W. Tennyson Rd, Hayward (510-782-4470)',
    timeframe: 'Ongoing',
    link_text: 'Locations',
  },
  'valley-health-center-tully-dental': {
    name: 'Valley Health Center Tully Dental Clinic',
    description:
      "Valley Health Center Tully is the largest county dental clinic in Santa Clara County. It offers adult, pregnancy, and children's dentistry, including emergency care, and has a financial counselor on site.",
    what_they_offer:
      "- General, emergency, and specialty dentistry\n- Dental care during pregnancy\n- Children's dentistry\n- A financial counselor on site",
    how_to_get_it:
      '1. Call 408-885-5000 (TTY 408-971-4068)\n2. Ask the financial counselor about coverage and costs if you are uninsured',
    timeframe: 'Ongoing',
    link_text: 'Valley Health Center Tully',
  },
  'gardner-alum-rock-dental': {
    name: 'Gardner Alum Rock Health Center Dental',
    description:
      'Gardner Alum Rock Health Center is a community health center in East San Jose with dental, family medicine, and behavioral health care. Patients who pay for themselves can get a sliding fee.',
    what_they_offer:
      '- Dental care\n- Family medicine and behavioral health\n- Sliding fees for self-pay patients',
    how_to_get_it:
      '1. Call dental at 408-457-7101\n2. Go to 1783 Alum Rock Avenue, Suite 50, San Jose',
    timeframe: 'Ongoing',
    link_text: 'Gardner Alum Rock',
  },
  'court-fee-waivers': {
    name: 'Court Fee Waivers',
    description:
      'California courts offer fee waivers for individuals who cannot afford to pay court filing fees, ensuring access to the justice system regardless of income.',
    what_they_offer:
      '- Waiver of court filing fees\n- Free copies of court papers, including certified copies\n- Waiver of sheriff fees to serve your papers\n- Waiver of court reporter fees to attend trial\n- Other fees listed on form FW-003 (does not cover lawyer fees, private mediation, fines, or written transcripts)',
    how_to_get_it:
      "1. Fill out Form FW-001 (Request to Waive Court Fees) and item 1 of Form FW-003; the form is confidential\n2. You qualify if you receive public benefits (Medi-Cal, CalFresh, SSI, etc.)\n3. Or if your gross monthly household income is below the limit on FW-001 (about 200% of the federal poverty level, e.g. $2,660/month for 1 person as of March 2026)\n4. Or if you can't pay court fees and still meet your household's basic needs\n5. File with the court clerk at the same time as your other papers or later in your case\n6. The clerk or judge writes the decision on Form FW-003; tell the court within 5 days if your finances improve",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'justice-diversity-center': {
    name: 'Justice & Diversity Center (JDC)',
    description:
      'The Justice & Diversity Center is the nonprofit arm of the Bar Association of San Francisco, providing free legal services to those who cannot afford attorneys.',
    what_they_offer:
      '- Legal Advice and Referral Clinic (LARC)\n- Homeless Advocacy Project (HAP) for unhoused San Franciscans\n- Pro bono help in nearly every area of civil law, including eviction and domestic violence\n- Special Immigrant Juvenile Status (SIJS) Project and Immigrant Legal Defense Program\n- Community Organization Representation Project (CORP) for nonprofits serving low-income communities',
    how_to_get_it:
      '1. Visit the JDC Legal Services Programs page or call 415-982-1600 (Monday–Friday, 9 AM–5 PM)\n2. Unhoused residents can visit the Homeless Advocacy Project drop-in intake clinic at 125 Hyde Street, Tuesday–Friday, 1–3 PM (415-575-3130)\n3. Complete intake and eligibility screening\n4. If eligible, receive free legal advice or representation\n5. Nonprofits can apply to CORP separately',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'racial-equity-project': {
    name: 'Racial Equity Partnership (REP)',
    description:
      "The Racial Equity Partnership, run by the Justice & Diversity Center's Community Organization Representation Project (CORP) with the East Bay Community Foundation's ASCEND:BLO Initiative and the Greenlining Institute, provides free legal support to Black-led organizations in California.",
    what_they_offer:
      '- Pro bono legal support for Black-led organizations (BLOs)\n- Help with employment law, corporate governance and structure, and commercial leases\n- Help with contracts, risk management, and IRS reinstatement\n- Matching with experienced volunteer transactional attorneys',
    how_to_get_it:
      "1. Organization must be Black-led (led by Black staff and/or Black board members)\n2. Email corp@sfbar.org to learn more and ask about eligibility\n3. Describe your legal needs and your organization's mission\n4. If accepted, be matched with pro bono attorneys",
    timeframe: 'Ongoing',
    link_text: 'Apply for Support',
  },
  'sf-financial-justice-project': {
    name: 'SF Economic Justice Center (formerly Financial Justice Project)',
    description:
      "The San Francisco Treasurer's Economic Justice Center (which now houses the Financial Justice Project's work) helps low-income residents and people experiencing homelessness lower city fines and fees, and offers free financial counseling.",
    what_they_offer:
      '- Online tool to find discounts on city fines, fees, and tickets\n- Discounts for towing and booting, public transit, tickets, and utilities\n- Help with legal and court debt, ambulance bills, and animal care fees\n- Free 1-on-1 financial counseling\n- Advocacy to reform fines and fees that hurt low-income communities',
    how_to_get_it:
      '1. Visit the Fine & Fee Discounts page on the Economic Justice Center website\n2. Filter by the type of fine or fee you need help with\n3. Review the discounts you may qualify for and follow the steps to claim them\n4. Many low-income San Franciscans qualify for 50% or more off\n5. Questions: email economic.justice@sfgov.org or call 415-701-2311',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'sf-immigrant-support': {
    name: 'San Francisco Immigrant Support',
    description:
      'San Francisco provides resources and support for immigrants, including connections to free and low-cost immigration legal services regardless of immigration status.',
    what_they_offer:
      '- Free or low-cost immigration legal consultations\n- Help with citizenship and naturalization applications\n- DACA renewal assistance\n- Green card and visa support\n- Know Your Rights information\n- Referrals to trusted legal providers',
    how_to_get_it:
      '1. Visit immigrants.sf.gov and answer a few questions to find the right community legal services\n2. Call the provider first; listed organizations are operating at limited capacity\n3. Complete intake and eligibility screening with the provider\n4. Receive legal assistance based on your needs\n5. If you see ICE activity in San Francisco, call the SF Rapid Response hotline at 415-200-1548',
    timeframe: 'Ongoing (providers currently at limited capacity)',
    link_text: 'Find Provider',
  },
  'uscis-i-912-fee-waiver': {
    name: 'USCIS I-912 Fee Waiver',
    description:
      'U.S. Citizenship and Immigration Services (USCIS) offers fee waivers for certain immigration applications for individuals who cannot afford the filing fees.',
    what_they_offer:
      '- Waiver of filing fees for certain immigration forms\n- Available for naturalization (N-400), green card replacement (I-90), removal of conditions (I-751), work permits (I-765), and other listed forms\n- Based on receipt of a means-tested benefit, household income, or financial hardship\n- Not available for DACA requests\n- Some fees created by the 2025 H.R.-1 law cannot be waived (a separate DHS fee may still be waivable)',
    how_to_get_it:
      '1. Download Form I-912 from uscis.gov and check that your form is on the eligible list\n2. Determine your basis for a fee waiver (means-tested benefit, income at or below 150% of the federal poverty guidelines, or financial hardship)\n3. Gather supporting documents (current benefit letters, tax returns, pay stubs)\n4. Submit I-912 together with your application (by mail, or online for certain forms); you cannot send it later\n5. Sign the form, or USCIS will reject it\n6. If the waiver is denied, USCIS rejects the application and you can refile with the fee',
    timeframe: 'Case-by-case',
    link_text: 'Learn More',
  },
  'clsepa-legal-services': {
    name: 'Community Legal Services in East Palo Alto',
    description:
      'Community Legal Services in East Palo Alto (CLSEPA) provides free legal assistance to low-income families in San Mateo County and surrounding areas.',
    what_they_offer:
      "- Immigration legal services (family petitions, DACA, citizenship)\n- Housing and tenant rights assistance\n- Workers' rights and wage theft claims\n- Criminal record clearance (expungement)\n- Consumer protection\n- Community education workshops",
    how_to_get_it:
      '1. Call CLSEPA at 650-326-6440 (phones answered until 1 PM; leave a message after hours)\n2. Or walk in to 1861 Bay Road, East Palo Alto, Monday–Thursday, 9 AM–1 PM\n3. Complete intake and financial eligibility screening (must meet income guidelines)\n4. Attend an initial consultation with staff\n5. Receive ongoing representation if your case is accepted',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'legal-aid-smc': {
    name: 'Legal Aid Society of San Mateo County',
    description:
      'The Legal Aid Society of San Mateo County provides free civil legal services to low-income residents, helping protect their rights and improve their lives.',
    what_they_offer:
      '- Housing law (eviction, habitability, lock-outs, utility shut-offs, subsidized housing, fair housing)\n- Health care access through the Health Consumer Center (Medi-Cal, insurance)\n- Public benefits (CalWORKs, SSI, Social Security, CAPI, CalFresh)\n- Immigration assistance and public charge information\n- Special education and services for children with disabilities\n- Protection from domestic violence and elder abuse',
    how_to_get_it:
      '1. Call 650-558-0915 to find out how Legal Aid can help and schedule an appointment\n2. Tenants with housing issues can call 650-517-8911\n3. Complete eligibility screening (for low-income San Mateo County residents)\n4. Describe your legal issue\n5. Receive legal advice, brief services, or full representation (no traffic or criminal cases)',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'project-sentinel-fair-housing': {
    name: 'Project Sentinel Fair Housing',
    description:
      'Project Sentinel is a nonprofit housing agency that fights housing discrimination and helps tenants and landlords resolve disputes. In the Bay Area, its fair housing services cover Santa Clara and San Mateo counties and the City of Fremont.',
    what_they_offer:
      '- Free fair housing education and counseling\n- Investigation of housing discrimination complaints\n- Help filing complaints and referrals to fair housing attorneys\n- Tenant-landlord counseling and dispute resolution (in select cities, including Redwood City and Fremont, and Santa Clara County)\n- HUD-certified homeowner counseling (first-time homebuyer education, foreclosure prevention, reverse mortgage counseling)',
    how_to_get_it:
      '1. Fair housing: call 888-324-7468 or email fairhousing@housing.org (Monday–Friday, 9 AM–4:30 PM)\n2. Tenant-landlord counseling: call 800-339-6043\n3. Homeowner counseling: call 408-470-3730\n4. Describe your housing situation or discrimination concern and staff will explain your rights\n5. Services are free',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'bay-area-legal-aid': {
    name: 'Bay Area Legal Aid (BayLegal)',
    description:
      'Bay Area Legal Aid is the largest civil legal aid provider in the Bay Area, offering free legal help to low-income residents of Alameda, Contra Costa, Marin, Napa, San Francisco, San Mateo, and Santa Clara counties.',
    what_they_offer:
      '- Housing law (eviction defense, habitability, Section 8)\n- Public benefits (CalFresh, Medi-Cal, CalWORKs appeals)\n- Health care access through the Health Consumer Center (855-693-7285)\n- Consumer rights and debt issues\n- Domestic violence restraining orders\n- Disaster legal services\n- Self-help clinics and Know Your Rights materials',
    how_to_get_it:
      '1. Call the Legal Advice Line at 800-551-5554 (Mon & Thu 9:30 AM–3 PM; Tue & Wed 9:30 AM–1 PM, or until capacity is reached)\n2. Call right at 9:30 AM, or request a call-back or leave a voicemail, since wait times can be long\n3. Complete a short confidential intake to check eligibility\n4. Have your paperwork (notices, letters) ready when you call\n5. If eligible, receive legal advice, brief services, or representation (no criminal matters)',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'legal-aid-at-work': {
    name: 'Legal Aid at Work',
    description:
      'Legal Aid at Work provides free legal services and resources to workers facing employment problems, including discrimination, wage theft, and wrongful termination.',
    what_they_offer:
      "- Workers' Rights Clinic (free, confidential information in Spanish, Mandarin, Cantonese, and other languages)\n- Helplines for work and family issues, language rights, racial economic justice, and survivors of domestic violence (Project SURVIVE)\n- Help with discrimination and harassment claims\n- Wage theft, health and safety, and paid leave issues\n- Disability and pregnancy accommodation\n- 100+ free fact sheets and Know Your Rights resources",
    how_to_get_it:
      "1. Call the general line at 415-864-8848 (toll-free 866-864-8208) if you're not sure which helpline fits\n2. Or use the Clinics and Helplines page to call a specific helpline\n3. Services are for low-income California workers\n4. Complete intake to determine eligibility\n5. Receive legal advice, referrals, or representation",
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'centro-legal-de-la-raza': {
    name: 'Centro Legal de la Raza',
    description:
      "Centro Legal de la Raza provides free bilingual legal services to low-income, immigrant, and communities of color, specializing in immigration, housing, and workers' rights.",
    what_they_offer:
      "- Immigration legal services, including help for detained people in removal proceedings, asylum seekers, and crime victims\n- Tenant rights and eviction defense for Alameda and Contra Costa County tenants\n- Workers' rights help for low-wage immigrant workers (wage theft, unsafe conditions, retaliation)\n- Alameda County Housing Secure legal help and emergency financial assistance for tenants and homeowners\n- Free Know Your Rights clinics for immigrants, tenants, and workers\n- Bilingual services (English/Spanish)",
    how_to_get_it:
      "1. Call 510-437-1554 to request a consultation or register for a clinic\n2. Remote workers' rights drop-in clinics are held monthly (third Wednesday 9 AM–12 PM; 2nd, 4th, and 5th Thursdays 6–9 PM); appointments recommended\n3. Tenants can join monthly tenants' rights clinics and workshops\n4. To report ICE activity or get rapid response help in Alameda County, call ACILEP at 510-241-4011\n5. Complete intake and eligibility screening",
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'asian-law-caucus': {
    name: 'Asian Law Caucus',
    description:
      "Asian Law Caucus provides free legal information, assistance, and referrals for low-income Asian American and Pacific Islander communities, with consultation and representation in some cases on immigration, housing, workers' rights, and civil rights.",
    what_they_offer:
      "- Help with immigration detention and deportation\n- Workers' rights (unpaid wages, wrongful termination, discrimination, unemployment insurance, health and safety)\n- Free, confidential tenant consultations, with a focus on Bay Area tenants\n- Civil rights help (surveillance, profiling, police misconduct)\n- Pardons and commutations\n- Free interpretation in 200+ languages",
    how_to_get_it:
      '1. Call 415-896-1701 (Monday–Friday, 10 AM–12 PM and 1–3 PM)\n2. Or fill out the Get Help form on the Asian Law Caucus website\n3. Complete eligibility screening (services are for low-income community members)\n4. Receive legal information, a referral, or consultation and representation in some cases',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'la-raza-centro-legal': {
    name: 'La Raza Centro Legal',
    description:
      "La Raza Centro Legal provides free legal services and advocacy to Latino and immigrant communities in San Francisco, specializing in immigration, workers' rights, and elder and disability law.",
    what_they_offer:
      "- Affirmative immigration services (applications such as citizenship and green cards)\n- Immigration removal (deportation) defense and asylum\n- Workers' rights for low-wage and immigrant workers\n- Elder & Disability Law Program for SF residents 60+ or adults 19–59 with a disability (SSI/SSDI appeals, simple wills and trusts, advance health care directives, powers of attorney, debt collection defense)\n- Bilingual services (English/Spanish)",
    how_to_get_it:
      '1. Call the front desk at 415-575-3500 or email info@lrcl.org\n2. Must meet program eligibility guidelines\n3. Complete intake screening\n4. Receive legal advice or representation',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'eviction-defense-collaborative': {
    name: 'Eviction Defense Collaborative',
    description:
      "The Eviction Defense Collaborative is the lead organization for San Francisco's Tenant Right to Counsel program, providing free legal help, rental assistance, and shelter advocacy to keep people housed.",
    what_they_offer:
      '- Free legal help and representation for tenants facing eviction (Tenant Right to Counsel)\n- Help responding to unlawful detainer lawsuits and notices to quit\n- Rental assistance for tenants behind on rent (RADCo)\n- Shelter Client Advocacy for people at risk of losing a City-funded shelter or transitional housing placement\n- Tenant rights workshops and education',
    how_to_get_it:
      '1. If you got a Summons & Complaint or a notice to quit, call the legal assistance line at 415-659-9184 or email legal@evictiondefense.org\n2. Or drop in at 976 Mission Street (Mon, Tue, Wed, Fri: 10–11:30 AM and 1–2:30 PM)\n3. Bring your eviction notice and any court papers\n4. For shelter issues, call Shelter Client Advocacy at 415-669-0284\n5. General questions: 415-947-0797',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'tenants-union-sf': {
    name: 'San Francisco Tenants Union',
    description:
      'The San Francisco Tenants Union provides tenant counseling, education, and advocacy to help renters understand and exercise their rights under SF rent control laws.',
    what_they_offer:
      '- Tenant counseling and advice (free for members)\n- Help understanding rent control laws\n- Assistance with habitability complaints\n- Guidance on eviction defense\n- Tenant rights workshops\n- Advocacy for tenant-friendly policies',
    how_to_get_it:
      '1. Become a member ($50/year sliding scale)\n2. Attend drop-in counseling hours\n3. Call the counseling line for advice\n4. Attend free tenant rights workshops\n5. Get referrals to legal services if needed',
    timeframe: 'Ongoing',
    link_text: 'Join/Get Help',
  },
  'court-self-help-sf': {
    name: 'SF Superior Court Self-Help Center',
    description:
      'The SF Superior Court Self-Help Center provides free legal information and assistance to people representing themselves in court matters.',
    what_they_offer:
      '- Free help with court forms and procedures\n- Assistance with family law matters (divorce, custody, support)\n- Help with restraining orders\n- Small claims court assistance\n- Eviction/unlawful detainer guidance\n- Referrals to legal aid organizations',
    how_to_get_it:
      '1. Visit the Self-Help Center at SF Civic Center Courthouse\n2. Or call the ACCESS Center helpline at 415-551-0605 (Mon, Tue, Thu, 8-11 AM)\n3. No appointment needed for many services\n4. Bring your court papers and case information\n5. Staff cannot give legal advice but can help with forms and procedures',
    timeframe: 'Ongoing',
    link_text: 'Visit Center',
  },
  'court-self-help-alameda': {
    name: 'Alameda County Court Self-Help Center',
    description:
      "The Alameda County Superior Court Self-Help Center and Family Law Facilitator's Office gives free legal information and forms help to people who don't have a lawyer.",
    what_they_offer:
      '- Free help choosing and filling out court forms\n- Family law (divorce, parentage, custody, visitation, support)\n- Restraining orders (domestic violence, civil harassment, elder abuse)\n- Small claims and eviction defense\n- Guardianship, limited conservatorship, name and gender changes\n- Remote workshops and referrals to community legal clinics\n- Language services available',
    how_to_get_it:
      '1. Contact the Self-Help Center by LiveChat (Mon-Thu, 9 AM-12 PM) on the court website\n2. Or call 510-272-1393 (Mon-Thu, 2-4 PM); calls returned within 5 business days\n3. Get screened for an in-person or remote appointment or workshop (walk-ins not available)\n4. Staff can explain procedures and forms but cannot give legal advice\n5. For legal research help, the Alameda County Law Library (125 12th St, Oakland, 510-208-4832) is also open to the public',
    timeframe: 'Ongoing',
    link_text: 'Visit Center',
  },
  'court-self-help-santa-clara': {
    name: 'Santa Clara County Self-Help Center',
    description:
      'The Santa Clara County Self-Help Center provides free assistance to people representing themselves in court matters.',
    what_they_offer:
      '- Free help with court processes and review of completed forms\n- Online workshops (starting a divorce, parentage, financial disclosures, guardianship, limited conservatorship, eviction answers)\n- Family law help (custody, visitation, child and spousal support)\n- Restraining order and emergency custody help\n- Landlord/tenant (eviction) help\n- Guardianship, conservatorship, name and gender changes\n- Referrals to local nonprofit legal services',
    how_to_get_it:
      '1. Watch an online workshop or email the Self-Help Center from the court website\n2. Call 408-882-2926 (Mon, Tue, Thu, 8:30 AM-1:30 PM; no voicemail)\n3. For emergencies (restraining orders, emergency custody or guardianship, evictions), go in person to the Restraining Order Help Center at 201 N. First Street, San Jose (Mon-Thu 8:30 AM-1:30 PM, Fri 8:30 AM-12 PM)\n4. Staff cannot give legal advice and only help people without an attorney',
    timeframe: 'Ongoing',
    link_text: 'Visit Center',
  },
  ilrc: {
    name: 'Immigrant Legal Resource Center (ILRC)',
    description:
      'The Immigrant Legal Resource Center provides legal training, resources, and advocacy to advance immigrant rights, with free resources for immigrants and legal providers.',
    what_they_offer:
      '- Know Your Rights resources in multiple languages\n- Immigration legal guides and manuals\n- Training for legal service providers\n- Policy advocacy for immigrant rights\n- Red Cards for asserting rights\n- Community education resources',
    how_to_get_it:
      "1. Visit ilrc.org for free community resources and explainers\n2. Download Know Your Rights materials and free Red Card artwork to print\n3. ILRC does not provide direct legal services or individual consultations\n4. To find a lawyer, use the Immigration Advocates Network national legal services directory linked from ILRC's contact page\n5. Immigrant-serving organizations and public defenders can request free Red Card shipments through ILRC's order form",
    timeframe: 'Ongoing',
    link_text: 'Access Resources',
  },
  'catholic-charities-immigration': {
    name: 'Catholic Charities Immigration Services',
    description:
      "Catholic Charities San Francisco's Center for Immigration Legal and Support Services helps immigrants in San Francisco, San Mateo, and Marin counties with citizenship, family petitions, asylum, and deportation defense.",
    what_they_offer:
      '- Citizenship and naturalization applications\n- Family-based petitions\n- DACA and TPS\n- Asylum and deportation defense, including bond hearings\n- U visas, T visas, and VAWA for survivors of crime and domestic violence\n- Know Your Rights workshops\n- ESL classes and vocational training',
    how_to_get_it:
      '1. Call 415-972-1200 (main office) or 650-285-6451, or submit the consultation request form on the website\n2. Schedule a legal consultation\n3. Bring all immigration documents to your appointment\n4. Receive help with applications and representation\n5. Catholic Charities does not charge fees over the phone or through online ads',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'iiba-immigration': {
    name: 'Immigration Institute of the Bay Area',
    description:
      'The Immigration Institute of the Bay Area (IIBA) provides free and low-cost immigration legal services, education, and citizenship classes from seven offices in six Northern California counties.',
    what_they_offer:
      '- Immigration legal consultations with an attorney or accredited representative\n- Citizenship and naturalization help (N-400, N-600, fee waivers)\n- Family petitions and green cards (I-130, adjustment of status)\n- DACA renewals and Advance Parole\n- Humanitarian relief and deportation defense\n- Immigration clinics, free citizenship classes, and Know Your Rights',
    how_to_get_it:
      '1. Call the IIBA office nearest you: San Francisco (415-538-8100), Redwood City (650-587-1558), Oakland (510-451-2846), Fremont (510-894-3639), Brentwood (925-237-8581), Napa (707-266-1568), or Petaluma (707-932-7000)\n2. Consultations are by appointment only (some offices also offer online booking)\n3. Speak with an IIBA attorney or qualified legal representative about your options\n4. No one is denied service due to inability to pay',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'eblc-immigration': {
    name: 'East Bay Community Law Center - Immigration',
    description:
      'East Bay Community Law Center provides free immigration legal advice and representation to income-eligible East Bay residents and certain student populations.',
    what_they_offer:
      '- Free immigration legal advice and representation\n- DACA and Advance Parole\n- Asylum, U visas, T visas, and VAWA\n- Special Immigrant Juvenile Status (SIJS) and TPS\n- Adjustment of status (green card) and naturalization\n- Advice on immigration effects of arrests, convictions, and public benefits\n- Consultations only for employment-based visas',
    how_to_get_it:
      '1. Call EBCLC at 510-548-4040 to reach the immigration team\n2. Eligible if you live in Alameda or Contra Costa County, are a UC Berkeley student, are a California Community College student or staff member, or are referred by a La Clinica school-based health center\n3. Must meet income eligibility requirements\n4. Complete an intake assessment to confirm eligibility\n5. Receive advice, representation, or referrals',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'five-keys': {
    name: 'Five Keys Schools and Programs',
    description:
      'Five Keys is a nonprofit charter school and organization offering free adult education (high school diploma, GED, HiSET) to Californians ages 16 and up, with a focus on people affected by incarceration, plus workforce and reentry programs.',
    what_they_offer:
      '- Free high school diploma programs\n- GED and HiSET preparation\n- College Pathways program\n- Workforce development and transitional employment\n- Classes at 70+ teaching sites, including county jails and community locations\n- Wraparound support services',
    how_to_get_it:
      '1. Contact Five Keys at 415-734-3310 or through the website\n2. Open to anyone 16 or older living in California\n3. Complete enrollment and intake\n4. Attend classes at a community site or program location\n5. Receive supportive services while you study',
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'project-rebound': {
    name: 'Project Rebound',
    description:
      'Project Rebound helps formerly incarcerated individuals earn college degrees at California State University campuses, providing support services and a community of peers.',
    what_they_offer:
      '- CSU admission support\n- Financial aid navigation\n- Academic advising and tutoring\n- Peer mentorship from formerly incarcerated students\n- Career development\n- Community and belonging\n- Available at all 22 CSU campuses, including San Francisco State and Cal State East Bay',
    how_to_get_it:
      '1. Contact Project Rebound at your desired CSU\n2. Complete intake and assessment\n3. Receive application support\n4. Enroll at CSU campus\n5. Access ongoing support services\n6. Join peer community',
    timeframe: 'Ongoing',
    link_text: 'Find Campus',
  },
  'anti-recidivism-coalition': {
    name: 'Anti-Recidivism Coalition (ARC)',
    description:
      'The Anti-Recidivism Coalition provides reentry support, advocacy, and community for people coming home from incarceration in California, with member offices in Los Angeles and Sacramento.',
    what_they_offer:
      '- Case management, trauma-informed counseling, and mentorship\n- Housing assistance\n- Workforce, career readiness, and credential programs\n- Education support\n- Felony expungement help\n- Programs inside prisons and detention facilities\n- Policy advocacy',
    how_to_get_it:
      "1. Fill out the ARC member application online\n2. Attend an in-person orientation (Mon-Fri, 11 AM-12 PM; arrive 15 minutes early)\n3. Orientations are held at ARC's Los Angeles office (601 N. Alvarado St) or Sacramento office (2830 G St, Suite 210)\n4. Meet with staff to access services and join the member community\n5. Call 213-955-5885 (Los Angeles) or 916-850-3158 (Sacramento) with questions",
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'centerforce-reentry': {
    name: 'Centerforce Reentry Services',
    description:
      'Centerforce provides reentry services and family support for incarcerated individuals and their families, helping maintain connections and prepare for successful reintegration.',
    what_they_offer:
      "- Reentry planning and case management\n- Family visiting programs\n- Children's services and support\n- Housing assistance\n- Employment readiness\n- Connection to community resources",
    how_to_get_it:
      '1. Contact Centerforce for intake\n2. Currently or formerly incarcerated individuals welcome\n3. Family members also eligible\n4. Complete assessment\n5. Access services and support',
    timeframe: 'Ongoing',
    link_text: 'Get Help',
  },
  'alameda-public-defender-clean-slate': {
    name: 'Alameda County Public Defender Clean Slate Program',
    description:
      "The Alameda County Public Defender's Clean Slate Program helps people with Alameda County convictions clear or reduce their records. Most dismissals require that you have no pending cases and are not on probation or parole.",
    what_they_offer:
      '- Conviction dismissals (expungement)\n- Felony reductions and Prop 47 and Prop 64 relief\n- Early termination of probation\n- Certificates of rehabilitation\n- Relief for survivors of trafficking',
    how_to_get_it:
      '1. Come to a monthly walk-in clinic at 545 4th Street, Oakland; clinics start at 9am, and intake stops at 11am\n2. Check the program page for the next clinic date\n3. Or call 510-268-7400 and choose the Clean Slate option\n4. Bring a letter to the court about the positive changes in your life',
    timeframe: 'Monthly clinics',
    link_text: 'Clean Slate',
  },
  'alas-half-moon-bay': {
    name: 'ALAS (Ayudando Latinos a Soñar)',
    description:
      "ALAS serves the Latino and farmworker community on the San Mateo County coast. The county's immigrant resource guide lists free immigration legal consultations at ALAS.",
    what_they_offer:
      '- Free immigration legal consultations\n- Community support for Latino and farmworker families',
    how_to_get_it:
      '1. Call 650-560-8947 or email alas@alasdreams.com\n2. The office is at 507 Purissima Street, Half Moon Bay',
    timeframe: 'Ongoing',
    link_text: 'ALAS',
  },
  'siren-immigration-legal': {
    name: 'SIREN Immigration Legal Services (San Jose)',
    description:
      'SIREN gives low-income immigrants and refugees free immigration legal consultations at its South Bay office in San Jose. Services are by appointment only.',
    what_they_offer: '- Free immigration legal consultations\n- Help with immigration applications',
    how_to_get_it:
      '1. Call 408-453-3003 to book a consultation; there are no walk-ins\n2. Phone intake is Mon to Thu 9am to 5pm and Fri 9am to 12pm',
    timeframe: 'Ongoing',
    link_text: 'Legal services',
  },
  'catholic-charities-scc-immigration': {
    name: 'Catholic Charities of Santa Clara County Immigration Legal Services',
    description:
      'Catholic Charities of Santa Clara County is a DOJ-recognized agency that helps low- and moderate-income residents with green cards, citizenship, family petitions, DACA, VAWA, and U visas. A consultation costs $50.',
    what_they_offer:
      '- Help with green cards, citizenship, and family petitions\n- DACA, VAWA, and U visa applications',
    how_to_get_it:
      "1. Call 408-468-0100 and ask to join the consultation list\n2. Gilroy, San Martin, and Morgan Hill residents can call 408-842-4808\n3. You may be asked for last year's tax return and proof of income",
    timeframe: 'Ongoing',
    link_text: 'Immigration Legal Services',
  },
  'santa-clara-oir-legal-directory': {
    name: 'Santa Clara County Immigration Legal Services Directory',
    description:
      'The County of Santa Clara Office of Immigrant Relations keeps a list of vetted free and low-cost immigration legal providers, sorted by need, such as asylum, DACA, removal defense, and green cards. The office does not give legal help itself.',
    what_they_offer: '- A county list of immigration legal providers by type of case',
    how_to_get_it:
      '1. Open the directory and choose your type of case\n2. Providers listed for free consultations include Law Foundation of Silicon Valley (408-293-4790), Pars Equality Center (408-261-6405), and Asian Law Alliance (408-287-9710)',
    timeframe: 'Ongoing',
    link_text: 'Immigration legal services',
  },
  'lib-001': {
    name: 'Berkeley Tool Lending Library',
    description:
      'The Berkeley Public Library operates a tool lending library where Berkeley residents and property owners can borrow tools for free.',
    what_they_offer:
      '- Power tools (drills, saws, sanders)\n- Lawn and garden equipment\n- Hand tools (hammers, wrenches, screwdrivers)\n- Specialty tools (tile cutters, pipe wrenches)\n- Automotive tools\n- Free to borrow for eligible Berkeley borrowers (up to 10 items at a time)',
    how_to_get_it:
      '1. Be at least 18 and a Berkeley resident or property owner\n2. Register with the Tool Lending Library (at the South Branch) with proof of address or property ownership\n3. Browse available tools in person\n4. Sign the waiver and check out your tools\n5. Return tools within the 7-day loan period',
    timeframe: 'Ongoing',
    link_text: 'Visit Program',
  },
  'lib-002': {
    name: 'California State Parks Library Pass',
    description:
      "California State Library's Parks Pass program allows library patrons to check out day-use passes for free entry to over 200 state parks.",
    what_they_offer:
      '- Free vehicle day-use entry to 200+ state parks\n- Covers 1 vehicle with up to 9 people or 1 motorcycle\n- Valid at participating state parks statewide\n- Does not cover camping or special events\n- Does not cover museums within parks',
    how_to_get_it:
      "1. Have a valid library card from a participating library\n2. Check your library's website for pass availability\n3. Reserve or check out a parks pass\n4. Bring the pass and your library card to the park\n5. Return pass by the due date",
    timeframe: 'Ongoing (funded through 2026)',
    link_text: 'Visit Program',
  },
  'lib-003': {
    name: 'Calm Meditation App',
    description:
      'San Mateo County Library provides free access to the Calm app, offering guided meditations, sleep stories, and stress management tools.',
    what_they_offer:
      '- Full access to Calm premium features\n- Guided meditations\n- Sleep stories\n- Relaxing music\n- Breathing exercises\n- Stress management courses',
    how_to_get_it:
      '1. Have a San Mateo County Library card\n2. Visit smcl.org/get-calm\n3. Fill out the request form (subscription details arrive in 3-4 business days)\n4. Access Calm via web browser or mobile app\n5. Enjoy unlimited access while program continues',
    timeframe: 'Ongoing',
    link_text: 'Visit Program',
  },
  'lib-004': {
    name: 'Discover & Go Museum Passes',
    description:
      'Discover & Go connects library cardholders with free and discounted admission to California museums, zoos, aquariums, and cultural institutions.',
    what_they_offer:
      '- Free or reduced admission to many cultural institutions\n- Museums, zoos, aquariums, gardens, and more\n- Passes cover varying group sizes\n- Available at participating libraries statewide\n- New passes released regularly',
    how_to_get_it:
      '1. Check if your library participates at discoverandgo.org\n2. Log in with your library card\n3. Browse available passes\n4. Reserve a pass for your preferred date\n5. Print or save pass to mobile device\n6. Present pass at venue for entry',
    timeframe: 'Pass release cycles vary',
    link_text: 'Visit Program',
  },
  'lib-005': {
    name: 'Hoopla Digital',
    description:
      'Hoopla is a digital media service that allows library cardholders to borrow movies, TV shows, music, ebooks, audiobooks, and comics for free.',
    what_they_offer:
      '- Streaming movies and TV shows\n- Music albums\n- Ebooks and audiobooks\n- Comics and graphic novels\n- No waitlists—instant access\n- Monthly borrowing limit varies by library',
    how_to_get_it:
      '1. Check if your library offers Hoopla\n2. Download the Hoopla app or visit hoopladigital.com\n3. Create an account using your library card\n4. Browse and borrow content instantly\n5. Content auto-returns after lending period',
    timeframe: 'Ongoing',
    link_text: 'Visit Program',
  },
  'lib-006': {
    name: 'Kanopy',
    description:
      'Kanopy is a free video streaming service for library cardholders offering thoughtful entertainment including films, documentaries, and educational content.',
    what_they_offer:
      '- Thousands of films and documentaries\n- Criterion Collection films\n- Independent and international cinema\n- Great Courses educational videos\n- PBS documentaries\n- Monthly credit system (varies by library)',
    how_to_get_it:
      '1. Check if your library offers Kanopy\n2. Visit kanopy.com and find your library\n3. Sign up with your library card\n4. Stream on web, mobile, or TV apps\n5. Credits refresh monthly',
    timeframe: 'Ongoing',
    link_text: 'Visit Program',
  },
  'lib-007': {
    name: 'New York Times Digital Access',
    description:
      'California State Library provides free digital access to The New York Times for Californians through participating public libraries.',
    what_they_offer:
      '- Access to NYTimes.com news articles, video, and multimedia\n- Archives back to 1851\n- Spanish and Chinese editions of NYTimes.com\n- Passes that you can redeem again when they expire\n- Pass length and included features (such as Games, Cooking, Wirecutter, and The Athletic) vary by library',
    how_to_get_it:
      "1. Get a library card from a participating California public library\n2. Go to your library's New York Times page to get an access code\n3. Create a free NYT account or log in, and redeem the code\n4. Use the pass for the period your library offers (for example, 3 days at Alameda County Library)\n5. Return to your library's page to redeem a new code when the pass expires",
    timeframe: '72-hour passes, renewable',
    link_text: 'Visit Program',
  },
  'sfpl-elibrary': {
    name: 'SFPL eLibrary',
    description:
      "San Francisco Public Library's eLibrary provides free digital access to ebooks, audiobooks, databases, learning courses, and streaming content.",
    what_they_offer:
      '- Ebooks and audiobooks (Libby, OverDrive)\n- Digital magazines and newspapers\n- Streaming movies and music\n- LinkedIn Learning courses\n- Research databases\n- Language learning (Mango Languages)',
    how_to_get_it:
      '1. Get a San Francisco Public Library card (free for residents)\n2. Visit sfpl.org/elibrary\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on computer or mobile devices',
    timeframe: 'Ongoing',
    link_text: 'Browse eLibrary',
  },
  'sfpl-digital-collections': {
    name: 'SF Digital Collections',
    description:
      "DigitalSF, San Francisco Public Library's digital collections site, provides free access to more than 80,000 digitized and born-digital historical photos, documents, manuscripts, maps, oral histories, and audiovisual materials.",
    what_they_offer:
      '- Historical photographs of San Francisco\n- Manuscripts, documents, and publications (including local newspapers)\n- Maps and ephemera\n- Oral histories and audiovisual recordings\n- Born-digital collections\n- Free to browse without library card',
    how_to_get_it:
      '1. Visit digitalsf.org\n2. Browse or search collections\n3. View materials for free\n4. No library card required for access',
    timeframe: 'Ongoing',
    link_text: 'Explore Collections',
  },
  'open-library': {
    name: 'Open Library',
    description:
      'Open Library is a project of the Internet Archive that provides free access to millions of books, with the goal of creating one web page for every book ever published.',
    what_they_offer:
      '- Free ebooks to read online or borrow\n- Borrowing system for in-copyright books\n- Public domain books you can download\n- Multiple formats available\n- Community-contributed book data\n- Free Open Library account (no local library card needed)',
    how_to_get_it:
      '1. Visit openlibrary.org\n2. Sign up for a free Open Library account (uses an Internet Archive login)\n3. Browse or search for books\n4. Read online or borrow ebooks\n5. Return borrowed books to allow others to read',
    timeframe: 'Ongoing',
    link_text: 'Browse Library',
  },
  'libby-app': {
    name: 'Libby by OverDrive',
    description:
      "Libby is the free reading app from OverDrive that connects library cardholders to their library's collection of ebooks, audiobooks, and magazines.",
    what_they_offer:
      "- Ebooks from your library's collection\n- Audiobooks for on-the-go listening\n- Digital magazines\n- Sync across devices\n- Read offline\n- Works with multiple library cards",
    how_to_get_it:
      "1. Download the free Libby app (iOS or Android)\n2. Open the app and find your library\n3. Sign in with your library card number\n4. Browse and borrow from your library's collection\n5. Books automatically return—no late fees",
    timeframe: 'Ongoing',
    link_text: 'Get Libby',
  },
  'california-digital-newspaper-collection': {
    name: 'California Digital Newspaper Collection',
    description:
      'The California Digital Newspaper Collection provides free access to digitized California newspapers from 1846 to the present for historical research.',
    what_they_offer:
      '- Digitized California newspapers from 1846-present\n- Searchable full text\n- Historical newspapers from across the state\n- Free to access without library card\n- High-quality scans of original pages',
    how_to_get_it:
      '1. Visit cdnc.ucr.edu\n2. Search by keyword, date, or location\n3. Browse available newspaper titles\n4. View and download pages for free\n5. No registration or library card required',
    timeframe: 'Ongoing',
    link_text: 'Search Newspapers',
  },
  'career-online-high-school': {
    name: 'Career Online High School',
    description:
      'Career Online High School is offered free by scholarship through select California public libraries, allowing adults to earn an accredited high school diploma and career certificate.',
    what_they_offer:
      '- Accredited high school diploma\n- Career certificate in your chosen field\n- Career portfolio with resume and cover letter\n- Academic coach, certified instructors, and library staff support\n- Online classes with 24/7 access\n- 10 career paths, including child care, commercial driving, home care, manufacturing, office management, and security',
    how_to_get_it:
      '1. Must be 19 years of age or older\n2. Have a library card in good standing at a participating library\n3. Take the short "Are You Ready?" online survey at ca.careeronlinehs.org\n4. Follow your library\'s application steps (scholarships are limited)\n5. If accepted, complete coursework online\n6. Graduate with diploma and career certificate',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'online-archive-of-california': {
    name: 'Online Archive of California',
    description:
      'The Online Archive of California provides free access to more than 60,000 collection guides (finding aids) from over 350 California libraries, archives, and museums.',
    what_they_offer:
      '- 60,000+ collection guides to archival collections\n- Primary source materials\n- Collections from 350+ institutions\n- Photographs and documents\n- Historical records\n- Free to search and browse',
    how_to_get_it:
      '1. Visit oac.cdlib.org\n2. Search or browse collections by topic or institution\n3. Find detailed descriptions of archival materials\n4. Identify materials of interest\n5. Contact holding institution for access to originals',
    timeframe: 'Ongoing',
    link_text: 'Browse Collections',
  },
  'alameda-county-library-digital': {
    name: 'Alameda County Library Digital Resources',
    description:
      'Alameda County Library provides free digital resources including ebooks, audiobooks, databases, and online learning for cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming video and music\n- Online databases and research tools\n- Learning platforms (LinkedIn Learning, etc.)\n- Magazines and newspapers\n- Language learning resources',
    how_to_get_it:
      '1. Get an Alameda County Library card (free for residents)\n2. Visit aclibrary.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'oakland-library-digital': {
    name: 'Oakland Public Library Digital Resources',
    description:
      'Oakland Public Library provides free digital resources including ebooks, audiobooks, streaming media, and learning platforms for Oakland cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks\n- Streaming movies and music\n- Online learning courses\n- Research databases\n- Magazines and newspapers\n- Language learning',
    how_to_get_it:
      '1. Get an Oakland Public Library card (free for Oakland residents)\n2. Visit oaklandlibrary.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'san-mateo-county-library-digital': {
    name: 'San Mateo County Library Digital Resources',
    description:
      'San Mateo County Library offers free digital resources including ebooks, audiobooks, streaming content, and online learning for all cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming video (Kanopy)\n- Calm meditation app access\n- LinkedIn Learning\n- Research databases\n- Digital magazines',
    how_to_get_it:
      '1. Get a San Mateo County Library card (free for residents)\n2. Visit smcl.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'peninsula-library-digital': {
    name: 'Peninsula Library System E-Services',
    description:
      'Peninsula Library System provides e-services and digital resources for cardholders from member libraries throughout San Mateo County.',
    what_they_offer:
      '- Ebooks and eAudiobooks (eMedia) through your member library\n- eMagazines\n- Research databases with full-text articles\n- Online courses, videos, and homework help\n- Discover & Go free passes to local museums and cultural institutions\n- California Missions ebooks for elementary students',
    how_to_get_it:
      '1. Have a library card from a PLS member library\n2. Visit plsinfo.org/e-services\n3. Choose your library to see its available resources\n4. Sign in with your library card\n5. Access content online',
    timeframe: 'Ongoing',
    link_text: 'Browse E-Services',
  },
  'contra-costa-library-digital': {
    name: 'Contra Costa County Library Digital Resources',
    description:
      'Contra Costa County Library provides free digital resources including ebooks, audiobooks, streaming media, and learning platforms for cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming movies and TV\n- Online learning platforms\n- Research databases\n- Digital magazines and newspapers\n- Language learning resources',
    how_to_get_it:
      '1. Get a Contra Costa County Library card (free for residents)\n2. Visit ccclib.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'sfpl-services': {
    name: 'San Francisco Public Library Services',
    description:
      'San Francisco Public Library offers a wide range of free services and programs beyond just books, including digital resources, programs, and community offerings.',
    what_they_offer:
      '- Digital resources (eBooks, streaming, databases)\n- Free WiFi, public computer reservations, printing and scanning\n- Free programs and events\n- Homework help and an online high school diploma program\n- Jobs and careers resources\n- Social worker program, services for older adults, and Jail and Reentry Services (JARS)\n- Discover & Go museum passes',
    how_to_get_it:
      '1. Get a San Francisco Public Library card (free)\n2. Visit sfpl.org/services\n3. Explore available services\n4. Many services available online or in-person\n5. Some programs require registration',
    timeframe: 'Ongoing',
    link_text: 'Browse Services',
  },
  'santa-clara-county-library-digital': {
    name: 'Santa Clara County Library Digital Resources',
    description:
      'Santa Clara County Library District offers free digital resources including ebooks, audiobooks, streaming content, and online learning for cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming movies and music\n- Online learning (LinkedIn Learning, The Great Courses)\n- Research databases\n- Digital magazines\n- Language learning resources',
    how_to_get_it:
      '1. Get a Santa Clara County Library card (free for residents)\n2. Visit sccld.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'marin-county-library-digital': {
    name: 'Marin County Free Library Digital Resources',
    description:
      'Marin County Free Library provides free digital resources including ebooks, audiobooks, streaming media, and learning platforms for cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming video and music\n- Online learning platforms\n- Research databases\n- Digital magazines and newspapers\n- Language learning',
    how_to_get_it:
      '1. Get a Marin County Free Library card (free for residents)\n2. Visit marinlibrary.org/resource\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'sonoma-county-library-digital': {
    name: 'Sonoma County Library eLibrary',
    description:
      'Sonoma County Library provides free eLibrary resources including ebooks, audiobooks, streaming content, and online learning for all cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming movies and music\n- Online learning platforms\n- Research databases\n- Digital magazines\n- Homework help resources',
    how_to_get_it:
      '1. Get a Sonoma County Library card (free for residents)\n2. Visit sonomalibrary.org/elibrary\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse eLibrary',
  },
  'solano-county-library-digital': {
    name: 'Solano County Library 24/7 Digital Library',
    description:
      'Solano County Library provides 24/7 digital library resources including ebooks, audiobooks, streaming media, and online learning for cardholders.',
    what_they_offer:
      '- Ebooks and audiobooks via Libby\n- Streaming video and music\n- Online learning platforms\n- Research databases\n- Digital magazines and newspapers\n- Available 24/7',
    how_to_get_it:
      '1. Get a Solano County Library card (free for residents)\n2. Visit solanolibrary.gov/247-digital-library\n3. Browse available digital resources\n4. Sign in with your library card\n5. Access content anytime, on any device',
    timeframe: 'Ongoing',
    link_text: 'Browse Digital Library',
  },
  'napa-county-library-databases': {
    name: 'Napa County Library Databases',
    description:
      'Napa County Library provides free access to research databases and digital resources for all cardholders.',
    what_they_offer:
      '- Research databases\n- Ebooks, audiobooks, and streaming (Libby, Hoopla, Kanopy)\n- Digital magazines and newspapers (New York Times, Wall Street Journal, PressReader)\n- Learning resources and live homework help (Learning Express, Brainfuse HelpNow)\n- Consumer and business information (Consumer Reports, Value Line, AtoZdatabases)\n- Local newspaper archives (Napa Valley Register, San Francisco Chronicle)',
    how_to_get_it:
      "1. Get a Napa County Library card (free for residents)\n2. Visit the library's A-Z Resources page\n3. Browse available resources\n4. Sign in with your library card\n5. Access content on any device",
    timeframe: 'Ongoing',
    link_text: 'Browse Databases',
  },
  'banfield-foundation': {
    name: 'Banfield Foundation - Pet Owner Resources',
    description:
      'The Banfield Foundation is a nonprofit that funds nonprofit partners and shares a list of organizations that help pet owners afford vet care and pet food. It does not provide direct support to individual pet owners.',
    what_they_offer:
      '- List of national veterinary care assistance programs (such as The Pet Fund, RedRover, Brown Dog Foundation)\n- National pet food assistance programs\n- Local assistance programs listed by state\n- List of crowdfunding sites for pet medical costs\n- Information on HOPE Funds at Banfield Pet Hospital for income-qualified owners of pets with life-threatening conditions (treatment must be at a Banfield hospital)\n- Safer Together resources for domestic violence survivors and their pets, and disaster preparedness tips',
    how_to_get_it:
      '1. Visit the Banfield Foundation resources page\n2. Review the national programs, or pick your state under State programs\n3. Contact listed organizations directly for assistance\n4. For HOPE Funds, contact your local Banfield Pet Hospital\n5. If you still need help, contact your local humane society or shelter',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'bebhs-spay-bay': {
    name: 'Berkeley-East Bay Humane Society - Spay the Bay',
    description:
      "Berkeley Humane's Spay the Bay program provides low-cost spay/neuter surgery and vaccine clinics for Bay Area dog and cat guardians who are struggling financially. Services are currently located inside PetSmart in Pinole while the Berkeley location is closed for construction.",
    what_they_offer:
      '- Low-cost spay/neuter by appointment: cat neuter $150, cat spay $175, dog neuter $300, dog spay $450\n- Includes exam, surgery, post-op pain medication, and a free microchip\n- Add-on rabies vaccine if needed ($25 dogs, $35 cats)\n- Low-cost core vaccine clinics on select Fridays (no appointment needed; free microchip with a vaccine)\n- For owned dogs and cats ages 4 months to 5 years; cats 3 lbs+, dogs 4-45 lbs; no flat-faced breeds\n- Limit of 3 pets per household per year',
    how_to_get_it:
      '1. Review the eligibility rules and process on the Spay the Bay page\n2. Submit an online appointment request (current wait is about 1-2 months)\n3. Staff will contact you to set a date and collect a non-refundable deposit ($30 per cat, $90 per dog) that goes toward the cost\n4. Bring your pet to 1380 Fitzgerald Drive, Pinole (inside PetSmart) on your appointment day\n5. For vaccines, check the clinic dates listed on the page, fill out the request form, and arrive during clinic hours',
    timeframe: 'Ongoing',
    link_text: 'Schedule',
  },
  'hssv-pet-pantry': {
    name: 'HSSV Pet Pantry',
    description:
      "The Humane Society Silicon Valley's Pet Pantry program helps families keep their pets by providing free pet food during times of financial hardship.",
    what_they_offer:
      "- Free dog and cat food (set amount based on your initial application)\n- Pick up every 30 days\n- Short-term safety net, not meant to be a pet's only food source\n- Food depends on donations and availability\n- Cat colony caretakers are not served",
    how_to_get_it:
      '1. Must be a Santa Clara County resident experiencing financial hardship\n2. Visit the Pet Pantry Warehouse in person to sign up (1116 Wrigley Way, Milpitas)\n3. Go Thursday-Sunday, 12:00-3:30 pm\n4. Bring a photo ID each time you pick up food\n5. Return every 30 days as needed\n6. Questions? Call ext. 110 or email petpantry@hssv.org',
    timeframe: 'Every 30 days',
    link_text: 'Learn More',
  },
  'humane-world': {
    name: 'Humane World for Animals',
    description:
      'Humane World for Animals (formerly the Humane Society of the United States) offers a guide for pet owners who are struggling to afford pet food and vet care, helping keep families and pets together.',
    what_they_offer:
      '- List of national organizations that give financial help for pet care\n- Tips for finding free pet food pantries and low-cost vet care near you\n- Veterinary payment options (payment plans, CareCredit and similar services)\n- Fundraising and crowdfunding ideas for vet bills\n- Pet insurance and other ways to plan for future costs',
    how_to_get_it:
      '1. Visit the Humane World for Animals affordability resources page\n2. Read the sections on pet food, vet care, and financial assistance\n3. Use the linked search tools to find help near you\n4. Contact listed organizations directly',
    timeframe: 'Ongoing',
    link_text: 'Browse Resources',
  },
  'joybound-vet-care': {
    name: 'Joybound People & Pets - Community Veterinary Care',
    description:
      "Joybound People & Pets (formerly Tony La Russa's ARF) Community Veterinary Care provides low-cost, non-urgent veterinary care at its Walnut Creek clinic for Contra Costa County residents who face barriers to getting veterinary care.",
    what_they_offer:
      "- Low-cost, non-urgent medical treatment for pets\n- Care at Joybound's clinic in Walnut Creek\n- Care for dogs and cats\n- Not for routine, preventive, elective, exploratory, or specialty care",
    how_to_get_it:
      '1. Must be a Contra Costa County resident with proof of legal guardianship of the pet\n2. The pet must be spayed or neutered, or you must be willing to do so once the pet is medically cleared\n3. Submit the online application on the veterinary assistance page\n4. Joybound reviews the application and contacts you within five business days\n5. If approved, pay a $60 deposit when the appointment is scheduled (applied to the cost of care)',
    timeframe: 'Ongoing',
    link_text: 'Contact',
  },
  'joybound-pet-food': {
    name: 'Joybound People & Pets - Free Pet Food',
    description:
      "Joybound's FoodShare pantry helps Contra Costa County families keep their pets by providing free pet food at pantry events.",
    what_they_offer:
      '- Free dry dog and cat food\n- Wet/canned food when available (not guaranteed)\n- No special or prescription diets\n- First-come, first-served while supplies last\n- Helps prevent pet surrender due to cost',
    how_to_get_it:
      "1. Must be a Contra Costa County resident, 18 or older\n2. Check Joybound's website or events calendar for upcoming FoodShare pantry dates\n3. Arrive early at the listed location (locations vary, and pickup is first come, first served)\n4. Bring proof of Contra Costa County residency and a bag for the pet food\n5. Questions? Call the Resource Center at ext. 450",
    timeframe: 'Pantry events (check schedule)',
    link_text: 'Contact',
  },
  'joybound-vaccinations': {
    name: 'Joybound People & Pets - Free Vaccination Clinics',
    description:
      'Joybound holds free vaccine and microchip clinics at locations throughout Contra Costa County to help ensure all pets have access to essential preventive care.',
    what_they_offer:
      '- Free rabies and DAPP vaccines for dogs\n- Free rabies and FVRCP vaccines for cats\n- Free microchips for dogs and cats\n- Pet food while supplies last\n- Brief health check before vaccination (not a full exam)\n- No canine influenza, leptospirosis, or Bordetella vaccines',
    how_to_get_it:
      '1. Check the Joybound website for upcoming clinic dates and locations\n2. Must be a Contra Costa County resident (proof required) and 18 or older\n3. Pets must be at least 6 weeks old; dogs on leash, cats in carriers\n4. Bring prior vaccine records if you have them\n5. Arrive early; service is first come, first served',
    timeframe: 'Monthly',
    link_text: 'Find Clinic',
  },
  'joybound-pet-safety-net': {
    name: 'Joybound People & Pets - Pet Safety Net',
    description:
      "Joybound's Pet Safety Net helps qualifying Contra Costa County residents with critical resources to keep their pets at home and out of shelters.",
    what_they_offer:
      '- Veterinary treatment with good prognosis, spay/neuter, vaccines, and microchips\n- Pet food, cat litter, and pet supplies\n- Pet rental deposits and shelter impound fees\n- Temporary boarding\n- Behavior and training help\n- Medical grooming and yard or fence repairs',
    how_to_get_it:
      "1. Must be a Contra Costa County resident who meets program qualifications\n2. Contact Joybound's Resource Center at 925-256-1273 ext. 450\n3. Staff will assess needs and available resources\n4. Receive assistance based on availability and need",
    timeframe: 'As needed',
    link_text: 'Get Help',
  },
  'joybound-spay-neuter': {
    name: 'Joybound People & Pets - Spay/Neuter Clinic',
    description:
      "Joybound's spay and neuter clinic in Walnut Creek, plus its mobile clinic, offers low-cost spay and neuter surgery for community dogs and cats of Contra Costa County residents.",
    what_they_offer:
      '- Low-cost spay and neuter surgeries for dogs and cats\n- Open to Contra Costa County residents\n- Cat neuter $120, cat spay $170, dog neuter $350, dog spay $450\n- Add-on microchip ($10) and vaccines ($10 each)\n- Mobile spay/neuter clinic visits several times a month\n- Pet Safety Net may help qualifying residents with the cost',
    how_to_get_it:
      '1. Submit the online application (appointments are required and not guaranteed)\n2. Pay the $60 non-refundable deposit when scheduling (questions: 925-296-3125)\n3. Follow pre-surgery instructions\n4. Bring pet to scheduled appointment\n5. Pay the remaining fee at time of service',
    timeframe: 'Ongoing',
    link_text: 'Schedule',
  },
  'marin-humane-pet-care': {
    name: 'Marin Humane - Pet Safety Net',
    description:
      "Marin Humane's Pet Safety Net helps low-income Marin County residents pay for veterinary care, vaccinations, food, and other services so they can keep their pets.",
    what_they_offer:
      '- Veterinary treatment with good prognosis (through pre-approved local vets)\n- Spay/neuter assistance, vaccinations, and microchips\n- Free community clinics\n- Pet food and supplies\n- Pet rental deposits and dog license fees\n- Behavior and training help, medical grooming, and humane euthanasia',
    how_to_get_it:
      "1. Must be 18+, live in Marin County with your pet, and be the pet's regular caretaker\n2. Household income must be at or below HUD very low income limits\n3. Submit an application with proof of income for all household members, proof of residency, and proof you are the pet's guardian\n4. For vet care, call the Pet Safety Net office at 415-506-6255 for pre-authorization before making an appointment (past expenses can't be reimbursed)\n5. Pets must be spayed/neutered (or have a plan to be) and dogs licensed; help is available once every two calendar years, as funds allow",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'muttville-cuddle-club': {
    name: 'Muttville Senior Dog Rescue - Cuddle Club',
    description:
      "Muttville's Cuddle Club brings the joy of dogs to adults 62+ through events where they can spend time with senior dogs—no adoption required.",
    what_they_offer:
      '- Cuddle time with senior dogs\n- Social events for adults 62 and older\n- Animal interaction and companionship\n- No adoption required\n- Groups can request to set up a Cuddle Club event',
    how_to_get_it:
      '1. Must be 62 years or older\n2. Email Muttville (seniorsforseniors@muttville.org) to find out when the next Cuddle Club is happening\n3. Or email to set up a Cuddle Club event for your group\n4. Attend and enjoy time with the dogs',
    timeframe: 'Ongoing',
    link_text: 'Find Event',
  },
  'muttville-seniors-for-seniors': {
    name: 'Muttville Senior Dog Rescue - Seniors for Seniors',
    description:
      "Muttville's Seniors for Seniors program waives the adoption fee on senior dogs for adopters 62 and older, helping both seniors and dogs find companionship.",
    what_they_offer:
      '- $250 adoption fee waived for adopters 62+\n- Welcome kit with harness, collar, leash, and dog bowls\n- Starter supply of food and medication, plus a dog bed\n- Home modifications like a dog gate or stairs if needed',
    how_to_get_it:
      "1. Must be 62 years or older\n2. Visit Muttville's website to view adoptable senior dogs\n3. Fill out the Seniors for Seniors Adoption Questionnaire (or email seniorsforseniors@muttville.org)\n4. Follow Muttville's standard adoption process\n5. Take home your new companion with the adoption fee waived",
    timeframe: 'Ongoing',
    link_text: 'Adopt',
  },
  'phs-mobile-spay-neuter': {
    name: 'Peninsula Humane Society & SPCA - Low-Cost Spay/Neuter Clinic',
    description:
      "Peninsula Humane Society & SPCA's clinic at its Coyote Point shelter in San Mateo provides low-cost spay and neuter surgery for members of the public, with San Mateo County residents given priority booking.",
    what_they_offer:
      '- Low-cost spay/neuter surgery for dogs, cats, and rabbits\n- Appointments from the 1st-15th of each month reserved for San Mateo County residents\n- San Mateo County residents who need more help can ask the County of San Mateo for a Spay/Neuter Assistance Voucher\n- Vaccines available at check-in for an extra cost if your pet lacks proof\n- Dogs and cats must be at least 4 months old; no flat-faced (brachycephalic) breeds',
    how_to_get_it:
      '1. Book online (appointments open one month ahead at midnight and fill quickly)\n2. Pay the $25 non-refundable deposit when booking (applied to your fees)\n3. Bring proof of residency, vaccine records (DHPP/FVRCP and rabies), and any county voucher\n4. Drop off at 12 Airport Blvd, San Mateo (dogs 7:00-7:30 am; cats and rabbits 7:30-8:00 am)\n5. Questions? Call the spay/neuter line at 650-340-7015',
    timeframe: 'By appointment',
    link_text: 'Schedule',
  },
  'phs-vaccine-clinics': {
    name: 'Peninsula Humane Society SPCA Low-Cost Vaccine Clinics',
    description:
      'Peninsula Humane Society & SPCA holds low-cost vaccination and microchip clinics for dogs and cats at its Coyote Point shelter in San Mateo.',
    what_they_offer:
      '- Vaccines for rabies, DHPP, FVRCP, and FeLV: $15 per vaccine\n- Microchips: $30\n- Dog and cat licenses available for purchase\n- For cats and dogs of all ages\n- Clinics on the 1st and 3rd Saturday (9:00-10:50 am) and 2nd Wednesday (6:00-7:50 pm) of each month',
    how_to_get_it:
      '1. Check the PHS vaccination clinic page for upcoming dates\n2. Register online for an appointment (appointment only; sign-ups open about 2 weeks ahead and fill quickly)\n3. If the clinic is full, call 650-340-7022 ext. 332 to join the waitlist\n4. Bring your pet to the Coyote Point shelter at your appointment time',
    timeframe: '1st and 3rd Saturdays and 2nd Wednesday of each month',
    link_text: 'Schedule',
  },
  'pet-help-finder': {
    name: 'Pet Help Finder',
    description:
      'Pet Help Finder is a free search tool from Open Door Veterinary Collective that helps pet owners find financially friendly veterinary care, pet food, and other pet resources near them.',
    what_they_offer:
      '- Searchable listings of free, discounted, and sliding-scale vet care\n- Spay/neuter and vaccine clinics\n- Vets offering payment plans or other payment options\n- Pet food and supply assistance\n- Available in English and Spanish',
    how_to_get_it:
      '1. Visit pethelpfinder.org\n2. Choose the type of help you need (for example, Veterinary Services)\n3. Enter your city, state, or zip code and search\n4. Contact providers directly for services',
    timeframe: 'Ongoing',
    link_text: 'Search',
  },
  'pets-in-need': {
    name: 'Pets in Need - Low-Cost Vet Services',
    description:
      'Pets in Need runs a Community Veterinary Clinic in Redwood City for affordable wellness care, plus a low-cost vaccine clinic and spay/neuter clinic at its Palo Alto shelter.',
    what_they_offer:
      '- Community Veterinary Clinic (Redwood City): wellness consultations ($85), vaccines, flea/tick and heartworm prevention, microchipping, deworming, and basic tests\n- Community Clinic is for wellness visits only (no x-rays, dental, surgery, or emergency care)\n- Walk-in vaccine clinic (Palo Alto): every Wednesday 9:30-11:30 am, first come first served; most vaccines $25, microchips $30\n- Low-cost spay/neuter surgeries for cats and dogs (Palo Alto), open to residents of any city; $100 deposit to book',
    how_to_get_it:
      '1. Book a Community Clinic appointment online (Thursdays, by appointment only)\n2. For vaccines, bring your pet to the Palo Alto shelter (3281 E. Bayshore Rd) on a Wednesday morning\n3. For spay/neuter, book online and pay the deposit; pets must be at least 4 months old\n4. Pay remaining fees at time of service',
    timeframe: 'Ongoing',
    link_text: 'Schedule',
  },
  'pets-of-homeless': {
    name: 'Pets of the Homeless',
    description:
      'Pets of the Homeless (Feeding Pets of the Homeless) is a nonprofit that helps people experiencing homelessness care for their pets with free pet food and emergency veterinary care.',
    what_they_offer:
      '- Map of pet food and supply providers, pet-friendly shelters, and other resources\n- Emergency veterinary care funding for sick or injured pets, paid directly to the vet\n- Limit of 3 pets per owner; does not cover routine wellness, vaccines, or spay/neuter (unless required for housing)\n- Cannot pay past bills or reimburse treatment already provided',
    how_to_get_it:
      '1. Visit petsofthehomeless.org and use the location finder for food and supplies near you (call providers first to confirm supplies)\n2. For emergency vet care, submit the online application\n3. Have a social worker, shelter staff, outreach worker, or similar contact verify your living situation\n4. Applications are reviewed in order received, Monday-Friday 8 am-4 pm Pacific',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'sf-spca-community-clinic': {
    name: 'San Francisco SPCA - Community Clinic',
    description:
      "The SF SPCA's Community Veterinary Clinic in the Excelsior neighborhood provides affordable preventative care, including vaccines, parasite protection, and treatment for minor conditions.",
    what_they_offer:
      '- Dog and cat vaccines\n- Flea, tick, and heartworm medication\n- Treatment for minor skin, ear, and eye issues\n- Treatment for minor illnesses such as vomiting and diarrhea\n- Spay/neuter consultations and scheduling (surgery done at the Mission Campus hospital)\n- Does not provide emergency care, x-rays, lab work, or health certificates\n- Se habla español; Chinese spoken',
    how_to_get_it:
      '1. Book an appointment online or text 415-554-3084\n2. Bring your pet to 4527 Mission Street at your scheduled time (open Wednesday-Saturday, 8 am-6 pm)\n3. Pay fees at time of service',
    timeframe: 'Ongoing',
    link_text: 'Schedule',
  },
  'sf-spca-spay-neuter': {
    name: 'San Francisco SPCA - Spay/Neuter',
    description:
      "The SF SPCA's Spay/Neuter Clinic at its Mission Campus offers affordable spay and neuter surgery for cats and dogs, with financial assistance available.",
    what_they_offer:
      '- Affordable spay and neuter surgery for dogs and cats\n- Pain medication, recovery cone, and nail trim included\n- Financial assistance available for spay/neuter surgeries\n- Add-on services: microchipping, vaccines, parasite treatment, heartworm and FIV/FeLV testing',
    how_to_get_it:
      '1. Book online or text 415-554-3084 (Tuesday-Saturday, 8 am-6 pm)\n2. Ask about cost and financial assistance when scheduling\n3. On surgery day, cats check in 7:30-8 am and dogs 8-8:30 am; pickup is at 4:30 pm\n4. Pay fees at or before check-in',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'sf-aid-for-animals': {
    name: 'SF Aid for Animals (SFAFA)',
    description:
      'San Francisco Aid for Animals partners with Bay Area veterinary hospitals to fund urgent care for pets whose owners cannot afford it. Participating hospitals match SFAFA grants with their own services.',
    what_they_offer:
      '- Grants for urgent veterinary care, paid to the treating hospital\n- Participating hospitals match grants with discounted services\n- Helps prevent economic euthanasia\n- Does not give money directly to pet owners',
    how_to_get_it:
      "1. Check SFAFA's list of participating veterinary hospitals\n2. Take your pet to a participating hospital for treatment\n3. Tell the hospital you cannot afford the full cost and ask about an SFAFA grant\n4. The hospital decides whether your case qualifies and handles the paperwork with SFAFA\n5. Questions: email info@sfafa.org",
    timeframe: 'Ongoing',
    link_text: 'Learn How',
  },
  'the-pet-fund': {
    name: 'The Pet Fund',
    description:
      'The Pet Fund is a national nonprofit that provides one-time grants for non-basic, non-urgent veterinary care to U.S. pet owners who cannot afford treatment.',
    what_they_offer:
      '- One-time grants for non-basic, non-urgent care (cancer treatment, heart disease, chronic conditions, endocrine and eye diseases)\n- Does NOT cover basic care (spay/neuter, dental, vaccines), urgent care, or emergencies\n- Usually has a waitlist, so care must be able to wait\n- For already-adopted animals of U.S. residents',
    how_to_get_it:
      "1. Email The Pet Fund first with a description of your pet's medical needs and your phone number\n2. Wait for staff to review; do not send an application until they tell you to\n3. If invited, complete The Pet Fund application\n4. Expect a waitlist before funding",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'vet-billing': {
    name: 'Vet Billing - Payment Plans',
    description:
      'VetBilling offers interest-free installment payment plans through participating veterinary clinics, with a searchable directory of clinics that use it.',
    what_they_offer:
      '- Directory of participating vets that offer VetBilling payment plans\n- Interest-free installments paid by automatic withdrawal from a bank account or card\n- No penalty for paying off early\n- Each clinic sets its own eligibility; some may do a soft credit check or require two payment methods',
    how_to_get_it:
      '1. Visit vetbilling.com/find-vet and search by location\n2. Contact a participating clinic directly (especially if you are not a current client)\n3. Ask the clinic if you qualify for a payment plan\n4. Set up the plan at the clinic (plans cannot be set up on the website)',
    timeframe: 'Ongoing',
    link_text: 'Search',
  },
  'vetco-clinics': {
    name: 'VETCO Clinics',
    description:
      'Vetco Vaccination Clinics inside Petco stores provide low-cost preventive care for dogs and cats, including vaccines, testing, parasite prevention, and microchipping.',
    what_they_offer:
      '- Dog and cat vaccines (rabies, distemper/parvo, leptospirosis, bordetella, feline leukemia, and more)\n- Puppy, kitten, and adult vaccine packages\n- Microchipping\n- Heartworm and other preventive testing\n- Flea, tick, and heartworm prevention and deworming\n- Located inside Petco stores; prices vary by location',
    how_to_get_it:
      '1. Visit vetcoclinics.com to find a clinic at a Petco near you\n2. Book an appointment online (vaccinations are by appointment only)\n3. Bring your pet to the store at your appointment time\n4. Pay at time of service',
    timeframe: 'Ongoing',
    link_text: 'Find Location',
  },
  'vip-petcare': {
    name: 'VIP Petcare',
    description:
      'VIP Petcare runs pop-up preventive care clinics at pet stores such as Pet Food Express, Tractor Supply, and Pet Supplies Plus, offering affordable care with upfront pricing and no appointment needed.',
    what_they_offer:
      '- Core and lifestyle vaccinations\n- Microchipping\n- Heartworm, fecal, and tick disease testing\n- Flea, tick, and heartworm prevention\n- No office visit fee (a small medical disposal fee applies per pet)\n- Clinic dates, times, and prices vary by location',
    how_to_get_it:
      '1. Visit vippetcare.com to find a clinic location and its dates and prices\n2. Pre-register online to speed up check-in (this does not reserve a place in line), or walk in\n3. Pets are seen in order of registration and arrival\n4. Pay at time of service',
    timeframe: 'Ongoing (clinic dates vary by location)',
    link_text: 'Find Clinic',
  },
  'imls-aircraft-carrier-hornet-foundation': {
    name: 'Aircraft Carrier Hornet Foundation',
    description: 'Museum dedicated to preserving and presenting local and regional history.',
  },
  'ca-sp-albany-smr': {
    name: 'Albany SMR',
    description:
      'Albany State Marine Reserve is an urban shoreline park at the northern end of McLaughlin Eastshore State Park that protects marine habitat in the eastern San Francisco Bay.',
    what_they_offer:
      '- Shoreline hiking trails and bay vista points\n- Beach area, fishing, and windsurfing\n- Nature and wildlife viewing\n- Parking and drinking water\n- Dogs allowed\n- No camping',
    how_to_get_it:
      'California State Parks does not list a day-use fee for this park.\n\n**Getting there:** From I-80/580, take the Albany/Buchanan St exit and follow the western extension of Buchanan Street to the parking areas.',
    link_text: 'Visit Website',
  },
  'nps-alca': {
    name: 'Alcatraz Island',
    description:
      "Alcatraz Island, home to the infamous former federal penitentiary. Take a ferry to explore the cellhouse, gardens, and learn about the island's rich history from Civil War fort to Native American occupation.",
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'There is no entrance fee, but you need a ferry ticket from Alcatraz City Cruises to visit. Booking ahead is strongly recommended.',
    link_text: 'Visit Website',
  },
  'imls-alexander-f-morrison-planetarium': {
    name: 'Alexander F. Morrison Planetarium',
    description:
      'Part of California Academy of Sciences, Morrison Planetarium is the largest all-digital dome in the world featuring stunning visualizations of the cosmos.',
  },
  'america-the-beautiful-pass': {
    name: 'America the Beautiful — NPS Pass',
    description:
      'The National Park Service offers lifetime and annual passes providing access to over 2,000 federal recreation sites across the United States, including national parks, wildlife refuges, and forests.',
    what_they_offer:
      '- Senior Pass (U.S. citizens/residents 62+): $80 lifetime or $20 annual\n- Military Pass: Free annual pass for current U.S. military and dependents\n- Military Lifetime Pass: Free for veterans and Gold Star Family members\n- Access Pass: Free lifetime pass for U.S. citizens/residents with a permanent disability\n- 4th Grade Pass: Free annual pass for U.S. fourth graders\n- Annual Pass: $80 for U.S. residents ($250 for non-residents)\n- All passes cover entrance fees and standard amenity fees',
    how_to_get_it:
      'Get a pass in person at one of 1,000+ federal recreation sites, order online from the USGS Store (allow about 3 weeks for delivery), or buy a digital pass through Recreation.gov. Access and military passes require documentation of eligibility.',
    timeframe: 'Ongoing',
    link_text: 'Get Pass',
  },
  'imls-american-bookbinders-museum': {
    name: 'American Bookbinders Museum',
    description:
      'The only museum of its kind in North America, showcasing the artistry, history, and craft of bookbinding from the 1600s to present.',
  },
  'imls-anderson-art-collection': {
    name: 'Anderson Art Collection',
    description:
      'Private collection of 20th century American art that lends works to museums. Only museum professionals and qualified art scholars may request visit appointments.',
  },
  'ca-sp-angel-island-sp': {
    name: 'Angel Island SP',
    description:
      'Angel Island State Park is an island park in San Francisco Bay reached by ferry or private boat, with hiking and biking trails, bay views, camping, and history sites including the U.S. Immigration Station and Civil War-era Camp Reynolds.',
    what_they_offer:
      '- Hiking and biking trails with views of the bay\n- Tent, group, and remote campsites (reserve up to 6 months ahead at ReserveCalifornia.com)\n- Immigration Station detention barracks (limited hours; $5 adults, $3 youth 5-17, under 5 free) and free Angel Island Immigration Museum\n- Seasonal café, bike rentals, and tram tours\n- Park open sunrise to sunset; phone (415) 435-5390',
    how_to_get_it:
      '**Fees:**\n- Park entry: $3 adults, $2 youth, children under 5 free\n- Private boat dock: $15 per day\n- Ferry fares are separate and set by ferry operators\n\n**Save with park passes:** Angel Island accepts the Disabled Discount Pass and Distinguished Veteran Pass for dock slips and mooring, and the California Explorer, Golden Poppy, Golden Bear, and Senior Golden Bear passes for day-use boat slips.',
    link_text: 'Visit Website',
  },
  'ca-sp-ano-nuevo-sp': {
    name: 'Ano Nuevo SP',
    description:
      "Año Nuevo State Park on the San Mateo coast is home to one of the world's largest mainland breeding colonies of northern elephant seals, with a Marine Education Center and coastal trails.",
    what_they_offer:
      '- Elephant seal viewing: self-guided from April to November with a free Visitor Permit (issued 8:30 am-3:30 pm at the entrance)\n- Docent-led guided seal walks required during breeding season (mid-December through March), reserved through ReserveCalifornia.com; the viewing area is closed December 1-14\n- Equal Access Tours for visitors needing mobility assistance (phone reservations)\n- Marine Education Center with natural history exhibits\n- Day use only (no camping); no pets allowed\n- Open 8:30 am to sunset; phone (650) 879-2025',
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle ($9 with a senior 62+)\n- Guided seal walks require a reservation during breeding season\n\n**Save with park passes:** Año Nuevo accepts the California Explorer, Golden Poppy, Disabled Discount, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'aquarium-of-bay': {
    name: 'Aquarium of the Bay',
    description:
      'Aquarium of the Bay is a nonprofit aquarium located on Pier 39 in San Francisco, dedicated to protecting, restoring, and inspiring conservation of San Francisco Bay and its watershed. The aquarium features over 20,000 local marine animals including sharks, rays, jellyfish, and river otters.',
    what_they_offer:
      '- Bay Area residents: 15% off with ID showing a Bay Area address (in person only)\n- Military and first responder discount: 20% off for active duty and retired military personnel and first responders\n- EBT/Museums for All: $5 admission\n- Children under 4: Free admission\n- Annual passes available with unlimited visits',
    how_to_get_it:
      'Purchase tickets at the door or online. Bring valid Bay Area ID for local discount, military ID for military discount, or EBT card for Museums for All pricing. Discounts cannot be combined.',
    timeframe: 'Ongoing',
    link_text: 'Get Tickets',
  },
  'ca-sp-armstrong-redwoods-snr': {
    name: 'Armstrong Redwoods SNR',
    description:
      'Armstrong Redwoods State Natural Reserve near Guerneville protects a grove of old-growth coast redwoods, including the 310-foot Parson Jones Tree and the 1,400-year-old Colonel Armstrong Tree.',
    what_they_offer:
      "- Easy walks among old-growth redwoods on self-guided nature trails\n- Visitor center and picnic areas\n- Group picnic area (Smokey's Den) available by reservation\n- No camping in the reserve (camping at neighboring Austin Creek SRA is currently closed)\n- Dogs allowed only on the paved road and in developed picnic areas, on leash\n- Open 8 am to one hour after sunset; phone (707) 869-2015",
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle ($9 with a senior 62+)\n\n**Save with park passes:** Armstrong Redwoods accepts the California Explorer and Golden Poppy annual passes, the Free Fourth Grade Pass, and the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'imls-art-works-downtown': {
    name: 'Art Works Downtown',
    description:
      'Nonprofit art center featuring 4 galleries, 27 art studios, and rotating exhibits by Bay Area artists.',
  },
  'imls-arts-benicia': {
    name: 'Arts Benicia',
    description:
      'Community-based visual arts center providing classes, exhibitions, and networking for artists.',
  },
  'asian-art-museum': {
    name: 'Asian Art Museum',
    description:
      "The Asian Art Museum of San Francisco houses one of the world's most comprehensive collections of Asian art, spanning 6,000 years of history with over 18,000 artworks from across the Asian continent.",
    what_they_offer:
      '- Free First Sundays: Free general admission for everyone on the first Sunday of each month (special exhibitions discounted)\n- SF Museums for All: Free general admission for up to 4 family members with an EBT or Medi-Cal card and proof of San Francisco residency\n- Active military (Blue Star Museums): Free admission for active-duty personnel and up to 5 family members\n- Caregivers: One free guest pass for a caregiver accompanying a visitor with special needs (request it on the day of your visit from a Lobby Attendant)\n- Discover & Go: Free passes for California public library cardholders\n- Children 12 and under: Always free\n- General admission: $20 adults, $17 seniors 65+, $14 ages 13-17 and college students with ID',
    how_to_get_it:
      "For Museums for All and active military, bring your EBT or Medi-Cal card and proof of SF residency, or your military ID, to the admissions desk (same-day walk-up only). For Free First Sundays, reserving tickets online in advance is recommended. Discover & Go passes are reserved through your local library's website. Open Thursday through Monday, 10 am-5 pm; closed Tuesday and Wednesday.",
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'ca-sp-austin-creek-sra': {
    name: 'Austin Creek SRA',
    description:
      'Austin Creek State Recreation Area near Guerneville offers about 6,000 acres of rugged hills, meadows, and woodlands with 20 miles of trails, and preserves Pond Farm Pottery, a National Historic Landmark. It shares an entrance with Armstrong Redwoods.',
    what_they_offer:
      '- Day use hiking on trails and fire roads (Gilliam Creek Trail currently closed)\n- Bicycles allowed on paved roads and fire roads (not trails)\n- Pond Farm Pottery historic site (occasional open houses)\n- Camping is currently closed: Bullfrog Pond Campground and backcountry camps are closed until further notice\n- No public drinking water; dogs not allowed on trails or dirt roads\n- Open 8 am to one hour after sunset; phone (707) 869-2015',
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle ($9 with a senior 62+), paid at the Armstrong Redwoods entrance\n\n**Save with park passes:** Austin Creek accepts the California Explorer, Golden Poppy, Disabled Discount, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'ca-sp-bale-grist-mill-shp': {
    name: 'Bale Grist Mill SHP',
    description:
      'Bale Grist Mill State Historic Park north of St. Helena preserves a historic water-powered grist mill, with milling demonstrations and tours on weekends. Public services are provided by the Napa County Regional Park and Open Space District.',
    what_they_offer:
      "- Historic mill tours and milling demonstrations on weekends\n- Open weekends and some Monday holidays, 10 am-4 pm (last tour at 3 pm)\n- School tours Wednesdays and Thursdays by reservation ($150 per class)\n- Closed Thanksgiving, Christmas, and New Year's Day\n- No camping; phone (707) 963-2236 (call before visiting)",
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle (as listed by California State Parks; fees collected by Napa County Regional Park and Open Space District)\n\n**Save with park passes:** Bale Grist Mill accepts the Historian Passport annual pass and the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'bay-area-discovery-museum': {
    name: 'Bay Area Discovery Museum',
    description:
      "The Bay Area Discovery Museum is a hands-on children's museum nestled at the foot of the Golden Gate Bridge in Sausalito, featuring indoor and outdoor exhibits designed to spark creativity and curiosity in children ages 0-10.",
    what_they_offer:
      '- EBT, SNAP, and WIC cardholders: $5 per ticket, up to 4 tickets per card\n- Military and veterans: $5 off admission for up to 4 guests\n- Caregivers of visitors with disabilities: Free admission\n- Pay-What-You-Can days: Admission at any price you choose\n- Members: Unlimited free visits year-round\n- Children under 1: Free admission\n- Regular admission: $25 for adults and children 1-17, $23 for seniors 65+',
    how_to_get_it:
      'For EBT/WIC discount, show your benefits card at the admissions desk. Check the museum website for scheduled Pay-What-You-Can days. Advance reservations recommended for all visits.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-u-s-army-corps-of-engineers-bay-model-visitor-cent': {
    name: 'Bay Model Visitor Center',
    description:
      'Free federal visitor center featuring a 1.5-acre hydraulic model of San Francisco Bay and Sacramento-San Joaquin Delta. Open Tuesday through Friday, 9 a.m. to 3 p.m., and Saturday, 9 a.m. to 4 p.m. It is closed December 21, 2026, through January 4, 2027.',
  },
  'ca-sp-bean-hollow-sb': {
    name: 'Bean Hollow SB',
    description:
      'Bean Hollow State Beach covers a one-mile stretch of San Mateo Coast shoreline south of Pescadero, with two parking lots at Pebble Beach and Bean Hollow Beach connected by a coastal trail.',
    what_they_offer:
      '- Pebble Beach, known for its ocean-polished stones (collecting is not allowed)\n- One-mile Arroyo de los Frijoles Trail with interpretive panels\n- Tide pools and wildlife viewing\n- Dogs allowed on a 6-foot leash\n- No camping, beach fires, or drones; ocean is cold with rip currents and heavy surf\n- Open 8 am to sunset; phone (650) 726-8819',
    how_to_get_it:
      'California State Parks does not list a day-use fee for this park.\n\n**Getting there:** On Highway 1, about 17.5 miles south of Half Moon Bay and 3 miles south of Pescadero.',
    link_text: 'Visit Website',
  },
  'ca-sp-benicia-capitol-shp': {
    name: 'Benicia Capitol SHP',
    description:
      "Benicia Capitol State Historic Park preserves the building that served as California's third seat of government (1853-1854), the only pre-Sacramento capitol still standing, along with the historic Fischer-Hanlon House next door.",
    what_they_offer:
      "- Historic 1850s State Capitol building and museum\n- Fischer-Hanlon House tours on weekends (call ahead for weekday tours)\n- School field trips and group tours by reservation\n- Open Friday-Sunday, 10 am-5 pm; closed Monday-Thursday and on Thanksgiving, Christmas, and New Year's Day\n- Phone (707) 745-3385",
    how_to_get_it:
      '**Fees:**\n- Museum entry: $3 adults, $2 youth (6-17), children 5 and under free\n\n**Save with park passes:** Benicia Capitol accepts the Historian Passport annual pass, the Free Fourth Grade Pass, the Disabled Discount Pass, and the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'ca-sp-benicia-sra': {
    name: 'Benicia SRA',
    description:
      'Benicia State Recreation Area along the Carquinez Strait offers marshland, bay views, trails, and fishing, including the popular Dillon Point area.',
    what_they_offer:
      '- Walking and biking trails with views of the Carquinez Strait\n- Fishing, especially in the marshland at Dillon Point\n- Picnicking and wildlife viewing\n- Three first-come en route campsites for fully self-contained RVs/trailers only (no tents)\n- Some temporary area closures possible during the Glen Cove Waterfront Enhancement Project\n- Open daily 8 am to sunset; phone (707) 648-1911',
    how_to_get_it:
      '**Fees:**\n- Day use: $6 per vehicle\n\n**Save with park passes:** Benicia SRA accepts the California Explorer, Golden Poppy, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'ca-sp-bethany-reservoir-sra': {
    name: 'Bethany Reservoir SRA',
    description:
      'Bethany Reservoir State Recreation Area near Byron is a day-use reservoir park popular for fishing, boating, and windsurfing, with access to the California Aqueduct Bikeway.',
    what_they_offer:
      '- Fishing, boating, and windsurfing\n- Boat launch (boats must pass a mussel inspection)\n- Picnicking and trails\n- No camping\n- Harmful algae may be present in the reservoir; check advisories before water contact\n- Open 7 am to sunset; phone (925) 447-2867',
    how_to_get_it:
      '**Fees:**\n- Day use parking: about $10-$11 per vehicle ($1 off with a senior 62+); can be paid online through LAZ\n- Boat launch: $7\n\n**Save with park passes:** Bethany Reservoir accepts the California Explorer, Golden Poppy, Disabled Discount, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'recgov-fac-boat-in-sites-lake-sonoma': {
    name: 'BOAT-IN SITES (LAKE SONOMA)',
    description:
      "Overview Lake Sonoma's Boat-In Sites are scattered around beautiful Lake Sonoma, only a 45-minute drive north of Santa Rosa and a two-hour drive from San Francisco. BOAT-IN CAMPGROUNDS ARE ACCESSIBLE BY WATER OR HIKING ONLY, THERE IS NO VEHICLE ACCESS TO ANY BOAT-IN CAMPGROUND World famous vineyards and a land rich in history surround the lake, where visitors enjoy boating, fishing and exploring the area's extensive trail network. Recreation The lake provides great boating and swimming opportuni",
    what_they_offer: 'Campground at Lake Sonoma. Reservations available through Recreation.gov.',
    how_to_get_it:
      'Make a reservation through Recreation.gov. Book early as popular sites fill up quickly.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'imls-bolinas-museum': {
    name: 'Bolinas Museum',
    description:
      'Premier fine arts museum in Marin County, dedicated to collecting, preserving and exhibiting the art and history of coastal Marin. Free admission.',
  },
  'ca-sp-bothe-napa-valley-sp': {
    name: 'Bothe Napa Valley SP',
    description:
      'Bothe-Napa Valley State Park, between St. Helena and Calistoga on Highway 29, offers camping, picnicking, a seasonal swimming pool, and more than 10 miles of trails through redwood, Douglas-fir, tanoak, and madrone forests.',
    what_they_offer:
      '- Tent, group, and hike-and-bike campsites, plus cabins and yurts (reserve at ReserveCalifornia.com)\n- Over 10 miles of hiking trails\n- Seasonal swimming pool (summer weekends, 1-5 pm)\n- Large picnic grounds and a group picnic area; visitor center and Pioneer Cemetery\n- Dogs allowed on leash in camp and picnic areas only (not on trails or at the pool)\n- Open daily 8 am to sunset; phone (707) 942-4575',
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle\n- Pool: $5 entry (paid at the park entrance)\n- Camping fees vary by site type; see ReserveCalifornia.com\n\n**Save with park passes:** Bothe-Napa Valley accepts the California Explorer, Golden Poppy, Disabled Discount, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'ca-sp-burleigh-h-murray-ranch-prop': {
    name: 'Burleigh H Murray Ranch Prop',
    description:
      'Burleigh H. Murray Ranch Park Property near Half Moon Bay is a quiet canyon park along Mills Creek with a trail past the historic Mills Barn, one of only two known bank barns in California.',
    what_they_offer:
      '- Hiking along a ranch service road through Mills Creek canyon\n- Historic Mills Barn (late 1800s dairy bank barn)\n- Guided hikes and public programs offered occasionally\n- Dogs allowed on the service road only, on a 6-foot leash\n- No camping, fires, or drones\n- Open 8 am to sunset; phone (650) 726-8819',
    how_to_get_it:
      'California State Parks does not list a day-use fee for this park. A small parking area is available.\n\n**Getting there:** From Highway 1 just over a mile south of Highway 92, turn east onto Higgins-Purisima Road and continue about 1.5 miles to the park.',
    link_text: 'Visit Website',
  },
  'ca-sp-butano-sp': {
    name: 'Butano SP',
    description:
      'Butano State Park near Pescadero is a redwood park in the Santa Cruz Mountains with hiking through redwood groves and ocean views, still regrowing after the 2020 CZU Lightning Complex Fire.',
    what_they_offer:
      '- Hiking trails through redwood groves with ocean views\n- Butano Trail Camp open to backpackers (reservations required)\n- Main campground (Ben Ries) is closed indefinitely due to fire damage to the water system\n- Dogs allowed on leash in the campground, paved areas, and fire roads\n- Open 8 am to sunset; phone (650) 879-2040',
    how_to_get_it:
      '**Fees:**\n- Day use: $10 per vehicle ($9 with a senior 62+)\n\n**Save with park passes:** Butano accepts the California Explorer, Golden Poppy, Disabled Discount, Distinguished Veteran, Golden Bear, and Senior Golden Bear passes, plus the California State Library Parks Pass (free to check out at public libraries).',
    link_text: 'Visit Website',
  },
  'imls-c-e-smith-museum-of-anthropology': {
    name: 'C. E. Smith Museum of Anthropology',
    description:
      'Teaching museum at Cal State East Bay demonstrating human diversity and the range of human achievement throughout the world. Free admission.',
  },
  'cal-academy': {
    name: 'California Academy of Sciences',
    description:
      'The California Academy of Sciences in Golden Gate Park is a world-class scientific and cultural institution featuring a natural history museum, aquarium, planetarium, and rainforest all under one living roof.',
    what_they_offer:
      '- Museums for All: $5 daytime admission with EBT card (up to 4 people per group), or NightLife for 1 guest age 21+\n- Discover & Go: Free passes for cardholders 14 and older at participating libraries\n- Children 2 and under: Always free\n- Regular admission: $49 for adults ($55 at peak times)',
    how_to_get_it:
      'For Museums for All, buy online by uploading a photo of your EBT card, or buy at the ticket window. Bring the EBT card and a photo ID on the day of your visit.',
    timeframe: 'Ongoing',
    link_text: 'Reserve Tickets',
  },
  'ca-state-parks-adventure-pass': {
    name: 'California State Parks Free Fourth Grade Pass',
    description:
      "California State Parks' Free Fourth Grade Pass (formerly the Adventure Pass) gives California public school fourth graders and their families free entry to 54 state parks, as part of the Outdoors for All initiative.",
    what_they_offer:
      '- Unlimited free vehicle entry to 54 participating state parks\n- For fourth graders attending a California public school\n- Covers the student plus everyone in the same car (up to three adults)\n- Valid from August of the fourth-grade year through August 31 of the following year',
    how_to_get_it:
      'A parent or guardian creates a free account at ReserveCalifornia.com and downloads the pass (available starting August 1 each year). Print the pass or show it on your phone to park staff at a participating park.',
    timeframe: '2026-27 school year pass valid through August 31, 2027 (new passes each August)',
    link_text: 'Get Pass',
  },
  'ca-state-parks-disabled-discount': {
    name: 'California State Parks Disabled Discount Pass',
    description:
      "California State Parks' Disabled Discount Pass is a $3.50 lifetime pass for people with permanent disabilities that cuts day-use, camping, and boating fees in half at over 100 state park units.",
    what_they_offer:
      '- Lifetime pass for individuals with permanent disabilities ($3.50 application fee)\n- 50% discount on vehicle day-use fees\n- 50% discount on family camping fees\n- 50% discount on boat-use fees\n- Accepted at over 100 California State Parks-operated units\n- Pass must be renewed every five years',
    how_to_get_it:
      "Apply online through ReserveCalifornia (fastest), by mail, or in person at designated pass sales locations. Include a valid photo ID, the $3.50 fee, and one form of disability certification, such as a State Regional Center letter, DMV disabled placard ID or registration, Medicare card or Social Security disability award (under 65), or a doctor's certification on the application.",
    timeframe: 'Lifetime (renew every 5 years)',
    link_text: 'Apply',
  },
  'ca-state-parks-distinguished-veteran': {
    name: 'California State Parks Distinguished Veteran Pass',
    description:
      "California State Parks' Distinguished Veteran Pass is a free lifetime pass for eligible honorably discharged California veterans, covering day use, family camping, and boat use at over 100 state park units.",
    what_they_offer:
      '- Free lifetime pass\n- Free vehicle day use, family camping, and boat use\n- Accepted at over 100 California State Parks-operated units (see the park acceptance list)\n- Pass must be renewed every five years',
    how_to_get_it:
      'Must be an honorably discharged veteran with California residency who meets one of these:\n- Service-connected disability rated 50% or higher, with service during a qualifying wartime period\n- Former prisoner of war\n- Medal of Honor recipient\n\nApply online through ReserveCalifornia (fastest), by mail, or at select pass sales locations, with proof of eligibility.',
    timeframe: 'Lifetime (renew every 5 years)',
    link_text: 'Apply',
  },
  'ca-sp-candlestick-point-sra': {
    name: 'Candlestick Point SRA',
    description:
      "Candlestick Point State Recreation Area in San Francisco's Bayview/Hunters Point neighborhood was California's first urban state park, with shoreline trails, picnic areas, a public fishing pier, and free community programs.",
    what_they_offer:
      '- Accessible walking and biking trails along the bay\n- Picnic areas with BBQ grills, including four group sites (first come, first served)\n- Public fishing pier (no fishing license needed on the pier)\n- Kayaking, windsurfing, swimming, and bird watching\n- Free arts and nature programs; volunteer days the first Saturday of each month\n- Sunrise Point group campground (6 sites for groups of 20-40, $35/site per night; arrange with the park manager)\n- Dogs allowed on a 6-foot leash; phone (415) 798-7318',
    how_to_get_it:
      'California State Parks does not list a day-use fee for this park. Park hours are listed as 7 am-7 pm (sunrise to sunset).\n\n**Getting there:** Main entrance at 500 Hunters Point Expressway. From Highway 101, take the Third Street exit, turn right on Gilman Avenue, and continue to the park entrance.',
    link_text: 'Visit Website',
  },
  'recgov-cedar-roughs-wilderness': {
    name: 'Cedar Roughs Wilderness',
    description:
      'Overview The Cedar Roughs Wilderness now contains a total of 6,287 acres and is managed by the Bureau of Land Management. All of the Wilderness is in the state of California. In 2006 the Cedar Roughs Wilderness became part of the now over 109 million acre National Wilderness Preservation System. In wilderness, you can enjoy challenging recreational activities and extraordinary opportunities for solitude. In an age of "...increasing population, accompanied by expanding settlement and growing mech',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'chabot-space-center': {
    name: 'Chabot Space & Science Center',
    description:
      'Chabot Space & Science Center in the Oakland hills features interactive space science exhibits, planetarium shows, and three historic telescopes offering free public viewing nights. The center inspires curiosity about the universe and our place in it.',
    what_they_offer:
      '- EBT cardholders: $1 admission per person, up to 4 people (Museums for All)\n- Free telescope viewing: Friday and Saturday evenings (weather permitting)\n- Children under 2: Free admission\n- Members: Unlimited visits plus guest discounts\n- Regular admission: $24 for ages 12+, $19 for children 2-12 and seniors 65+',
    how_to_get_it:
      'Show your EBT card at the admissions desk for reduced admission. Telescope viewing is free and open to the public on clear Friday and Saturday nights - no reservation needed.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-charles-m-schulz-museum-and-research-center': {
    name: 'Charles M Schulz Museum and Research Center',
    description: 'Museum dedicated to the life and art of Peanuts creator Charles M. Schulz.',
  },
  'childrens-creativity-museum': {
    name: "Children's Creativity Museum",
    description:
      "The Children's Creativity Museum in San Francisco's Yerba Buena Gardens is an interactive arts and technology museum for children ages 2-12, featuring hands-on exhibits that encourage creativity through music, animation, and digital media.",
    what_they_offer:
      '- Museums for All: Reduced admission with EBT card (up to 4 people)\n- Must have at least one child in the group\n- Children under 1: Free admission\n- Regular admission: $20 for everyone age 1+',
    how_to_get_it:
      'Present your physical EBT or SNAP benefits card along with a photo ID at the admissions desk. Groups must include at least one child to qualify. Reservations recommended.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'childrens-discovery-museum-sj': {
    name: "Children's Discovery Museum",
    description:
      "Children's Discovery Museum of San Jose is one of the largest children's museums in the country, featuring interactive exhibits that inspire children to explore, question, and discover the world around them.",
    what_they_offer:
      '- Museums for All: $5 per person for up to 4 people\n- Valid with a CalFresh EBT or SNAP EBT card plus photo ID\n- Infants under 1: Free admission\n- Regular admission: $22 per person ($20 seniors 60+)',
    how_to_get_it:
      'Buy Museums for All tickets in person at the museum (no advance reservations needed; a set number are available each session). Show your photo ID and a valid, unexpired CalFresh or SNAP EBT card. EBT cards cannot be used for payment; the museum accepts cash and major credit cards. School-year hours are Tuesday-Friday 9:30 am-1 pm and Saturday-Sunday 9:30 am-4:30 pm.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'childrens-fairyland': {
    name: "Children's Fairyland",
    description:
      "Children's Fairyland is a whimsical storybook theme park on the shores of Lake Merritt in Oakland, designed for children ages 0-8. As one of the first theme parks in America, it has delighted families since 1950 with its enchanting sets, live animals, and puppet shows.",
    what_they_offer:
      '- Fairyland for All: $5 per person with an EBT, SNAP/CalFresh, BIC, or WIC card (up to 8 people per household)\n- 510 Fridays: Oakland residents pay $5 for kids and $10 for adults on Fridays (walk-up, with ID showing an Oakland address)\n- Military and veterans: $3 off each ticket (up to 6 tickets) with military ID\n- Children under 1: Free\n- Regular admission: $18 children (ages 1-17), $20 adults, $17 seniors (65+)\n- Fairyland for All visitors can also get a discounted membership',
    how_to_get_it:
      'Show your EBT, SNAP/CalFresh, BIC, or WIC card at admission to get the $5 rate for up to 8 people in your household. Buy tickets online or walk up. Hours change by season. In winter, the park is open Friday through Sunday, 10 a.m. to 4 p.m., weather permitting.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-children-s-museum-of-sonoma-county': {
    name: "Children's Museum of Sonoma County",
    description:
      "Interactive museum with hands-on STEAM exhibits for children ages 0-10. Features indoor and outdoor exhibits including Mary's Garden and Little Russian River.",
  },
  'ca-sp-china-camp-sp': {
    name: 'China Camp SP',
    description:
      'China Camp State Park covers 1,514 acres along the San Pablo Bay shoreline in San Rafael, with panoramic bay views, oak woodlands, more than 100 acres of protected tidal salt marsh, and a historic Chinese shrimp-fishing village.',
    what_they_offer:
      '- Trails for hiking, mountain biking, and horseback riding\n- Tent camping and hike-and-bike sites at Back Ranch Meadows Campground (reserve at ReserveCalifornia.com)\n- Picnic areas, beach, swimming, fishing, and a boat ramp\n- Visitor center, museum, historic village, and ranger and Junior Ranger programs',
    how_to_get_it:
      'Vehicle day use is $5. The park is open 8 a.m. to sunset.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'recgov-contra-loma-reservoir': {
    name: 'Contra Loma Reservoir',
    description:
      'Contra Loma Dam and reservoir are part of the Central Valley Project - Delta Division and offers recreational opportunities for the East Bay area near San Francisco. Numerous hiking trails exist as part of the facility and the area provides excellent access to the Contra Costa Canal Regional Trail. The trail system provides for bikes, equestrian and pedestrian use and are available from 5:00 am to 10:00 pm daily. The park also provides picnic and other day use facilities and adjacent to the Anti',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Parking is $5 per vehicle. The swim lagoon is closed.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-cordell-bank-national-marine-sanctuary': {
    name: 'Cordell Bank National Marine Sanctuary',
    description:
      'Entirely offshore, Cordell Bank National Marine Sanctuary protects soft seafloor habitat, a rocky bank, deep-sea canyons, and diverse wildlife, while acting as a feeding ground for many marine mammals and seabirds. This protected area is home to several habitats and species that can be visited from afar through educational resources such as panels and exhibits. Visitors can enjoy this extraordinarily rich marine ecosystem by boating, fishing, and watching wildlife from the mainland.',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it:
      'The sanctuary is entirely offshore and is visited by boat. Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-di-rosa-preserve': {
    name: 'di Rosa Center for Contemporary Art',
    description:
      'Collection of 1,600 works of Northern California art on 217 protected acres with galleries, sculpture park, 35-acre lake, and walking trails.',
  },
  'recgov-don-edwards-san-francisco-bay-national-wildlife-re': {
    name: 'Don Edwards San Francisco Bay National Wildlife Refuge',
    description:
      'Don Edwards San Francisco Bay National Wildlife Refuge is located in a vast cultural and natural landscape. As part of the San Francisco Bay National Wildlife Refuge Complex, a complex of seven refuges spanning over 125 miles and 11 counties, the protected habitats and wildlife are just as diverse as the urban communities surrounding them. Our location gives us the perfect opportunity to connect, work with, and serve the public, schools, and nearby community groups. The first people who called t',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it:
      'The refuge is open from sunrise to sunset. Buildings are closed on federal holidays.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-dutra-museum-foundation': {
    name: 'Dutra Museum Foundation',
    description:
      "Museum featuring Northern California dredging history, the California Delta, and the Dutra Family's involvement in maritime heritage.",
    link_text: 'Visit Website',
  },
  'recgov-elkhorn-slough-national-estuarine-research-reserve': {
    name: 'Elkhorn Slough National Estuarine Research Reserve',
    description:
      'Elkhorn Slough is one of the relatively few undisturbed coastal wetlands remaining in California. The main channel of the slough, which winds inland nearly seven miles, is flanked by a broad salt marsh second in size only to San Francisco Bay. More than 400 species of invertebrates, 80 species of fish and 200 species of birds have been identified in Elkhorn Slough. The channels and tidal creeks of the slough are nurseries for many species of fish. Additionally, the slough is on the Pacific flywa',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'The reserve is open Wednesday through Sunday, 9 a.m. to 5 p.m.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-emeryville-center-for-the-arts': {
    name: 'Emeryville Center for the Arts',
    description:
      'Art organization celebrating local art in Emeryville with annual exhibitions and community events.',
    link_text: 'Visit Website',
  },
  'ca-sp-emeryville-crescent-smr': {
    name: 'Emeryville Crescent SMR',
    description:
      'Emeryville Crescent State Marine Reserve protects tidal marsh and mudflats on the east shore of San Francisco Bay, at the south end of McLaughlin Eastshore State Park. It is a protected area for birds and other wildlife.',
    what_they_offer:
      '- Shoreline views of protected tidal marsh and bay wildlife\n- Bird and wildlife watching from the shoreline and nearby Bay Trail\n- Parking at the far west end of Powell Street in Emeryville\n- No camping',
    how_to_get_it:
      'No day-use fee is listed. Park at the west end of Powell Street in Emeryville and enjoy the reserve from the shoreline. State Parks notes this property may have limited public facilities while planning and development continue. Collecting or taking marine life is not allowed in a state marine reserve.',
    link_text: 'Visit Website',
  },
  'nps-euon': {
    name: "Eugene O'Neill National Historic Site",
    description:
      "Eugene O'Neill National Historic Site preserves Tao House, where the Nobel Prize-winning playwright wrote his most celebrated works including Long Day's Journey Into Night and The Iceman Cometh.",
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'Admission is free, and no entrance pass is required. Reservations are required for all days. The site is open Wednesday through Sunday, and a free shuttle takes visitors in from Danville because personal vehicles are not allowed.',
    link_text: 'Visit Website',
  },
  exploratorium: {
    name: 'Exploratorium',
    description:
      "The Exploratorium is San Francisco's world-renowned museum of science, art, and human perception. Located on Pier 15, it features over 650 interactive exhibits that encourage hands-on exploration and discovery.",
    what_they_offer:
      '- California PreK-12 public school teachers: Free admission\n- Museums for All: $5 admission for up to 4 people\n- Valid with EBT/SNAP, Medi-Cal, WIC, or Lifeline Pass\n- After Dark (18+): $5 admission with qualifying card\n- Discounted memberships: $39 Family, $19 Dual After Dark\n- Must purchase at ticket window (not available online)',
    how_to_get_it:
      'California PreK-12 public school teachers can apply for free admission online and bring teacher ID. For low-income discounts, visit the ticket window with your EBT, SNAP, Medi-Cal, WIC card, or Lifeline Pass. These discounts are not available for online purchases.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-falkirk-cultural-center': {
    name: 'Falkirk Cultural Center',
    description:
      'Historic 1888 Queen Anne mansion on the National Register of Historical Places, serving as a cultural center since 1974.',
  },
  'fine-arts-museums-sf': {
    name: 'Fine Arts Museums of San Francisco',
    description:
      'The Fine Arts Museums of San Francisco comprise the de Young Museum in Golden Gate Park and the Legion of Honor in Lincoln Park. Together they house an encyclopedic collection spanning over 5,000 years of ancient and European art, American art, textiles, and more.',
    what_they_offer:
      '- Free Saturdays: Free general admission for residents of the nine Bay Area counties\n- Free First Tuesdays: Free general admission for everyone on the first Tuesday of each month\n- Museums for All: Free general admission with an EBT or Medi-Cal card, plus a discounted $48 Museums for All family membership\n- Youth 17 and under: Always free\n- Veterans and active military: Free general admission with military ID\n- Students with ID: $10; Seniors (65+): $22; Adults: $25 (de Young general admission)\n- Access Days and a discounted Access membership for visitors with disabilities',
    how_to_get_it:
      "For Free Saturdays, reserve online and bring a driver's license or postmarked mail showing a Bay Area address. Show your EBT or Medi-Cal card or military ID at the ticketing desk (subject to availability). Free admission covers the permanent collection galleries; special exhibitions may cost extra.",
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'nps-fopo': {
    name: 'Fort Point National Historic Site',
    description:
      "Fort Point National Historic Site, a pre-Civil War military fort located beneath the Golden Gate Bridge. Explore the brick fortress and learn about the fort's role in San Francisco's defense.",
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      "Admission is free, and no entrance pass is required. The fort is open Thursday through Monday, 10 a.m. to 5 p.m., and is closed on Thanksgiving, Christmas, and New Year's Day.",
    link_text: 'Visit Website',
  },
  'ca-sp-fort-ross-shp': {
    name: 'Fort Ross SHP',
    description:
      "Fort Ross State Historic Park on the Sonoma coast preserves buildings and a reconstructed stockade from North America's southernmost Russian colony, founded in 1812. The park lies on the ancestral homelands of the Kashia Band of Pomo Indians (Metini Village).",
    what_they_offer:
      '- Historic fort buildings, visitor center, and museum\n- Coastal hiking trails, beach access, fishing, and diving\n- Seasonal tent camping at Reef Campground (a dry campground)\n- Guided tours and interpretive programs',
    how_to_get_it:
      'Vehicle day use is $10 ($9 for seniors).\n\n**Free and discount passes accepted here:**\n- **Free Fourth Grade Pass**: Free entry for fourth graders and their families\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library\n- **Historian Passport** ($50/year): Admission for up to four people at state historic parks',
    link_text: 'Visit Website',
  },
  'ca-sp-franks-tract-sra': {
    name: 'Franks Tract SRA',
    description:
      'Franks Tract State Recreation Area is a flooded former Delta island near Bethel Island, surrounded by marsh and remnant levees. It is almost completely underwater and can only be reached by boat.',
    what_they_offer:
      '- Fishing, including a popular striped bass fly-fishing area\n- Bird watching, especially waterfowl in fall and winter\n- Seasonal waterfowl hunting on part of the open water (arranged in advance through the Diablo Range District Office)\n- No camping, restrooms, or land facilities',
    how_to_get_it:
      'Franks Tract is only accessible by water, southeast of Brannan Island between False River and Bethel Island. No entrance fee is listed. Dogs are not allowed. Call the Delta Sector at 925-447-0426 for information.',
    link_text: 'Visit Website',
  },
  'imls-gallery-route-one': {
    name: 'Gallery Route One',
    description:
      'Non-profit arts organization presenting contemporary art exhibitions and educational programs since 1983.',
  },
  'imls-gardens-at-heather-farms': {
    name: 'Gardens at Heather Farms',
    description:
      "Six-acre public garden featuring the Cowden Rose Garden, Children's Garden, Sensory Garden, and Community Garden. Free admission and open daily.",
    link_text: 'Visit Website',
  },
  'golden-gate-park-gardens': {
    name: 'Gardens of Golden Gate Park',
    description:
      'The Gardens of Golden Gate Park include the Conservatory of Flowers (the oldest public wood-and-glass conservatory in North America), the Japanese Tea Garden (the oldest operating public Japanese garden in North America), and the San Francisco Botanical Garden (55 acres with more than 8,000 kinds of plants).',
    what_they_offer:
      "- Free for San Francisco residents and veterans at all three gardens\n- Museums for All: Free general admission with an EBT card\n- Botanical Garden: Free for everyone daily 7:30-9 a.m., on the second Tuesday of each month, and on Thanksgiving, Christmas, and New Year's Day\n- Japanese Tea Garden: Free hour for everyone 9-10 a.m. on Mondays, Wednesdays, and Fridays\n- Conservatory of Flowers: Free for everyone on the first Tuesday of the month (closed Wednesdays)\n- Special exhibitions and events may cost extra",
    how_to_get_it:
      'Show proof of San Francisco residency, veteran ID, or your EBT card at the entrance. Anyone can visit free during the free hours and days listed above. The Conservatory of Flowers will be closed January 20 through February 4, 2027. Check the Admissions & Hours page for current hours, or call 415-661-1316.',
    timeframe: 'Ongoing; scheduled free days/hours',
    link_text: 'Plan Visit',
  },
  'golden-bear-pass': {
    name: 'Golden Bear Pass',
    description:
      "California State Parks offers the Golden Bear Pass to ensure that cost is not a barrier to enjoying the state's natural treasures, providing free access to income-eligible residents and seniors.",
    what_they_offer:
      '- Free vehicle day-use entry at more than 200 California State Parks units that accept the pass\n- Valid from the date issued through December 31 of that year\n- For CalWORKs, SSI, and Tribal TANF recipients\n- Also for adults 62+ with average gross monthly income up to $1,732 (single) or $2,352 (married, combined)\n- A 30-day temporary pass is issued while your pass is mailed',
    how_to_get_it:
      'Apply online through ReserveCalifornia, in person at a State Parks pass sales location, or by mail with the application and proof of eligibility. CalWORKs families can apply online through the California Department of Social Services (cdss.ca.gov/goldenbearpass). Tribal TANF recipients apply through their Tribal TANF administrator. Online applications may take longer than usual to process.',
    timeframe: 'Annual (calendar year)',
    link_text: 'Apply',
  },
  'nps-goga': {
    name: 'Golden Gate National Recreation Area',
    description:
      'Golden Gate National Recreation Area spans over 80,000 acres of coastal parkland including beaches, historic military sites, and iconic views of the Golden Gate Bridge and San Francisco Bay.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'There is no entrance fee except at Muir Woods National Monument, which costs $15 per person age 16 and older.\n\n**Save with park passes:** The America the Beautiful Pass ($80 per year for U.S. residents) covers entrance fees at federal recreation sites that charge them.',
    link_text: 'Visit Website',
  },
  'imls-golden-state-model-railroad-museum': {
    name: 'Golden State Model Railroad Museum',
    description:
      '10,000 sqft operating model railroad exhibit featuring O, HO, and N scale layouts replicating California railroading locations. On the National Register of Historic Places.',
  },
  'recgov-fac-gray-pine-flat-day-use': {
    name: 'Gray Pine Flat Day Use',
    description: 'Gray Pine Flat Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'ca-sp-gray-whale-cove-sb': {
    name: 'Gray Whale Cove SB',
    description:
      'Gray Whale Cove State Beach is a secluded cove on the San Mateo coast north of Montara, reached by a long, steep trail, with turquoise water, dramatic cliffs, and views of migrating gray whales.',
    what_they_offer:
      '- Secluded beach with a small picnic area on the bluff\n- Whale watching and wildlife viewing\n- Trail access to McNee Ranch and Montara Mountain from the parking lot\n- Chemical toilets in the parking lot; no drinking water and no camping',
    how_to_get_it:
      'Park in the lot on the east side of Highway 1, cross the highway with care, and take the steep trail down to the beach. Open 8 a.m. to sunset. No day-use fee is listed, and this park does not accept the annual day-use pass. Dogs are not allowed on the beach. The nearest state park campground is at Half Moon Bay State Beach.',
    link_text: 'Visit Website',
  },
  'recgov-greater-farallones-national-marine-sanctuary': {
    name: 'Greater Farallones National Marine Sanctuary',
    description:
      'An area of 3,295 square miles off the northern and central California coast, Greater Farallones National Marine Sanctuary protects the wildlife and habitats of one of the most diverse and bountiful marine environments in the world. This sanctuary shelters a diverse collection of marine habitats and supports an abundance of life, including many threatened or endangered species. Located 30 miles west of the Golden Gate Bridge, the Farallon Islands are a national wildlife refuge that offers resting',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'ca-sp-half-moon-bay-sb': {
    name: 'Half Moon Bay SB',
    description:
      'Half Moon Bay State Beach offers four miles of sandy beaches with gentle dunes, cool coastal weather, and shore fishing. Beach access and parking are at Francis Beach, Venice Beach, and Dunes Beach in Half Moon Bay.',
    what_they_offer:
      '- Four miles of sandy beach with picnic areas and coastal trail access\n- Tent, group, and hike-and-bike camping at Francis Beach (reserve at ReserveCalifornia.com); RVs up to 40 feet\n- Shore fishing, wildlife viewing, and a visitor center\n- Restrooms, outdoor showers, and drinking water',
    how_to_get_it:
      'Vehicle day use is $10. Open 8 a.m. to sunset. Park at Francis Beach (end of Kelly Avenue), Venice Beach (end of Venice Boulevard), or Dunes Beach (end of Young Avenue). Dogs are not allowed on the beach.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'imls-happy-hollow-park-zoo': {
    name: 'Happy Hollow Park & Zoo',
    description:
      'AZA-accredited zoo and amusement park with over 140 animals, family rides, carousel, and Puppet Castle Theater.',
  },
  'imls-headlands-center-for-the-arts': {
    name: 'Headlands Center for the Arts',
    description:
      'Multidisciplinary arts center in historic Fort Barry with artist-in-residence program and public programming.',
  },
  'ca-sp-henry-w-coe-sp': {
    name: 'Henry W Coe SP',
    description:
      'Henry W. Coe State Park is the largest state park in Northern California, protecting 87,000 acres of hills and ridges in the Diablo Range, with many campsites and backpacking routes.',
    what_they_offer:
      '- Trails for hiking and backpacking across 87,000 acres\n- Drive-in, group, hike-and-bike, and backcountry camping\n- Visitor center at the Coe Ranch entrance in Morgan Hill\n- Park events and programs (see coepark.net)',
    how_to_get_it:
      'Vehicle day use is $8. The Coe Ranch entrance (Morgan Hill) and Hunting Hollow entrance (Gilroy, self-registration with cash or check) are open every day. The Dowdy Ranch entrance is open seasonally with limited hours.\n\n**Free and discount passes accepted here:**\n- **Free Fourth Grade Pass**: Free entry for fourth graders and their families\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'imls-heritage-museum-of-san-francisco': {
    name: 'Heritage Museum of San Francisco',
    description: 'Museum with diverse collections and exhibits.',
  },
  'imls-historic-ships-memorial-at-pacific-square': {
    name: 'Historic Ships Memorial at Pacific Square',
    description: 'Museum with diverse collections and exhibits.',
  },
  'imls-international-art-museum-of-america': {
    name: 'International Art Museum of America',
    description:
      'Art museum featuring paintings and precious art by world-renowned artists from 12 countries. Free admission. Open Wed-Sun 10am-5pm.',
    link_text: 'Visit Website',
  },
  'ca-sp-jack-london-shp': {
    name: 'Jack London SHP',
    description:
      'Jack London State Historic Park is a 1,400-acre park in Glen Ellen that tells the story of writer and adventurer Jack London, who made the Sonoma Valley his home. Visitors can explore his cottage, Beauty Ranch, the Wolf House ruins, and the House of Happy Walls Museum.',
    what_they_offer:
      "- House of Happy Walls Museum, the Londons' cottage, Beauty Ranch, and Wolf House ruins\n- Hiking trails through fir and oak woodlands, including a walk to London's lake and bathhouse\n- Picnicking and horseback riding\n- No camping",
    how_to_get_it:
      'Vehicle day use is $15. Open daily 9 a.m. to 5 p.m. (closed December 25).\n\n**Free and discount passes accepted here:**\n- **Free Fourth Grade Pass**: Free entry for fourth graders and their families\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library\n- **Historian Passport** ($50/year): Admission for up to four people at state historic parks',
    link_text: 'Visit Website',
  },
  'imls-jack-london-state-historic-park': {
    name: 'Jack London State Historic Park',
    description:
      "Historic park featuring Jack London's home and ranch. National Historic Landmark with hiking trails, museums, and the House of Happy Walls.",
    link_text: 'Visit Website',
  },
  'nps-jomu': {
    name: 'John Muir National Historic Site',
    description:
      'John Muir National Historic Site preserves the home of famed naturalist and conservationist John Muir, "Father of the National Parks." Tour his Victorian home and the orchards he tended.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it: 'Admission is free, and no entrance pass is required.',
    link_text: 'Visit Website',
  },
  'imls-kimbookai-children-s-edutainment-museum': {
    name: "Kimbookai Children's Edutainment Museum",
    description: 'Interactive museum designed for children and families with hands-on exhibits.',
  },
  'recgov-knoxville-management-area': {
    name: 'Knoxville Management Area',
    description:
      "Due to its close proximity to the Sacramento and San Francisco Bay Area regions, and because of its varied terrain, Knoxville's 17,700 acres attract many off-highway vehicle (OHV) enthusiasts each year. The landscape is characterized by steep and rolling hills with the",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-knoxville-recreation-area': {
    name: 'Knoxville Recreation Area',
    description:
      "Due to its close proximity to the Sacramento and San Francisco Bay Area regions, and because of its varied terrain, Knoxville's 17,700 acres attract many off-highway vehicle (OHV) enthusiasts each year. The landscape is characterized by steep and rolling hills with the vegetation varying from scattered hardwoods and grasses to dense chaparral brush. California gray pine and Macnab cypress are also dispersed throughout the area. Of particular note, are unusual plant communities unique to the area",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'ca-sp-kruse-rhododendron-snr': {
    name: 'Kruse Rhododendron SNR',
    description:
      'Kruse Rhododendron State Natural Reserve, next to Salt Point State Park on the Sonoma coast, protects a quiet second-growth redwood and fir forest where pink rhododendrons bloom each spring.',
    what_they_offer:
      '- More than 2 miles of forest hiking trails, including a short loop through the rhododendrons (best bloom in spring)\n- Picnic area, parking, and restrooms\n- No camping (campgrounds are at neighboring Salt Point State Park)',
    how_to_get_it:
      'No day-use fee is listed. From Jenner, drive about 21 miles north on Highway 1 to Kruse Ranch Road, then about 1 mile east to the entrance. Call 707-847-3221 for hours. Mushroom foraging is not allowed in the reserve.',
    link_text: 'Visit Website',
  },
  'recgov-lake-berryessa': {
    name: 'Lake Berryessa',
    description:
      "Nestled between Blue Ridge and Cedar Roughs, east of the Napa Valley, Lake Berryessa offers year-round recreation opportunities. Lake Berryessa's water reaches temperatures of up to 75 degrees in the summer, making it an ideal place for water sports. Anglers enjoy fishing for both cold and warm water species, such as rainbow trout, bass, catfish, crappie, and bluegill. The Bureau of Reclamation provides two large day use areas (Oak Shores and Smittle Creek), Capell Cove launch ramp, and many sma",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-fac-lake-berryessa-day-use': {
    name: 'Lake Berryessa - Day Use',
    description: 'Lake Berryessa - Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Berryessa.',
    how_to_get_it:
      'Sites are first-come, first-served. Pay on site by scanning the QR code with the Recreation.gov mobile app.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'ca-sp-lake-del-valle-sra': {
    name: 'Lake Del Valle SRA',
    description:
      'Lake Del Valle State Recreation Area, south of Livermore, is part of the State Water Project and is operated by the East Bay Regional Park District as Del Valle Regional Park. It is popular for swimming, boating, fishing, camping, and horseback riding.',
    what_they_offer:
      '- Swimming at East and West beaches, with lifeguards on duty in summer\n- Boat launch, boat rentals, and fishing\n- Tent, group, and RV camping with hookups\n- Hiking, biking, and horseback riding trails, plus a visitor center and naturalist programs',
    how_to_get_it:
      'Operated by the East Bay Regional Park District. Vehicle day use is $5, or $10 on weekends and holidays from April through Labor Day. State park passes are not listed as accepted here. Check ebparks.org for camping reservations and current swim conditions, including any blue-green algae advisories.',
    link_text: 'Visit Website',
  },
  'recgov-lake-solano': {
    name: 'Lake Solano',
    description:
      'Lake Solano Park, Solano Project , is located at the base of coastal foothills at the western edge of the Sacramento Valley and offers an array of recreational opportunities. Through an agreement with the Bureau of Reclamation, Lake Solano has been administered as a recreational area by the County of Solano since 1971. More than 200,000 visitors a year enjoy a wealth of recreational activities both on and off the water. Lake Solano is formed by Putah Diversion Dam .The park caters especially to',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it:
      'Day use areas are closed on December 25. Pets are not allowed in the day use areas. Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-lake-sonoma': {
    name: 'Lake Sonoma',
    description:
      'Lake Sonoma is located in the wine-growing region of Sonoma County, CA. A picturesque lake with secluded vehicle and boat-in camping available for the fishing and boating enthusiast.',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-lamorinda-arts-alliance': {
    name: 'Lamorinda Arts Alliance',
    description:
      'Organization of local artists serving Lafayette, Moraga, Orinda and East Bay communities. Provides exhibits, education, and coordination for artists.',
    link_text: 'Visit Website',
  },
  'lawrence-hall-science': {
    name: 'Lawrence Hall of Science',
    description:
      "The Lawrence Hall of Science is UC Berkeley's public science center, perched in the hills above campus with stunning bay views. It offers hands-on exhibits, planetarium shows, and outdoor science activities for all ages.",
    what_they_offer:
      '- EBT cardholders (Museums for All): Free for the cardholder and up to 5 more people\n- WIC participants and active-duty military: Free admission\n- Cal Day: Free admission (one day per year in April)\n- Children 2 and under: Free admission\n- UC Berkeley students/staff: Free with ID\n- Regular admission: $27 for ages 3+',
    how_to_get_it:
      'Present your EBT card and a photo ID at the Visitor Services desk. These tickets are not sold online, and no advance registration is needed.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-lawson-galleries': {
    name: 'Lawson Galleries',
    description: 'Art museum featuring collections and exhibitions.',
  },
  'recgov-fac-liberty-glen-lake-sonoma': {
    name: 'LIBERTY GLEN (LAKE SONOMA)',
    description:
      "Overview Liberty Glen Campground is located at the top of Rockpile Road overlooking Lake Sonoma. A short 45-minute drive north of Santa Rosa and a two-hour drive from San Francisco. World famous vineyards and a rich history surround the lake, where visitors enjoy boating, fishing and exploring the area's extensive trail network. Recreation Lake Sonoma offers a wide variety of recreational activities such as, Archery Range, Air Rifle Range, Disc Golf, Outdoor Gym, Dog Park as well as other nearby",
    what_they_offer: 'Campground at Lake Sonoma. Reservations available through Recreation.gov.',
    how_to_get_it:
      'Make a reservation through Recreation.gov. Book early as popular sites fill up quickly.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'recgov-fac-little-flat-day-use': {
    name: 'Little Flat Day Use',
    description: 'Little Flat Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'imls-livermore-heritage-guild': {
    name: 'Livermore Heritage Guild',
    description:
      'Historical society and research center in the 1911 Carnegie Library with extensive archives, newspapers, photos, and oral histories.',
  },
  'recgov-fac-lone-rock-day-use': {
    name: 'Lone Rock Day Use',
    description: 'Lone Rock Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'ca-sp-marconi-conference-center-shp': {
    name: 'Marconi Conference Center SHP',
    description:
      'Marconi Conference Center State Historic Park is a 62-acre park above Tomales Bay near Marshall, known for its history and natural beauty. Its historic buildings are home to the Lodge at Marconi, which offers lodging and event space.',
    what_they_offer:
      '- Hiking trails, bird and wildlife watching, and Tomales Bay views\n- Historic site open to the public from sunrise to sunset\n- Overnight lodging and meeting and event space at the Lodge at Marconi (fees apply)\n- No camping',
    how_to_get_it:
      'The park is open to the public from sunrise to sunset. No day-use fee is listed. For lodging or events at the Lodge at Marconi, call 415-663-9020.',
    link_text: 'Visit Website',
  },
  'imls-mountain-bike-hall-of-fame': {
    name: 'Marin Museum of Bicycling & Mountain Bike Hall of Fame',
    description:
      'Premier bicycle history museum at the birthplace of mountain biking, featuring 19th century bikes and the Mountain Bike Hall of Fame.',
  },
  'imls-mountain-bike-hall-of-fame-and-museum': {
    name: 'Marin Museum of Bicycling & Mountain Bike Hall of Fame',
    description:
      'Premier bicycle history museum at the birthplace of mountain biking, featuring 19th century bikes and the Mountain Bike Hall of Fame.',
  },
  'imls-marin-womens-hall-of-fame': {
    name: "Marin Women's Hall of Fame",
    description:
      'Since 1987, recognizes Marin women of distinction, preserves their stories, and inspires future generations. Operated by YWCA Golden Gate Silicon Valley.',
    link_text: 'Visit Website',
  },
  'imls-maritime-museum-san-francisco': {
    name: 'Maritime Museum-San Francisco',
    description:
      'National Park Service museum in the historic Aquatic Park Bathhouse featuring West Coast maritime history and WPA-era art.',
  },
  'imls-markham-arboretum': {
    name: 'Markham Arboretum',
    description:
      '16-acre nature park featuring International Garden, Community Garden, and native plants. Volunteer-run with emphasis on quiet discovery.',
    link_text: 'Visit Website',
  },
  'ca-sp-marsh-creek-state-park': {
    name: 'Marsh Creek State Park',
    description:
      "Marsh Creek State Park (Cowell Ranch/John Marsh) near Brentwood covers 3,659 acres of natural habitat and includes the historic John Marsh Home, completed in 1856. It is one of California's newest state parks and is not currently open to the public.",
    what_they_offer:
      '- Future state park with natural habitat, wildlife, and the historic John Marsh Home\n- Not currently open to the public; State Parks and the City of Brentwood have planned future public access\n- Occasional guided events (such as First Day Hikes) may be announced on the State Parks events calendar',
    how_to_get_it:
      'The park is not currently open for general public use. Check the State Parks page for any scheduled events, or call the Diablo Range District, Contra Solano Sector, at 925-673-2891.',
    link_text: 'Visit Website',
  },
  'ca-sp-martial-cottle-park-sra': {
    name: 'Martial Cottle Park SRA',
    description:
      "Martial Cottle Park is a state recreation area in south San Jose operated by Santa Clara County Parks. It celebrates the valley's farming history and highlights modern organic, sustainable, and urban farming.",
    what_they_offer:
      '- Paved trails for walking, biking, and horseback riding\n- Leashed dogs welcome\n- Picnic areas, including reservable group picnic sites\n- No camping',
    how_to_get_it:
      'Operated by Santa Clara County Parks. Vehicle day use is $6. State park passes are not listed as accepted here. Call the park office at 408-535-4060 for hours and group picnic reservations.',
    link_text: 'Visit Website',
  },
  'ca-sp-mclaughlin-eastshore-sp-ss': {
    name: 'McLaughlin Eastshore SP SS',
    description:
      'McLaughlin Eastshore State Park stretches along 8.5 miles of San Francisco Bay shoreline from Richmond to Oakland, including tidal marshes and mudflats such as the Emeryville Crescent, Albany Mudflat, and Hoffman Marsh. It is operated by the East Bay Regional Park District.',
    what_they_offer:
      '- Walking and biking on the San Francisco Bay Trail\n- Bird watching and wildlife viewing\n- Fishing, beach areas, and windsurfing\n- Parking and restrooms in developed areas; no camping',
    how_to_get_it:
      'No day-use fee is listed. Operated by the East Bay Regional Park District; call 510-562-7275 or visit ebparks.org for access points and parking. Some areas of the park are still being planned and developed.',
    link_text: 'Visit Website',
  },
  'imls-mexican-museum': {
    name: 'Mexican Museum',
    description:
      'First US museum devoted exclusively to Mexican, Chicano, and Latino art. Collection of 16,000+ art objects (currently relocating to Yerba Buena).',
  },
  'ca-sp-montara-sb': {
    name: 'Montara SB',
    description:
      'Montara State Beach is a sandy San Mateo coast beach surrounded by rocky outcrops, popular for beachcombing, surfing, and shore fishing. Across Highway 1, the McNee Ranch area offers trails on Montara Mountain.',
    what_they_offer:
      '- Sandy beach for strolling, surfing, and shore fishing (reached by staircase)\n- Hiking and horseback riding trails at McNee Ranch on Montara Mountain, east of Highway 1\n- Leashed dogs allowed\n- No drinking water and no camping',
    how_to_get_it:
      'Open 8 a.m. to sunset. No day-use fee is listed. Horses are allowed only on trails east of Highway 1. Overnight stays nearby are available at the Point Montara Lighthouse hostel.',
    link_text: 'Visit Website',
  },
  'ca-sp-mount-diablo-sp': {
    name: 'Mount Diablo SP',
    description:
      'Mount Diablo State Park is known for summit views that can stretch more than 100 miles on clear days. Hikers, bicyclists, equestrians, and campers enjoy its varied habitats, wildlife, and wildflowers.',
    what_they_offer:
      '- Summit Visitor Center (open daily 10 a.m. to 4 p.m.) and Mitchell Canyon Visitor Center (weekends)\n- Trails for hiking, biking, and horseback riding\n- Tent, group, and hike-and-bike camping (reserve at ReserveCalifornia.com)\n- Picnic areas and wildlife and wildflower viewing',
    how_to_get_it:
      'The vehicle entrance fee is $10 at the North Gate and South Gate entrances (a lower $6 rate may apply off-peak). Gates open at 8 a.m. and close at sunset.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'ca-sp-mount-tamalpais-sp': {
    name: 'Mount Tamalpais SP',
    description:
      'Mount Tamalpais State Park rises from the heart of Marin County just north of the Golden Gate Bridge, with redwood forests, oak woodlands, and grasslands. Views from the upper mountain reach the Farallon Islands, San Francisco Bay, and Mount Diablo.',
    what_they_offer:
      '- Hiking and horseback riding trails with sweeping views\n- First-come, first-served camping at Pantoll and Bootjack; reservable Alice Eastwood Group Camp and Steep Ravine cabins and campsites (ReserveCalifornia.com)\n- East Peak Visitor Center, Gravity Car Barn, and programs at the Mountain Theater\n- Picnic areas',
    how_to_get_it:
      'There is no park entrance fee, but parking fees apply at the East Peak, Pantoll, and Bootjack lots (credit cards at Pantoll during business hours; cash or check self-registration otherwise). Open daily 7 a.m. to sunset.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'nps-muwo': {
    name: 'Muir Woods National Monument',
    description:
      'Muir Woods National Monument protects old-growth coast redwood trees, some over 1,000 years old. Walk among these ancient giants in one of the last remaining old-growth redwood forests.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'Entry is $15 per person age 16 and older. A parking or shuttle reservation is required for all visitors who drive or ride the shuttle, and its fee is separate. Book at GoMuirWoods.com.\n\n**Save with park passes:** The America the Beautiful Pass ($80 per year for U.S. residents) covers entrance fees at federal recreation sites that charge them.',
    link_text: 'Visit Website',
  },
  'imls-musee-mecanique': {
    name: 'Musée Mécanique',
    description:
      "World's largest privately owned collection of coin-operated antique arcade machines with 300+ games. Free admission.",
  },
  'imls-museo-italo-americano': {
    name: 'Museo Italo Americano',
    description:
      'First US museum devoted to Italian and Italian-American art and culture, with galleries, library, and Italian language classes.',
  },
  'museum-craft-design': {
    name: 'Museum of Craft and Design',
    description:
      "The Museum of Craft and Design (MCD) in San Francisco's Dogpatch neighborhood explores the creative process through contemporary craft and design. It's the only museum in San Francisco devoted exclusively to craft and design.",
    what_they_offer:
      '- Free First Thursdays: Free admission for everyone on the first Thursday of the month\n- EBT cardholders: Free admission\n- SF Museums for All: Medi-Cal or CalFresh recipients get 4 free admission passes per visit\n- Active-duty military, veterans, first responders, and their families: Free\n- Children through age 12: Free\n- Students with ID and seniors (65+): $8\n- General admission: $10',
    how_to_get_it:
      'Show your EBT, Medi-Cal, or CalFresh card, military or first responder ID, student ID, or proof of age at the front desk. Tickets are sold at the museum or online up to 60 days ahead; reserving is encouraged but not required. Open Thursday through Sunday, 12 to 5 p.m.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-museum-of-performance-design': {
    name: 'Museum of Performance & Design',
    description:
      'Founded 1947, preserves Bay Area performing arts history with 3.5 million items including photos, costumes, and archives from SF Ballet, Opera, and more. The museum is currently closed while it moves to 988 Market Street.',
    link_text: 'Visit Website',
  },
  'imls-museum-of-russian-culture': {
    name: 'Museum of Russian Culture',
    description:
      'Established 1948, features folk costumes, art, photographs from pre-revolutionary Russia, and WWII memorabilia. Free admission, open Wed & Sat 10:30am-2:30pm.',
    link_text: 'Visit Website',
  },
  'moad-museum': {
    name: 'Museum of the African Diaspora (MoAD)',
    description:
      'The Museum of the African Diaspora (MoAD) in San Francisco celebrates the history, art, and cultural contributions of people of African descent. Located in the Yerba Buena arts district, it features rotating contemporary art exhibitions and cultural programs.',
    what_they_offer:
      '- Museums for All: Free for up to 4 people per EBT card\n- Active Military: Free admission with valid ID\n- Seniors, students, and educators: $7 admission\n- Children 12 and under: Free admission\n- Free admission on the second Saturday of every month\n- Regular admission: $15 adults',
    how_to_get_it:
      'Present your EBT card, military ID, student ID, or proof of age at the admissions desk. The museum is closed Mondays.',
    timeframe: 'Ongoing',
    link_text: 'Get Tickets',
  },
  'imls-museum-of-the-san-ramon-valley': {
    name: 'Museum of the San Ramon Valley',
    description:
      'Local history museum in the restored 1891 Southern Pacific Depot and 1888 schoolhouse, both on the National Register of Historic Places.',
  },
  'museums-for-all': {
    name: 'Museums for All',
    description:
      "Museums for All is a national program that helps people receiving SNAP food assistance visit museums for free or at reduced cost. It is an initiative of the Institute of Museum and Library Services, administered by the Association of Children's Museums.",
    what_they_offer:
      "- Free or reduced admission (typically $3 or less per person) for SNAP/CalFresh recipients\n- More than 1,600 participating museums nationwide\n- Includes science centers, children's museums, art museums, zoos, gardens, and more\n- Many museums extend the discount to family members (group size varies by museum)",
    how_to_get_it:
      "Find a participating museum on the Museums for All map, then show your EBT (SNAP/CalFresh) card and a photo ID at admissions. Some museums may require advance booking, so check the museum's website first.",
    timeframe: 'Ongoing',
    link_text: 'Find Museum',
  },
  'imls-napa-auto-museum': {
    name: 'Napa Auto Museum',
    description: 'Museum with diverse collections and exhibits.',
  },
  'imls-napa-valley-museum': {
    name: 'Napa Valley Museum',
    description:
      'Nonprofit museum offering exhibitions and programs on art, nature, and history since 1972. Free for Yountville Veterans Home residents and active military.',
  },
  'recgov-naras-pacific-region-san-francisco': {
    name: "NARA's Pacific Region - San Francisco",
    description:
      "NARA's Pacific Region (San Francisco) has more than 48,000 cubic feet of archival holdings dating from 1850 to the 1980s, including textual documents, photographs, maps, and architectural drawings. These archival holdings were created or received by the Federal courts and more than 100 Federal agencies in northern California, Guam, Hawaii, Nevada (except Clark County), American Samoa, and the Trust Territory of the Pacific Islands. Federal law requires that agencies transfer permanently valuable",
    what_they_offer:
      'Research access to federal court and agency records, including documents, photographs, maps, and drawings.',
    how_to_get_it:
      'Check the official website for research room hours and appointment rules before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-natalie-and-james-thompson-art-gallery': {
    name: 'Natalie and James Thompson Art Gallery',
    description:
      'San Jose State University art gallery featuring student exhibitions, Tuesday Night Lectures, and internationally renowned artists. Part of SJSU School of Art and Design.',
    link_text: 'Visit Website',
  },
  'imls-national-liberty-ship-memorial': {
    name: "National Liberty Ship Memorial (SS Jeremiah O'Brien)",
    description:
      'Rare survivor of the 6,939-ship D-Day armada, one of only two operational Liberty ships remaining. National Historic Landmark.',
  },
  'imls-naturebridge': {
    name: 'NatureBridge',
    description:
      'Environmental education nonprofit since 1971. Programs for students at Yosemite and Golden Gate National Recreation Area (Marin Headlands).',
    link_text: 'Visit Website',
  },
  'recgov-fac-no-name-flat-day-use': {
    name: 'No Name Flat Day Use',
    description: 'No Name Flat Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'recgov-oneill-forebay': {
    name: "O'Neill Forebay",
    description:
      "O'Neill Dam and Forebay are joint Federal-State facilities located on San Luis Creek 2.5 miles downstream from San Luis Dam. O'Neill Forebay Dam is a feature of the Central Valley Project - San Joaquin Division - San Luis Unit . The reservoir has a surface area of 2,250 acres and 14 miles of shoreline. The Park includes boating, camping, picnic facilities, fishing, hiking, and serves as a major family destination for many in the west central valley. Currently an expansion of the Maderos boat ram",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Vehicle day use is $10, or $12 on weekends, holidays, and in season.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-fac-oak-shores-day-use-area-ca': {
    name: 'OAK SHORES DAY USE AREA (CA)',
    description:
      'Overview Nestled between Blue Ridge and Cedar Roughs east of Napa Valley, Lake Berryessa provides ample public recreation opportunities. Popular activities on and around the large, yet uncrowded lake include fishing, boating, water skiing, wake boarding, jet skiing, sailing, swimming, kayaking, canoeing, wildlife viewing, hiking, biking and picnicking. The Dufer Point Visitor Center offers year-round interpretive events and exhibits highlighting natural and cultural resources. Lake Berryessa is',
    what_they_offer:
      'Day use area at Lake Berryessa with picnic sites, swimming, shoreline fishing, and wildlife viewing.',
    how_to_get_it: 'Day use is free.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'oakland-museum': {
    name: 'Oakland Museum of California',
    description:
      "The Oakland Museum of California (OMCA) is a multidisciplinary museum celebrating California's art, history, and natural sciences. Located near Lake Merritt, it features gardens, exhibitions, and the popular Friday Nights @ OMCA events.",
    what_they_offer:
      '- EBT cardholders: $1 admission for up to 4 people (Museums for All)\n- Free First Sundays: Free admission for everyone\n- Children 12 and under: Free admission\n- Friday Nights @ OMCA: April through October, with food trucks and live music\n- Regular admission: $25 adults, $22 seniors 65+, $18 ages 13-17, students, and educators',
    how_to_get_it:
      'Present your EBT card at the admissions desk for $1 admission any day. Visit on the first Sunday of each month for free entry. No reservations required for most visits.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-oakland-zoo': {
    name: 'Oakland Zoo',
    description: 'Wildlife facility dedicated to animal conservation and education.',
  },
  'oakland-zoo': {
    name: 'Oakland Zoo – Bay to Zoo',
    description:
      'Oakland Zoo is home to over 850 native and exotic animals on 100 acres in the Oakland hills. The zoo is committed to conservation and education, featuring the California Trail exhibit showcasing native wildlife.',
    what_they_offer:
      '- Bay to Zoo tickets for low-income Bay Area residents with a Golden State Advantage EBT card or California WIC card\n- Up to 2 adult tickets (ages 15-64) at $5 each\n- Up to 2 senior tickets (65+) and up to 4 child tickets (ages 2-14) at $3 each\n- One free parking pass\n- Good for regular daytime hours (not special events like Glowfari)\n- Regular ticket prices vary by day; booking early costs less',
    how_to_get_it:
      'Reserve Bay to Zoo tickets online in advance, since weekends and holidays sell out. On weekdays, tickets may be available at entry if not sold out; call 510-632-9525 x100 to check first. Bring your EBT or WIC card.',
    timeframe: 'Ongoing',
    link_text: 'Get Tickets',
  },
  'ca-sp-olompali-shp': {
    name: 'Olompali SHP',
    description:
      'Olompali State Historic Park in Novato overlooks the Petaluma River and San Pablo Bay from the slopes of Mount Burdell. The Coast Miwok lived here from as early as 6,000 BC, and the name Olompali may mean southern village or southern people.',
    what_they_offer:
      '- Hiking and horseback riding trails on Mount Burdell\n- Coast Miwok cultural sites and historic ranch features\n- Picnic areas\n- No camping',
    how_to_get_it:
      'Parking is $8 per vehicle (cash, check, or smartphone QR code with a $0.55 fee). Open daily 9 a.m. to 5 p.m.; the gate closes promptly at 5 p.m. You can also borrow a free State Park pass from Novato or other public libraries.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library\n- **Historian Passport** ($50/year): Admission for up to four people at state historic parks',
    link_text: 'Visit Website',
  },
  'imls-pacific-bus-museum': {
    name: 'Pacific Bus Museum',
    description:
      'Collection of 20+ fully-restored running buses from the 1920s-1990s. Open 1st and 3rd Saturday, 10am-2pm. $5 donation for adults.',
  },
  'ca-sp-pacifica-sb': {
    name: 'Pacifica SB',
    description:
      'Pacifica State Beach (Linda Mar) is a wide, crescent-shaped beach off Highway 1 in Pacifica, popular for surfing. It is operated by the City of Pacifica.',
    what_they_offer:
      '- Sandy beach for surfing, swimming, and fishing\n- Walking and biking trails\n- Drinking water and wheelchair-accessible facilities\n- Day use only (no camping)',
    how_to_get_it:
      'Operated by the City of Pacifica. Vehicle day use is $9. The beach is day use only and closes at sundown. State Parks annual day-use passes are not accepted here. The parking lot is just south of Crespi Drive on Highway 1.',
    link_text: 'Visit Website',
  },
  'ca-sp-pescadero-sb': {
    name: 'Pescadero SB',
    description:
      "Pescadero State Beach has a long sandy beach, rocky tide pools, and dramatic coastal views. Across Highway 1, Pescadero Marsh Natural Preserve is one of the region's richest wetland habitats for birds and wildlife.",
    what_they_offer:
      '- Mile-long shoreline with sandy coves, rocky cliffs, and tide pools\n- Bird watching at Pescadero Marsh Natural Preserve\n- Fishing and picnic areas\n- No camping; limited facilities (pit toilet, no running water at the north lot)',
    how_to_get_it:
      'Parking is $8 per vehicle, paid on entry (U.S. cash or check; use the self-registration envelope when no attendant is present). Open 8 a.m. to sunset.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'ca-sp-petaluma-adobe-shp': {
    name: 'Petaluma Adobe SHP',
    description:
      "Petaluma Adobe State Historic Park preserves the huge adobe building at the center of one of California's most prosperous private ranchos during the Mexican period (1834-1846).",
    what_they_offer:
      '- Historic adobe building with exhibits\n- Guided tours and family programs\n- Picnic areas\n- No camping',
    how_to_get_it:
      "Museum entry is $3 for adults, $2 for youth, and free for children 5 and under. Open daily 10 a.m. to 5 p.m. (the adobe closes at 4:30 p.m.); closed Thanksgiving, Christmas, and New Year's Day.\n\n**Passes accepted here:**\n- **Historian Passport** ($50/year): Admission for up to four people at state historic parks\n- **Free Fourth Grade Pass**: Free entry for fourth graders and their families",
    link_text: 'Visit Website',
  },
  'imls-philippine-folklife-museum-foundation': {
    name: 'Philippine Folklife Museum Foundation',
    description: 'Museum with diverse collections and exhibits.',
  },
  'ca-sp-pigeon-point-light-station-shp': {
    name: 'Pigeon Point Light Station SHP',
    description:
      'Pigeon Point Light Station State Historic Park sits on a cliff about 50 miles south of San Francisco. Its 115-foot lighthouse, one of the tallest on the West Coast, has guided mariners since 1872.',
    what_they_offer:
      '- Grounds with lighthouse views, picnic areas, and whale and seal watching\n- The original 1872 Fresnel lens on display in the fog signal building\n- Visitor center and park store (Thursday through Tuesday, 10 a.m. to 4 p.m., as staffing permits)\n- Overnight lodging at HI Pigeon Point Lighthouse Hostel (fees apply); no camping',
    how_to_get_it:
      'Admission and parking are free. The day-use area is open 8 a.m. to sunset. The lighthouse tower is closed for restoration but can be viewed from the grounds. For hostel reservations, call 650-879-0633.',
    link_text: 'Visit Website',
  },
  'imls-planetarium': {
    name: 'Planetarium',
    description:
      'Science and technology museum with interactive exhibits and educational programs.',
  },
  'ca-sp-point-montara-light-station': {
    name: 'Point Montara Light Station',
    description:
      'Point Montara Light Station is a historic lighthouse on a bluff above the Pacific in Montara, about 25 miles south of San Francisco. It is home to HI Point Montara Lighthouse Hostel, which offers affordable dorm beds and private rooms.',
    what_they_offer:
      '- Dorm beds, private rooms, and family and group accommodations (fees apply)\n- Shared kitchen, native plant garden, and outdoor picnic area\n- Access to tide pools and a small cove beach\n- Close to Montara State Beach and McNee Ranch trails',
    how_to_get_it:
      'Book online through Hostelling International USA or call 650-728-7177. The hostel is closed to individual travelers on Mondays and Tuesdays through the end of February 2027. Group bookings are still available on those days.',
    link_text: 'Visit Website',
  },
  'nps-pore': {
    name: 'Point Reyes National Seashore',
    description:
      'Point Reyes National Seashore features dramatic coastal cliffs, pristine beaches, and diverse wildlife including tule elk. Explore the historic lighthouse and Point Reyes Station.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'There is no entrance fee, and there is no charge for parking or day use. Camping requires a paid reservation through Recreation.gov.',
    link_text: 'Visit Website',
  },
  'ca-sp-pomponio-sb': {
    name: 'Pomponio SB',
    description:
      'Pomponio State Beach is a rugged San Mateo coast beach about 12 miles south of Half Moon Bay, where bluffs, broad sandy flats, and Pomponio Creek meet.',
    what_they_offer:
      '- Beach, creek mouth, and vista point\n- Picnic areas and restrooms\n- Fishing and wildlife viewing\n- No camping',
    how_to_get_it:
      'Vehicle day use is $8. Open 8 a.m. to sunset.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'nps-poch': {
    name: 'Port Chicago Naval Magazine National Memorial',
    description:
      'Port Chicago Naval Magazine National Memorial commemorates the 1944 explosion that killed 320 men and the subsequent mutiny trial of African American sailors who refused unsafe working conditions.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'The visit is free. The memorial can be seen only on a guided tour, which requires a reservation.',
    link_text: 'Visit Website',
  },
  'ca-sp-portola-redwoods-sp': {
    name: 'Portola Redwoods SP',
    description:
      'Portola Redwoods State Park offers a quiet getaway in the Santa Cruz Mountains, with trails along creeks where coast redwoods stand among ferns and redwood sorrel.',
    what_they_offer:
      '- Redwood forest hiking trails along creeks\n- Tent, group, hike-and-bike, and backcountry camping (reserve at ReserveCalifornia.com)\n- Visitor center (open daily 9 a.m. to 5 p.m.)',
    how_to_get_it:
      'Vehicle day use is $10. Day-use hours are 6 a.m. to sunset. The park is reached by steep, winding mountain roads, and there is no gas or store in or near the park.\n\n**Free and discount passes accepted here:**\n- **Golden Bear Pass** (free): Free vehicle day use for CalWORKs, SSI, and Tribal TANF recipients, and income-eligible adults 62+\n- **Senior Golden Bear Pass** ($20/year): Free entry for adults 62+ and a spouse or partner during non-peak season\n- **Distinguished Veteran Pass** (free): Free day use, camping, and boating for eligible California veterans\n- **Disabled Discount Pass** ($3.50, lifetime): 50% off vehicle day use and camping\n- **California State Library Parks Pass**: Borrow a free vehicle day-use pass from your public library',
    link_text: 'Visit Website',
  },
  'imls-portuguese-heritage-society-of-california': {
    name: 'Portuguese Heritage Society of California',
    description:
      'Operates the Portuguese Historical Museum at History Park and hosts the annual Dia de Portugal Festival on the second Saturday of June.',
    link_text: 'Visit Website',
  },
  'nps-prsf': {
    name: 'Presidio of San Francisco',
    description:
      'Presidio of San Francisco, a former military post turned national park, offers trails, historic architecture, art installations, and stunning views of the Golden Gate Bridge and bay.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it: 'Park entry and all National Park Service programs at the Presidio are free.',
    link_text: 'Visit Website',
  },
  'recgov-fac-public-boat-ramp-lake-sonoma': {
    name: 'Public Boat Ramp (Lake Sonoma)',
    description:
      'Public Boat Ramp (Lake Sonoma) is a activity pass available through Recreation.gov.',
    what_they_offer: 'Public boat ramp at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'recgov-fac-putah-canyon-campground-napa-ca-bor': {
    name: 'Putah Canyon Campground- Napa, CA (BOR)',
    description:
      'Overview Located in beautiful Napa County, Putah Canyon Campground is approximately 1/2 mile north of Pope Canyon Road, on Berryessa Knoxville Road, Napa, CA. It takes about 45 minutes from both Winters and Napa. Perfect for a quick getaway. Recreation Boating Fishing Swimming Stand-up Paddleboarding (SUPs) Kayaking Natural Features Putah Canyon Campground is located on the Northwestern shore of Lake Berryessa in Napa County, a resorvior created by the United States Bureau of Reclamation in 1957',
    what_they_offer: 'Campground at Lake Berryessa. Reservations available through Recreation.gov.',
    how_to_get_it:
      'Make a reservation through Recreation.gov. Book early as popular sites fill up quickly.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'recgov-fac-putah-canyon-day-use-and-boat-launch': {
    name: 'Putah Canyon Day Use and Boat Launch',
    description:
      'Putah Canyon Day Use and Boat Launch is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Berryessa.',
    how_to_get_it:
      'Sites are first-come, first-served. Pay on site by scanning the QR code with the Recreation.gov mobile app.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'imls-redwood-empire-live-steamers': {
    name: 'Redwood Empire Live Steamers',
    description:
      'Volunteer-run miniature railroad offering free train rides May-October, first weekend of the month, noon-4pm. Features steam and diesel locomotives on 2,000-foot track.',
    link_text: 'Visit Website',
  },
  'ca-sp-robert-louis-stevenson-sp': {
    name: 'Robert Louis Stevenson SP',
    description:
      'Robert Louis Stevenson State Park is a 5,272-acre undeveloped park north of Calistoga with trails to the summit of Mount St. Helena and views of Napa, Sonoma, and Lake counties. It is operated by the Napa County Regional Park and Open Space District.',
    what_they_offer:
      '- Hiking trails, including the climb to the summit of Mount St. Helena\n- Vista points and geocaching\n- No camping and no dogs allowed\n- Open sunrise to sunset',
    how_to_get_it:
      'No day use fee. Parking is a small lot on Highway 29, about 7 miles north of Calistoga, and fills early on busy days.\n\nCall the park at (707) 942-4575 or see the Napa County Regional Park and Open Space District website for trail conditions.',
    link_text: 'Visit Website',
  },
  'ca-sp-robert-w-crown-memorial-sb': {
    name: 'Robert W Crown Memorial SB',
    description:
      'Robert W. Crown Memorial State Beach in Alameda has 2.5 miles of bay beach bordered by lawns, picnic areas, and a bike trail, plus the Crab Cove Visitor Center. It is operated by the East Bay Regional Park District.',
    what_they_offer:
      '- Sandy bay beach for swimming, windsurfing, kiteboarding, and kayaking\n- Picnic areas, lawns, and a paved bike trail\n- Crab Cove Visitor Center with free naturalist programs\n- Open 5am to 10pm; dogs allowed on lawns and paved paths only, not on the beach',
    how_to_get_it:
      'Parking: $5 per vehicle (card only at the pay station). Walking or biking in is free. The McKay parking lot is closed for construction until further notice.\n\nContact the East Bay Regional Park District at 510-562-PARK (7275) for programs and current conditions.',
    link_text: 'Visit Website',
  },
  'imls-rosicrucian-egyptian-museum': {
    name: 'Rosicrucian Egyptian Museum',
    description: 'Largest collection of Egyptian artifacts on exhibit in western North America.',
  },
  'imls-rosicrucian-planetarium': {
    name: 'Rosicrucian Planetarium',
    description:
      'Part of the Rosicrucian Egyptian Museum, featuring astronomy shows and one of the largest Egyptian artifact collections in the western United States.',
    link_text: 'Visit Website',
  },
  'nps-rori': {
    name: 'Rosie the Riveter WWII Home Front National Historical Park',
    description:
      'Rosie the Riveter/WWII Home Front National Historical Park commemorates the contributions of American civilians on the World War II home front, especially women who worked in wartime industries.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'The visitor center and the Rosie the Riveter Memorial are free to visit, and no entrance pass is required.',
    link_text: 'Visit Website',
  },
  'recgov-s-f-bay-model-regional-visitor-center': {
    name: 'S F Bay Model Regional Visitor Center',
    description:
      'The Bay Model was built in 1957 as a research tool to test the impact of proposed changes to San Francisco Bay and its related waterways. The model has been used to study the effects of chemical/oil spills, altering of shipping channels, levee failures, and bay in-filling. The hydraulic model was used to simulate currents, tidal action, sediment movement and the mixing of fresh and salt water. In 1980 the visitor center portion was added, and the Model adopted the function of an Educational Cent',
    what_they_offer:
      'A hydraulic model of San Francisco Bay and the Sacramento-San Joaquin Delta, with exhibits in a free visitor center.',
    how_to_get_it:
      'Admission is free. The center is open Tuesday through Friday, 9 a.m. to 3 p.m., and Saturday, 9 a.m. to 4 p.m. It is closed December 21, 2026, through January 4, 2027.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'ca-sp-salt-point-sp': {
    name: 'Salt Point SP',
    description:
      'Salt Point State Park includes six miles of rugged Sonoma coastline with coves, sandstone cliffs, forested hills, prairies, a pygmy forest, and an underwater park.',
    what_they_offer:
      '- 20+ miles of hiking trails\n- Tide pools, fishing, and scuba diving in the underwater park\n- Tent, RV, group, hike-and-bike, and environmental campsites (reserve at ReserveCalifornia.com)\n- Picnic areas and interpretive programs',
    how_to_get_it:
      '- Vehicle day use: $10\n- Camping: reserve at ReserveCalifornia.com\n- Park phone: (707) 847-3221\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans',
    link_text: 'Visit Website',
  },
  'ca-sp-samuel-p-taylor-sp': {
    name: 'Samuel P Taylor SP',
    description:
      'Samuel P. Taylor State Park in west Marin has 2,882 acres of redwood groves along Lagunitas Creek, oak grasslands, and hikes to Barnabe Peak.',
    what_they_offer:
      '- Hiking, biking, and horseback riding trails, including the Cross Marin Trail\n- Tent, RV, group, equestrian, and hike-and-bike campsites, plus cabins (reserve at ReserveCalifornia.com)\n- Picnic areas and interpretive programs\n- Creek access closed December 1 to June 15 each year to protect salmon',
    how_to_get_it:
      '- Vehicle day use: $8\n- Camping: reserve at ReserveCalifornia.com\n- Park phone: (415) 488-9897\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans\n- **Free Fourth Grade Pass**: Free vehicle day use for California 4th graders and their families',
    link_text: 'Visit Website',
  },
  'ca-sp-san-bruno-mountain-sp': {
    name: 'San Bruno Mountain SP',
    description:
      'San Bruno Mountain State Park near Daly City and Brisbane offers hiking trails, habitat for rare plants and endangered butterflies, and views of San Francisco and the bay. It is operated by San Mateo County Parks.',
    what_they_offer:
      '- Hiking, biking, and horseback riding trails\n- Picnic areas and guided tours\n- Group campsites\n- Open 8am to before sunset; no dogs allowed',
    how_to_get_it:
      '- Vehicle day use: $6\n- Park is operated by San Mateo County Parks; call (650) 363-4020 to confirm hours and group camp reservations.\n\nState park passes are not listed as accepted at this park.',
    link_text: 'Visit Website',
  },
  'recgov-san-francisco-bay-national-estuarine-research-rese': {
    name: 'San Francisco Bay National Estuarine Research Reserve',
    description:
      "The San Francisco Bay National Estuarine Research Reserve comprises two components located along the salinity gradient of the San Francisco Bay. The reserve's 3,710 acres are located at China Camp State Park in San Rafael and Rush Ranch in Suisun City, 30 miles north and 50 miles northeast of San Francisco, respectively. A primary focus of the reserve is to support tidal marsh restoration through research, monitoring and education. These sites serve as valuable reference sites in the San Francis",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it:
      'The reserve is made up of Rush Ranch and China Camp State Park. Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-san-francisco-jewelry-museum': {
    name: 'San Francisco Jewelry Museum',
    description: 'Museum with diverse collections and exhibits.',
  },
  'nps-safr': {
    name: 'San Francisco Maritime National Historical Park',
    description:
      'San Francisco Maritime National Historical Park preserves a fleet of historic vessels and the maritime heritage of the Pacific Coast. Visit the Maritime Museum and the Visitor Center near Aquatic Park.',
    what_they_offer:
      '- Free or low-cost access to trails, beaches, and historic sites\n- Ranger-led walks, talks, and educational programs\n- Visitor centers with exhibits and park information\n- Junior Ranger programs for children',
    how_to_get_it:
      'There is no entrance fee. Hyde Street Pier is closed for renovations, and the historic ships are temporarily at Mare Island in Vallejo.',
    link_text: 'Visit Website',
  },
  sfmoma: {
    name: 'San Francisco Museum of Modern Art (SFMOMA)',
    description:
      'SFMOMA is one of the largest museums of modern and contemporary art in the United States, featuring an expansive collection of painting, sculpture, photography, architecture, design, and media arts in its distinctive building in downtown San Francisco.',
    what_they_offer:
      '- Ages 18 and under: Always free\n- Museums for All: Free for San Francisco residents with Medi-Cal, CalFresh, SNAP, or EBT (up to 4 adult tickets, including special exhibitions)\n- Military: Free general admission with active military or veteran ID, plus one guest; free for up to five guests during Blue Star Museums (Armed Forces Day through Labor Day)\n- Free Community Days and Free Family Days throughout the year\n- Discover & Go: Free passes through participating Bay Area libraries\n- Regular admission: $30 adults, $25 seniors 65+, $23 full-time students',
    how_to_get_it:
      'Youth 18 and under get free admission. For Museums for All, bring your benefits card and proof of San Francisco residency on the day of your visit. Military tickets are same-day, walk-up only at the ticketing desk. Check your library for Discover & Go passes. Free Day tickets are released online in advance. The museum is closed Wednesdays.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'imls-san-francisco-zoological-gardens': {
    name: 'San Francisco Zoo & Gardens',
    description:
      'AZA-accredited 100-acre zoo with 2,000+ animals including grizzlies, gorillas, and the largest outdoor lemur habitat in the US.',
  },
  'ca-sp-san-gregorio-sb': {
    name: 'San Gregorio SB',
    description:
      'San Gregorio State Beach, south of Half Moon Bay, is a wide sandy beach with coastal bluffs and a driftwood-strewn estuary that is home to many birds.',
    what_they_offer:
      '- Beach access for walking, fishing, and surfing\n- Estuary wildlife viewing and picnic areas\n- Day use only (no camping); no dogs or beach fires allowed\n- Open 8am to sunset',
    how_to_get_it:
      '- Vehicle day use: $8\n- Park phone: (650) 726-8819\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans',
    link_text: 'Visit Website',
  },
  'sj-museum-art': {
    name: 'San Jose Museum of Art',
    description:
      'The San Jose Museum of Art is the leading museum of modern and contemporary art in Silicon Valley, located in a beautiful historic building in downtown San Jose. It features rotating exhibitions and a growing permanent collection.',
    what_they_offer:
      '- EBT cardholders: Free admission for up to four people (Museums for All)\n- Youth 17 and under, college students, and teachers: Free admission\n- First Fridays: Free admission for everyone after 6pm\n- Discover & Go: Free passes for up to four people through participating libraries\n- Active-duty military and family: Free from Memorial Day weekend through Labor Day (Blue Star Museums)\n- Regular admission: $20 adults, $15 seniors 65+',
    how_to_get_it:
      'Show your EBT card when you arrive for free admission for up to four people. Youth, college students, and teachers can order free tickets online. Visit after 6pm on the first Friday of the month for free admission. The museum is open Tuesday through Sunday.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'recgov-san-luis-reservoir': {
    name: 'San Luis Reservoir',
    description:
      "Recreation area lakes include O'Neill Forebay, San Luis Reservoir, and Los Banos Creek Reservoir. All are part of the California Water Project and operated jointly by the California Department of Parks and Recreation, the California Department of Water Resources, and the Bureau of Reclamation. Office hours; 8:00a.m. - 4:30p.m., Monday through Friday. Closed holidays. Facilities open 7 days a week. Good access roads. Camping, boating, picnicking, and swimming. Regular strong winds make O'Neill Fo",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Vehicle day use is $10, or $12 on weekends, holidays, and in season.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'recgov-san-pablo-bay-national-wildlife-refuge': {
    name: 'San Pablo Bay National Wildlife Refuge',
    description:
      "In response to rapidly disappearing wetlands and its prime location within the Pacific Flyway, the refuge was created in 1974 to protect migratory birds, wetland habitat, and endangered species. The refuge and San Pablo Bay supports the largest wintering population of canvasbacks on the west coast of the United States and protects the endangered salt marsh harvest mouse and California Ridgway's rail. The San Pablo Bay National Wildlife Refuge lies along the north shore of San Pablo Bay in Sonoma",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'The refuge is free to visit and is open from sunrise to sunset.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'imls-sanchez-art-center': {
    name: 'Sanchez Art Center',
    description:
      'Nonprofit arts center with three exhibition galleries and annual juried shows. Free admission. Home to the Art Guild of Pacifica.',
  },
  'imls-secession-gallery': {
    name: 'Secession Gallery',
    description: 'Art museum featuring collections and exhibitions.',
  },
  'senior-golden-bear-pass': {
    name: 'Senior Golden Bear Pass',
    description:
      'California State Parks offers a $20 Senior Golden Bear Pass for people age 62 and over, giving free vehicle day-use entry to over 200 state park units outside the peak summer season.',
    what_they_offer:
      '- $20 pass for people 62+ that also covers a spouse or registered domestic partner\n- Free vehicle day-use entry at over 200 parks operated by California State Parks\n- Not valid during peak season (the Friday before Memorial Day through Labor Day at most parks)\n- Valid from the date issued until December 31 of that year',
    how_to_get_it:
      "Apply in person at a designated State Parks pass sales location (fastest), online through ReserveCalifornia, or by mail with the application form. You'll need proof of age (62 or older) and the $20 payment. After approval you get a 30-day temporary pass to use while your card is mailed.",
    timeframe: 'Annual (valid through December 31 of the year issued)',
    link_text: 'Apply',
  },
  'ca-sp-sonoma-coast-sp': {
    name: 'Sonoma Coast SP',
    description:
      'Sonoma Coast State Park is a series of beaches from Bodega Bay to the Russian River with coves, headlands, natural arches, tide pools, and some of the best winter whale watching in California.',
    what_they_offer:
      '- Beaches, tide pools, fishing, and whale watching\n- Hiking and horseback riding trails\n- Tent, RV, hike-and-bike, and environmental campsites (reserve at ReserveCalifornia.com)\n- Dogs allowed on specific beaches only',
    how_to_get_it:
      '- Vehicle day use: $10\n- Camping: reserve at ReserveCalifornia.com\n- Park phone: (707) 875-3483\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans',
    link_text: 'Visit Website',
  },
  'imls-sonoma-museum-of-visual-art': {
    name: 'Sonoma Museum of Visual Art',
    description: 'Art museum featuring collections and exhibitions.',
  },
  'ca-sp-sonoma-shp': {
    name: 'Sonoma SHP',
    description:
      "Sonoma State Historic Park preserves historic sites around Sonoma Plaza, including Mission San Francisco Solano, the Sonoma Barracks, and General Vallejo's home, in the birthplace of the California Bear Flag.",
    what_they_offer:
      "- Museums and historic buildings, including Mission San Francisco Solano and the Sonoma Barracks\n- Guided tours, family programs, and special events\n- Free public parking behind the Sonoma Barracks\n- Open daily 10am to 5pm (closed Thanksgiving, Christmas, and New Year's Day)",
    how_to_get_it:
      'Museum entry fees:\n- Adults: $3\n- Youth: $2\n- Children 5 and under: Free\n\nPark phone: (707) 938-9560\n\n**Passes accepted at this park:**\n- **Historian Passport**: Annual day use admission pass for state historic parks\n- **Free Fourth Grade Pass**: Free entry for California 4th graders and their families',
    link_text: 'Visit Website',
  },
  'imls-sonoma-valley-museum-of-art': {
    name: 'Sonoma Valley Museum of Art',
    description:
      "Contemporary and modern art museum one block from Sonoma's historic Town Plaza. Free admission on Wednesdays.",
  },
  'recgov-fac-south-lake-trailhead': {
    name: 'South Lake Trailhead',
    description: 'South Lake Trailhead is a activity pass available through Recreation.gov.',
    what_they_offer: 'Trailhead with day use parking at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'imls-starab-planetarium': {
    name: 'Starab Planetarium',
    description:
      'Science and technology museum with interactive exhibits and educational programs.',
  },
  'recgov-stone-lakes-national-wildlife-refuge': {
    name: 'Stone Lakes National Wildlife Refuge',
    description:
      'Established in 1992, Stone Lakes National Wildlife Refuge is an urban refuge located 10 miles from downtown Sacramento sandwiched between the city of Elk Grove and agricultural lands. Conserving and enhancing Central Valley habitat and wildlife, the refuge hosts a variety of Central Valley habitats including grassland savannah, riparian forest, wetlands, and native freshwater lakes. Year-round and seasonal public use activities include the free environmental education site Blue Heron Trails , do',
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'ca-sp-sugarloaf-ridge-sp': {
    name: 'Sugarloaf Ridge SP',
    description:
      'Sugarloaf Ridge State Park near Kenwood contains the headwaters of Sonoma Creek and trails to the summit of Bald Mountain. It is operated by the nonprofit Sonoma Ecology Center and is home to the Robert Ferguson Observatory.',
    what_they_offer:
      '- Hiking, biking, and horseback riding trails\n- Tent, RV, and group campsites (reserve at ReserveCalifornia.com)\n- Robert Ferguson Observatory astronomy programs\n- Day use hours 6am to 10pm',
    how_to_get_it:
      '- Vehicle day use: $8\n- Camping: reserve at ReserveCalifornia.com\n- Park phone: (707) 833-6084\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans',
    link_text: 'Visit Website',
  },
  'imls-sunnyvale-heritage-park-museum': {
    name: 'Sunnyvale Heritage Park Museum',
    description:
      'Historical museum in a replica of the 1850 Martin Murphy House, with heritage orchard and agricultural history exhibits. Free admission.',
  },
  'recgov-the-geysers': {
    name: 'The Geysers',
    description:
      "The Geysers encompasses about 7,100 acres of public lands and straddles the Lake County/Sonoma County line. The Geysers is administered by BLM's Ukiah Field Office.",
    what_they_offer:
      'Outdoor recreation including hiking, wildlife viewing, and nature experiences. Some sites offer camping, picnicking, and water activities.',
    how_to_get_it: 'Check the official website for access, hours, and fees before you visit.',
    timeframe: 'Varies by location and activity',
    link_text: 'Visit Website',
  },
  'the-tech-interactive': {
    name: 'The Tech Interactive',
    description:
      'The Tech Interactive (formerly The Tech Museum) is a hands-on science and technology center in downtown San Jose. Featuring innovative exhibits on robotics, virtual reality, renewable energy, and more, it inspires the next generation of innovators.',
    what_they_offer:
      '- Museums for All: $5 per person general admission for up to six people with a SNAP/EBT, BIC, or WIC card\n- Add an educational IMAX film for $5 more per person with Museums for All\n- Military and veterans: Free general admission plus IMAX year-round; up to five family members also get free general admission through Blue Star Museums\n- Regular admission: $38 adults; $28 children 3-17, students, and seniors 65+ (includes one educational IMAX film)',
    how_to_get_it:
      'Show a valid SNAP/EBT, BIC, or WIC card with ID at the box office; this discount is redeemed in person, not online. The Tech is closed most Mondays, so check hours before you go.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'ca-sp-thornton-sb': {
    name: 'Thornton SB',
    description:
      'Thornton State Beach in Daly City is currently closed to the public. There is no beach access, but a viewing platform just west of the parking lot overlooks the coast.',
    what_they_offer:
      '- The beach is currently not open to the public\n- Viewing platform west of the parking lot\n- The Bay Area Ridge Trail starts nearby on Mayfair Drive',
    how_to_get_it:
      'The beach is closed and there is no beach access. Check the California State Parks page for reopening updates before visiting.',
    link_text: 'Visit Website',
  },
  'ca-sp-tomales-bay-sp': {
    name: 'Tomales Bay SP',
    description:
      "Tomales Bay State Park sits on the eastern edge of the Point Reyes Peninsula, with sheltered coves, swimming beaches such as Heart's Desire Beach, tidal marshes, and a bishop pine forest.",
    what_they_offer:
      '- Sheltered beaches for swimming, kayaking, and picnicking\n- Hiking trails through bishop pine forest\n- Boat ramp and fishing\n- Day use only (8am to sunset); dogs allowed only at Vista Point Picnic Area',
    how_to_get_it:
      '- Vehicle day use: $8\n- Park phone: (415) 669-1140\n\n**Passes accepted at this park:**\n- **California State Library Parks Pass**: Free vehicle day use; check one out from your public library\n- **Golden Bear Pass**: Free vehicle day use for income-eligible Californians\n- **Senior Golden Bear Pass**: $20/year for ages 62+ (not valid in peak season)\n- **Disabled Discount Pass**: 50% off vehicle day use and camping\n- **Distinguished Veteran Pass**: Free vehicle day use and camping for eligible veterans',
    link_text: 'Visit Website',
  },
  'imls-treasure-island-museum-association': {
    name: 'Treasure Island Museum',
    description:
      'Free museum covering the 1939 Golden Gate International Exposition, Navy history, and island development. Open daily.',
  },
  'ca-sp-trione-annadel-sp': {
    name: 'Trione Annadel SP',
    description:
      'Trione-Annadel State Park on the eastern edge of Santa Rosa is a favorite for hikers, mountain bikers, and horseback riders, with miles of trails and spring wildflowers around Lake Ilsanjo.',
    what_they_offer:
      '- Miles of trails for hiking, mountain biking, and horseback riding\n- Fishing at Lake Ilsanjo\n- Picnic areas\n- Day use only (8am to sunset); dogs allowed only in developed areas, not on trails',
    how_to_get_it:
      '- Vehicle day use: $7\n- Park phone: (707) 539-3911\n\n**Passes accepted at this park:** California Explorer and Golden Poppy annual vehicle day use passes. Golden Bear, Disabled Discount, and Distinguished Veteran passes are not listed as accepted here.',
    link_text: 'Visit Website',
  },
  'imls-uc-berkeley-art-museum': {
    name: 'UC Berkeley Art Museum (BAMPFA)',
    description:
      'Berkeley Art Museum and Pacific Film Archive with 25,000+ artworks and 18,000 films. Free for UC Berkeley students and first Thursdays.',
  },
  'imls-valle-del-sur': {
    name: 'Valle Del Sur',
    description: 'Art museum featuring collections and exhibitions.',
  },
  'imls-valley-children-s-museum': {
    name: "Valley Children's Museum",
    description: 'Interactive museum designed for children and families with hands-on exhibits.',
  },
  'walt-disney-family-museum': {
    name: 'Walt Disney Family Museum',
    description:
      "The Walt Disney Family Museum in San Francisco's Presidio tells the story of Walt Disney's life through interactive galleries featuring original artwork, early drawings, films, music, and a stunning model of Disneyland.",
    what_they_offer:
      '- US military (active, retired, and veteran) and dependents: Free general admission year-round with valid ID\n- San Francisco Museums for All: Free general admission for the cardholder plus three guests with SF residency and a CalFresh, EBT, or Medi-Cal card\n- Primary caregiver of a person with a disability: Free general admission\n- Students with ID: $20 admission\n- Seniors (65+): $20 admission\n- Youth 6-17: $15 admission\n- Children 5 and under: Free\n- Regular admission: $30 adults',
    how_to_get_it:
      'For military free admission, show valid military or dependent ID. For Museums for All, present your benefits card and proof of San Francisco residency in person at the Ticket Desk. The museum is open Thursday through Sunday, 10am-5:30pm; timed tickets are recommended.',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'recgov-fac-warm-springs-rec-area': {
    name: 'WARM SPRINGS REC AREA',
    description:
      "Overview Warm Springs Recreation Area is a day-use park located at Lake Sonoma, which is just a 45 minute drive north of Santa Rosa and a 2 hour trip from San Francisco. There is no overnight camping available at this facility World famous vineyards and a land rich in history surround the lake, where visitors enjoy boating, fishing and exploring the area's extensive trail network. Recreation The Woodland Ridge Nature Trail begins at the park and winds up the ridge, rewarding hikers with great vi",
    what_they_offer:
      'Day use park at Lake Sonoma with group picnic sites. There is no overnight camping.',
    how_to_get_it: 'Reserve group picnic sites through Recreation.gov.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'recgov-fac-yorty-creek-recreation-area-day-use': {
    name: 'Yorty Creek Recreation Area Day Use',
    description:
      'Yorty Creek Recreation Area Day Use is a activity pass available through Recreation.gov.',
    what_they_offer: 'Day use area at Lake Sonoma.',
    how_to_get_it:
      'Day use costs $7. Buy the pass on site with a credit card through the Recreation.gov mobile app. Army Corps of Engineers annual passes and America the Beautiful passes are accepted.',
    timeframe: 'Varies by season',
    link_text: 'Make Reservation',
  },
  'sf-giants-student-tickets': {
    name: 'SF Giants Student Tickets',
    description:
      'The San Francisco Giants sell discounted tickets to Bay Area students who verify their status online, with seats from $10 at most Friday night games.',
    what_they_offer:
      '- Tickets from $10, plus taxes and fees, at most Friday night games\n- Up to 40% off tickets to all other home games\n- Student status is verified online through XNow',
    how_to_get_it:
      '1. Open the Giants student tickets page and select the student offer\n2. Verify your student status online through XNow\n3. Choose a game and buy your tickets',
    timeframe: 'Baseball season',
    link_text: 'Get Student Tickets',
  },
  'sf-giants-educator-tickets': {
    name: 'SF Giants Educator Tickets',
    description:
      'The San Francisco Giants sell discounted tickets to teachers, professors, administrators, and staff at U.S. schools and colleges for select home games.',
    what_they_offer:
      '- Up to 40% off tickets to select home games, with seats from $10 plus taxes and fees\n- Open to full-time and part-time teachers, professors, administrators, and staff at preschools, K-12 schools, colleges, and community colleges\n- Status is verified online through XNow',
    how_to_get_it:
      '1. Open the Giants educator tickets page and select the educator offer\n2. Verify your employment online through XNow\n3. Choose a game and buy your tickets',
    timeframe: 'Baseball season',
    link_text: 'Get Educator Tickets',
  },
  'sf-giants-healthcare-worker-tickets': {
    name: 'SF Giants Healthcare Worker Tickets',
    description:
      'The San Francisco Giants sell discounted tickets to doctors, nurses, EMTs, paramedics, therapists, and other employees of U.S. healthcare organizations for select home games.',
    what_they_offer:
      '- Up to 40% off tickets to select home games, with seats from $10 plus taxes and fees\n- Open to doctors, nurses, physician assistants, EMTs, paramedics, therapists, veterinarians, and employees of U.S. healthcare organizations\n- Status is verified online through XNow',
    how_to_get_it:
      '1. Open the Giants healthcare worker tickets page and select the offer\n2. Verify your employment online through XNow\n3. Choose a game and buy your tickets',
    timeframe: 'Baseball season',
    link_text: 'Get Healthcare Worker Tickets',
  },
  'sf-giants-senior-tickets': {
    name: 'SF Giants Senior Tickets',
    description:
      'The San Francisco Giants sell discounted tickets to afternoon home games for fans 60 and older.',
    what_they_offer:
      '- Up to 40% off tickets to afternoon home games, with seats from $10 plus taxes and fees\n- Open to fans 60 and older\n- Age is verified online through XNow',
    how_to_get_it:
      '1. Open the Giants senior tickets page and select the senior offer\n2. Verify your age online through XNow\n3. Choose an afternoon game and buy your tickets',
    timeframe: 'Baseball season',
    link_text: 'Get Senior Tickets',
  },
  'warriors-dub-nation-deals': {
    name: 'Warriors Dub Nation Deals',
    description:
      'The Golden State Warriors text $30 upper-level tickets, with fees included, for select home games to anyone who signs up for Dub Nation Deals.',
    what_they_offer:
      '- $30 upper-level tickets, fees included, for select home games\n- Offers arrive by text message before each eligible game\n- Up to four tickets per game, first come, first served',
    how_to_get_it:
      '1. Text DUBNATIONDEALS to 415-300-2313 and complete the sign-up\n2. Watch for a text with a purchase link before select games\n3. Buy up to four tickets from the link before they sell out',
    timeframe: 'Basketball season',
    link_text: 'Sign Up for Deals',
  },
  'sj-sharks-military-discount': {
    name: 'San Jose Sharks Military and Service Discount',
    description:
      'The San Jose Sharks offer discounted tickets to almost all home games for current and former military, first responders, healthcare workers, educators, and government employees.',
    what_they_offer:
      '- Discounted tickets to almost all Sharks home games\n- Open to current and former military, first responders, healthcare workers, educators, and government employees\n- Status is verified online through GovX',
    how_to_get_it:
      '1. Open the Sharks military discounts page and select Buy Now\n2. Verify your status through GovX\n3. Choose a game and buy your tickets',
    timeframe: 'Hockey season',
    link_text: 'Get Discount',
  },
  'sj-sharks-college-rush': {
    name: 'San Jose Sharks College Rush',
    description:
      'The San Jose Sharks text discounted College Rush tickets before home games to college students who sign up with a .edu email address.',
    what_they_offer:
      '- Discounted College Rush tickets released before each home game\n- Up to two tickets per .edu email address',
    how_to_get_it:
      '1. Sign up for College Rush text alerts on the Sharks page\n2. Buy with your .edu email address when an offer arrives\n3. Arrive at SAP Center with your guest, since tickets cannot be transferred',
    timeframe: 'Hockey season',
    link_text: 'Sign Up',
  },
  'cal-free-admission-sports': {
    name: 'Cal Athletics Free Admission Sports',
    description:
      "Cal Athletics lets anyone attend home events in many of its sports for free, including tennis, track and field, rowing, swimming and diving, and women's water polo.",
    what_they_offer:
      "- Free admission to home events in beach volleyball, cross country, field hockey, golf, men's gymnastics, lacrosse, rowing, swimming and diving, tennis, track and field, and women's water polo\n- Soccer also appears on the free list, but some soccer matches are ticketed, so check the event listing first",
    how_to_get_it:
      '1. Find a home event on the Cal Athletics schedule\n2. Check that the sport is on the free admission list\n3. Attend the event; no ticket is needed for free admission sports',
    timeframe: 'Ongoing',
    link_text: 'See Free Sports',
  },
  'cal-rugby-tickets': {
    name: 'Cal Rugby Ticket Discounts',
    description:
      'Cal Rugby lets current military members and veterans into home matches at Witter Rugby Field for free and sells $8 tickets to seniors and youth.',
    what_they_offer:
      '- Free admission for current military members and veterans\n- $8 tickets for seniors 65 and older and youth from 24 months through 12th grade\n- Adult tickets are $18',
    how_to_get_it:
      '1. Open the Cal Rugby tickets page\n2. Select Buy Tickets and choose a home match\n3. Choose the military, senior, or youth ticket type',
    timeframe: 'Rugby season',
    link_text: 'Learn More',
  },
  'cal-baseball-senior-youth-tickets': {
    name: 'Cal Baseball Senior and Youth Tickets',
    description:
      'Cal Baseball sells $13 general admission tickets to seniors and youth, compared with $18 for adults.',
    what_they_offer:
      '- $13 general admission for seniors 65 and older and youth from 24 months through 12th grade\n- A 20-ticket Flexbook costs $109 for seniors or youth\n- Adult general admission is $18',
    how_to_get_it:
      '1. Buy single-game tickets online through the Cal Baseball tickets page\n2. Or buy at the box office, which opens 90 minutes before the first pitch\n3. Cash, Visa, MasterCard, and American Express are accepted; Apple Pay is not',
    timeframe: 'Baseball season',
    link_text: 'Get Tickets',
  },
  'cal-bearscare-tickets': {
    name: 'Cal BearsCare Community Tickets',
    description:
      'Cal Athletics gives free football and basketball tickets to Bay Area 501(c)(3) nonprofits to share with the people they serve.',
    what_they_offer:
      "- Free football and basketball tickets for Bay Area 501(c)(3) nonprofits\n- Tickets are for the nonprofit's own community and cannot be resold or used for fundraising",
    how_to_get_it:
      '1. Fill out the request form for the sport and game on the BearsCare page\n2. Submit one request per organization per game\n3. Watch for an email saying whether the request was selected',
    timeframe: 'Ongoing',
    link_text: 'Request Tickets',
  },
  'stanford-cardinal-kids-club': {
    name: 'Stanford Cardinal Kids Club',
    description:
      'The Cardinal Kids Club gives children in 8th grade and under free general admission to ticketed regular-season Stanford Athletics events for a $49 yearly membership.',
    what_they_offer:
      '- Free general admission to ticketed regular-season Stanford Athletics events for members in 8th grade and under\n- Membership costs $49 for the school year\n- An optional $100 Adult Companion Pass adds free or reduced tickets for up to two adults',
    how_to_get_it:
      '1. Buy the membership through the Cardinal Kids Club page\n2. Sign in to the buying account when claiming opens for a game\n3. Select the Cardinal Kids Club offer and choose seats',
    timeframe: 'School year',
    link_text: 'Join the Club',
  },
  'santa-clara-buckys-kids-club': {
    name: "Santa Clara Broncos Bucky's Kids Club",
    description:
      "Bucky's Kids Club gets children in 8th grade or younger into all ticketed Santa Clara Broncos home games for a $50 membership.",
    what_they_offer:
      "- Admission to all ticketed Santa Clara home games\n- Membership costs $50 and includes a credential, a bag, a rally towel, and a monthly newsletter\n- Excludes NCAA postseason games and men's basketball games against Saint Mary's",
    how_to_get_it:
      "1. Register through the Bucky's Kids Club page\n2. Bring the membership credential to the ticket booth at each game",
    timeframe: 'August through May',
    link_text: 'Join the Club',
  },
  'usf-dons-kids-club': {
    name: 'USF Dons Kids Club',
    description:
      'The USF Dons Kids Club gives children 14 and under free general admission to all University of San Francisco sporting events for $25 a year.',
    what_they_offer:
      '- Free general admission seating to all USF sporting events\n- Membership costs $25 a year and includes a card and a t-shirt\n- Seating for members may be limited when a game sells out',
    how_to_get_it: '1. Join through the Dons Kids Club page\n2. Or contact the USF Ticket Office',
    timeframe: 'Ongoing',
    link_text: 'Join the Club',
  },
  'sf-state-gators-tickets': {
    name: 'SF State Gators Free Baseball and Discount Tickets',
    description:
      'SF State Athletics charges no admission for regular-season baseball and sells half-price tickets to seniors and children at its ticketed events.',
    what_they_offer:
      '- Free admission to regular-season baseball at Maloney Field\n- $7.50 tickets for seniors 65 and older and children 5 to 11 at ticketed events, compared with $15 general admission\n- Children under 5 do not need a ticket',
    how_to_get_it:
      '1. For baseball, attend a regular-season home game\n2. For ticketed events, buy tickets through the SF State Gators ticket page\n3. Arrange group rates at least 72 hours before the event',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'sf-symphony-student-rush': {
    name: 'SF Symphony Student Rush',
    description:
      'The San Francisco Symphony sells $25 tickets to select concerts at Davies Symphony Hall to full-time college students who register for Student Rush.',
    what_they_offer:
      '- $25 tickets to select concerts\n- Registered students receive emails listing the concerts that have Student Rush seats\n- Seats depend on availability and are not offered at every concert',
    how_to_get_it:
      '1. Create an account on the SF Symphony website with your .edu email address\n2. Complete the Student Rush registration form with a photo of your student ID and proof of full-time enrollment\n3. After approval, watch for emails listing eligible concerts and buy your tickets',
    timeframe: 'Ongoing',
    link_text: 'Register for Student Rush',
  },
  'sf-symphony-teacher-rush': {
    name: 'SF Symphony Teacher Rush',
    description:
      'The San Francisco Symphony sells $25 tickets to select concerts at Davies Symphony Hall to teachers who register for Teacher Rush.',
    what_they_offer:
      '- $25 tickets to select concerts at Davies Symphony Hall\n- Registered teachers receive emails listing eligible concerts\n- Registration lasts two school years, then you can register again',
    how_to_get_it:
      '1. Create an account on the SF Symphony website with your school email address\n2. Complete the Teacher Rush registration form with a photo of your teacher ID\n3. After the confirmation email, watch for emails listing eligible concerts and buy your tickets',
    timeframe: 'Ongoing',
    link_text: 'Register for Teacher Rush',
  },
  'sf-symphony-community-tickets': {
    name: 'SF Symphony Community Ticket Program',
    description:
      'The San Francisco Symphony gives free concert tickets to Bay Area nonprofits to share with the people they serve.',
    what_they_offer:
      '- Free Symphony tickets for Bay Area nonprofits and the people they serve\n- Veterans can also get discounted tickets through Vet Tix, which the same page links to',
    how_to_get_it:
      '1. A nonprofit fills out the Organization Request Form on the Community Tickets page\n2. The nonprofit shares the tickets it receives with its clients',
    timeframe: 'Ongoing',
    link_text: 'Request Tickets',
  },
  'sf-opera-student-teacher-series': {
    name: 'SF Opera Student and Teacher Series',
    description:
      'San Francisco Opera sells season subscriptions at half price to full-time students and to instructors at accredited schools.',
    what_they_offer:
      "- 50% off individual ticket prices on a Full, Half, or Design Your Own series\n- Open to full-time students taking 9 or more credits, instructors at accredited institutions, and Music Teachers' Association members\n- Subscriptions only; San Francisco Opera does not discount single tickets for students\n- Facility fees of $2 to $3 per ticket are not discounted",
    how_to_get_it:
      '1. Call the Box Office at 415-864-3330, visit in person, or mail an order\n2. Students show a dated class schedule and a student ID or registration card\n3. Teachers show a current school ID or MTA ID and a recent paystub\n4. Phone orders must send proof within seven days',
    timeframe: 'Opera season',
    link_text: 'Learn More',
  },
  'sf-opera-rush-tickets': {
    name: 'SF Opera Rush Tickets',
    description:
      'San Francisco Opera sells rush tickets for select performances the day before each show to anyone who registers for rush alerts.',
    what_they_offer:
      '- Orchestra seats for $65, Dress Circle for $50, and Balcony for $35\n- Rush sales run from 11 a.m. to midnight the day before the performance\n- Select performances only, while the rush allotment lasts',
    how_to_get_it:
      '1. Sign in or create an account on the Rush Tickets page and register for alerts\n2. Watch for the email that says rush tickets are open\n3. Buy before midnight the day before the performance',
    timeframe: 'Opera season',
    link_text: 'Register for Rush',
  },
  'sf-ballet-standing-room': {
    name: 'SF Ballet Standing Room Tickets',
    description:
      'San Francisco Ballet sells $10 standing-room tickets at the back of the main floor and balcony on the day of each performance.',
    what_they_offer:
      '- $10 standing-room tickets on the day of the performance\n- Standing places are at the rear of the main floor and the balcony\n- Cash is preferred',
    how_to_get_it: '1. Go to the Box Office on the day of the performance\n2. Or call 415-865-2000',
    timeframe: 'Ballet season',
    link_text: 'Learn More',
  },
  'act-student-rush': {
    name: 'A.C.T. Student Rush',
    description:
      'American Conservatory Theater sells $15 rush tickets to students at the box office before each performance.',
    what_they_offer:
      '- $15 student rush tickets, up to 20 per performance at the Toni Rembe Theater and up to 10 at the Strand Theater\n- After those sell out, rush tickets are 50% off full price\n- One ticket per person',
    how_to_get_it:
      '1. Go to the box office starting two hours before the performance\n2. Show your student ID\n3. Buy one ticket in person',
    timeframe: 'Theater season',
    link_text: 'Learn More',
  },
  'act-student-educator-subscriptions': {
    name: 'A.C.T. Student and Educator Subscriptions',
    description:
      'American Conservatory Theater sells full-season subscriptions at half price to students and educators.',
    what_they_offer:
      '- Half-price full-season subscriptions, from $12.50 per play\n- Up to two subscriptions per student or educator ID\n- Saturday evening performances are excluded',
    how_to_get_it:
      '1. Order online through the A.C.T. subscriber benefits page\n2. Or call 415-749-2228\n3. Have your student or educator ID ready',
    timeframe: 'Theater season',
    link_text: 'Learn More',
  },
  'act-bold-access': {
    name: 'A.C.T. Bold Access $25 Tickets and Community Partners',
    description:
      'American Conservatory Theater sells $25 tickets for every show, and its Community Partners Program gives free tickets to members of partner organizations.',
    what_they_offer:
      '- $25 tickets for all shows, first come, first served\n- Free tickets for members of organizations in the Community Partners Program',
    how_to_get_it:
      '1. When buying online, look for $25 seats in the seating map legend\n2. Organizations can email education@act-sf.org to become a community partner',
    timeframe: 'Theater season',
    link_text: 'Learn More',
  },
  'cal-performances-ucb-students': {
    name: 'Cal Performances UC Berkeley Student Tickets',
    description:
      'Cal Performances gives current UC Berkeley students 50% off any seat at every event, plus $10 Golden Bear Circle seats and a $15-per-ticket Flex Pass.',
    what_they_offer:
      '- 50% off one single ticket per event, any seat, with no order fee\n- $10 Golden Bear Circle premium seats for more than 40 performances each season, up to two per performance\n- Student Flex Pass: 4, 6, or 8 performances at $15 per ticket',
    how_to_get_it:
      '1. Buy online after signing in through CalNet, or at the Zellerbach Hall Ticket Office with your student ID\n2. For Golden Bear Circle, join the Email Club and mark yourself as a UC Berkeley student to get on-sale alerts\n3. Bring your UC Berkeley ID to the door',
    timeframe: 'Performance season',
    link_text: 'Learn More',
  },
  'cal-performances-discounts': {
    name: 'Cal Performances Senior, Student, and Rush Discounts',
    description:
      'Cal Performances takes $5 off single tickets for seniors 65 and older, high school and college students, and children, and sells rush tickets from $15 at select performances.',
    what_they_offer:
      '- $5 off single tickets for seniors 65 and older\n- $5 off single tickets for high school and college students and children\n- Rush tickets at select performances, as low as $15 for UC Berkeley students, $20 for seniors, and $25 for everyone else, cash only',
    how_to_get_it:
      '1. Ask for the senior or student discount when buying online or at the Ticket Office, and bring ID to the door\n2. For rush, call 510-642-9988 and use the rush hotline, which announces rush three hours before the show\n3. Buy rush tickets with cash at the venue box office starting one hour before the performance',
    timeframe: 'Performance season',
    link_text: 'See Discounts',
  },
  'oakland-symphony-student-child-tickets': {
    name: "Oakland Symphony Student and Children's Tickets",
    description:
      'Oakland Symphony sells $15 tickets to students 15 and older and gives children 5 to 14 a free ticket with each adult ticket.',
    what_they_offer:
      '- $15 tickets for students 15 and older and college students with a valid ID\n- A free ticket for a child 5 to 14 with each adult ticket of any price\n- Both offers are sold by phone only',
    how_to_get_it:
      "1. Call the Box Office at 510-444-0802, Monday through Friday, 10 a.m. to 4 p.m.\n2. Ask for student or children's tickets",
    timeframe: 'Concert season',
    link_text: 'Learn More',
  },
  'oakland-symphony-hall-pass': {
    name: 'Oakland Symphony Hall Pass',
    description:
      "Oakland Symphony's Hall Pass program gives free concert tickets to community organizations that serve low-income residents and historically marginalized groups.",
    what_they_offer:
      '- Free concert tickets, sent to organizations as access codes\n- Organizations can also plan a group concert night',
    how_to_get_it:
      '1. An organization requests access codes through the Hall Pass page\n2. The organization shares the codes with the people it serves',
    timeframe: 'Concert season',
    link_text: 'Request Tickets',
  },
  'theatreworks-military-discount': {
    name: 'TheatreWorks Silicon Valley Military Discount',
    description:
      'TheatreWorks Silicon Valley takes 25% off regular single ticket prices for military personnel and their immediate families.',
    what_they_offer:
      '- 25% off regular single ticket prices\n- Open to military personnel and their immediate families\n- Tickets are held at the Will Call window',
    how_to_get_it:
      '1. Call 1-877-662-8978\n2. Tell the box office you are military personnel or family',
    timeframe: 'Theater season',
    link_text: 'Learn More',
  },
  'symphony-san-jose-soundcheck': {
    name: 'Symphony San Jose SoundCheck Pass',
    description:
      'Symphony San Jose sells a $25 SoundCheck Pass to people 5 to 25 that covers eight Saturday night concerts.',
    what_they_offer:
      '- A $25 pass for eight Saturday night concerts for anyone 5 to 25\n- Each pass holder can bring one companion of any age for $25 per concert\n- Excludes Nutcracker, Star Wars, Sleeping Beauty, and My Very First Ballet performances',
    how_to_get_it:
      '1. Buy online, by phone at 408-286-2600 option 1, or in person at 325 S. 1st Street, San Jose\n2. Bring ID and your receipt to the California Theatre ticket window to collect each concert ticket',
    timeframe: 'Concert season',
    link_text: 'Get a Pass',
  },
  'symphony-san-jose-family-offer': {
    name: 'Symphony San Jose Half-Price Youth Tickets',
    description:
      'Symphony San Jose sells half-price single tickets for guests 17 and under who come with an adult.',
    what_they_offer:
      '- Half-price single tickets for guests 17 and under who attend with an adult\n- Not available in Price Zone 1 or at Nutcracker performances',
    how_to_get_it:
      '1. Call the Ticket Office at 408-286-2600\n2. Ask for the Family-Friendly Offer',
    timeframe: 'Concert season',
    link_text: 'Learn More',
  },
  'opera-san-jose-student-tickets': {
    name: 'Opera San José Student Tickets',
    description:
      'Opera San José sells $10 student tickets 90 minutes before each performance when seats are available.',
    what_they_offer:
      '- $10 student tickets\n- Sold 90 minutes before the performance, depending on available seats',
    how_to_get_it:
      '1. Go to the box office 90 minutes before the performance\n2. Ask for a student ticket',
    timeframe: 'Opera season',
    link_text: 'Learn More',
  },
  'aurora-theatre-pay-what-you-can-rush': {
    name: 'Aurora Theatre Pay-What-You-Can and Rush Tickets',
    description:
      'Aurora Theatre Company in Berkeley sells pay-what-you-can tickets for previews and the first weekend after opening, and $20 rush tickets for other performances.',
    what_they_offer:
      '- Pay what you can at all previews and the Friday and Saturday after opening night\n- $20 rush tickets\n- Both are subject to availability',
    how_to_get_it:
      '1. Go to the box office starting one hour before curtain\n2. Ask for a pay-what-you-can or rush ticket',
    timeframe: 'Theater season',
    link_text: 'See Discounts',
  },
  'aurora-theatre-student-under-35': {
    name: 'Aurora Theatre Student and 35 and Under Tickets',
    description:
      'Aurora Theatre Company sells $15 tickets to college students, $10 tickets to high school students, and half-price tickets to anyone 35 and under.',
    what_they_offer:
      '- $15 tickets for full-time college students with code STUDENT\n- $10 tickets for high school students with code HSSTUDENT\n- Half-price single tickets or subscriptions for anyone 35 and under with code 35UNDER\n- Discounts cannot be combined',
    how_to_get_it:
      '1. Enter the code when buying online\n2. Show your ID at the door\n3. For a subscription, send a copy of your ID with the order form or to boxoffice@auroratheatre.org',
    timeframe: 'Theater season',
    link_text: 'See Discounts',
  },
  'aurora-theatre-military-teacher': {
    name: 'Aurora Theatre Military and Teacher Discounts',
    description:
      'Aurora Theatre Company takes 20% off regular tickets for active and retired U.S. military and 20% off subscriptions for full-time teachers.',
    what_they_offer:
      '- 20% off regular-price tickets for active and retired U.S. military personnel, two tickets per military ID, with code BLUESTAR\n- 20% off subscriptions for current full-time teachers at accredited institutions',
    how_to_get_it:
      '1. Military: use code BLUESTAR online, by phone, or in person\n2. Teachers: send a copy of your teacher ID with the subscription order form or to boxoffice@auroratheatre.org',
    timeframe: 'Theater season',
    link_text: 'See Discounts',
  },
  'shotgun-players-discounts': {
    name: 'Shotgun Players Pay-What-You-Can and Community Tickets',
    description:
      'Shotgun Players at the Ashby Stage in Berkeley offers pay-what-you-can previews, $25 community tickets, $15 tickets for anyone 25 and under, and free tickets for trans people of color and volunteer ushers.',
    what_they_offer:
      "- Pay what you can at every preview\n- $25 Community Ticket for anyone who finds the regular price a barrier, two per order\n- $15 tickets for anyone 25 and under with code MADTIX, 10 per performance\n- A free ticket for anyone who identifies as a trans person of color, with code TPOC4FREE\n- A free ticket for volunteers who usher that night's show",
    how_to_get_it:
      '1. Buy online and enter the code or select the Community Ticket\n2. Bring ID for the 25 and under ticket\n3. To usher, email the box office to sign up',
    timeframe: 'Theater season',
    link_text: 'See Ticket Options',
  },
  'stern-grove-festival': {
    name: 'Stern Grove Festival Free Concerts',
    description:
      'The Stern Grove Festival holds free summer concerts in Sigmund Stern Grove, with tickets given out by online lottery.',
    what_they_offer:
      '- Free admission to summer concerts\n- Each concert has its own online ticket lottery\n- Tickets can be transferred by forwarding the PDF with its QR code',
    how_to_get_it:
      '1. Enter the online lottery for each concert you want to attend\n2. Bring your ticket; everyone 3 and older needs one\n3. If you do not win, try the Community Box Offices the week before the concert',
    timeframe: 'Summer',
    link_text: 'Learn More',
  },
  'stern-grove-community-box-offices': {
    name: 'Stern Grove Festival Community Box Offices',
    description:
      'The Stern Grove Festival gives out 1,500 free tickets per concert in person at Community Box Offices around San Francisco for people who did not win the online lottery.',
    what_they_offer:
      '- 1,500 free tickets per concert, given out in person\n- Up to two tickets per person per concert, first come, first served',
    how_to_get_it:
      '1. Check the Community Box Offices page for locations and dates\n2. Go to a location on its distribution day, the week before the concert',
    timeframe: 'Summer',
    link_text: 'Find a Box Office',
  },
  'ybca-free-reduced-admission': {
    name: 'YBCA Free and Reduced Gallery Admission',
    description:
      'Yerba Buena Center for the Arts opens its galleries free to everyone on Wednesdays and free every day to Medi-Cal and EBT card holders, youth, military, and caregivers.',
    what_they_offer:
      '- Free gallery admission for everyone every Wednesday, 11 a.m. to 8 p.m.\n- Free admission for Medi-Cal and EBT card holders\n- Free admission for youth 17 and under, military personnel, and one caregiver with a visitor who has accessibility needs\n- $5 admission for students and seniors; general admission is $10\n- Films, performances, and events are ticketed separately',
    how_to_get_it:
      '1. Visit the galleries on a Wednesday for free admission\n2. On other days, show your benefits card or ID at the ticketing desk',
    timeframe: 'Ongoing',
    link_text: 'Plan Visit',
  },
  'sf-playhouse-rush': {
    name: 'SF Playhouse Rush Tickets',
    description:
      'San Francisco Playhouse sells $20 cash rush tickets at the box office before every performance.',
    what_they_offer:
      '- $20 rush tickets for all performances\n- Cash only, subject to availability\n- The box office chooses the seats',
    how_to_get_it:
      '1. Go to the box office starting 30 minutes before the performance\n2. Say RUSH and pay in cash',
    timeframe: 'Theater season',
    link_text: 'Learn More',
  },
  'sf-playhouse-rising-star': {
    name: 'SF Playhouse Rising Star Program',
    description:
      'San Francisco Playhouse gives free tickets to four shows each season to high school groups from participating Bay Area schools, with lesson plans and a cast talkback.',
    what_they_offer:
      '- Free tickets to four current-season shows for high school students\n- Lesson plans and a talkback with the cast\n- Schools send groups of 10 to 50 students; space is limited',
    how_to_get_it:
      '1. A teacher or school applies through the form on the Rising Star page\n2. Or email risingstars@sfplayhouse.org',
    timeframe: 'School year',
    link_text: 'Apply',
  },
  'philharmonia-baroque-under-30': {
    name: 'Philharmonia Baroque $20 Tickets for Under 30',
    description:
      'Philharmonia Baroque Orchestra and Chorale sells $20 tickets to its main concert series to students and anyone under 30 at its San Francisco and Berkeley performances.',
    what_they_offer:
      '- $20 tickets to the main concert series for students and anyone under 30\n- San Francisco and Berkeley performances only\n- Cannot be combined with other discounts',
    how_to_get_it:
      "1. Choose a San Francisco or Berkeley concert\n2. Select Young Person's Pricing on the seat map when buying",
    timeframe: 'Concert season',
    link_text: 'Learn More',
  },
  '7-eleven-gold-pass': {
    name: '7-Eleven Gold Pass',
    description:
      "7-Eleven is one of the world's largest convenience store chains. Their Gold Pass membership offers free drinks, fuel savings, $0 delivery fees, and member-only deals, with up to 40% off for students, EBT card holders, and other verified community members.",
    what_they_offer:
      '- Gold Pass regularly $9.95/month or $95/year\n- Up to 40% off ($5.95/month or $55/year) for students, EBT card holders, and other ID.me-verified community members (such as military and veterans)\n- 7 free drinks per month (coffee, Big Gulp, or Slurpee; 1 per day)\n- Extra 5¢/gallon off fuel at participating locations\n- $0 delivery fee on 7NOW orders and 10% back in 7-Eleven Cash\n- 30-day free trial',
    how_to_get_it:
      "1. Download the 7-Eleven or 7NOW app on your smartphone\n2. Create an account or sign in\n3. Open the Gold Pass hub or 'Community Discounts' in your profile\n4. Verify your eligibility with ID.me (students, EBT card holders, military, and other communities)\n5. Start your discounted membership",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'amazon-prime-access': {
    name: 'Amazon Prime Access',
    description:
      "Amazon is the world's largest online retailer. Prime Access offers a discounted Prime membership for those receiving government assistance, providing free shipping, streaming, and more.",
    what_they_offer:
      '- Discounted Prime membership at $6.99/month (regularly $14.99/month)\n- Free two-day shipping on millions of items\n- Prime Video streaming (movies, TV shows)\n- Amazon Music, Prime Reading, Grubhub+, and more\n- 30-day free trial for new customers',
    how_to_get_it:
      '1. Visit amazon.com/primeaccess\n2. Verify eligibility with an EBT card or proof of a qualifying program (SNAP, Medicaid, SSI, TANF, National School Lunch Program, and others)\n3. Or verify household income\n4. Complete enrollment and start your membership\n5. Re-verify eligibility when Amazon asks',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'att-access': {
    name: 'AT&T Access',
    description:
      'AT&T is one of the largest telecommunications companies in the United States. Access from AT&T provides low-cost home internet service to eligible low-income households.',
    what_they_offer:
      "- Low-cost home internet on AT&T Fiber or AT&T Internet Air\n- Monthly price and speed depend on what's available at your address\n- Eligible customers with AT&T Fiber or Internet Air may get $10/month off an eligible unlimited AT&T wireless plan\n- Existing AT&T internet customers can switch to the lower price once approved",
    how_to_get_it:
      '1. Enter your address at att.com/internet/access to see options and pricing\n2. Qualify through a government program (such as SNAP, SSI, TANF, LIHEAP, federal public housing, or school lunch programs) or household income at or below 200% of the federal poverty guideline\n3. Apply online and upload proof of eligibility\n4. Once approved, order service or call 855-220-5211 to apply the price to existing service',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'california-lifeline': {
    name: 'California LifeLine Program',
    description:
      'California LifeLine is a state program that provides discounted home phone and cell phone services to eligible low-income households, ensuring everyone has access to basic communication services.',
    what_they_offer:
      '- Discounts on home phone service\n- Discounts on cell phone service\n- Choice of approved participating phone companies\n- One discount per household (exceptions for teletypewriter users and Deaf and Disabled Telecommunications Program participants)',
    how_to_get_it:
      "1. Check eligibility (participate in a qualifying program such as Medi-Cal, CalFresh, or SSI, or have household income at or below $24,600 a year for one person, $33,300 for two, $42,100 for three, or $50,800 for four from June 2026 to May 2027)\n2. Use 'Provider Search' at californialifeline.com to find an approved phone company\n3. Call the phone company and ask for the California LifeLine discount to start your application\n4. Complete the application and renewal forms sent by the California LifeLine Administrator\n5. For general program questions, call 866-272-0349 (Mon-Fri 7am-7pm)",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  good360: {
    name: 'Good360',
    description:
      'Good360 is a nonprofit organization that partners with major retailers and manufacturers to distribute donated goods, such as excess inventory and returns, to approved nonprofits and schools.',
    what_they_offer:
      '- Donated products from top brands (excess inventory and returns, often in excellent condition)\n- Items like hygiene kits, school supplies, apparel, furniture, and toys\n- Online marketplace for approved members\n- Small shipping or administrative fee per order; no hidden costs\n- Availability varies based on donor shipments',
    how_to_get_it:
      '1. Complete the online nonprofit membership application at good360.org\n2. Eligible: 501(c)(3) public charities, faith-based organizations, and schools with an NCES ID (private foundations, government agencies, and for-profit schools are not eligible)\n3. Get approved, usually within a few business days\n4. Browse donated products in the online marketplace\n5. Place orders and pay the admin/shipping fee',
    timeframe: 'Ongoing',
    link_text: 'Become a Member',
  },
  'goodstack-nonprofit-discounts': {
    name: 'Goodstack Nonprofit Discounts',
    description:
      'Goodstack (formerly Percent) is a free platform that verifies nonprofits and helps them access discounted software from major companies like Zoom, Docusign, Adobe, Asana, and OpenAI.',
    what_they_offer:
      '- Up to 50% off select Zoom products\n- 30-50% off select Docusign products\n- 50% off Asana Starter and Advanced plans\n- Discounts on ChatGPT plans through OpenAI for Nonprofits\n- Adobe Acrobat Pro for Nonprofits\n- Nonprofit profile to receive funding from Goodstack corporate partners',
    how_to_get_it:
      '1. Visit goodstack.org and sign up (free)\n2. Verify your nonprofit status (501c3 or equivalent)\n3. Create an organizational account\n4. Browse available software discounts\n5. Claim discounts directly through the platform',
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'instacart-ebt': {
    name: 'Instacart for EBT/SNAP',
    description:
      'Instacart is a grocery delivery and pickup service. They offer special discounts for EBT/SNAP recipients, making grocery delivery more accessible and affordable.',
    what_they_offer:
      '- 50% off Instacart+ membership for one year\n- Skip delivery and pickup fees at participating stores\n- New customers get $0 delivery on first 3 orders\n- Use EBT/SNAP benefits for eligible food items',
    how_to_get_it:
      '1. Download the Instacart app or visit instacart.com\n2. Create an account\n3. Add your EBT card to your payment methods\n4. Apply for the discounted Instacart+ membership\n5. Start shopping with reduced fees',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'internet-essentials': {
    name: 'Internet Essentials by Xfinity',
    description:
      "Internet Essentials is Comcast/Xfinity's low-cost internet program designed to help connect low-income families to affordable high-speed internet at home.",
    what_they_offer:
      '- Internet Essentials at $14.95/month for up to 75 Mbps\n- Internet Essentials Plus at $29.95/month for up to 100 Mbps\n- WiFi modem included at no extra cost\n- No credit check or term contract\n- Option to buy a Dell laptop or Chromebook for $149.99 plus tax\n- Free internet training resources',
    how_to_get_it:
      '1. Check if Xfinity service is available in your area\n2. Qualify through SNAP, Medicaid, the National School Lunch Program, housing assistance, or other programs, or with household income at or below 200% of the federal poverty level (no Xfinity Internet service in the last 90 days and no Comcast debt less than one year old)\n3. Apply online at internetessentials.com or by phone\n4. Receive equipment and self-install or schedule technician',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'kanopy-students': {
    name: 'Kanopy for Students',
    description:
      'Kanopy is a video streaming service that partners with libraries and universities to provide free access to thousands of films, documentaries, and educational videos.',
    what_they_offer:
      '- Free streaming of thousands of films and documentaries\n- Criterion Collection, indie films, and world cinema\n- Educational and documentary content\n- Access through participating campus libraries',
    how_to_get_it:
      '1. Check if your college or university participates\n2. Visit kanopy.com/signup/find/university\n3. Search for your school\n4. Sign in with your campus credentials\n5. Start streaming immediately',
    timeframe: 'Ongoing',
    link_text: 'Find Your School',
  },
  'tech-exchange': {
    name: 'Tech Exchange',
    description:
      'Tech Exchange is a Bay Area nonprofit that provides affordable refurbished computers to individuals, schools, nonprofits, and community organizations, along with free digital literacy classes and tech support.',
    what_they_offer:
      '- Low-cost refurbished MacBooks, PC laptops, and desktops at the Oakland TecHub store\n- Extra discount for households receiving qualifying public benefits (bring proof)\n- 1-year warranty on laptops unless otherwise stated (1 year for software and 3 months for hardware)\n- Free computer after completing an 8-hour digital literacy class\n- Online store with 15-50% off devices, delivered to your door\n- Bulk device orders (10-500) for organizations and businesses\n- Device donation drop-off and e-waste solutions',
    how_to_get_it:
      '1. Visit the TecHub at 1716 Telegraph Ave, Oakland (Mon-Fri 10am-5pm)\n2. Bring proof of qualifying benefits for the low-income discount\n3. Or shop the online store at techexchange.org\n4. Sign up for a free digital literacy class to earn a free computer\n5. Organizations: email Tech Exchange for bulk orders',
    timeframe: 'Mon-Fri 10am-5pm',
    link_text: 'Get a Device',
  },
  'techsoup-discount-marketplace': {
    name: 'TechSoup Discount Marketplace',
    description:
      'TechSoup is a nonprofit technology assistance organization that helps nonprofits, charities, and libraries access donated and discounted software, hardware, and cloud services from major tech companies.',
    what_they_offer:
      '- Discounted Microsoft 365 and other Microsoft for Nonprofits products\n- Adobe Creative Cloud for nonprofits\n- Hardware from Dell, Lenovo, and others\n- Cloud services from AWS, Google, and Microsoft\n- Training and learning resources',
    how_to_get_it:
      '1. Register your nonprofit at techsoup.org (basic membership is free)\n2. Complete the validation process to confirm nonprofit status\n3. Some partners validate separately (for Microsoft, register at nonprofit.microsoft.com)\n4. Browse the catalog and request products\n5. Pay the administrative fee listed for each product',
    timeframe: 'Ongoing',
    link_text: 'Explore Discounts',
  },
  't-mobile-project-10million': {
    name: 'T-Mobile Project 10Million',
    description:
      'T-Mobile Project 10Million is an initiative to provide free internet connectivity to underserved K-12 student households across the U.S., helping close the homework gap.',
    what_they_offer:
      '- Free mobile hotspot device (one per household)\n- 200GB high-speed data per year for 5 years\n- No fees, costs, or annual re-certifications\n- Free Web Guard content filtering for safety\n- Optional $10 data pass for additional 10GB when needed',
    how_to_get_it:
      "1. Household must have a K-12 student\n2. Student must be eligible for the National School Lunch Program, SNAP/EBT, Community Eligibility Provision, Medicaid, or FDPIR\n3. Parents apply online at T-Mobile's Project 10Million page (or get help at a T-Mobile store)\n4. Upload proof of enrollment in a qualifying program dated within the past year\n5. Sign the service agreement; the hotspot ships free in about 3-5 business days",
    timeframe: 'Ongoing; limited-time offer subject to change',
    link_text: 'Check Eligibility',
  },
  'walmart-plus-assist': {
    name: 'Walmart+ Assist',
    description:
      "Walmart+ is Walmart's membership program offering free delivery, fuel discounts, and more. Walmart+ Assist provides the full membership at half price for people enrolled in qualifying government assistance programs.",
    what_they_offer:
      '- 50% off Walmart+ membership ($6.47/month or $49/year)\n- Free delivery from your local store\n- Member prices on fuel\n- Choice of Paramount+ or Peacock streaming\n- Same benefits as a regular Walmart+ membership',
    how_to_get_it:
      "1. Visit walmart.com/plus/assist\n2. Confirm you are enrolled in a qualifying program such as SNAP, WIC, Medicaid, SSI, TANF, Tribal TANF, the National School Lunch Program, or LIHEAP\n3. Complete eligibility verification through Walmart's partner, SheerID\n4. Start your discounted membership",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'world-computer-exchange': {
    name: 'World Computer Exchange',
    description:
      'World Computer Exchange is a nonprofit that collects donated computers, refurbishes them, and provides them at low cost to schools, NGOs, nonprofits, and underserved youth, mostly in developing countries.',
    what_they_offer:
      '- Refurbished laptops for schools, NGOs, and nonprofits (roughly $95-$180 per laptop, plus shipping and import costs)\n- Equipment for educational and community use\n- A Palo Alto chapter that accepts computer donations; mail-in donations also accepted\n- Computers refurbished and distributed to those in need',
    how_to_get_it:
      '1. Visit worldcomputerexchange.org/get-computers\n2. Submit an application describing your project and needs\n3. If approved, review the quote, confirm your order, and pay the invoice\n4. Devices are prepared (typically 2-4 weeks), then shipped or picked up\n5. Check that your country allows imports of used computers before applying',
    timeframe: 'Ongoing',
    link_text: 'Get Computers',
  },
  'spectrum-internet-assist': {
    name: 'Spectrum Internet Assist',
    description:
      "Spectrum Internet Assist is Charter Communications' affordable internet program for qualifying low-income households, including seniors receiving SSI and families with students in free lunch programs.",
    what_they_offer:
      '- 50 Mbps internet for $25/month for qualifying households\n- $15/month for households in the National School Lunch Program (NSLP), its Community Eligibility Provision (CEP), or receiving SSI\n- No data caps or contracts\n- Modem included\n- One Unlimited Mobile line included for 1 year\n- Advanced WiFi available for $10/month; upgrade to 100 Mbps (Spectrum Internet 100) for $5 more',
    how_to_get_it:
      "1. Check if Spectrum service is available in your area\n2. Check qualifications on Spectrum's site (participation in a government program may qualify you)\n3. For the $15/month rate, have a household member in NSLP or CEP, or be 65+ and receiving Supplemental Security Income (SSI)\n4. Gather your documentation and apply using the online form",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'menlo-park-library-hotspots': {
    name: 'Menlo Park Library Wi-Fi Hotspots',
    description:
      'The Menlo Park Library offers portable WiFi hotspot devices that adult Menlo Park residents can borrow from the Menlo Park and Belle Haven libraries, providing free internet access at home or on the go.',
    what_they_offer:
      '- Free 7-day checkout of a portable WiFi hotspot\n- Internet access at home or on the go\n- Hotspots are equipment loans and cannot be renewed',
    how_to_get_it:
      '1. Be an adult Menlo Park resident with a library card\n2. Contact or visit the library to check hotspot availability\n3. Check out a hotspot at the library\n4. Return it within 7 days (hotspots cannot be renewed)',
    timeframe: 'Ongoing',
    link_text: 'Check Availability',
  },
  'calvet-troops-to-trucks': {
    name: 'Troops to Trucks (CDL Waiver Program)',
    description:
      "The California Troops to Trucks program allows qualifying service members and veterans with military driving experience to obtain a commercial driver's license (CDL) without taking the knowledge and driving skills tests. This fast-tracks veterans into high-demand trucking careers.",
    what_they_offer:
      '- CDL knowledge and driving (skills) test waiver for qualified service members and recent veterans\n- Exempt from Entry-Level Driver Training (ELDT) requirements\n- Faster path to a Class A or B commercial license\n- Does not apply to the school bus endorsement\n- Leverages existing military driving experience',
    how_to_get_it:
      '1. Be active duty, reserve, or National Guard, or within 12 months of discharge\n2. Have operated a military vehicle equivalent to a commercial motor vehicle, including at least 2 years immediately before discharge (or currently in that role)\n3. Have a qualifying driving record (no disqualifying offenses in the past 2 years)\n4. Complete the Commercial Military Waiver form (DL 965)\n5. Bring the DL 965, identity document, Social Security or Armed Forces ID, and DD 214 (veterans) to a DMV office\n6. Meet all other CA CDL requirements; the knowledge and driving tests are waived',
    timeframe: 'Ongoing; veterans must apply within 12 months of discharge',
    link_text: 'Learn More',
  },
  'ac-transit-stpp': {
    name: 'AC Transit',
    description:
      'AC Transit (Alameda-Contra Costa Transit District) is the third-largest public bus system in California, serving the East Bay including Oakland, Berkeley, and surrounding cities with local and transbay service.',
    what_they_offer:
      '- Student Transit Pass Program (STPP), run by Alameda CTC: free unlimited rides on AC Transit, Union City Transit, or Wheels (local routes serving your school) for eligible middle and high school students\n- Transbay and BART trips are not free; students under 19 get the pass on a Youth Clipper card with 50% off BART and youth discounts elsewhere\n- Valid year-round, including summer, until the student leaves high school',
    how_to_get_it:
      "1. Check eligibility and apply online at alamedactc.org/programs-projects/studentpass\n2. Once approved, a Youth Clipper card with the pass is mailed to your school (4-6 weeks or more); pick it up from your school's site administrator\n3. If you already have a Youth Clipper card, the pass is loaded onto it within 2-4 weeks\n4. Register the card in an online Clipper account so it can be replaced if lost\n5. Questions: ask your school's site administrator or contact Alameda CTC (510-208-7400)",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'bart-discount': {
    name: 'BART',
    description:
      'BART (Bay Area Rapid Transit) is a heavy rail rapid transit system serving the San Francisco Bay Area, connecting San Francisco, Oakland, Berkeley, and surrounding suburbs with 50 stations across 131 miles of track.',
    what_they_offer:
      '- High-Value Discount (HVD): 6.25% savings for adult Clipper cards ($48 of BART value for $45, or $64 for $60)\n- Available only by setting up Autoload on a registered Clipper card or through a transit benefit program\n- Works on all BART stations and routes',
    how_to_get_it:
      '1. Get an adult Clipper card and register it in an online Clipper account\n2. In your Clipper account, select Add Value, then Transit Pass, then BART\n3. Choose the HVD amount and set it up as Autoload\n4. The bonus value is added each time the Autoload reloads',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'bart-muni-a-pass': {
    name: 'BART + Muni',
    description:
      'A joint program between BART and SFMTA offering unlimited transit within San Francisco on both systems with a single monthly pass.',
    what_they_offer:
      '- "A" Fast Pass ($104/month, $108/month starting January 4, 2027): Unlimited Muni rides plus unlimited BART rides within San Francisco\n- Valid on all Muni buses, light rail, cable cars, and historic streetcars\n- Valid on BART between Embarcadero and Balboa Park stations only',
    how_to_get_it:
      '1. Purchase through your Clipper account, the Clipper app, or retail locations\n2. Load the monthly "A" pass onto your Clipper card\n3. Pass is valid for one calendar month\n4. Tap Clipper card when boarding Muni or entering BART',
    timeframe: 'Monthly',
    link_text: 'Buy Pass',
  },
  'bike-share-for-all': {
    name: 'Bike Share for All (Bay Wheels)',
    description:
      "Bay Wheels (operated by Lyft) is the Bay Area's bike share system with thousands of bikes available at stations throughout San Francisco, Oakland, Berkeley, and San Jose. Bike Share for All makes it affordable for low-income residents.",
    what_they_offer:
      '- Reduced-rate membership: $5 for the first year, then $5/month (no annual commitment)\n- Unlimited free 60-minute rides on classic bikes ($0.13/min after that)\n- Free unlocks and e-bike rides at $0.05/min (max $1 per ride)\n- Pay with a prepaid, debit, or credit card; bikes can also be unlocked with a Clipper card',
    how_to_get_it:
      '1. Must be 18 or older\n2. Household must qualify for CalFresh, SFMTA Lifeline Pass, Medi-Cal, or PG&E CARE\n3. Start an application online and submit proof of eligibility\n4. For in-person help, visit Oakland Public Library (Main, 125 14th St) or Berkeley Public Library (Main, 2090 Kittredge St)\n5. Once approved, start riding with the Lyft app or a Clipper card',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'caltrain-youth-fares': {
    name: 'Caltrain Dollar Fares for Youth',
    description:
      'Caltrain is a commuter rail line running 77 miles along the San Francisco Peninsula, connecting San Francisco to San Jose and Gilroy. The Dollar Fares program makes train travel extremely affordable for young riders.',
    what_they_offer:
      '- $1 One-Way fare for youth 18 and under (all zones)\n- $2 Day Pass for unlimited rides in one day\n- $24 Monthly Pass (all zones)\n- No income requirements—available to all youth',
    how_to_get_it:
      '1. Get a free Youth Clipper card (apply online at clippercard.com)\n2. The $1 one-way fare works with all payment methods; buy Day Passes on Caltrain Mobile or at ticket machines\n3. Tap Clipper card or show your ticket when boarding\n4. One child age 4 and under rides free with each paying adult',
    timeframe: 'Ongoing; current youth fares set through July 2027',
    link_text: 'Learn More',
  },
  'city-coach-solano': {
    name: 'City Coach',
    description:
      'City Coach is the local public transit service for the City of Vacaville in Solano County, providing fixed-route bus service throughout the city.',
    what_they_offer:
      '- Free rides for Solano Community College students\n- Valid on Vacaville City Coach fixed routes and on SolanoExpress within Solano County\n- Does not apply to City Coach Direct or paratransit (Special Services)\n- No additional fees or passes required',
    how_to_get_it:
      '1. Must be currently enrolled at Solano Community College\n2. Show your current student ID to the bus driver when boarding\n3. No separate application or pass needed',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'clipper-baypass': {
    name: 'Clipper BayPass',
    description:
      "Clipper BayPass is the Bay Area's first prepaid, all-system transit pass, offering unlimited rides on Bay Area buses, trains, and ferries. It is provided through participating colleges, employers, and affordable housing organizations.",
    what_they_offer:
      '- Unlimited rides on participating Bay Area transit agencies\n- Includes BART, Muni, AC Transit, Caltrain, VTA, and more\n- Single pass covers buses, rail, and ferries\n- Significant savings compared to paying per ride',
    how_to_get_it:
      '1. Check if your college, employer, or housing provider participates\n2. Get your BayPass on a Clipper card through that institution\n3. Organizations can submit an interest form at clipperbaypass.com for a custom price quote\n4. Program eligibility and fees vary by institution',
    timeframe: 'Ongoing (pilot)',
    link_text: 'Learn More',
  },
  'clipper-start': {
    name: 'Clipper START',
    description:
      'Clipper START is a regional program that provides discounted transit fares for low-income adults on participating Bay Area transit systems, helping make public transportation more accessible.',
    what_they_offer:
      '- 50% off single-ride bus, BART, rail, and ferry fares on Bay Area transit agencies that accept Clipper\n- Valid on AC Transit, BART, Caltrain, Golden Gate Transit/Ferry, Muni, SamTrans, and more\n- Discounts automatically applied when using your Clipper START card (can also be added to a mobile wallet)\n- Now a permanent program (no longer a pilot)',
    how_to_get_it:
      '1. Must be a Bay Area resident age 19-64 with household income at or below 200% of the Federal Poverty Level, which is $31,920 a year for one person or $66,000 for four\n2. Apply online at clipperstartcard.com or by mail\n3. Provide proof of income or participation in qualifying benefit programs\n4. Receive your Clipper START card by mail (processing may take up to 30 days)\n5. Load cash value and ride with automatic discounts',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'dmv-reduced-fee-id': {
    name: 'DMV Reduced-Fee ID Card',
    description:
      'The California Department of Motor Vehicles offers reduced-fee identification cards for income-eligible residents, providing an affordable way to obtain government-issued photo ID.',
    what_they_offer:
      '- Reduced-fee state ID card ($11 instead of the regular $40)\n- Reduced fee applies to original, renewal, replacement, and information-change ID applications\n- Valid government-issued photo identification\n- No-fee ID cards are also available for people experiencing homelessness and seniors 62+',
    how_to_get_it:
      '1. Contact your local public assistance agency or the governmental or nonprofit program you receive services from\n2. Ask them to verify your eligibility and complete the Verification for Reduced Fee Identification Card form (DL 937)\n3. Take the completed DL 937 form to a DMV office\n4. Complete the ID card application and pay the reduced fee',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'emergency-ride-home-marin': {
    name: 'Emergency Ride Home',
    description:
      'The Transportation Authority of Marin (through Marin Commutes) reimburses emergency rides home for people who walk, bike, carpool, vanpool, or take transit to work or college in Marin County.',
    what_they_offer:
      '- Reimbursement for emergency rides home by taxi, Uber, Lyft, or similar service\n- Up to $125 per ride (tips not included)\n- Up to 4 trips and $500 per fiscal year (July 1-June 30)\n- Covers illness or crisis, unexpected late work, carpool/vanpool falling through, or bike problems',
    how_to_get_it:
      '1. Must be 18+ and work in Marin County or attend a college in Marin County\n2. Use an alternative commute mode (transit, vanpool, carpool, bike, or walk) on the day of the emergency\n3. When an eligible emergency occurs, take a taxi or rideshare home and keep your receipt\n4. Submit the reimbursement request form with receipts within 30 days of the trip\n5. Reimbursement is mailed as a check, usually within 30 days of approval',
    timeframe: 'Ongoing; available until program funds are exhausted',
    link_text: 'Apply',
  },
  'emery-go-round': {
    name: 'Emery Go-Round',
    description:
      'Emery Go-Round is a free shuttle bus service operated by the Emeryville Transportation Management Association, connecting Emeryville destinations with the MacArthur BART station.',
    what_they_offer:
      '- Fare-free shuttle service open to the public\n- Multiple routes throughout Emeryville\n- Connection to MacArthur BART station\n- Weekday and weekend service (closed on some holidays)\n- Bike racks and wheelchair accessible shuttles',
    how_to_get_it:
      '1. No registration or pass needed\n2. Check the route map and schedule online\n3. Go to any Emery Go-Round stop\n4. Board when shuttle arrives—no fare required',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  '511-emergency-rides-contra-costa': {
    name: '511 Emergency Rides',
    description:
      '511 CCTA (a program of the Contra Costa Transportation Authority) offers free Guaranteed Ride Home "commuter insurance" that reimburses emergency rides home for people who walk, bike, carpool, vanpool, or take transit to work or college.',
    what_they_offer:
      '- Reimbursement for up to 6 emergency rides home per year\n- Rides by Uber, Lyft, taxi, bike rental, or transit\n- Qualifying emergencies include illness or injury (you or immediate family), supervisor-requested late work, carpool/vanpool falling through, bike theft or breakdown, a home emergency, or transit shut down for the day\n- Free to register',
    how_to_get_it:
      "1. Must work or attend college in Contra Costa County and commute by walking, biking, transit, or sharing a ride\n2. Register online with 511 CCTA's Guaranteed Ride Home program before you need it\n3. When an emergency occurs, arrange your own ride home and save the receipt\n4. Log in and submit the reimbursement form within 30 days",
    timeframe: 'Ongoing',
    link_text: 'Register',
  },
  '511-transit-incentives-contra-costa': {
    name: '511 Transit Incentives',
    description:
      "511 CCTA's Try Transit program encourages commuters and college students in Contra Costa County to try public transit instead of driving alone, providing a Clipper card preloaded with $35.",
    what_they_offer:
      '- Free Clipper card preloaded with $35 when you pledge to try transit\n- Separate offers for commuters and college students\n- Some West Contra Costa commuters with a 19-digit Clipper account can get $35 added to their existing account\n- Can be used on any transit agency that accepts Clipper',
    how_to_get_it:
      "1. Commuters: live or work in Contra Costa County, be 18+, and otherwise drive alone to work\n2. Students: attend an eligible Contra Costa college or adult school (such as DVC, Contra Costa College, Los Medanos, Saint Mary's, or CSU East Bay Concord) with at least 9 units, and otherwise drive alone\n3. Apply online and agree to complete a brief survey\n4. Receive your $35 Clipper card by mail\n5. Limit one 511 CCTA incentive per household per July-June funding year",
    timeframe: 'Ongoing; one incentive per household each July-June funding year',
    link_text: 'Claim offer',
  },
  'lime-access': {
    name: 'Lime Access',
    description:
      'Lime is a micromobility company offering electric scooters and bikes for short trips. Lime Access makes these transportation options affordable for low-income riders.',
    what_they_offer:
      '- Discounted Lime scooter and e-bike rides\n- The discount varies by city\n- Cash payment through PayNearMe for riders without a credit card\n- Unlock by text message for riders without a smartphone\n- Available in Bay Area cities where Lime operates',
    how_to_get_it:
      '1. Download the Lime app on your smartphone\n2. Create an account\n3. Apply for Lime Access online at li.me\n4. State your reason for eligibility (such as SNAP, Medicaid, WIC, SSI, PG&E CARE, a reduced transit fare program, or subsidized housing)\n5. For questions, email support@li.me',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'low-cost-auto-insurance': {
    name: 'Low Cost Auto Insurance',
    description:
      "California's Low Cost Automobile Insurance Program (CLCA) is a state-sponsored program providing affordable liability insurance for income-eligible drivers who might otherwise go uninsured.",
    what_they_offer:
      "- State-sponsored low-cost liability insurance\n- Helps meet California's financial responsibility (insurance) laws\n- Premiums vary by county\n- Covers bodily injury and property damage liability",
    how_to_get_it:
      "1. Check income eligibility (250% of Federal Poverty Level or less)\n2. Must have valid California driver's license\n3. Must own a vehicle valued at $25,000 or less\n4. Good driving record required (limited violations allowed)\n5. Check eligibility at mylowcostauto.com or call 1-866-602-8861\n6. Enroll through a certified CLCA agent in your area",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'marin-transit-students': {
    name: 'Marin Transit',
    description:
      'Marin Transit provides local bus service throughout Marin County, connecting communities with schools, shopping, and employment centers. The agency partners with College of Marin to offer free rides for students.',
    what_they_offer:
      '- Free rides for College of Marin students with a COM pass (funded by a student transportation fee)\n- Valid on Marin Transit buses within Marin County\n- Not valid on Golden Gate Transit buses or ferries, or the Muir Woods Shuttle\n- Pass is loaded on a free Clipper card and renewed each semester',
    how_to_get_it:
      "1. Must be currently enrolled at College of Marin (one or more units)\n2. Pick up a free Clipper card with a COM pass at the Cashier's Office, Kentfield campus (415-883-2211 ext. 7806)\n3. Tap your Clipper card each time you board a Marin Transit bus\n4. A new COM pass is added to the same card at the start of each fall and spring semester",
    timeframe:
      'Renewed each semester: Fall pass valid August–January, Spring pass valid January–August',
    link_text: 'Learn More',
  },
  'muni-free': {
    name: 'Muni',
    description:
      "San Francisco Municipal Transportation Agency (SFMTA) operates Muni, the city's public transit system including buses, light rail (Metro), cable cars, and historic streetcars. Multiple free and discounted fare programs are available.",
    what_they_offer:
      '- Free Muni for All Youth (18 and under): Free on all Muni except cable cars, regardless of income or residency\n- Free Muni for Seniors (65+) and People with Disabilities: For San Francisco residents with income at or below 100% of Bay Area Median Income (includes cable cars)\n- Access Pass: Free Muni for people experiencing homelessness\n- Lifeline Pass: $43 monthly pass for low-income adults (moves to Clipper START on January 1, 2027, and costs $45 starting January 4, 2027)\n- Clipper START: 50% off single rides ($1.40, $1.50 starting January 4, 2027) for income-eligible adults 19-64\n- Free Muni (except cable cars) on the day of a Chase Center event with your event ticket',
    how_to_get_it:
      '1. Youth: No application or Clipper card needed; just board (youth 16+ should carry ID)\n2. Seniors/People with Disabilities: Apply online (preferred) or by mail with proof of age or disability and income; requires a Clipper card\n3. Lifeline Pass: Apply for a Clipper START card now; Lifeline passes will be sold through Clipper START starting January 2027\n4. Chase Center: Show your event ticket on the day of the event',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'petaluma-transit-free': {
    name: 'Petaluma Transit',
    description:
      'Petaluma Transit is the local public bus service for the City of Petaluma in Sonoma County, providing fixed-route service throughout the city and connections to regional transit.',
    what_they_offer:
      '- All fixed-route buses are fare-free (since July 1, 2024)\n- Paratransit service is also fare-free\n- No fare required for any rider\n- Service throughout Petaluma, with connections to regional transit',
    how_to_get_it:
      '1. No registration, pass, or payment needed\n2. Check route map and schedule online\n3. Go to any Petaluma Transit stop\n4. Board when bus arrives—completely free',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'clipper-access': {
    name: 'Clipper Access (RTC)',
    description:
      'Clipper Access provides discounted fares for riders under 65 with a qualifying disability on participating Bay Area transit systems. It was called the Regional Transit Connection (RTC) card until December 10, 2025, and existing RTC cards stay valid.',
    what_they_offer:
      '- Reduced fares on most Bay Area transit agencies\n- 62.5% off BART and 50% off other participating agencies\n- New and renewal cards are free\n- Valid on BART, Muni, AC Transit, Caltrain, VTA, SamTrans, and more\n- Discounts automatically applied when using Clipper Access card\n- Works on all Clipper-accepting transit agencies',
    how_to_get_it:
      '1. Get the Clipper Access application at clippercard.com\n2. Provide proof of disability, such as a Medicare card for disability, a DMV disabled placard printout, proof of a qualifying VA disability rating, ADA paratransit eligibility, or a medical certification from a California-licensed professional\n3. Apply in person at a participating transit agency location\n4. Once approved, receive Clipper Access card by mail\n5. Load cash value and ride with automatic discounts',
    timeframe: 'Ongoing',
    link_text: 'Apply for Clipper Access',
  },
  samtrans: {
    name: 'SamTrans Way2Go Pass',
    description:
      "SamTrans is San Mateo County's public transit bus service. In partnership with SamTrans, the San Mateo County Community College District provides free Way2Go unlimited bus passes to its students.",
    what_they_offer:
      '- FREE unlimited SamTrans bus pass\n- Can be linked to your existing Clipper card\n- Distributed first-come, first-served\n- Current passes valid through February 2027',
    how_to_get_it:
      '1. Must be enrolled in at least 1 unit at Cañada College, College of San Mateo, or Skyline College\n2. Complete the Way2Go application online\n3. Watch for a follow-up email with instructions to finish the process\n4. Receive the Way2Go pass on your Clipper card',
    timeframe: 'Current pass valid through February 2027; limited supply',
    link_text: 'Apply',
  },
  'samtrans-youth': {
    name: 'SamTrans',
    description:
      'SamTrans offers a special Summer Youth Pass for young riders, making it easy and affordable for youth to travel throughout San Mateo County during summer months.',
    what_they_offer:
      '- Summer Youth Pass: $40 for unlimited rides from June 1 to August 31\n- Year-round youth options: $27 Local/Express Youth monthly pass, $2 Youth Day Pass\n- Youth Unlimited: free fares for socioeconomically disadvantaged students through the San Mateo County Office of Education\n- Great for summer activities, jobs, and recreation',
    how_to_get_it:
      '1. Must be 18 years old or younger\n2. Apply for a Youth Clipper card (required for youth riders)\n3. Purchase the Summer Youth Pass before or during summer\n4. Pass is valid June 1 through August 31\n5. Bus operators may ask for proof of age',
    timeframe:
      'Seasonal (June 1–August 31 each summer); youth monthly and day passes available year-round',
    link_text: 'Buy Pass',
  },
  'santa-rosa-citybus': {
    name: 'Santa Rosa CityBus',
    description:
      'Santa Rosa CityBus provides local public transit service throughout the City of Santa Rosa in Sonoma County, with multiple routes connecting neighborhoods, schools, shopping, and employment centers.',
    what_they_offer:
      '- Free rides for youth ages 5-18 and children 4 and under\n- Free rides for veterans with qualifying ID\n- Free rides for Santa Rosa Junior College students with valid student ID\n- Free rides for paratransit users with a valid paratransit ID\n- Free rides for City of Santa Rosa and County of Sonoma employees\n- Half fare ($0.75) for seniors 65+, people with disabilities, and Medicare card holders',
    how_to_get_it:
      "1. Youth: Show a school ID or DMV-issued ID (high school age); schools without IDs can provide a special pass\n2. Veterans: Show a VA ID card, Sonoma County Veterans ID card, or California driver's license with veteran designation\n3. SRJC Students: Show current student ID\n4. City/County Employees: Show proof of employment\n5. No separate application needed—just show ID when boarding",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'senior-clipper-card': {
    name: 'Senior Clipper Card',
    description:
      'The Senior Clipper Card provides discounted fares for riders 65 and older on participating Bay Area transit systems.',
    what_they_offer:
      "- Reduced fares and discounted passes on Bay Area transit agencies\n- Discounts vary by agency (for example, 62.5% off BART; reduced single rides and monthly passes on Muni)\n- Valid on BART, Muni, AC Transit, Caltrain, and more\n- Discounts automatically applied; card can also be added to your phone's mobile wallet",
    how_to_get_it:
      '1. Apply online at clippercard.com, or by mail, email, or fax\n2. Provide an accepted proof-of-age document showing you are 65 or older\n3. Or get a card in person at a Clipper Customer Service Center\n4. Receive your Senior Clipper card\n5. Load cash value or passes and ride with automatic senior discounts',
    timeframe: 'Ongoing',
    link_text: 'Visit website',
  },
  'bay-area-park-ride': {
    name: 'Bay Area Park & Ride Lots',
    description:
      'Free parking lots located near major transit hubs and freeway on-ramps throughout the Bay Area, allowing commuters to park and continue their trip via transit, carpool, or vanpool.',
    what_they_offer:
      '- Over 150 free Park & Ride lots across the Bay Area and nearby counties\n- Many lots are close to transit connections; some have bike lockers or racks\n- Convenient for carpool and vanpool meetups\n- Reduces single-occupancy vehicle trips\n- Open to all commuters',
    how_to_get_it:
      '1. Visit 511.org to search Park & Ride lots by county or view them on the interactive map\n2. Check lot details (spaces, bike parking, lighting, transit access)\n3. Drive to lot and park in designated spaces\n4. Continue commute via transit, carpool, or vanpool\n5. Some lots may have time limits or overnight restrictions',
    timeframe: 'Ongoing',
    link_text: 'Find Lots',
  },
  'express-lanes-start': {
    name: 'I-880/I-80 Express Lanes START Program',
    description:
      'Express Lanes START is an MTC/Bay Area Infrastructure Financing Authority trial program that gives income-eligible Bay Area drivers 50% to 75% off tolls on the I-880 Express Lanes in Alameda County and the I-80 Express Lanes in Solano County.',
    what_they_offer:
      '- 50% off when driving alone, 75% off with two people, and free with three or more people\n- Available on I-880 Express Lanes between Oakland and Milpitas\n- Available on I-80 Express Lanes between I-505 and Fairfield (not valid on other Bay Area express lanes)\n- Helps lower-income commuters access faster travel times\n- Works with FasTrak Flex toll tag',
    how_to_get_it:
      '1. Must live in the nine-county Bay Area with gross household income at or below 200% of federal poverty level\n2. Apply online at expresslanesstart.org (mail or fax applications also accepted)\n3. Provide proof of income and residency\n4. Use a FasTrak Flex toll tag if approved\n5. Discount automatically applied when using the covered express lanes',
    timeframe: 'Ongoing (trial program)',
    link_text: 'Apply Now',
  },
  'smc-101-express-lanes-go-card': {
    name: 'San Mateo 101 Express Lanes Go Card',
    description:
      'The San Mateo 101 Express Lanes Go Card Program helps cover transportation costs for income-eligible San Mateo County residents with a $200 prepaid card each year.',
    what_they_offer:
      '- $200 prepaid card, available once a year, for transportation purchases\n- Use it for public transit, express lanes, toll bridges, paratransit, and bike or scooter rentals\n- Accepted by providers such as Clipper, FasTrak, BART, Caltrain, SamTrans, Amtrak, Bay Wheels, and SF Bay Ferry\n- Can be used to add funds to Clipper START, Youth, Senior, or RTC cards, or an Express Lanes START FasTrak account',
    how_to_get_it:
      "1. Must be a San Mateo County resident, age 18 or older\n2. Individual annual income at or below $88,260 (60% of Area Median Income); household size is considered if household income is higher\n3. Visit or call one of the program's community partners to sign up (see the How to Enroll page)\n4. Each eligible household member applies separately\n5. Recipients may reapply one year after their initial application",
    timeframe: 'Ongoing; reapply annually',
    link_text: 'Apply Now',
  },
  'bay-area-casual-carpool': {
    name: 'Bay Area Casual Carpool',
    description:
      'Casual carpooling (also called "slugging") is an informal ridesharing system for commuting to San Francisco. Drivers and passengers meet at designated pickup spots in the East Bay and form carpools of three to use HOV lanes and the discounted Bay Bridge carpool toll.',
    what_they_offer:
      '- Free rides for passengers to San Francisco\n- Discounted Bay Bridge carpool toll for drivers (FasTrak required)\n- HOV lane access for drivers\n- No formal registration required\n- About two dozen pickup locations in the East Bay, Vallejo, and Fairfield',
    how_to_get_it:
      '1. Find a casual carpool pickup location near you on 511.org\n2. Line up at designated spots during commute hours\n3. Drivers pull up and passengers get in (carpools of three)\n4. Ride is free for passengers\n5. Drivers benefit from carpool toll rates and HOV access',
    timeframe: 'Weekday commute hours',
    link_text: 'Find Locations',
  },
  'bay-area-vanpool': {
    name: 'Bay Area Vanpool Program',
    description:
      'The Bay Area Vanpool Program (through 511.org) helps commuters form and join vanpools, where groups of 7-15 people share a van for their daily commute, splitting costs and reducing traffic.',
    what_they_offer:
      '- $600 monthly discount on Commute with Enterprise vanpool rentals\n- Help finding or starting a vanpool\n- "Empty seat" subsidies for owner-operated vanpools\n- Free bridge tolls for larger vanpools (11-15 passengers)\n- Help signing up for discounted parking in San Francisco and Oakland\n- HOV lane access; extra benefits may be available from your county',
    how_to_get_it:
      "1. Visit 511.org's Vanpool page\n2. If you don't own a van, contact Commute with Enterprise to join or start a vanpool\n3. If you own a 7-15 passenger van, learn about starting an owner-operated vanpool\n4. Split monthly costs with vanpool members (usually month-to-month)\n5. Ask your employer about vanpool subsidies or pre-tax commuter benefits",
    timeframe: 'Ongoing',
    link_text: 'Find Vanpool',
  },
  'bay-area-biking-maps': {
    name: 'Bay Area Biking Maps & Trails',
    description:
      '511.org gathers bike trail maps and city and county bikeway maps from across the Bay Area, along with tips on bike safety, bike parking, and taking bikes on transit and bridges.',
    what_they_offer:
      '- Links to regional trail maps (Bay Trail, Ridge Trail, Bay Bridge Trail, Transit to Trails)\n- City and county bike maps for about 30 Bay Area communities\n- Bike safety and riding-in-traffic tips\n- Info on bike parking and bikes on transit, bridges, and tunnels\n- Links to local bicycle coalitions',
    how_to_get_it:
      "1. Visit 511.org's Biking Maps & Trails page\n2. Pick a regional trail map or search for your city or county map\n3. Open the map from the local agency or trail organization",
    timeframe: 'Ongoing',
    link_text: 'View Maps',
  },
  'guaranteed-ride-home': {
    name: 'Guaranteed Ride Home',
    description:
      'County-based programs that provide free or reimbursed emergency rides home for commuters who use alternative transportation (transit, carpool, vanpool, biking, or walking) to get to work.',
    what_they_offer:
      '- Free or reimbursed rides home during emergencies\n- Covers illness, family emergencies, unscheduled overtime\n- Available via taxi, Uber/Lyft, rental car, or transit (varies by county)\n- Number of rides and reimbursement limits vary by county\n- Separate programs in each Bay Area county (based on where you work or attend college)',
    how_to_get_it:
      '1. Must commute using alternative transportation (not driving alone) on the day of the emergency\n2. Find the program for the county where you work on 511.org\n3. Register if your county requires it (free; Alameda, Santa Clara, Solano, and Napa require an account)\n4. When an emergency arises, take a taxi or rideshare home\n5. Submit your receipt for reimbursement through your county program',
    timeframe: 'Ongoing',
    link_text: 'Register Now',
  },
  'commute-rewards': {
    name: 'Bay Area Commute Rewards',
    description:
      'County-level incentive programs that reward Bay Area commuters for using alternatives to driving alone, including transit, carpooling, biking, and walking.',
    what_they_offer:
      '- Links to county carpool and commute incentive programs\n- Incentives such as rewards or prizes for logging green commutes (varies by county)\n- Carpool savings calculator to compare costs and CO2 with driving alone\n- Different programs by county; rules and rewards vary',
    how_to_get_it:
      "1. Visit 511.org's Carpool Savings & Commute Programs page\n2. Choose the county where you live or work\n3. Register through your county's program website\n4. Log your alternative commute trips if the program requires it\n5. Earn incentives based on program rules",
    timeframe: 'Ongoing',
    link_text: 'Find Program',
  },
  'safe-routes-to-school': {
    name: 'Bay Area Safe Routes to School',
    description:
      'Regional initiative helping students travel safely to and from school through walking, biking, and transit, with programs in all nine Bay Area counties.',
    what_they_offer:
      '- Engineering improvements to school routes\n- Crossing guard programs\n- Free or subsidized transit passes (varies by county)\n- Walking and biking safety education\n- Incentive programs and contests\n- Community education campaigns',
    how_to_get_it:
      "1. Contact your county's Safe Routes to School program\n2. Programs available through participating schools\n3. Some counties offer free transit passes for youth\n4. Schools can request safety assessments\n5. Visit sparetheairyouth.org for county contacts",
    timeframe: 'School year',
    link_text: 'Find Program',
  },
  'bay-area-cycling-organizations': {
    name: 'Bay Area Bicycle Coalitions',
    description:
      'Regional bicycle advocacy organizations providing resources, community support, and advocacy for cyclists throughout the Bay Area.',
    what_they_offer:
      '- Bicycle route information and maps\n- Riding clubs and group rides\n- Bike repair resources and workshops\n- Safety education and classes\n- Advocacy for bike infrastructure\n- Community events and programs',
    how_to_get_it:
      "1. Visit 511.org's Bicycle Coalitions page\n2. Find your local coalition (East Bay, Marin, Napa, San Francisco, Silicon Valley, or Sonoma)\n3. Join as a member or sign up for updates\n4. Access resources, maps, and community\n5. Participate in group rides and events",
    timeframe: 'Ongoing',
    link_text: 'Find Coalition',
  },
  'bikelink-bike-lockers': {
    name: 'BikeLink Bike Lockers',
    description:
      'BikeLink operates secure electronic bike lockers at BART stations and transit hubs throughout the Bay Area. These on-demand lockers are available 24/7 and rent for just 5 cents per hour.',
    what_they_offer:
      '- Secure electronic bike lockers at BART, Caltrain, and other transit hubs\n- Available 24/7, first-come, first-served\n- Low cost: typically 5¢/hour\n- Works with the BikeLink app ($5 to start), a BikeLink card ($20 with $20 of credit), or a linked Clipper card at some locations\n- Weather-protected storage',
    how_to_get_it:
      '1. Download the BikeLink app and load value (or buy a BikeLink card online or from a vendor)\n2. Check the BikeLink map to see which access methods each location accepts\n3. Find an available locker\n4. Use the app or card to open the locker and start your rental\n5. Use the same app or card to unlock when returning; unused value is refunded',
    timeframe: 'Ongoing',
    link_text: 'Find Lockers',
  },
  'bikeep-smart-racks': {
    name: 'Bikeep Free Bike Parking at BART',
    description:
      'Bikeep high-security smart bike racks at seven BART stations provide free secure bike parking. The racks use electronic locking arms with alarms and security monitoring for much better theft protection than a U-lock alone.',
    what_they_offer:
      '- Free secure bike parking at 16th St Mission, 24th St Mission, 12th St Oakland, MacArthur, Concord, Pleasant Hill, and Union City BART\n- Smart locking arm secures frame and one wheel\n- 24-hour maximum continuous parking\n- Industrial-grade security with alarm system\n- Works with a registered physical Clipper card (not the Clipper mobile app)',
    how_to_get_it:
      '1. Register online with BikeHub (takes about 30 seconds)\n2. Link your physical Clipper card to your account\n3. Find an available Bikeep rack at the station\n4. Tap your Clipper card to lock your bike; use a personal lock for your other wheel\n5. Tap again to unlock when returning',
    timeframe: 'Ongoing',
    link_text: 'Register',
  },
  caltrain: {
    name: 'Caltrain',
    description:
      'Caltrain is a commuter rail line serving the San Francisco Peninsula and Santa Clara Valley, running from San Francisco to Gilroy. Stations offer bike parking, car parking, and transit connections.',
    what_they_offer:
      '- Commuter rail service from SF to Gilroy\n- BikeLink e-lockers at 22 stations (5¢/hour; 2¢/hour nights and weekends)\n- Parking at most stations ($5.50/day; $82.50/month permit for Monthly Pass or GoPass holders)\n- Free parking at stations south of San Jose Diridon; fee waived for disabled placards/plates\n- Accessible stations with elevators at select locations\n- Restrooms at SF and San Jose Diridon, plus pilot restrooms at Redwood City, Palo Alto, and Sunnyvale',
    how_to_get_it:
      "1. Plan your trip at caltrain.com\n2. Buy tickets at station vending machines or use Clipper card\n3. BikeLink e-lockers: Download the BikeLink app; first-time users get 100 free hours at Caltrain eLockers\n4. Parking: Pay at ticket machine or via ParkMobile app\n5. Bikes are allowed on board; check Caltrain's Bikes on the Train rules",
    timeframe: 'Ongoing',
    link_text: 'View Stations',
  },
  'bay-area-ada-paratransit': {
    name: 'Bay Area ADA Paratransit',
    description:
      'ADA Paratransit is a shared-ride, door-to-door transportation service for people who cannot use regular public transit due to a disability. Bay Area transit agencies provide coordinated paratransit service with regional certification—eligibility with one operator grants access to all Bay Area paratransit programs.',
    what_they_offer:
      '- Door-to-door or curb-to-curb pickup and drop-off service\n- Shared rides via small buses, vans, taxis, or sedans (usually reserved at least one day ahead)\n- Service available in the same areas and during the same hours as regular fixed-route transit\n- Regional certification accepted by all Bay Area operators\n- Personal care attendants ride free',
    how_to_get_it:
      '1. Contact your local transit agency to request an application (dial 511 for a free transfer)\n2. Complete the ADA paratransit eligibility application\n3. You may need a phone interview or in-person assessment; decisions are due within 21 days\n4. Once certified, you can use paratransit across the Bay Area\n5. Call 511 and say "paratransit" then your city name for local info',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'ac-transit-paratransit': {
    name: 'AC Transit: East Bay Paratransit',
    description:
      'East Bay Paratransit, run jointly by AC Transit and BART, is a shared-ride, door-to-door service for people who are unable to use AC Transit or BART due to a disability. It serves areas within 3/4 mile of an operating AC Transit bus route or BART station, mainly in Alameda and western Contra Costa counties.',
    what_they_offer:
      '- Door-to-door shared ride service\n- Service area covers AC Transit and BART service areas, during their operating hours\n- Reservations taken 1-7 days in advance (no same-day trips)\n- Fares from $4 to $7 within the East Bay; $6 to $10 to or from San Francisco\n- Free rides for personal care attendants\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Call 510-287-5000 or visit actransit.org/paratransit for an application\n2. Complete the written application\n3. An in-person interview is part of the eligibility process\n4. Once certified, call 510-287-5000 (8 am-5 pm daily) by 5 pm the day before to book rides',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'samtrans-paratransit': {
    name: 'SamTrans: Redi-Wheels Paratransit',
    description:
      'SamTrans provides ADA paratransit through Redi-Wheels (bayside) and RediCoast (coastside) for people in San Mateo County who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Door-to-door shared ride service\n- Redi-Wheels on the bayside and RediCoast on the coastside of San Mateo County\n- Trips must be booked at least one day in advance\n- Same-day trips offered based on availability (weekdays 9:30 am-6 pm)\n- Reduced Lifeline fare for San Mateo County residents on SSI, General Assistance, or Medi-Cal\n- Wheelchair accessible vehicles\n- Personal care attendants ride free',
    how_to_get_it:
      '1. Call 650-366-4856 or visit samtrans.com to get the paratransit application\n2. Complete and submit the ADA paratransit application\n3. An eligibility assessment may be required\n4. Once certified, book rides using the reservation number on your paratransit ID card',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sfmta-paratransit': {
    name: 'SFMTA: SF Paratransit',
    description:
      "SF Paratransit is SFMTA's van and taxi program for people who are unable to independently use Muni because of a disability or disabling health condition. Services include SF Access van rides, the Paratransit Taxi program, and Group Van service.",
    what_they_offer:
      '- SF Access van service (shared-ride, door-to-door) anywhere in San Francisco, including Treasure Island\n- Paratransit Taxi and Ramp Taxi program with a taxi debit card\n- Group Van service to community-based programs\n- Shop-a-Round shuttle for grocery shopping\n- Personal care attendants ride free',
    how_to_get_it:
      '1. Complete the SF Paratransit eligibility application (call 415-351-7000, weekdays 9 am-4:45 pm)\n2. Applications available online or by phone\n3. Functional assessment may be required\n4. Choose service options based on your needs\n5. Book SF Access rides by calling 415-285-6945, option 2',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'vta-paratransit': {
    name: 'VTA: ACCESS Paratransit',
    description:
      'VTA ACCESS is an ADA paratransit service providing shared-ride transportation in Santa Clara County for people who cannot use regular VTA buses or light rail due to a disability.',
    what_they_offer:
      "- Shared ride service within VTA's bus and light rail service area and hours\n- Reservations accepted 1-3 days in advance\n- Standard trips $4; premium trips (same-day, extended area, open return) $16\n- Wheelchair accessible vehicles\n- Personal care attendants ride free",
    how_to_get_it:
      '1. Complete the VTA ACCESS Eligibility Data Card (online, PDF, or by mail)\n2. Call Eligibility at 408-321-2381 to request a Data Card by mail\n3. Complete a phone interview about your functional abilities\n4. Once certified, book rides by calling 408-321-2380 (8 am-5 pm)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'golden-gate-paratransit': {
    name: 'Golden Gate Transit: Paratransit',
    description:
      "Golden Gate Transit's regional ADA paratransit service is operated by Marin Access for eligible riders who cannot use Golden Gate Transit's regional bus service due to a disability. It runs between Marin, Contra Costa, and San Francisco counties within 3/4 mile of Golden Gate Transit's regional bus routes.",
    what_they_offer:
      "- Regional paratransit service complementing Golden Gate Transit's regional, non-commute bus routes\n- Covers trips between Marin, San Francisco, and Contra Costa counties\n- Reservations required; fares are charged\n- Wheelchair accessible vehicles",
    how_to_get_it:
      '1. Contact Marin Access Travel Navigators at 415-454-0902\n2. Complete the ADA paratransit application\n3. Assessment may be required\n4. Once certified, call to schedule rides',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'marin-transit-paratransit': {
    name: 'Marin Transit: Paratransit',
    description:
      "Marin Transit provides ADA paratransit service (Marin Access) for people in Marin County who cannot use regular local bus service due to a disability. You don't need to be a Marin resident if you're certified anywhere in the Bay Area.",
    what_they_offer:
      '- Door-to-door shared ride service\n- Local service within Marin County ($4 one-way) and regional trips (200% of Golden Gate fare)\n- Reservations 1-7 days in advance\n- Same-day service pilot for local trips on an as-available basis (premium fare)\n- Wheelchair accessible vehicles\n- Personal care attendants ride free',
    how_to_get_it:
      "1. Call Travel Navigators at 415-454-0902 to start the application\n2. Complete the application and provide a licensed professional's statement\n3. An assessment may be required; decisions within 21 days\n4. Once certified, schedule rides by phone",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'county-connection-paratransit': {
    name: 'County Connection: LINK Paratransit',
    description:
      "LINK is County Connection's ADA paratransit service for Central Contra Costa County residents who cannot use regular bus service due to a disability.",
    what_they_offer:
      "- Door-to-door shared ride service\n- Serves locations within 1.5 miles of a County Connection bus route (or 3/4 mile of BART when buses aren't running)\n- Reservations 1-7 days in advance\n- $5 per person each way\n- Wheelchair accessible vehicles\n- Personal care attendants ride free",
    how_to_get_it:
      '1. Complete the LINK eligibility and registration form\n2. Application at countyconnection.com/paratransit\n3. An assessment may be required\n4. Once registered, book rides by calling 925-938-RIDE (7433)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'fast-paratransit': {
    name: 'FAST: FAST Connect ADA Paratransit',
    description:
      "FAST Connect ADA (formerly DART) is Fairfield and Suisun Transit's ADA paratransit service for people who cannot use FAST local buses due to a disability. It runs within 3/4 mile of FAST local routes in the Fairfield area, during the same days and hours as the buses.",
    what_they_offer:
      '- Origin-to-destination shared ride service (door-to-door on request)\n- Service within the City of Fairfield ADA zone, within 3/4 mile of FAST local routes\n- Trips booked 1-7 days in advance; same-day only if space is available\n- 10-Ride pass for $40; single rides also sold through the Token Transit app\n- Wheelchair accessible vehicles\n- One personal care attendant rides free',
    how_to_get_it:
      "1. Call the Solano County Paratransit Eligibility Center at 707-541-7184 for an assessment\n2. Complete the ADA eligibility assessment\n3. Once certified, call FAST Connect ADA to book (8 am-5 pm, Monday-Saturday); dispatch is 707-422-2877 and FAST's office is 707-434-3800",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'tri-delta-paratransit': {
    name: 'Tri Delta Transit: Paratransit',
    description:
      'Tri Delta Transit provides ADA paratransit service for eastern Contra Costa County residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Door-to-door shared ride service\n- Service in eastern Contra Costa (Antioch, Brentwood, Pittsburg, Oakley)\n- Advance reservations required\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the paratransit eligibility application (questions: Accessible Services, 925-706-4398)\n2. Application at trideltatransit.com\n3. Assessment may be required\n4. Once certified, book rides by calling 925-754-3060',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'westcat-paratransit': {
    name: 'WestCAT: Paratransit',
    description:
      'WestCAT provides ADA paratransit service for western Contra Costa County residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Curb-to-curb shared ride service\n- Service in Pinole, Hercules, Montalvin Manor, Tara Hills, Bayview, Rodeo, Crockett, and Port Costa\n- Advance reservations required\n- One-seat regional rides (no transfers) to County Connection, Tri Delta, and Wheels areas through a pilot program\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the ADA paratransit application\n2. Application and rider guide at westcat.org\n3. Assessment may be required\n4. Once certified, schedule rides by phone',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'union-city-paratransit': {
    name: 'Union City Transit: Paratransit',
    description:
      'Union City Transit provides ADA paratransit service for Union City residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Door-to-door shared ride service\n- ADA service within Union City city limits\n- Paratransit Plus (non-ADA) with limited service to southern Hayward and northern Fremont and Newark\n- Reservations up to 3 days in advance\n- Same fares as Union City Transit; 10-ride ticket book $27.50\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the ADA Paratransit Application (fill out online, then print, sign, and mail)\n2. Request a printed copy by calling 510-675-5373\n3. Assessment may be required\n4. Once certified, book rides by calling 510-476-1500, option 1 (8 am-5 pm daily)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'soltrans-paratransit': {
    name: 'SolTrans: Paratransit',
    description:
      'SolTrans provides ADA paratransit service for Vallejo and Benicia residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Origin-to-destination shared ride service\n- Service in Vallejo and Benicia, during the same days and hours as SolTrans buses\n- Rides prescheduled 1-7 days in advance\n- Wheelchair accessible vehicles',
    how_to_get_it:
      "1. Call the Solano County eligibility center at 707-541-7184 to schedule an eligibility appointment\n2. Complete the eligibility assessment\n3. Once certified, you'll receive an ID card\n4. Schedule rides by phone (SolTrans: 707-648-4666)",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'napa-vine-paratransit': {
    name: 'Vine Transit: Vine Go Paratransit',
    description:
      "VineGo is Napa County's ADA paratransit service for people who cannot use regular Vine bus service due to a disability.",
    what_they_offer:
      '- Curb-to-curb shared ride service\n- Service within 3/4 mile of Vine fixed-route bus service in Napa County\n- Book up to 7 days in advance; same-day requests welcome if space allows\n- Fares from $4 to $8 based on distance; discount passes ($20 for $24 value)\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the VineGo paratransit application (available online in several languages)\n2. Complete a phone eligibility interview (Eligibility Desk: 707-253-4649)\n3. For help with the application, call NVTA at 707-259-8635\n4. Once certified, call 707-252-2600 to schedule rides',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'vacaville-city-coach-paratransit': {
    name: 'City Coach: Paratransit',
    description:
      'Vacaville City Coach provides Origin to Destination ADA paratransit for people who cannot use regular City Coach bus service due to a disability.',
    what_they_offer:
      '- Origin-to-destination shared ride service\n- Service within Vacaville city limits, during the same days and hours as City Coach buses\n- Advance reservations required\n- One-way ADA fare $2; 20-ride punch pass $39\n- Wheelchair accessible vehicles',
    how_to_get_it:
      "1. Call 707-541-7184 (weekdays) to schedule an in-person eligibility assessment\n2. Complete the in-person assessment\n3. You'll get a determination letter within 21 days\n4. Once certified, schedule rides by phone",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'santa-rosa-paratransit': {
    name: 'Santa Rosa CityBus: Paratransit',
    description:
      'Santa Rosa CityBus provides ADA paratransit service for Santa Rosa residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Curb-to-curb shared ride service, seven days a week\n- Service within 3/4 mile of Santa Rosa CityBus routes\n- Unlimited trips can be booked 1-7 days in advance; same-day requests not guaranteed\n- $3 one-way fare\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the paratransit eligibility application\n2. Get the application from Santa Rosa CityBus (srcitybus.org)\n3. Assessment may be required\n4. Once certified, call 707-546-1999 to book (or use the online portal after registering by phone)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sonoma-county-paratransit': {
    name: 'Sonoma County Transit: Paratransit',
    description:
      'Sonoma County Transit provides ADA paratransit service for Sonoma County residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Shared ride service operated by Volunteer Wheels\n- Service within 3/4 mile of Sonoma County Transit fixed routes\n- Reservations from the next day up to 14 days in advance\n- Zone-based fares; local paratransit along several local routes is fare-free\n- Fare-free rides for veterans and college students with ID\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete the ADA Paratransit Service Eligibility Application (download at sctransit.com or call 707-565-7433)\n2. Mail it or email it to sct-paratransit@sonomacounty.gov\n3. Eligibility is decided within 21 days of a complete application\n4. Once certified, book rides with Volunteer Wheels at 707-573-3377 or 800-992-1006',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'petaluma-paratransit': {
    name: 'Petaluma Transit: Paratransit',
    description:
      'Petaluma Transit provides ADA paratransit service for Petaluma residents who cannot use regular bus service due to a disability.',
    what_they_offer:
      '- Shared ride service within Petaluma\n- Fare-free (Petaluma Transit has not charged fares since July 2024)\n- Reservations 1-7 days in advance\n- Service runs Monday through Friday only (no weekend service as of August 10, 2026)\n- Book and track rides with the Access by LumaGo app, or by phone\n- Wheelchair accessible vehicles',
    how_to_get_it:
      '1. Complete a Basic or Medical eligibility application\n2. Get the application from Petaluma Transit (707-778-4460)\n3. Assessment may be required\n4. Once certified, book rides by calling 707-778-4460 or using the LumaGo app',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'rio-vista-paratransit': {
    name: 'Rio Vista Delta Breeze: Paratransit',
    description:
      'Rio Vista Delta Breeze gives ADA-certified paratransit riders priority on its Dial-A-Ride service in Rio Vista. Delta Breeze runs weekdays only, with no service on weekends or holidays.',
    what_they_offer:
      '- Priority Dial-A-Ride service for ADA-certified riders\n- Service within Rio Vista (Delta Breeze buses also connect to Isleton, Fairfield, and Suisun City)\n- Advance reservations required\n- Weekdays only, about 5 am-7:30 pm\n- Wheelchair lift-equipped vehicles',
    how_to_get_it:
      '1. Get ADA paratransit certification (riders certified anywhere in the Bay Area qualify)\n2. Call the Solano County Paratransit Eligibility Call Center at 707-541-7184 (weekdays 8 am-5 pm) to schedule an assessment\n3. Complete the in-person eligibility assessment\n4. Once certified, call 707-374-2878 to reserve or cancel a trip',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cid-borrow-battery': {
    name: 'CID Borrow a Backup Battery',
    description:
      'The Center for Independence of Individuals with Disabilities (CID) provides portable backup batteries to individuals who depend on electricity for medical equipment during Public Safety Power Shutoffs (PSPS).',
    what_they_offer:
      "- Loaner portable backup batteries for people who need power for medical reasons\n- Highest priority for people who use life-sustaining electrical equipment\n- Help signing up for PG&E's Medical Baseline program to lower your energy bill\n- Tools to help you make a personal disaster plan\n- Support during a PSPS or other disaster, in partnership with CFILC and Peninsula Clean Energy",
    how_to_get_it:
      '1. Call CID at 650-645-1780 or email info@cidsanmateo.org\n2. Tell them about the medical equipment you need to keep powered\n3. Ask for help enrolling in Medical Baseline and making a disaster plan\n4. Contact CID when a PSPS is announced to arrange a loaner battery',
    timeframe: 'During PSPS events',
    link_text: 'Learn More',
  },
  cleanpowersf: {
    name: 'CleanPowerSF',
    description:
      "CleanPowerSF is San Francisco's community choice energy program, run by the SF Public Utilities Commission, providing renewable electricity to residents and businesses, with bill discounts and payment help for qualifying customers.",
    what_they_offer:
      '- Green service (at least 70% California-certified renewable) with automatic enrollment\n- SuperGreen option for 100% California-certified renewable energy\n- CARE/FERA monthly discounts (up to 35% off) apply to both the PG&E and CleanPowerSF parts of your bill\n- SuperGreen Saver: 100% renewable energy plus a 20% discount for CARE/FERA customers in disadvantaged communities (currently full; waitlist open)\n- Help with overdue bills: Arrearage Management Plan (forgives up to $8,000) and REACH (up to $800; closed for 2026)\n- Medical Baseline, LIHEAP, budget billing, and payment plans',
    how_to_get_it:
      '1. CleanPowerSF enrollment is automatic for SF residents\n2. For a monthly discount, enroll in CARE or FERA at pge.com/carefera or call PG&E at 866-743-2273\n3. If you have CARE/FERA and live in a qualifying area, apply for SuperGreen Saver to join the waitlist\n4. For overdue bills, ask PG&E about AMP (800-743-5000) or Dollar Energy Fund about REACH (800-933-9677)\n5. For LIHEAP, call Peninsula Energy Services at 415-416-6660',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'ebmud-assistance': {
    name: 'EBMUD Customer Assistance Program',
    description:
      'The East Bay Municipal Utility District (EBMUD) Customer Assistance Program (CAP) provides discounts on water and wastewater bills for income-eligible residential customers and eligible homeless shelters in Alameda and Contra Costa counties.',
    what_they_offer:
      '- 50% off the standard bimonthly water service charge\n- 50% off home water use, up to 1,050 gallons per person per month\n- 35% off EBMUD wastewater service and flow charges\n- Discounts for eligible homeless shelters\n- Payment extensions and payment arrangements',
    how_to_get_it:
      '1. Check income limits: $67,900 or less for 1-2 people, $76,400 for 3, $84,850 for 4, $91,650 for 5, $98,450 for 6 (add $6,800 per additional person)\n2. Home must be your primary residence with its own individual water meter\n3. Apply online, or download an application, call 510-287-0468, or pick one up at 375 11th St., Oakland\n4. Submit the application and proof of income by email (cap@ebmud.com), mail, or fax\n5. Reapply every two years to keep the discount (not retroactive)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  liheap: {
    name: 'LIHEAP',
    description:
      'The Low Income Home Energy Assistance Program (LIHEAP) is a federally funded program that helps low-income households pay their energy bills and make energy-efficient home improvements.',
    what_they_offer:
      '- One-time payment toward your heating or cooling bill\n- Emergency help if your utility is about to be shut off\n- Energy efficiency improvements (weatherization)\n- Energy-related home repairs\n- Assistance with heating and cooling costs',
    how_to_get_it:
      '1. Find your local LIHEAP provider with the search tool on the CSD website\n2. Check income eligibility (the 2026 limit is about $3,332 a month for one person or $6,407 for four; CSD has not yet published the 2027 table)\n3. Gather documents: ID, utility bills, income verification\n4. Apply through your local LIHEAP agency\n5. If approved, payment goes directly to your utility company',
    timeframe: 'Year-round while local funding lasts',
    link_text: 'Apply',
  },
  'medical-baseline': {
    name: 'Medical Baseline Allowance',
    description:
      'The Medical Baseline Allowance program provides additional low-cost energy to customers with qualifying medical conditions that require extra electricity or gas, and includes priority notification before power shutoffs.',
    what_they_offer:
      "- Additional baseline energy at lowest tier rates\n- PG&E customers get about 500 extra kWh of electricity and/or 25 extra therms of gas per month (some electric rate plans get a 12% discount instead)\n- Extra advance alerts before Public Safety Power Shutoffs (PSPS)\n- Free to enroll\n- Eligibility for PG&E's free portable battery program",
    how_to_get_it:
      "1. Have a medical practitioner certify your condition or equipment on the utility's application\n2. Qualifying conditions include: life-support equipment, heating/cooling needs for medical conditions, CPAP/BiPAP, oxygen concentrator, motorized wheelchair, multiple sclerosis, and more\n3. Submit the application to your utility provider (PG&E, SCE, SDG&E, etc.)\n4. Recertify as required (PG&E: every 2 years, or self-certify every 4 years for permanent conditions)\n5. Contact your utility immediately if medical equipment is affected by an outage",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'pce-ebike-rebate': {
    name: 'E-Bike Rebate',
    description:
      'WestLight Energy (formerly Peninsula Clean Energy) offers e-bike rebates to help income-qualified San Mateo County and Los Banos residents transition to clean transportation, reducing both costs and carbon emissions.',
    what_they_offer:
      '- Up to $1,000 (or the price of the e-bike, whichever is less) toward a new e-bike\n- Available to CARE or FERA program participants\n- Can combine with other e-bike rebates (apply the other rebate first)\n- One rebate per address\n- Free application help from Senior Coastsiders (650-726-9056) or El Concilio (650-703-3604)',
    how_to_get_it:
      '1. Must be a WestLight Energy customer living in San Mateo County or Los Banos\n2. CARE or FERA must already show on page 1 of your PG&E bill when you apply\n3. The program is temporarily paused while it moves to a new system; fill out the interest form to be emailed when it relaunches, which is expected around March 2027\n4. Once approved, buy your e-bike within 60 days\n5. Have a government-issued photo ID (and proof of address if different)',
    timeframe: 'Temporarily paused; relaunch expected around March 2027',
    link_text: 'Get Notified',
  },
  'pce-heat-pump-rebate': {
    name: 'Heat Pump Heating & Cooling Rebate',
    description:
      'WestLight Energy (formerly Peninsula Clean Energy) offers rebates for San Mateo County and Los Banos homeowners to replace gas furnaces with efficient electric heat pumps that provide both heating and cooling.',
    what_they_offer:
      '- $1,500 rebate for a heat pump replacing a gas heater/furnace\n- Additional $1,000 for CARE/FERA customers ($2,500 total)\n- Additional $1,000 for an electrical panel upgrade\n- Provides both heating and air conditioning\n- Can combine with other federal, state, and local incentives and the 0% loan',
    how_to_get_it:
      '1. Must be a WestLight Energy customer and the legal owner of the property\n2. Hire any contractor (self-installs also qualify) and get the required city permit\n3. Take photos of your old equipment before it is replaced\n4. Complete installation\n5. Submit rebate application with itemized invoice, photos, and permit within 90 days\n6. Receive rebate check after approval',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pce-home-upgrade-services': {
    name: 'Home Upgrade Services',
    description:
      "WestLight Energy's (formerly Peninsula Clean Energy) Full-Service Home Upgrade program offers fixed-price electrification for homeowners, and no-cost upgrades for income-eligible homeowners, converting gas appliances to electric from assessment to installation.",
    what_they_offer:
      '- Free in-home assessment\n- No-cost installation for income-qualified homeowners; fixed, pre-negotiated pricing for everyone else\n- Heat pump water heaters and HVAC systems (project must include one)\n- Induction cooktops, electric washers/dryers, EV charging, insulation and air sealing\n- Electrical upgrades if needed\n- Permits and rebate applications handled for you\n- Pre-vetted contractors',
    how_to_get_it:
      "1. Complete the online application\n2. Must be a WestLight Energy customer who owns and lives in a single-family home (up to a fourplex) with gas appliances\n3. For no-cost upgrades: home under 2,000 sq ft, income at or below 80% AMI (San Mateo County: $117,700 for 1 person, $168,100 for 4), investable assets under $500,000, and no other properties owned; CalFresh, CalWORKs, ESA and similar programs can prove eligibility\n4. Schedule free in-home assessment\n5. Review and approve your Home Upgrade Proposal\n6. WestLight Energy's contractor handles permits and installation",
    timeframe: 'Ongoing',
    link_text: 'Check Eligibility',
  },
  'pce-used-ev-rebate': {
    name: 'Used Electric Vehicle Rebate',
    description:
      'WestLight Energy (formerly Peninsula Clean Energy) helps income-qualified San Mateo County and Los Banos residents afford electric vehicles with a $2,000 instant rebate toward used plug-in hybrids or fully-electric vehicles.',
    what_they_offer:
      '- $2,000 instant rebate at time of purchase\n- Covers used plug-in hybrid and fully-electric vehicles at least 2 model years old\n- Must buy from a WestLight Energy participating dealership (no private-party or online sales)\n- No maximum vehicle price\n- Can combine with PG&E Pre-Owned EV Rebate and Clean Cars for All',
    how_to_get_it:
      '1. Must live in San Mateo County or Los Banos and not have received this rebate before\n2. Qualify by income (e.g., household of 4 at $66,000 or less) or by enrollment in CARE, FERA, CalFresh, WIC, SSI, LIHEAP, Section 8, Clipper START, or similar programs\n3. Buy an eligible used EV at a participating dealership\n4. The dealer applies the rebate and submits paperwork for you\n5. Keep proof of income in case you are selected for an audit',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pce-water-heater-rebate': {
    name: 'Water Heater Rebate',
    description:
      'WestLight Energy (formerly Peninsula Clean Energy) offers substantial rebates for San Mateo County and Los Banos homeowners to replace gas or electric water heaters with efficient heat pump water heaters.',
    what_they_offer:
      '- $3,500 rebate for a heat pump water heater replacing a gas water heater\n- $500 rebate for replacing electric resistance water heater\n- Additional $1,000 for CARE/FERA customers\n- Additional $1,000 for electrical panel upgrade\n- Up to $500 each for smart load management devices\n- Maximum of $4,000 per electric account\n- Can combine with zero-interest loan program and other incentives',
    how_to_get_it:
      '1. Must be a WestLight Energy customer and the legal owner of the property\n2. Hire any contractor (self-installs also qualify) and get the required city permit\n3. Take photos of your old water heater before it is replaced\n4. Complete installation\n5. Submit rebate application with itemized invoice, photos, and permit within 90 days\n6. Optional: Apply for zero-interest loan (before installation, with an approved contractor)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pce-zero-interest-loan': {
    name: 'Zero Interest Loan for Upgrades',
    description:
      'WestLight Energy (formerly Peninsula Clean Energy) offers zero-interest financing to help its customers electrify their homes without upfront costs, with convenient repayment through monthly utility bills.',
    what_they_offer:
      '- Up to $10,000 zero-interest loan\n- No money down, no fees, no credit check\n- Choose a 2 to 5 year repayment term\n- Covers heat pump water heaters\n- Covers heat pump HVAC systems\n- Covers electrical panel upgrades (when part of a heat pump project)\n- Repayment on monthly electric bill',
    how_to_get_it:
      '1. Must be a WestLight Energy residential customer, own the home, and have the PG&E bill in your name\n2. Have no past-due balance on your last three PG&E bills\n3. Get a quote from a WestLight Energy loan-approved contractor\n4. Apply online with the quote (reviewed within five business days) and sign the loan agreement before installation\n5. Complete installation; WestLight Energy pays the contractor\n6. Loan payments added to monthly electric bill',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pge-amp': {
    name: 'Arrearage Management Plan (AMP)',
    description:
      "PG&E's Arrearage Management Plan helps CARE-enrolled customers reduce their past-due utility debt by forgiving up to $8,000 over 12 months when they make consistent on-time payments.",
    what_they_offer:
      '- Up to $8,000 in debt forgiveness\n- Part of your past-due balance forgiven each month you pay on time\n- Full forgiveness after 12 on-time monthly payments\n- You can miss up to two non-consecutive payments and stay enrolled\n- Amounts already forgiven stay forgiven even if you are removed\n- Works alongside CARE or FERA discount',
    how_to_get_it:
      '1. Must be enrolled in PG&E CARE or FERA program\n2. Must owe at least $500 (or $250 for gas-only accounts)\n3. Balance must be more than 90 days past due\n4. Must be a PG&E customer for at least 6 months with at least one on-time payment\n5. Contact PG&E or apply online to enroll\n6. Make on-time monthly payments for 12 months; if you leave the program, wait 12 months to reapply',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pge-automated-response': {
    name: 'Automated Response Technology Program',
    description:
      "PG&E's Automated Response Technology Program rewards customers for enrolling smart home devices that can automatically adjust energy use during peak demand periods, helping stabilize the grid.",
    what_they_offer:
      '- Rewards paid by your enrollment provider (amounts vary by provider)\n- Eligible devices: smart thermostats, EV chargers, heat pump water heaters, battery storage\n- Automatic adjustments during peak times\n- Helps reduce energy costs\n- Supports grid reliability',
    how_to_get_it:
      "1. Must be a PG&E customer\n2. Own a compatible internet-connected smart device\n3. Enroll through a participating provider listed on PG&E's program page (such as SmartFlex Rewards by Uplight or Deco Energy; PG&E enrolls some batteries directly)\n4. Allow device to auto-adjust during demand events\n5. Receive rewards from your provider",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'pge-care': {
    name: 'PG&E CARE & FERA',
    description:
      "PG&E's CARE (California Alternate Rates for Energy) and FERA (Family Electric Rate Assistance) programs provide significant utility bill discounts for income-qualified households.",
    what_they_offer:
      '- CARE: 30% to 35% off electricity and 20% off natural gas\n- FERA: 18% discount on electricity for households with incomes slightly above the CARE limits\n- Gateway to many other programs and rebates\n- Can be combined with Medical Baseline if medically necessary\n- Recertify every 2 years (every 4 years on fixed income); PG&E mails a renewal notice',
    how_to_get_it:
      '1. Check income eligibility (guidelines change each June; current limits valid through May 31, 2027)\n2. CARE: Income at or below 200% federal poverty level, which is $43,280 a year for one or two people, $54,640 for three, or $66,000 for four (June 2026 to May 2027)\n3. FERA: For households of any size with income above the CARE limit, up to $54,100 a year for one or two people, $68,300 for three, or $82,500 for four\n4. Apply online at pge.com/care (English, Spanish, Chinese)\n5. Or mail or email (CAREandFERA@pge.com) a printed application\n6. No documents needed to apply; provide income verification if requested',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cpuc-esa': {
    name: 'CPUC Energy Savings Assistance (ESA) Program',
    description:
      'The Energy Savings Assistance Program provides free home energy upgrades and weatherization services to income-qualified households, helping reduce energy bills and improve comfort.',
    what_they_offer:
      '- Free energy assessment of your home\n- LED lighting upgrades\n- New energy-efficient refrigerator\n- Weatherization (insulation, caulking, weather stripping)\n- HVAC repairs or replacement\n- Heat pump water heater installation\n- Smart power strips\n- All services and equipment at no cost',
    how_to_get_it:
      "1. Check income eligibility (PG&E guidelines valid through May 31, 2027)\n2. Complete PG&E's short online application or call 1-800-933-9555\n3. An energy specialist visits your home to assess needs and verify income\n4. Receive free installation of qualifying upgrades\n5. Renters and homeowners both eligible; home must be at least 5 years old\n6. Proof of income can be waived if you are enrolled in programs like CalFresh, Medi-Cal, or TANF",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'pge-generator-battery-rebate': {
    name: 'Generator & Battery Rebate',
    description:
      'PG&E provides rebates for portable generators and batteries to help customers in high fire-risk areas prepare for power outages during Public Safety Power Shutoffs and other wildfire safety outages.',
    what_they_offer:
      "- Up to $300 rebate on a qualifying portable generator or portable battery\n- Up to $200 extra for CARE or FERA customers\n- For customers in Tier 2 or 3 High Fire-Threat Districts, High Fire Risk Areas, or on EPSS circuits\n- Open to residential and business accounts\n- Generators must be CARB-compliant and on PG&E's qualified product list; batteries must be 290-1,000 Wh",
    how_to_get_it:
      "1. Check if your address qualifies on PG&E's Wildfire Safety Progress Map\n2. Purchase a qualifying new generator or battery (no used, refurbished, rented, or leased items)\n3. Wait until the product is delivered\n4. Apply online within 12 months of purchase, and no later than December 31, 2026\n5. Submit proof of purchase and delivery",
    timeframe: 'Apply by December 31, 2026',
    link_text: 'Apply',
  },
  'sgip-home-battery-sgip': {
    name: 'Home Battery Rebate (SGIP)',
    description:
      'The Self-Generation Incentive Program (SGIP) provides incentives for home battery storage; the Equity Resiliency rebate can cover 80-100% of battery costs for vulnerable households in wildfire and outage-prone areas, and the income-qualified Equity rebate is currently waitlisted.',
    what_they_offer:
      '- Equity Resiliency rebate: covers 80% to 100% of battery installation cost\n- Residential Solar and Storage Equity rebate (income-qualified, up to 100% with federal credits): currently closed; join the waitlist through your contractor\n- Backup power during outages\n- Can pair with solar',
    how_to_get_it:
      '1. Equity Resiliency: live in a Tier 2/3 High Fire-Threat District, or have had more than two PSPS outages or 5+ EPSS outages since 2023\n2. And be on Medical Baseline, meet income standards, or rely on an electric well pump (or be enrolled in ESA or have SASH/DAC-SASH incentives reserved)\n3. Work with an SGIP-approved contractor, who submits the application for you\n4. Enroll in a demand response program (Automated Response Technology or SmartRate)\n5. Solar customers on older net metering may need to switch to the Solar Billing Plan',
    timeframe: 'Equity Resiliency open; Equity rebate waitlisted pending new funding',
    link_text: 'Apply',
  },
  'pge-induction-test-drive': {
    name: 'Induction Cooktop Test Drive',
    description:
      "PG&E's Induction Cooktop Test Drive lets customers try induction cooking at home before making a purchase decision, with a free two-week loaner including everything needed to get started.",
    what_they_offer:
      '- Free two-week induction cooktop loan\n- Portable single-burner induction unit\n- Induction-compatible pan included\n- Instructions and cooking tips\n- Pre-paid return shipping label\n- No cost or obligation to buy',
    how_to_get_it:
      '1. Must be a PG&E customer\n2. Visit the Induction Loaner Library website\n3. Reserve an available induction cooktop\n4. Receive unit by mail\n5. Try it for two weeks\n6. Return using included shipping label',
    timeframe: 'Ongoing',
    link_text: 'Request',
  },
  'pge-match-payment': {
    name: 'PG&E Match My Payment Program',
    description:
      "PG&E's Match My Payment Program helps customers reduce past-due balances by matching every dollar they pay, up to $1,000. The program is closed for 2026 and is not accepting new applications.",
    what_they_offer:
      '- PG&E matches your payments dollar-for-dollar toward past-due bills\n- Up to $1,000 in matching funds\n- Helps clear past-due balances faster\n- Subject to funding availability\n- Closed for 2026; payment arrangements are available in the meantime',
    how_to_get_it:
      "1. Check PG&E's program page for when applications reopen\n2. Household income must be below 400% of the federal poverty level\n3. Applications are processed by Dollar Energy Fund\n4. Make payments toward your balance\n5. PG&E matches each payment up to $1,000 total",
    timeframe: 'Closed for 2026; not accepting new applications',
    link_text: 'Check Status',
  },
  'pge-permanent-battery-rebate': {
    name: 'Permanent Battery Storage Rebate',
    description:
      'PG&E offers a substantial rebate for permanent home battery storage to customers who have experienced frequent Wildfire Safety (EPSS) outages, helping them maintain power reliability.',
    what_they_offer:
      "- $7,500 rebate for permanent battery storage\n- For customers with 5+ Wildfire Safety outages since January 1, 2024\n- First-come, first-served with limited rebates remaining\n- Battery must be on PG&E's Qualified Product List and bought on or after January 1, 2025\n- Must be on a time-of-use rate plan\n- Must enroll in the Emergency Load Reduction Program through your battery provider",
    how_to_get_it:
      '1. Enter your address on PG&E\'s Wildfire Safety Progress Map and check the "Backup Power Solutions" tab\n2. Must be a residential PG&E electric customer getting a battery for the first time\n3. Install a qualifying battery and get Permission to Operate\n4. Switch to time-of-use rate plan and enroll in the Emergency Load Reduction Program\n5. Apply within 12 months of Permission to Operate, and no later than December 31, 2026',
    timeframe:
      'Open while funds last (about 200 rebates remaining as of September 2026); apply by December 31, 2026',
    link_text: 'Check Eligibility',
  },
  'pge-portable-battery': {
    name: 'Portable Battery Program',
    description:
      'PG&E provides free portable backup batteries to customers who depend on electricity for medical equipment and have experienced power shutoffs, ensuring they can maintain critical care during outages. The program has reached capacity for 2026.',
    what_they_offer:
      '- Free portable backup battery sized to your equipment\n- For Medical Baseline customers\n- For Self-Identified Vulnerable customers\n- Powers medical devices and assistive technology during outages\n- For those who experienced a PSPS outage or 3+ EPSS outages since 2024\n- Referral to the Disability Disaster Access & Resources Program if your needs exceed a portable battery',
    how_to_get_it:
      "1. Must be enrolled in Medical Baseline program\n2. Or registered as Self-Identified Vulnerable customer\n3. Must rely on a medical device, assistive technology, or durable medical equipment\n4. Must have experienced a PSPS outage or 3+ EPSS outages since 2024\n5. No application needed; PG&E's program partners contact eligible customers directly for an assessment\n6. Battery delivered at no cost",
    timeframe: 'At capacity for 2026',
    link_text: 'Learn More',
  },
  'pge-reach': {
    name: 'Relief for Energy Assistance through Community Help (REACH)',
    description:
      'The REACH program provides emergency bill assistance for PG&E customers facing disconnection, offering up to $800 to help income-eligible households avoid losing power or gas service. REACH is closed for 2026, and PG&E says to check back in 2027.',
    what_they_offer:
      '- Up to $800 energy bill credit toward past-due charges\n- Helps prevent service disconnection\n- For customers who received a shutoff notice\n- Available once per calendar year\n- Credit goes directly to your PG&E bill\n- First-come, first-served while funding lasts',
    how_to_get_it:
      '1. Must be income-eligible (up to 200% federal poverty level)\n2. Must be the customer of record and have received a 15-day or 48-hour disconnection notice\n3. Apply online through Dollar Energy Fund (myappconnect.com/pge) or call for help with the form\n4. Customers enrolled in the Arrearage Management Plan (AMP) are not eligible\n5. Credit applied directly to your PG&E account',
    timeframe: 'Closed for 2026; check back in 2027',
    link_text: 'Apply',
  },
  'pge-residential-charging': {
    name: 'Residential Charging Solutions Rebate',
    description:
      "PG&E's Residential Charging Solutions Rebate helps customers pay for PG&E-approved home EV charging equipment, with larger Rebate Plus amounts for income-qualified customers covering installation and panel upgrades.",
    what_they_offer:
      '- Standard rebate: up to 50% of the purchase price of approved charging equipment\n- Rebate Plus (income-qualified): up to $2,000 for charger installation\n- Rebate Plus: up to $5,000 for a panel upgrade plus charger installation\n- Covers approved chargers, energy management systems, and smart splitters\n- One rebate per household, first-come, first-served',
    how_to_get_it:
      "1. Must be an active PG&E residential customer who owns or leases a BEV or PHEV registered in California\n2. For Rebate Plus: household income under 80% of area median income, enrollment in programs like CalFresh, Medi-Cal, or SSI, or a recent PG&E Pre-Owned EV Rebate\n3. Choose PG&E-approved charging equipment\n4. Have it installed by a licensed electrician (Rebate Plus uses PG&E's Trade Ally Network)\n5. For Rebate Plus, apply before a Trade Ally Network contractor purchases the equipment\n6. Apply within 180 days of equipment purchase",
    timeframe: 'While funds last',
    link_text: 'Apply',
  },
  'pge-used-ev-rebate': {
    name: 'Used Electric Vehicle Rebate',
    description:
      'PG&E offers a Rebate Plus of up to $4,000 for income-qualified customers purchasing or leasing pre-owned electric vehicles. The $1,000 Standard Rebate ended on September 30, 2026.',
    what_they_offer:
      "- Rebate Plus: $4,000 for a Battery Electric Vehicle (BEV) and $2,000 for a Plug-in Hybrid (PHEV), for income-qualified customers\n- Covers pre-owned Battery Electric Vehicles (BEV) and Plug-in Hybrids (PHEV) with at least an 8 kWh battery\n- Purchase or lease qualifies\n- Can combine with other state/local rebates (not the same vehicle's rebate from another utility)",
    how_to_get_it:
      '1. Must be an active PG&E residential electric customer\n2. Check income limits for your county with the ZIP code lookup on the program site\n3. Purchase or lease a qualifying pre-owned EV\n4. Apply within 90 days of purchase or lease\n5. Keep the vehicle registered at your PG&E address for at least 20 months',
    timeframe: 'Ongoing; income-qualified customers only',
    link_text: 'Apply',
  },
  'pge-v2x-pilot': {
    name: 'Vehicle-to-Everything (V2X) Pilot Program',
    description:
      "PG&E's V2X program provides incentives to help offset the extra cost of bidirectional EV chargers that can power your home using your electric vehicle's battery during outages or send power back to the grid.",
    what_they_offer:
      '- Upfront incentive toward a bidirectional charger (up to $4,500 for residential customers)\n- Up to $4,300 toward interconnection costs\n- Early adopter bonus and additional state grant funding may be available for eligible customers\n- Powers home from EV battery during outages\n- Additional earnings through performance-based incentives and the Emergency Load Reduction Program\n- Growing list of eligible vehicles and chargers (Ford, GM, Tesla, Kia, Volvo, Nissan and more added in 2026)',
    how_to_get_it:
      "1. Must be a PG&E residential or commercial customer (some CCA customers also qualify)\n2. Own an EV and bidirectional charger combination on PG&E's Eligible Product Lists\n3. Hire an EVITP-certified electrician for installation\n4. Get a Rule 21 interconnection agreement for grid-connected systems; be on a time-of-use rate for Hourly Flex Pricing\n5. Enroll through PG&E's V2X program page before June 30, 2027",
    timeframe: 'Enrollment open through June 30, 2027',
    link_text: 'Apply',
  },
  'pge-wattersaver': {
    name: 'WatterSaver',
    description:
      'WatterSaver is a demand response program that pays customers to enroll their smart electric water heaters, automatically shifting water heating to off-peak times to save money and support the grid.',
    what_they_offer:
      '- $50 enrollment bonus\n- $5 per month for participation\n- Automatic water heating optimization\n- Shifts heating to lower-cost times\n- Hot water still available when you need it; you can pause participation anytime\n- Time-of-use rate no longer required (as of March 2026)',
    how_to_get_it:
      '1. Must be an electric customer of PG&E or a participating Community Choice Aggregator\n2. Must have a qualifying smart heat pump or electric resistance water heater\n3. Sign up on the WatterSaver website or call 888-707-9930\n4. Connect water heater to Wi-Fi\n5. Receive $50 enrollment bonus\n6. Earn $5/month ongoing',
    timeframe: 'Ongoing',
    link_text: 'Sign Up',
  },
  'baaqmd-clean-cars-ev': {
    name: 'Clean Cars for All - EV',
    description:
      "The Bay Area Air Quality Management District's Clean Cars for All program provides substantial incentives for income-qualified residents to replace older polluting vehicles with new or used electric vehicles. The program is oversubscribed, so new applications go on a backup list.",
    what_they_offer:
      '- $10,000-$12,000 grant for a battery electric vehicle (higher amount for disadvantaged community residents)\n- $9,500-$11,500 for a plug-in hybrid\n- Up to $2,000 for EV charging\n- Up to $5,000 more for adaptive equipment\n- Trade in a 2007 or older gas or diesel vehicle',
    how_to_get_it:
      "1. Must live in the Air District's Bay Area jurisdiction (9-county region)\n2. Household income at or below 300% federal poverty level (e.g., $47,880 for 1 person, $99,000 for 4)\n3. Own an operational 2007 or older gas/diesel vehicle continuously registered in California for the past 2 years\n4. Register and apply online; GRID Alternatives (855-256-3656) helps with applications\n5. Wait for your Award Letter BEFORE buying; cars bought earlier or from non-authorized dealers are ineligible\n6. Trade in old vehicle and buy/lease qualifying EV at a participating dealer",
    timeframe: 'Accepting applications for a backup list',
    link_text: 'Apply',
  },
  'baaqmd-clean-cars-fuel-cell': {
    name: 'Clean Cars for All - Fuel Cell Vehicle',
    description:
      'The Clean Cars for All program also offers rebates for hydrogen fuel cell vehicles, providing another zero-emission option for Bay Area residents replacing older polluting vehicles. The program is oversubscribed, so new applications go on a backup list.',
    what_they_offer:
      '- $10,000-$12,000 grant for a hydrogen fuel cell vehicle (higher amount for disadvantaged community residents)\n- Trade in a 2007 or older gas or diesel vehicle\n- Covers purchase or lease\n- Zero emissions, hydrogen-powered',
    how_to_get_it:
      "1. Must live in the Air District's Bay Area jurisdiction (9-county region)\n2. Household income at or below 300% federal poverty level (e.g., $47,880 for 1 person, $99,000 for 4)\n3. Own an operational 2007 or older gas/diesel vehicle continuously registered in California for the past 2 years\n4. Register and apply online; GRID Alternatives (855-256-3656) helps with applications\n5. Wait for your Award Letter BEFORE buying; cars bought earlier or from non-authorized dealers are ineligible\n6. Trade in old vehicle and buy/lease fuel cell vehicle",
    timeframe: 'Accepting applications for a backup list',
    link_text: 'Apply',
  },
  'baaqmd-clean-cars-ebike-transit': {
    name: 'Clean Cars for All - E-Bike & Transit Credit',
    description:
      "For those who don't need a car, Clean Cars for All offers a mobility option with a pre-paid card for public transit and e-bike purchases, providing sustainable transportation alternatives when trading in an older vehicle. The program is oversubscribed, so new applications go on a backup list.",
    what_they_offer:
      '- $7,500 mobility option\n- Pre-paid card to use for public transit and to buy an e-bike\n- Trade in a 2007 or older gas or diesel vehicle\n- Supports car-free lifestyle',
    how_to_get_it:
      "1. Must live in the Air District's Bay Area jurisdiction (9-county region)\n2. Household income at or below 300% federal poverty level (e.g., $47,880 for 1 person, $99,000 for 4)\n3. Own an operational 2007 or older gas/diesel vehicle continuously registered in California for the past 2 years\n4. Register and apply online; GRID Alternatives (855-256-3656) helps with applications\n5. Get approved before retiring your vehicle\n6. Trade in old vehicle and receive the pre-paid mobility card",
    timeframe: 'Accepting applications for a backup list',
    link_text: 'Apply',
  },
  'baaqmd-vehicle-buyback': {
    name: 'Vehicle Buy Back Program',
    description:
      "BAAQMD's Vehicle Buy Back program pays $2,000 for older vehicles to be scrapped, reducing air pollution from high-emitting cars while providing owners compensation for retiring their vehicles.",
    what_they_offer:
      '- $2,000 payment for your old vehicle\n- Vehicle must be model year 2000 or older\n- Cars and small trucks eligible\n- Vehicle must be in operating condition\n- No income requirements\n- Open to Bay Area vehicle owners',
    how_to_get_it:
      '1. Vehicle must be currently registered as operable in the Bay Area, and for the past 2 years\n2. Vehicle must be model year 2000 or older and in operating condition\n3. If a Smog Check is due within 60 days, the vehicle must pass it\n4. Contact an Air District-approved dismantler (Environmental Engineering Studies or Pick-n-Pull)\n5. The dismantler inspects and scraps the vehicle and pays you $2,000',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'baaqmd-wood-stove': {
    name: 'Wood Stove Replacement Program',
    description:
      "BAAQMD's Clean HEET Program helps Bay Area homeowners replace wood-burning stoves, inserts, and fireplaces with clean electric heat pumps, improving air quality and reducing home heating costs. Applications are open until March 10, 2027.",
    what_they_offer:
      '- Up to $15,000 for a heat pump replacing a 2014 or older wood stove, insert, or pellet device ($10,000 for a 2015 to 2019 wood stove or insert)\n- Up to $12,000 for a heat pump replacing an open-hearth or free-standing fireplace\n- Additional $10,000 for qualifying low-income participants\n- $3,000 more for a second device\n- $1,500 for removal only (wood stoves and inserts from 1988 or earlier, or any open-hearth fireplace)\n- No reimbursement for work already performed',
    how_to_get_it:
      '1. Must be a Bay Area homeowner with a wood-burning device\n2. Apply through the Clean HEET web portal by March 10, 2027 at 5:00 p.m.\n3. Submit income documentation if claiming the low-income amount\n4. Wait for approval (or a waitlist notice) before starting work\n5. Receive the incentive after project completion',
    timeframe: 'Applications due March 10, 2027',
    link_text: 'Apply',
  },
  'ca-old-vehicle-retirement': {
    name: 'Old Vehicle Retirement',
    description:
      "California's Consumer Assistance Program (CAP) pays drivers to retire operational gas or diesel vehicles, with higher payments for low-income households, helping get polluting vehicles off the road.",
    what_they_offer:
      '- $2,000 if income-eligible and the vehicle failed its most recent Smog Check\n- $1,500 if income-eligible and the vehicle had a Smog Check (pass or fail) within 180 days before applying\n- $1,350 with no income requirement if the vehicle failed its most recent Smog Check\n- Vehicle must be retired (scrapped) at a BAR-contracted dismantler\n- No repair required before retiring\n- Payment issued after vehicle retirement',
    how_to_get_it:
      '1. Income-eligible means household income at or below 225% of the federal poverty level\n2. Must be the registered owner with title in your name, and the vehicle must be continuously registered for the past 2 years (no lapse over 120 days)\n3. Vehicle must be drivable with all major parts (doors, hood, windshield, lights, seat, exhaust, etc.)\n4. Apply online or by mail and upload income documents if needed\n5. Wait for your eligibility letter before retiring the vehicle\n6. Take the vehicle to a BAR-contracted dismantler and receive payment',
    timeframe: 'Ongoing',
    link_text: 'Check Eligibility',
  },
  'dcap-clean-cars': {
    name: 'Driving Clean Assistance Program: Clean Cars 4 All',
    description:
      "The Driving Clean Assistance Program (DCAP) helps income-qualified Californians trade in old gas vehicles for clean alternatives. Bay Area residents are served by the Air District's own Clean Cars for All program for scrap-and-replace, and DCAP's financing assistance pathway is currently closed.",
    what_they_offer:
      '- Clean Cars 4 All scrap-and-replace: up to $10,000 toward a clean vehicle ($12,000 in disadvantaged communities)\n- $2,000 for a home Level 2 charger or a prepaid public charging card\n- Alternative: $7,500 mobility option\n- Scrap-and-replace is only for areas without their own air district Clean Cars 4 All program (Bay Area residents should apply through BAAQMD Clean Cars for All)\n- Financing assistance pathway (down payment help, credit counseling, lower-rate loans) closed to new applications as of August 2026',
    how_to_get_it:
      '1. Check income eligibility (household income under 300% federal poverty level)\n2. MUST apply BEFORE trading in or buying a car\n3. Trade-in vehicle must be 2010 or older, under 10,000 lbs, with 2+ years of operation history\n4. Replacement vehicle must be $45,000 or less; used vehicles 75,000 miles or less\n5. One incentive per household; not available if you already received a CARB light-duty vehicle incentive',
    timeframe: 'Scrap-and-replace open outside local CC4A air districts; financing pathway closed',
    link_text: 'Check Eligibility',
  },
  'weatherization-assistance': {
    name: 'Weatherization Assistance Program',
    description:
      "California's Weatherization Assistance Program provides free energy efficiency upgrades to help low-income households reduce energy costs and improve home comfort and safety.",
    what_they_offer:
      '- Free home energy audit\n- Insulation (attic, wall, floor)\n- Air sealing and weatherstripping\n- Heating system repairs or replacement\n- Water heater repairs or replacement\n- Minor home repairs for energy efficiency\n- All services at no cost',
    how_to_get_it:
      '1. Find your local weatherization provider\n2. Contact the provider to check income eligibility (limits vary by program)\n3. Submit application with income documentation\n4. Technician conducts home energy audit\n5. Eligible improvements installed at no cost\n6. Both homeowners and renters can apply',
    timeframe: 'Ongoing',
    link_text: 'Check Availability',
  },
  'bayren-ease': {
    name: 'Efficiency and Sustainable Energy (EASE) Home Program',
    description:
      "BayREN's EASE Home Program covers 80% of the cost of weatherization and efficiency upgrades for income-qualified Bay Area PG&E customers, with a co-pay capped at 20% and vetted contractors.",
    what_they_offer:
      '- BayREN covers 80% of the cost of program upgrades\n- Your share capped at 20% of the project cost\n- Insulation, duct sealing or replacement, and air sealing\n- Induction stove or cooktop (must replace a gas appliance)\n- Smart thermostats and weatherstripping\n- Help applying for additional rebates\n- Fixed pricing with vetted contractors and a 1-year installation warranty\n- Limited-time offer of up to $2,000 to fix knob-and-tube wiring',
    how_to_get_it:
      '1. Must be a PG&E customer in a 1-4 unit home built before 2010\n2. Household income at or below 120% of area median income\n3. Check eligibility and apply on the BayREN website\n4. Schedule your free in-home site visit\n5. Review your proposal; plan must include insulation, duct work, or induction cooking\n6. Renters need property owner permission',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'bayren-home-assessment': {
    name: 'Home Energy Assessment',
    description:
      'BayREN offers rebates for professional home energy assessments, providing homeowners with a comprehensive score and report identifying upgrades that can reduce energy costs.',
    what_they_offer:
      '- $200 rebate for energy assessment\n- Professional in-home evaluation\n- Home Energy Score (1-10 rating)\n- Detailed report of improvement opportunities\n- Cost and savings estimates\n- Prioritized upgrade recommendations\n- Helps plan home electrification',
    how_to_get_it:
      '1. Find a BayREN-qualified assessor on website\n2. Schedule in-home energy assessment\n3. Assessor evaluates home and provides score\n4. Receive detailed report with recommendations\n5. Ask your assessor about the $200 BayREN rebate before you commit\n6. Receive $200 rebate',
    timeframe: 'Ongoing',
    link_text: 'Find an Assessor',
  },
  'calwater-rebates': {
    name: 'Water Conservation Rebates',
    description:
      'Cal Water offers rebates for water-saving products and lawn-to-garden conversions, plus free conservation kits and landscape tune-ups to help customers reduce water usage and lower bills.',
    what_they_offer:
      '- High-efficiency toilet rebates (MaP Premium models)\n- High-efficiency clothes washer rebates\n- Smart irrigation controller and sprinkler nozzle rebates\n- Lawn-to-garden rebate (per square foot; artificial turf does not qualify)\n- Free conservation kit with showerheads, faucet aerators, and hose nozzle\n- Free Smart Landscape Tune-Up in select service areas',
    how_to_get_it:
      '1. Must be a current Cal Water customer\n2. Create an account on the Cal Water Conservation Portal\n3. Check which programs are available in your district\n4. Get pre-approval before starting a lawn-to-garden project\n5. Submit rebate application with proof of purchase\n6. Request your free conservation kit through the portal (one per address every 3 years)',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'energy-smart-homes-electrification': {
    name: 'Whole Building Electrification',
    description:
      'The California Energy-Smart Homes program provides incentives for fully electrifying existing homes by removing all gas appliances and switching to efficient electric alternatives. 2026 funding is fully subscribed; a waitlist is open.',
    what_they_offer:
      '- $4,250 for single-family whole-home electrification\n- $2,200 per unit for multifamily low-rise buildings and ADUs\n- $250 bonus for a heat pump clothes dryer\n- Electrical infrastructure upgrade bonus (up to $1,000 single-family, $600 per multifamily unit)\n- Must include heat pump heating, heat pump water heating, induction cooking, and an electric dryer\n- Homes with existing electric cooking do not need to add induction',
    how_to_get_it:
      '1. Must be in PG&E, SCE, or SDG&E electric territory\n2. Plan to replace ALL gas appliances with electric and cap gas lines\n3. Apply to the waitlist on the Energy-Smart Homes website\n4. Use a licensed contractor to complete the work\n5. Submit documentation for the incentive\n6. Propane-to-electric conversions do not qualify',
    timeframe:
      '2026 funding fully subscribed (as of April 20, 2026); waitlist open for future funding',
    link_text: 'Join Waitlist',
  },
  'quitcarbon-rebate': {
    name: 'QuitCarbon Rebate',
    description:
      'QuitCarbon offers additional rebates when you use their free home electrification planning service and their network of contractors for qualifying projects over $4,000.',
    what_they_offer:
      '- $100 rebate for first qualifying upgrade\n- $200 rebate for second qualifying upgrade\n- Up to $300 total\n- Covers heat pump HVAC\n- Covers heat pump water heater\n- Covers solar/battery installations\n- Covers battery-equipped induction ranges',
    how_to_get_it:
      "1. Use QuitCarbon's free electrification planning\n2. Get referral to their contractor network\n3. Complete project over $4,000\n4. Contractor and sales must be QuitCarbon referrals\n5. Receive $100 for first upgrade\n6. Receive $200 for second upgrade",
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'recology-discount': {
    name: 'Recology 25% Low-Income Discount Program',
    description:
      'Recology San Francisco offers a 25% discount on garbage collection bills for income-qualified San Francisco households, helping reduce the cost of essential waste services.',
    what_they_offer:
      '- 25% discount on garbage collection bills\n- Qualify by showing enrollment in a public benefit program\n- Accepted programs include PG&E CARE, CalFresh, Medi-Cal, WIC, LIHEAP, SSI, CalWORKs, and the National School Lunch Program\n- Households with premium service are not eligible\n- Accounts with more than one unit are not eligible',
    how_to_get_it:
      '1. Must be a Recology customer in San Francisco\n2. Gather your voucher or award letter from a qualifying benefit program\n3. Contact your Recology service provider to apply (listed on your bill)\n4. Once approved, discount applied to future bills',
    timeframe: 'Ongoing',
    link_text: 'How to Apply',
  },
  'redwood-city-electrification': {
    name: 'Building Electrification Rebate Program',
    description:
      'The City of Redwood City offers rebates to help homeowners electrify their homes with heat pump water heaters, heat pump HVAC systems, and electrical panel upgrades.',
    what_they_offer:
      '- $500 rebate for heat pump water heater (replacing gas)\n- $500 rebate for high-efficiency heat pump (replacing gas furnace and AC)\n- Up to $500 for electrical panel upgrade if needed for new heat pump equipment\n- Additional $500 for CARE, FERA, or WSRAP customers to help cover permit costs\n- Up to three rebates on one application per home\n- Rebates paid by check, first-come, first-served',
    how_to_get_it:
      '1. Must be a Redwood City homeowner\n2. Call Public Works to confirm eligibility before buying equipment\n3. Buy equipment between July 1, 2026 and June 30, 2027\n4. Installation must be permitted by the City\n5. Submit application with receipts, photos, and permit number within 90 days of installation\n6. Receive rebate check (may take up to 8 weeks)',
    timeframe: 'Through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'redwood-city-ev-charger': {
    name: 'Electric Vehicle (EV) Charger Rebate Program',
    description:
      'The City of Redwood City offers rebates for residents installing Level 2 EV chargers at home, making electric vehicle ownership more convenient.',
    what_they_offer:
      '- $500 rebate for a new Level 2 EV charger\n- One rebate per residential unit\n- For Redwood City residents only\n- Faster charging than standard outlet\n- Rebates paid by check, first-come, first-served',
    how_to_get_it:
      '1. Must be a Redwood City resident\n2. Call Public Works to confirm eligibility before buying\n3. Buy and install a new Level 2 charger between July 1, 2026 and June 30, 2027\n4. Fill out the application from the City website\n5. Submit application with receipts and documentation within 90 days\n6. Receive rebate check',
    timeframe: 'Through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'redwood-city-lawn-equipment': {
    name: 'Electric Lawn Care Equipment Rebate',
    description:
      'The City of Redwood City offers rebates for switching from gas-powered lawn equipment to electric, reducing noise and air pollution in the community.',
    what_they_offer:
      '- Residents: up to $150 for electric lawn equipment (string trimmer, hedge trimmer, edger, tiller/cultivator, or spare batteries)\n- Residents: up to $150 more for an electric leaf blower\n- Businesses: up to $300 for an electric leaf blower\n- Optional drop-off of old gas equipment at Public Works\n- Rebates paid by check, first-come, first-served',
    how_to_get_it:
      '1. Must be a Redwood City resident or business with a city business license\n2. Confirm eligibility with Public Works before buying\n3. Buy new electric equipment between July 1, 2026 and June 30, 2027\n4. Fill out the application from the City website\n5. Submit application with receipts and proof of residency or business license\n6. Receive rebate check (may take up to 8 weeks)',
    timeframe: 'Through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'redwood-city-solar': {
    name: 'Solar Rebate Program',
    description:
      'The City of Redwood City offers rebates for residents installing solar panels, helping reduce electricity costs and promote renewable energy.',
    what_they_offer:
      '- $500 rebate for a new residential solar system\n- For Redwood City homeowners only\n- One rebate per residential unit\n- Rebates paid by check, first-come, first-served',
    how_to_get_it:
      '1. Must be a Redwood City homeowner\n2. Call Public Works to confirm eligibility before buying\n3. Buy and install solar between July 1, 2026 and June 30, 2027\n4. Installation must be permitted by the City\n5. Submit application with receipts and signed building permit within 90 days\n6. Receive rebate check',
    timeframe: 'Through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'rising-sun-green-house': {
    name: 'Green House Call',
    description:
      "Rising Sun Center for Opportunity's Green House Calls provide free energy and water-saving upgrades to Bay Area PG&E customers, through in-person summer visits or free kits by mail.",
    what_they_offer:
      "- In-person visit with on-the-spot upgrades (summer, select counties)\n- Or a free energy-saving kit by mail after a short survey\n- LED lightbulbs, high-efficiency showerheads, and faucet aerators\n- Smart power strips or smart plugs, depending on location\n- Services delivered by local youth in Rising Sun's Climate Careers program\n- No cost to you",
    how_to_get_it:
      '1. Must be a PG&E residential customer not served in the past 5 years\n2. In-person visits: Alameda, Contra Costa, Napa, Santa Clara, San Francisco, and Sonoma counties\n3. Marin, San Mateo, and Solano counties: mailed kits only\n4. Not available in the cities of Alameda, Santa Clara, Palo Alto, or Healdsburg (not on the PG&E grid)\n5. Fill out the online sign-up form or call (510) 665-1501 ext. 300',
    timeframe: 'While supplies last; in-person visits offered in summer',
    link_text: 'Sign Up',
  },
  'sfpuc-cap': {
    name: 'SFPUC Customer Assistance Program (CAP)',
    description:
      'The San Francisco Public Utilities Commission Customer Assistance Program provides 25% or 40% discounts on water and sewer bills plus protection from water shutoffs and liens for income-qualified San Francisco residents.',
    what_they_offer:
      '- 40% discount on water and sewer bills (income at or below 30% of SF area median income)\n- 25% discount (income at or below 50% of SF area median income)\n- Example 2026 limits for 1 person - $34,050 (40%) or $56,750 (25%)\n- Exempt from water service shutoffs and liens\n- Discount lasts 36 months, then reapply\n- Payment plans available if you are behind',
    how_to_get_it:
      '1. Must be a full-time resident at the address\n2. Must have an individually metered residential single-family SFPUC account\n3. Apply online (income verified through TransUnion), by mail, or in person at 525 Golden Gate Ave\n4. CalFresh, CalWORKs, or Medi-Cal recipients can verify income through SF Human Services Agency with a paper application\n5. Discount starts the first full billing cycle after approval (allow 3-4 weeks)\n6. Call to request a paper application',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'thermostat-care-mercury': {
    name: 'Mercury Thermostat Recycling Rebate',
    description:
      "Thermostat Care, California's mercury thermostat disposal program, pays California residents and service technicians $30 per mercury thermostat dropped off at a participating collection location.",
    what_they_offer:
      '- $30 mail-in rebate per mercury thermostat\n- Up to 5 thermostats per bag and form\n- Safe disposal of hazardous mercury (illegal to throw in the trash in California)\n- Drop-off locations searchable by ZIP code\n- For California residents and service technicians',
    how_to_get_it:
      '1. Wearing gloves, remove the intact thermostat and seal it in a clear plastic bag\n2. Find your nearest drop-off location on the Thermostat Care website\n3. Download and fill out the $30 rebate form (or get one at the location)\n4. Drop off the thermostat with the form sealed in the bag; keep a copy or photo of the form\n5. Check is mailed after the thermostat is verified (can take up to a year)',
    timeframe: 'Ongoing',
    link_text: 'Get Your Rebate',
  },
  'svp-ebike-rebate': {
    name: 'Electric Bicycle Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents purchasing new electric bicycles, with additional incentives for income-qualified customers.',
    what_they_offer:
      '- 10% rebate on new e-bike, up to $300\n- Additional $200 for income-qualified customers\n- Up to $500 total for income-qualified\n- Must have an electric motor, battery, and working pedals\n- New purchases only; one rebate per customer\n- For City of Santa Clara residents only (landlords not eligible)',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Purchase new qualifying electric bicycle\n3. Submit application within 60 days of purchase\n4. Include paid invoice, photo of serial number, and manufacturer spec sheet\n5. Income-qualified bonus requires Financial Rate Assistance Program (FRAP) enrollment\n6. Rebate applied as a bill credit',
    timeframe: 'Ongoing, while funds last',
    link_text: 'Apply',
  },
  'svp-ev-charger-rebate': {
    name: 'EV Charging Station Rebate',
    description:
      'Silicon Valley Power provides rebates for Santa Clara residential customers who install Level 2 EV charging stations at home.',
    what_they_offer:
      '- Up to $350 per Level 2 charging station\n- Limit 2 charging stations per residential account\n- Hardwired or plug-in (NEMA 14-50) chargers qualify\n- Plug-in chargers must be Wi-Fi enabled\n- Charging cords, mobile connectors, and splitters not eligible\n- Must be new and UL or ETL listed',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Purchase and install qualifying EV charger\n3. Get a City of Santa Clara permit if required\n4. Apply online through SVP rebate platform\n5. Apply within 60 days of permit issuance or purchase\n6. Receive rebate after approval',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-used-ev-rebate': {
    name: 'Income-Qualified Pre-Owned Electric Vehicle Rebate',
    description:
      'Silicon Valley Power offers substantial rebates for income-qualified Santa Clara residents purchasing pre-owned electric vehicles, with bonuses for efficiency and LIHEAP eligibility.',
    what_they_offer:
      '- $1,500 rebate for fully electric vehicles\n- $1,000 rebate for plug-in hybrids\n- Additional $1,000 bonus for LIHEAP-eligible\n- Additional $1,000 for vehicles with MPGe 117+\n- Up to $3,500 total possible\n- Vehicle must cost $25,000 or less from a licensed dealer',
    how_to_get_it:
      "1. Must be a Silicon Valley Power customer\n2. Enroll in SVP's Financial Rate Assistance Program before purchase\n3. Purchase qualifying pre-owned EV\n4. Apply online after purchase\n5. Submit proof of purchase and income\n6. LIHEAP customers submit additional documentation",
    timeframe: 'Ongoing, while funds last',
    link_text: 'Apply',
  },
  'svp-induction-cooktop-rebate': {
    name: 'Induction Cooktop, Range & Oven Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents switching from gas to induction cooking, with enhanced rebates for income-qualified customers.',
    what_they_offer:
      '- Up to $750 rebate for electric range with induction cooktop\n- Up to $250 for induction cooktop alone\n- Up to $200 for electric wall oven\n- Income-qualified customers get up to $200 bonus\n- Must be ENERGY STAR certified\n- Must replace gas cooking equipment',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Replace gas cooking equipment with induction\n3. Purchase qualifying induction cooktop/range/oven\n4. Apply online through SVP rebate platform\n5. Apply within 60 days with receipt and before/after photos\n6. Income-qualified submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-heat-pump-dryer-rebate': {
    name: 'Heat Pump Clothes Dryer Rebate',
    description:
      'Silicon Valley Power provides rebates for Santa Clara residents switching from gas to high-efficiency heat pump dryers, which use less energy than standard electric dryers.',
    what_they_offer:
      '- Up to $250 rebate for heat pump dryer\n- Up to $350 for income-qualified customers\n- Must replace gas dryer\n- Heat pump dryers save 20% to 60% more energy than conventional dryers\n- More efficient than standard electric dryers\n- Gentler on clothes',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Replace gas dryer with heat pump dryer\n3. Purchase qualifying heat pump clothes dryer\n4. Apply online through SVP rebate platform\n5. Apply within 60 days of purchase or permit issuance\n6. Income-qualified submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-electric-dryer-rebate': {
    name: 'Electric Clothes Dryer Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents switching from gas to standard electric dryers, with enhanced rebates for income-qualified customers.',
    what_they_offer:
      '- Up to $150 rebate for electric dryer\n- Up to $350 for income-qualified customers\n- Must replace gas dryer\n- Standard electric dryer option\n- More affordable than heat pump option\n- Eliminates gas combustion indoors',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Replace gas dryer with electric dryer\n3. Purchase qualifying electric clothes dryer\n4. Apply online through SVP rebate platform\n5. Apply within 60 days of purchase or permit issuance\n6. Income-qualified submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-hpwh-gas-rebate': {
    name: 'Heat Pump Water Heater Rebate (Gas Replacement)',
    description:
      'Silicon Valley Power offers one of the highest heat pump water heater rebates in California for Santa Clara residents replacing gas water heaters.',
    what_they_offer:
      '- Up to $5,500 rebate for heat pump water heater\n- Up to $6,500 for income-qualified customers\n- Must replace gas water heater\n- ENERGY STAR certified models required\n- Significant energy savings\n- The $5,500 maximum changes to $4,500 starting March 1, 2027',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Replace existing gas water heater\n3. Purchase ENERGY STAR heat pump water heater\n4. Apply online through SVP rebate platform\n5. Apply within 60 days with receipt and building permit\n6. Income-qualified submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-hpwh-electric-rebate': {
    name: 'Heat Pump Water Heater Rebate (Electric Replacement)',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents upgrading from inefficient electric resistance water heaters to efficient heat pump models.',
    what_they_offer:
      '- $500 rebate for heat pump water heater\n- Additional $500 for income-qualified customers\n- Must replace electric resistance water heater\n- ENERGY STAR certified models required\n- Significant energy savings (50-70%)\n- Lower operating costs',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Obtain permit from City of Santa Clara\n3. Replace electric resistance water heater\n4. Purchase ENERGY STAR heat pump water heater\n5. Apply online through SVP rebate platform\n6. Submit permit and proof of purchase',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-heat-pump-hvac-rebate': {
    name: 'Heat Pump HVAC Rebate',
    description:
      'Silicon Valley Power offers one of the most generous heat pump HVAC rebates in California for Santa Clara residents replacing gas furnaces.',
    what_they_offer:
      '- Up to $10,000 rebate ($3,000 per ton) when replacing a gas furnace\n- Starting March 1, 2027, the rate changes to $2,500 per ton, and the $10,000 maximum does not change\n- $1,000 per system when replacing electric resistance heating\n- Income-qualified bonus up to $1,000 per system\n- Add-on rebates for insulation (up to $5,000) and blower door test improvements\n- Minimum 16 SEER2 and 8.0 HSPF2; dual-fuel systems do not qualify\n- Existing air conditioning not required',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Replace gas, propane, oil, or wood furnace/heater with heat pump\n3. Use licensed HVAC contractor\n4. Apply online through SVP rebate platform\n5. Apply within 60 days of final permit with before/after photos\n6. Income-qualified submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-hvac-tuneup-rebate': {
    name: 'HVAC Tune-Up Rebate',
    description:
      'Silicon Valley Power provides rebates for Santa Clara residents to have their HVAC systems professionally tuned up, improving efficiency and extending equipment life.',
    what_they_offer:
      '- Up to $75 rebate for HVAC tune-up\n- Must use CA licensed contractor\n- Improves system efficiency\n- Extends equipment lifespan\n- Reduces energy costs\n- Ensures proper operation',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Schedule HVAC tune-up with licensed contractor\n3. Have contractor perform full system check\n4. Get receipt with contractor license number\n5. Apply online through SVP rebate platform\n6. Submit proof of service',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-circuit-pauser-rebate': {
    name: 'Circuit Pauser or Splitter Rebate',
    description:
      'Silicon Valley Power offers rebates for circuit pausers/splitters that allow Santa Clara residents to add electric appliances without expensive panel upgrades.',
    what_they_offer:
      '- Up to $50 rebate for circuit pauser/splitter\n- Up to $150 for income-qualified customers\n- Enables electrification without panel upgrade\n- Smart load management device\n- Works with multiple appliances\n- Cost-effective alternative to panel upgrade',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Must apply as add-on to other SVP electrification rebate\n3. Purchase qualifying circuit pauser/splitter\n4. Have device installed by licensed electrician\n5. Apply within 60 days through SVP rebate platform\n6. Submit with main rebate application',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-smart-panel-rebate': {
    name: 'Smart Electric Panel Rebate',
    description:
      'Silicon Valley Power offers significant rebates for smart electric panels that enable home electrification without costly main service upgrades.',
    what_they_offer:
      '- $4,000 rebate for smart electric panel\n- Additional $1,000-$2,000 for income-qualified\n- Supports SPAN panels\n- Avoids expensive main service upgrade\n- Smart load management and monitoring\n- Enables full home electrification',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. For projects starting July 1, 2025 or later\n3. Purchase qualifying smart panel (SPAN)\n4. Have installed by licensed electrician\n5. Apply online through SVP rebate platform\n6. Submit within 60 days of final permit approval',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-panel-upgrade-rebate': {
    name: 'Main Service Panel Upgrade Rebate',
    description:
      'Silicon Valley Power provides rebates for Santa Clara residents upgrading electrical panels to support EV chargers and electric appliances.',
    what_they_offer:
      '- Up to $1,500 rebate for panel upgrade\n- Up to $2,500 for income-qualified customers\n- Increases panel capacity for electrification\n- Supports EV charger installation\n- Supports electric appliance installation\n- Must be add-on to other SVP rebate',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Must apply as add-on to other SVP electrification rebate\n3. Upgrade main panel to higher amperage\n4. Use licensed electrician for installation\n5. Apply online through SVP rebate platform\n6. Submit with main rebate application',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-prewire-rebate': {
    name: 'New Circuits for Future Electric Appliances Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents to prewire circuits for future electric appliances, making electrification easier down the road.',
    what_they_offer:
      '- Up to $500 per circuit (max 4 circuits)\n- Up to $2,000 total for standard customers\n- Income-qualified customers (FRAP or LIHEAP-eligible) may get a bonus of up to $500 more per circuit\n- Eligible future appliances: dryer, cooktop/range, EV charger, and water heater\n- Prepares home for future electrification\n- Add-on to another SVP home electrification rebate',
    how_to_get_it:
      '1. Must be a Silicon Valley Power residential customer in Santa Clara\n2. Must have another SVP home electrification rebate in progress\n3. Have circuits wired to the panel (wire and breaker) for future appliances\n4. Contractor invoice must itemize the cost of each circuit\n5. Get a building permit\n6. Apply online through the SVP rebate platform',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-battery-storage-rebate': {
    name: 'Battery Storage Rebate',
    description:
      'Silicon Valley Power provides rebates for battery storage systems paired with solar PV, with enhanced incentives for income-qualified customers.',
    what_they_offer:
      '- $0.15 per Wh up to $2,700 base rebate\n- Additional $2,000 for FRAP customers\n- Additional $2,000 for LIHEAP-eligible\n- Up to $6,700 total for income-qualified\n- Must pair with solar PV system\n- Backup power during outages',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Valid for batteries purchased/installed after July 1, 2024\n3. Must install with or have existing solar PV\n4. Meet City permit requirements\n5. Apply online within 60 days of purchase or final permit, with final permit and paid invoice\n6. One rebate per service address; FRAP/LIHEAP customers submit additional documentation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-hoa-energy-grant': {
    name: 'Energy Efficiency Grant for HOAs',
    description:
      'Silicon Valley Power offers substantial grants to HOAs in Santa Clara for energy efficiency upgrades to common areas, reducing shared utility costs for residents.',
    what_they_offer:
      '- Up to $25,000 grant for energy efficiency\n- For HOAs with 25+ individually metered units on D-1 rate\n- Funds common area upgrades\n- Typical projects include hardwired lighting (exterior lights, bollards, parking lot and clubhouse lighting)\n- 20% matching funds required from HOA\n- Reduces shared utility costs',
    how_to_get_it:
      '1. HOA must be in Santa Clara with 25+ individually metered units\n2. Must be on D-1 electric rate\n3. Plan energy efficiency upgrades for common areas\n4. Submit application by June 30 (summer period) or December 31 (winter period)\n5. Get pre-approval before buying or installing anything\n6. HOA provides 20% matching funds',
    timeframe:
      'Applications due twice a year (June 30 and December 31); next deadline December 31, 2026',
    link_text: 'Apply',
  },
  'svp-income-qualified-solar': {
    name: 'Income-Qualified Solar Grant',
    description:
      'Silicon Valley Power provides substantial solar grants to income-qualified Santa Clara homeowners who have been on the FRAP assistance program, helping low-income residents access renewable energy.',
    what_they_offer:
      '- Free solar PV system grant\n- $3.50 per watt incentive\n- Up to 3 kW system covered\n- Significant reduction in electricity bills\n- Access to clean renewable energy\n- First come, first served basis',
    how_to_get_it:
      '1. Must be a Silicon Valley Power residential customer\n2. Must be currently enrolled in FRAP, with FRAP approval in at least two consecutive years\n3. Must own and live in the home in Santa Clara\n4. Must own the solar system (leases and power purchase agreements not eligible)\n5. Submit the Income-Qualified Solar Grant Reservation Application for pre-approval\n6. SVP does a solar assessment and helps you review installer bids',
    timeframe: 'While funds last',
    link_text: 'Apply',
  },
  'svp-pool-pump-rebate': {
    name: 'Variable Speed Pool Pump Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents who upgrade to energy-efficient variable speed pool pumps, reducing electricity consumption for pool maintenance.',
    what_they_offer:
      '- $100 rebate for pool pump upgrade\n- Income-qualified customers may get up to $100 more\n- Must be ENERGY STAR certified (WEF 8.0 or higher)\n- Variable speed pump with qualifying controller required\n- Significant energy savings over single-speed pumps\n- One rebate per address every 7 years',
    how_to_get_it:
      '1. Must be a Silicon Valley Power customer\n2. Purchase ENERGY STAR variable speed pool pump (3 horsepower or less)\n3. Ensure pump has qualifying controller\n4. Install on an existing in-ground pool (new construction not eligible)\n5. Apply online through SVP rebate platform\n6. Submit proof of purchase and installation',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'svp-solar-tuneup-rebate': {
    name: 'Solar Tune-Up Rebate',
    description:
      'Silicon Valley Power offers rebates for Santa Clara residents to have their existing solar PV systems professionally inspected and tuned up, ensuring optimal performance and energy generation.',
    what_they_offer:
      '- Up to $1,500 rebate for solar tune-up\n- Professional system inspection\n- Performance optimization\n- Identification of issues or degradation\n- Cleaning and maintenance\n- Ensures maximum energy production',
    how_to_get_it:
      "1. Must be a Silicon Valley Power customer\n2. Must have an existing, operating solar PV system (new construction not eligible)\n3. Hire a California licensed solar contractor\n4. Contractor completes and signs the Solar Tune-Up Contractor Checklist\n5. Apply online within 60 days of the maintenance\n6. One rebate per address every 12 months; rebate can't exceed the cost",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-sj-cares': {
    name: 'SJ Cares Discount',
    description:
      "San Jose Clean Energy provides an additional 10% discount on its electricity generation charges for income-qualified customers already enrolled in PG&E's CARE or FERA programs, helping reduce energy costs.",
    what_they_offer:
      "- 10% discount on SJCE electric generation charges\n- Automatic enrollment for CARE/FERA customers\n- Stacks with existing CARE/FERA discounts\n- Can be combined with SJCE's Solar Access program\n- No separate application needed\n- Ongoing savings while enrolled in CARE or FERA",
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer\n2. Enroll in CARE or FERA through PG&E\n3. Once enrolled, SJ Cares discount is automatic\n4. No additional application required\n5. Allow up to one month; discount appears on the SJCE page of your PG&E bill\n6. Maintain CARE/FERA eligibility to keep discount',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'sjce-solar-access': {
    name: 'Solar Access Program',
    description:
      "San Jose Clean Energy's Solar Access Program gives CARE and FERA customers in qualifying disadvantaged neighborhoods 100% solar energy at a 20% bill discount, stackable with CARE/FERA for up to 55% savings.",
    what_they_offer:
      '- 20% off electricity bill\n- Stacks with CARE/FERA discounts\n- Up to 55% total savings possible\n- 100% solar energy sourced for you\n- No solar installation or equipment required\n- Program is currently full; waitlist usually about one month',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy residential customer\n2. Must be enrolled in CARE or FERA\n3. Must live in a qualifying neighborhood (check the online map)\n4. Apply online or call 833-432-2454\n5. Eligible applicants go on a waitlist and are enrolled as spots open\n6. Discount shows on the SJCE page of your PG&E bill',
    timeframe: 'Ongoing; currently full with a waitlist',
    link_text: 'Check Eligibility',
  },
  'sjce-ecohome-hpwh': {
    name: 'EcoHome Heat Pump Water Heater Rebate',
    description:
      'San Jose Clean Energy offers substantial rebates for replacing gas water heaters with energy-efficient heat pump water heaters, with enhanced rebates for income-qualified residents and Environmental Justice Communities.',
    what_they_offer:
      '- $2,500 rebate for heat pump water heater\n- $3,500 for Environmental Justice Community qualified residents (including CARE, FERA, or SJ Cares customers)\n- Must replace a gas water heater; 40 gallons or larger\n- Self-installed projects allowed\n- Interest-free EcoHome Payment Plan available',
    how_to_get_it:
      '1. Must be the primary account holder with San Jose Clean Energy service\n2. Submit a Rebate Application with photos of existing equipment and get approval before installation\n3. Funds are reserved for 120 days after approval\n4. Install new equipment and pass final permit inspection\n5. Submit Rebate Claim with itemized invoice, proof of final permit, and photos\n6. Choose payment by PayPal, Venmo, or check',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-ecohome-hvac': {
    name: 'EcoHome Heat Pump HVAC Rebate',
    description:
      'San Jose Clean Energy offers rebates for replacing gas furnaces with efficient heat pump HVAC systems that provide both heating and cooling, with enhanced rebates for qualifying residents.',
    what_they_offer:
      '- $1,500 rebate for heat pump HVAC\n- $2,500 for Environmental Justice Community qualified residents (including CARE, FERA, or SJ Cares customers)\n- Must replace a gas furnace; no existing AC required\n- Ducted central and ductless mini-split systems qualify (SEER2 16 or higher; dual fuel not eligible)\n- Self-installed projects allowed\n- Interest-free EcoHome Payment Plan available',
    how_to_get_it:
      '1. Must be the primary account holder with San Jose Clean Energy service\n2. Submit a Rebate Application with photos of existing equipment and get approval before installation\n3. Funds are reserved for 120 days after approval\n4. Install new system and pass final permit inspection (HERS test required)\n5. Submit Rebate Claim with itemized invoice, proof of final permit, and photos\n6. Choose payment by PayPal, Venmo, or check',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-ecohome-panel': {
    name: 'EcoHome Panel Upgrade Rebate',
    description:
      'San Jose Clean Energy offers rebates for electrical panel upgrades when done alongside an EcoHome heat pump water heater or heat pump HVAC project, helping homes support additional electric appliances.',
    what_they_offer:
      '- $1,000 rebate for panel upgrade\n- $2,000 for Environmental Justice Community qualified residents\n- Existing panel must be under 200 amps; upgrade to at least 200 amps\n- Must be paired with a heat pump water heater or heat pump HVAC rebate\n- Supports home electrification\n- Enables additional electric appliances',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer\n2. Must be installing a heat pump water heater or heat pump HVAC through EcoHome\n3. Include panel upgrade in your Rebate Application with a photo of the existing panel\n4. Get approval before work begins; funds reserved for 120 days\n5. Complete installation and pass final permit inspection\n6. Submit Rebate Claim with itemized invoice, permit, and photos',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-ecohome-insulation': {
    name: 'EcoHome Attic Insulation Rebate',
    description:
      'San Jose Clean Energy offers rebates for attic insulation when done alongside an EcoHome heat pump HVAC project, improving home energy efficiency and comfort.',
    what_they_offer:
      '- $0.75 per sq. ft. for attic insulation, up to $700\n- Up to $1,000 for Environmental Justice Community qualified residents\n- Must be paired with a heat pump HVAC rebate\n- Improves home energy efficiency\n- Reduces heating and cooling costs\n- Enhances comfort year-round',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer\n2. Must be installing a heat pump HVAC system through EcoHome\n3. Include attic insulation in your Rebate Application\n4. Get approval before work begins; funds reserved for 120 days\n5. Take before and after photos with a ruler showing insulation depth\n6. Submit Rebate Claim with itemized invoice, permit, and photos',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-ecohome-prewire': {
    name: 'EcoHome Circuit Prewiring Rebate',
    description:
      'San Jose Clean Energy offers rebates for prewiring EV charger, dryer, and cooking circuits when done alongside an EcoHome heat pump water heater or heat pump HVAC project, preparing homes for future electric appliances.',
    what_they_offer:
      '- $500 each for EV, dryer, or cooking circuit prewiring\n- $750 each for Environmental Justice Community qualified residents\n- $250 for a circuit pauser/splitter device\n- One rebate per circuit type per home\n- No EV charger needed to get the EV circuit rebate\n- Must be paired with a heat pump water heater or heat pump HVAC rebate',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer\n2. Must be installing a heat pump water heater or heat pump HVAC through EcoHome\n3. Include circuit prewiring in your Rebate Application\n4. Get approval before work begins; funds reserved for 120 days\n5. Complete work and pass final permit inspection\n6. Submit Rebate Claim with itemized invoice listing circuits and photos',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'sjce-ev-new': {
    name: 'New EV Instant Rebate',
    description:
      'San Jose Clean Energy offers instant rebates on new electric vehicles for income-qualified residents, making EV ownership more accessible for lower-income households.',
    what_they_offer:
      '- $3,000 instant rebate on a new EV (starting September 15, 2026; was $4,000)\n- Maximum vehicle price $50,000 (starting September 15, 2026)\n- Works for buying or leasing\n- For battery electric vehicles only (no plug-in hybrids)\n- Applied at point of sale at participating dealerships\n- One rebate per service address per year; can combine with other incentives',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer; vehicle registered at your SJCE home address\n2. Qualify by being enrolled in CARE, FERA, or SJ Cares, or by being approved for Clean Cars for All or DCAP\n3. CARE, FERA, and SJ Cares customers apply online and receive a rebate code\n4. Or, if approved for Clean Cars for All or DCAP, bring your award letter and ID to the dealer\n5. Share your rebate code with a participating dealership\n6. Codes valid through June 30, 2027 unless funds run out',
    timeframe: 'Program year through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'sjce-ev-used': {
    name: 'Used EV Instant Rebate',
    description:
      'San Jose Clean Energy provides instant rebates on used electric vehicles for income-qualified residents, offering an affordable pathway to EV ownership.',
    what_they_offer:
      '- $1,750 instant rebate on a used EV (starting September 15, 2026; was $2,000)\n- Maximum vehicle price $50,000 (starting September 15, 2026)\n- Works for buying or leasing\n- For battery electric vehicles only (no plug-in hybrids)\n- Applied at point of sale at participating dealerships\n- One rebate per service address per year; can combine with other incentives',
    how_to_get_it:
      '1. Must be a San Jose Clean Energy customer; vehicle registered at your SJCE home address\n2. Qualify by being enrolled in CARE, FERA, or SJ Cares, or by being approved for Clean Cars for All or DCAP\n3. CARE, FERA, and SJ Cares customers apply online and receive a rebate code\n4. Or, if approved for Clean Cars for All or DCAP, bring your award letter and ID to the dealer\n5. Share your rebate code with a participating dealership\n6. Codes valid through June 30, 2027 unless funds run out',
    timeframe: 'Program year through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'sjce-peak-rewards': {
    name: 'Peak Rewards Program',
    description:
      "San Jose Clean Energy's Peak Rewards for All program pays residential customers bill credits to reduce electricity usage during peak demand periods, with no penalty for non-participation.",
    what_they_offer:
      '- $1.00 per kWh reduced in summer (May-October)\n- $0.50 per kWh reduced in winter (November-April)\n- Up to 6 earning opportunities per month, usually 4-10 p.m.\n- Alerts typically 24 hours in advance by email or text\n- No penalty for non-participation\n- Credits applied to your PG&E bill quarterly',
    how_to_get_it:
      "1. Must be an SJCE residential customer in San Jose with a PG&E smart meter\n2. Create a FlexSaver account online\n3. Enroll in Peak Rewards for All\n4. Can't be enrolled in another demand response program (like OhmConnect or a PG&E program)\n5. Reduce usage during Peak Rewards Alerts\n6. Earn bill credits based on your reduction",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'sjce-peak-rewards-thermostat': {
    name: 'Peak Rewards for Smart Thermostats',
    description:
      'San Jose Clean Energy pays customers an enrollment bonus and quarterly credits for enrolling eligible smart thermostats in its Peak Rewards for Smart Homes program, with automatic adjustments during peak events.',
    what_they_offer:
      '- $30 enrollment bonus (prepaid card)\n- $9 per summer quarter and $3.50 per winter quarter in bill credits\n- Compatible with Google Nest and Sensi thermostats\n- Thermostat adjusts 2-4 degrees for 2-4 hours, about 3-4 times a month\n- Option to override any adjustment; SJCE never locks thermostats\n- Must take part in at least half of events each quarter to earn quarterly payment',
    how_to_get_it:
      "1. Must be an SJCE residential customer with a PG&E smart meter\n2. Must have a supported Google Nest or Sensi smart thermostat\n3. Select your thermostat brand on the Peak Rewards for Smart Homes page to enroll\n4. Device can't be enrolled in another demand response program\n5. Thermostat auto-adjusts during Peak Rewards Events\n6. Override option always available",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'sjce-peak-rewards-ev-charger': {
    name: 'Peak Rewards for EV Chargers',
    description:
      'San Jose Clean Energy pays EV owners for enrolling an eligible charger or EV in its managed charging program, pausing charging during peak events with an override option, plus a bonus for midday charging.',
    what_they_offer:
      '- $25 enrollment bonus for managed charging\n- $3 per month (paid quarterly) for shifting charging during events\n- Midday Charging Bonus of up to $40 per quarter ($160 per year) for charging 9 a.m.-2 p.m.\n- Enroll a supported charger (such as Emporia) or your EV through the free Optiwatt app\n- Charging paused or reduced 2-4 hours during events, about 3-4 times a month\n- Option to override any pause',
    how_to_get_it:
      "1. Must be an SJCE residential customer with a PG&E smart meter\n2. Have a home charger and a supported charger or EV (check Optiwatt's supported vehicle list)\n3. Enroll through the Peak Rewards for Smart Homes page\n4. Complete a home charging session within 7 days of enrolling\n5. Device can't be enrolled in another demand response or managed charging program\n6. Charging adjusts during events; override option always available",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'sjce-peak-rewards-battery': {
    name: 'Peak Rewards for Battery Storage',
    description:
      'San Jose Clean Energy rewards battery storage owners for enrolling in its Peak Rewards for Smart Homes program, providing both an upfront bonus and ongoing quarterly payments.',
    what_they_offer:
      '- $8 per kWh enrollment bonus, up to $240\n- $0.13 per kWh quarterly bill credit (about $143 per quarter for a 15 kWh battery)\n- Battery used automatically each evening when energy demand is highest\n- Battery never drops below 20% charge, so backup power stays available\n- Available even if you got an SJCE EcoHome battery rebate\n- Helps support the grid and prevent outages',
    how_to_get_it:
      "1. Must be an SJCE residential customer with a PG&E smart meter\n2. Must have a supported battery storage brand\n3. Enroll through the Peak Rewards for Smart Homes page\n4. Battery can't be enrolled in another demand response or virtual power plant program\n5. Battery is managed automatically; no action needed\n6. Receive quarterly credits on your electricity bill",
    timeframe: 'Ongoing',
    link_text: 'Enroll',
  },
  'cpau-rap': {
    name: 'Rate Assistance Program (RAP)',
    description:
      'The City of Palo Alto Utilities Rate Assistance Program provides significant discounts on utility bills for residents with financial need or medical conditions requiring higher utility use.',
    what_they_offer:
      '- 25% off gas charges\n- 35% off electricity charges\n- For households at or below 80% of area median income (as of July 1, 2026)\n- Income limits: $113,700/year for 1 person, $162,400 for 4, $214,400 for 8\n- For medical conditions requiring higher utility use (physician certification)\n- Applied to monthly utility bills',
    how_to_get_it:
      "1. Must be a City of Palo Alto Utilities customer\n2. Qualify by financial need, based on your household's most recent monthly income\n3. Or by medical need, with a physician's certification\n4. Download the RAP application (English, Spanish, Traditional Chinese, or Russian)\n5. Submit application with supporting documentation\n6. Discount applied once approved",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cpau-reap': {
    name: 'Residential Energy Assistance Program (REAP)',
    description:
      "The City of Palo Alto's REAP program provides free home efficiency upgrades, and free electric appliance upgrades for homeowners, to residents enrolled in the Rate Assistance Program, helping reduce utility costs.",
    what_they_offer:
      '- Free LED lighting\n- Free insulation and weatherization (attics, roofs, walls, doors, windows)\n- Free portable induction cooktops\n- Homeowners may also get free heat pump HVAC and heat pump water heater upgrades\n- Homeowners may also get free induction cooktops/ranges and electric dryers\n- Renters are eligible for efficiency upgrades only',
    how_to_get_it:
      "1. Must be a City of Palo Alto Utilities customer\n2. Must be enrolled in the Rate Assistance Program (RAP) for financial need\n3. Home must be under 2,500 square feet and not a short-term rental\n4. Homeowners must live in the home, own no other property, and have investable assets under $500,000\n5. Renters need the property owner's authorization\n6. Enroll in Electrify My Home and select interest in the income-qualified program",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cpau-project-pledge': {
    name: 'ProjectPLEDGE',
    description:
      'ProjectPLEDGE provides one-time utility bill assistance for Palo Alto residents facing sudden hardship such as job loss, loss of a spouse, or unexpected medical expenses, helping cover past-due utility balances.',
    what_they_offer:
      '- One-time utility bill assistance\n- Up to $750 in assistance\n- Covers past-due amounts\n- Credit cannot exceed outstanding balance\n- First come, first served until funds run out\n- Funded through community donations',
    how_to_get_it:
      '1. Must be a City of Palo Alto Utilities residential customer\n2. Must be the customer-of-record on account\n3. Must have past-due utility balance\n4. Show hardship: reduced hours or job loss, recent loss of spouse, or unexpected medical bills\n5. Download the application and send it to Utilities Customer Service\n6. Credit applied to account if approved',
    timeframe: 'While funds last',
    link_text: 'Apply',
  },
  'cpau-hpwh-rebate': {
    name: 'Heat Pump Water Heater Rebate',
    description:
      'City of Palo Alto Utilities offers one of the most generous heat pump water heater rebates in the region, plus a full-service Electrify My Home option with fixed pricing and fast emergency replacement.',
    what_they_offer:
      '- $3,500 rebate for replacing a gas water heater\n- $500 rebate for replacing an electric resistance water heater\n- Full-service Electrify My Home install (65-gallon) for a fixed $3,350 after rebate\n- Emergency or fast replacement within two business days\n- Permit fee rebate up to $638 for stand-alone permits',
    how_to_get_it:
      '1. Must be a City of Palo Alto Utilities customer\n2. For full service, call (650) 713-3411 or sign up for Electrify My Home\n3. To use your own contractor, reserve your rebate in the Rebate Hub before installing\n4. Funds are reserved for up to 120 days\n5. Install and pass final inspection\n6. Submit the final rebate application within 90 days of final inspection',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cpau-hp-hvac-rebate': {
    name: 'Heat Pump HVAC Rebate',
    description:
      'City of Palo Alto Utilities offers rebates for replacing gas furnaces with efficient heat pump HVAC systems that provide both heating and cooling from a single unit, with higher rebates for income-eligible residents.',
    what_they_offer:
      '- $2,500 rebate for heat pump HVAC\n- $5,000 for income-eligible residents\n- Must replace a gas or other fossil fuel heater\n- Add-on rebates for panel upgrades, attic insulation, and new circuits\n- Permit fee rebate up to $638\n- Full-service option through Electrify My Home with fixed pricing',
    how_to_get_it:
      '1. Must be a City of Palo Alto Utilities customer\n2. Reserve your rebate in the Rebate Hub before installing (or use a CPAU Instant Rebate Partner contractor)\n3. Funds are reserved for up to 120 days\n4. Install and pass final inspection\n5. Submit the final rebate application within 90 days of final inspection\n6. Rebate check arrives within about six weeks',
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
  'cpau-gas-meter-removal': {
    name: 'Gas Meter Removal Incentive',
    description:
      "City of Palo Alto Utilities rewards residents who fully electrify their homes and disconnect from natural gas service, supporting the city's sustainability goals.",
    what_they_offer:
      '- $2,500 incentive for gas meter removal\n- Rewards full home electrification\n- Stacks with other electrification rebates\n- Eliminates monthly gas service charges\n- Incentive is taxable income (W-9 required)\n- Supports city climate goals',
    how_to_get_it:
      '1. Must be a City of Palo Alto Utilities customer\n2. Replace all gas appliances with electric\n3. Submit the online Gas Removal for Electrification form to CPAU\n4. Gas meter is removed within about 2-10 business days\n5. Apply for the incentive through the Rebate Hub with proof of meter removal and a W-9\n6. Receive incentive after verification',
    timeframe: 'Ongoing',
    link_text: 'Learn More',
  },
  'cpau-ev-charger-mf-rebate': {
    name: 'EV Charger Rebate for Multi-Family Properties',
    description:
      'City of Palo Alto Utilities provides substantial rebates for installing shared or assigned EV chargers at multi-family properties.',
    what_they_offer:
      '- Up to $80,000 in rebates\n- For shared or assigned EV chargers at multi-family properties\n- Program manager guides you through the whole project\n- Separate incentive available if a transformer upgrade is needed\n- Supports EV adoption in shared spaces\n- Funding is limited',
    how_to_get_it:
      '1. Contact Utilities Program Services to discuss eligibility\n2. Fill out EV Charger Rebate Application (Part 1) to reserve a rebate\n3. Work with a contractor to design the project\n4. Get a permit from Development Services\n5. Install chargers and pass final inspection\n6. Submit EV Charger Rebate Application (Part 2)',
    timeframe: 'While funds last',
    link_text: 'Apply',
  },
  'cpau-transformer-upgrade-rebate': {
    name: 'Transformer Upgrade Rebate Program',
    description:
      'City of Palo Alto Utilities helps offset the cost of electric service and transformer upgrades needed for EV charger installations, making charging infrastructure more affordable.',
    what_they_offer:
      '- Up to $10,000 per single-family home\n- Multi-family properties: up to $10,000 per port, max $100,000 (10 ports)\n- Credits utility service fees for transformer upgrades beyond standard connection fees\n- Outside contractor costs needed to install the transformer also qualify\n- Customer still pays the base fee\n- Funding is limited',
    how_to_get_it:
      '1. Must be a City of Palo Alto Utilities customer\n2. Apply for an EV charger permit\n3. CPAU Engineering tells you if a service or transformer upgrade is needed\n4. Submit the Electric Service Connection Fee Incentive Application\n5. Pay the Advance Engineering Fee and transformer invoice before construction\n6. Finish EV charger installation within 18 months of approval',
    timeframe: 'Ongoing; funding limited',
    link_text: 'Apply',
  },
  'cpau-landscape-conversion': {
    name: 'Landscape Conversion Rebate',
    description:
      'City of Palo Alto offers rebates for converting water-intensive lawns and pools to sustainable, drought-tolerant landscaping through a partnership with Valley Water.',
    what_they_offer:
      "- $4 per square foot for the first 1,000 sq. ft. and $2 per sq. ft. after that (single-family and small multi-family)\n- For converting lawns or swimming pools to low-water-use landscape\n- Palo Alto adds cost sharing on top of Valley Water's base rate\n- Lifetime cap of $6,000 per single-family or small multi-family site (landscape, irrigation, and stormwater rebates combined)\n- Larger rates and caps for commercial and 5+ unit multi-family sites\n- Significant water savings",
    how_to_get_it:
      "1. Must be a City of Palo Alto water customer (well customers don't get cost sharing)\n2. Apply through Valley Water's online application portal before starting\n3. Complete a pre-inspection and submit your project plan and plant list\n4. Wait for a written Notice to Proceed, then finish within 90 days\n5. Request a post-inspection and send photos or receipts\n6. Rebate check arrives 4-6 weeks after approval",
    timeframe: 'Current funding through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'cpau-graywater-rebate': {
    name: 'Graywater Laundry-to-Landscape Rebate',
    description:
      'City of Palo Alto offers rebates for installing graywater systems that reuse washing machine water for landscape irrigation, reducing water consumption.',
    what_they_offer:
      '- $400 rebate for City of Palo Alto Utilities customers ($200 base rate elsewhere)\n- For laundry-to-landscape graywater systems\n- Sends washer rinse water straight to your landscape, no tanks or pumps\n- Good for trees, shrubs, and drought-tolerant plants\n- Reduces potable water use\n- Sustainable water management',
    how_to_get_it:
      '1. Must be a homeowner and City of Palo Alto Utilities customer\n2. Washer should be near an exterior wall, with landscape within about 50 feet and at the same level or downhill\n3. Apply to Valley Water online or by mail\n4. Get application approved before starting any work\n5. Install the system following the California Plumbing Code\n6. Submit final documentation for rebate',
    timeframe: 'Current funding through June 30, 2027 or until funds run out',
    link_text: 'Apply',
  },
  'cpau-stormwater-rebates': {
    name: 'Stormwater Rebates Program',
    description:
      'City of Palo Alto, in partnership with Valley Water, offers rebates for stormwater features that capture and filter rainwater, reducing runoff and protecting local creeks and the Bay.',
    what_they_offer:
      '- Rain barrels: $70 per barrel (40-199 gallons; can be self-installed)\n- Cisterns: $1.00 per gallon (200 gallons or larger; licensed contractor)\n- Rain gardens: $2 per sq. ft. of roof diverted, up to $600 (licensed contractor)\n- Renters can apply with written consent from the property owner\n- Reduces stormwater runoff and protects water quality',
    how_to_get_it:
      "1. Must own the property in Palo Alto, or rent with the owner's written consent\n2. Apply before buying equipment or starting work\n3. Apply for rain barrels, cisterns, and rain gardens through Valley Water's Landscape Rebate Program\n4. Get a building permit if required\n5. Install the feature and submit documentation for rebate",
    timeframe: 'Ongoing',
    link_text: 'Apply',
  },
};

export default { ui, programs };

import type { Lang } from '../utils/paths';

export const SITE_CONFIG = {
  name: 'Hongtao Yu',
  siteUrl: 'https://lanceloy.github.io/HongtaoYu.github.io',
  ga4Id: 'G-ZEPK09RDKH',
  // Paste your full Google Search Console verification code below (only the content="..." value)
  googleSiteVerification: 'ta6i_SKDf5GRtX71c9RYl5s15B7KWOY2Jm77RoHN5xo',
  email: 'hongtaoyu94@gmail.com',
  phone: '+49 174 6646865',
  linkedin: 'https://www.linkedin.com/in/hongtao-yu',
  github: 'https://github.com/Lanceloy',
  // Replace portrait: place image at public/images/avatar.jpg
  avatarPath: '/images/avatar.jpg',
  avatarFallback:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  // Replace CV: place English PDF at public/cv/Hongtao_Yu_CV_2026.pdf
  cvPdfPath: '/cv/Hongtao_Yu_CV_2026.pdf',
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface ScopeColumn {
  heading: string;
  description: string;
  points: string[];
}

export interface LocaleContent {
  metaTitle: string;
  metaDesc: string;
  personJobTitle: string;
  personDescription: string;
  skipToContent: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  nav: {
    home: string;
    work: string;
    journal: string;
    about: string;
    contact: string;
    downloadCv: string;
    cvNote: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    portraitCaption: string;
  };
  outcomesHeading: string;
  outcomes: { figure: string; label: string; context: string }[];
  featuredWorkHeading: string;
  featuredWorkIntro: string;
  featuredWorkReadLabel: string;
  moreWorkHeading: string;
  moreWorkAllLabel: string;
  scopeHeading: string;
  scopeIntro: string;
  scopes: ScopeColumn[];
  experienceHeading: string;
  experiences: ExperienceItem[];
  credentialsHeading: string;
  educationLabel: string;
  languagesLabel: string;
  toolsLabel: string;
  education: {
    period: string;
    degree: string;
    school: string;
    note?: string;
    focus: string;
  }[];
  languages: { name: string; level: string }[];
  toolGroups: { label: string; items: string }[];
  journalHeading: string;
  journalIntro: string;
  journalAllLabel: string;
  journalReadLabel: string;
  contactBand: {
    heading: string;
    body: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    emailDirect: string;
    linkedinLabel: string;
  };
  footer: {
    colNav: string;
    colWork: string;
    colResources: string;
    legalNote: string;
    imprintSummary: string;
  };
  ui: {
    breadcrumbsLabel: string;
    backToWork: string;
    backToJournal: string;
    keyTakeaway: string;
    onThisPage: string;
    relatedArticles: string;
    relatedWork: string;
    allCategories: string;
    showingCount: string;
    noMatches: string;
    resetFilter: string;
    workPageTitle: string;
    workPageSeoTitle: string;
    workPageDesc: string;
    journalPageTitle: string;
    journalPageSeoTitle: string;
    journalPageDesc: string;
    aboutPageTitle: string;
    aboutPageSeoTitle: string;
    aboutPageDesc: string;
    aboutLead: string;
    aboutTargetRolesHeading: string;
    aboutTargetRoles: string[];
    aboutContactHeading: string;
    cvFormatNote: string;
  };
}

export const CONTENT: Record<Lang, LocaleContent> = {
  en: {
    metaTitle: 'Hongtao Yu | Brand Marketing & Retail, Düsseldorf',
    metaDesc:
      'Hongtao Yu is an International Management graduate (Valedictorian, ICN and Bologna) in Düsseldorf with FMCG, e-commerce, and German retail experience.',
    personJobTitle: 'Brand Marketing and Retail Operations',
    personDescription:
      'International Management graduate in Düsseldorf with experience at Barilla Group, Oddys.co, and Go Asia across FMCG innovation, e-commerce growth, and German retail operations.',
    skipToContent: 'Skip to main content',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    nav: {
      home: 'Home',
      work: 'Case Studies',
      journal: 'Journal',
      about: 'About',
      contact: 'Contact',
      downloadCv: 'Download CV',
      cvNote: 'English PDF',
    },
    hero: {
      locationLine: 'Düsseldorf, Germany · Open to full-time roles',
      headline: 'Hongtao Yu. Brand marketing, e-commerce, and retail operations.',
      intro:
        'Valedictorian of the Triple Master in International Management (ICN Business School and University of Bologna). I have built AI-assisted product concepts at Barilla, grown Shopify traffic and creator campaigns at Oddys.co, and executed in-store promotions at Go Asia in Berlin.',
      primaryCta: 'Download CV (PDF)',
      secondaryCta: 'Read case studies',
      portraitAlt: 'Portrait of Hongtao Yu in Düsseldorf, Germany',
      portraitCaption: 'MIEX Triple Master Valedictorian (France, Italy, Germany)',
    },
    outcomesHeading: 'Selected results from recent roles',
    outcomes: [
      { figure: '-50%', label: 'Research cycle', context: 'Synthetic consumer personas at Barilla Group' },
      { figure: '3 of 30+', label: 'Concepts incubated', context: '14-week Gen-AI design thinking sprint at Barilla' },
      { figure: '+10% / -15%', label: 'Visitors / Bounce', context: 'Shopify SEO and UX updates at Oddys.co' },
      { figure: '200 / 5', label: 'Creators / Partners', context: 'Influencer database and active UGC campaigns' },
    ],
    featuredWorkHeading: 'Featured case study',
    featuredWorkIntro: 'A detailed look at how consumer research and generative AI tools shortened early product ideation inside a heritage FMCG team.',
    featuredWorkReadLabel: 'Read full case study',
    moreWorkHeading: 'More projects and research',
    moreWorkAllLabel: 'View all case studies',
    scopeHeading: 'Where I contribute on a team',
    scopeIntro: 'Experience spanning European brand communication, digital acquisition, and physical retail execution in Germany.',
    scopes: [
      {
        heading: 'Brand, shopper, and retail execution',
        description: 'Turning shopper observation and category data into shelf visibility and clear product positioning.',
        points: [
          'Consumer segmentation, category benchmarking, and concept development',
          'Shopper journey mapping from store entrance to point of sale',
          'In-store POS displays, merchandising, and stock coordination in German retail',
          'Cross-functional coordination across marketing, sales, and store teams',
        ],
      },
      {
        heading: 'Digital marketing, UGC, and analytics',
        description: 'Measuring storefront performance, qualifying creators, and testing practical AI workflows.',
        points: [
          'Shopify storefront maintenance, SEO structure, and traffic analysis',
          'Creator database building, outreach qualification, and UGC production',
          'Excel (PivotTables, VLOOKUP), Power BI, and SPSS for campaign and survey analysis',
          'Generative AI persona testing and rapid prototyping in Figma and Canva',
        ],
      },
    ],
    experienceHeading: 'Work history',
    experiences: [
      {
        role: 'Store Assistant (Part-time)',
        company: 'Go Asia',
        location: 'Berlin, Germany',
        period: '03.2026 – 06.2026',
        summary: 'In-store promotional execution and daily retail operations in German grocery retail.',
        highlights: [
          'Set up POS promotions, promotional displays, and shelf placement to support campaign visibility.',
          'Observed local shopper purchase triggers, inventory turnover, and store-floor execution standards.',
        ],
      },
      {
        role: 'Sales and Operations Intern',
        company: 'Oddys.co',
        location: 'Berlin, Germany',
        period: '05.2025 – 09.2025',
        summary: 'E-commerce site optimization, SEO, creator partnerships, and startup operations.',
        highlights: [
          'Increased monthly unique visitors by 10% and lowered bounce rate by 15% via Shopify UX and SEO work.',
          'Built a 200-creator database, qualified over 100 creators, and closed 5 active brand partnerships for UGC.',
          'Created a functional Figma mobile prototype for partner meetings and organized Trello daily workflows.',
        ],
      },
      {
        role: 'Marketing Intern',
        company: 'Barilla Group',
        location: 'Parma, Italy',
        period: '04.2024 – 07.2024',
        summary: 'Consumer insights and generative AI product ideation for FMCG brand innovation.',
        highlights: [
          'Led a 14-week Design Thinking project identifying 4 market segments and 30+ product concepts, advancing 3 into incubation.',
          'Evaluated ChatGPT, Claude, Midjourney, and Adobe Firefly to build synthetic personas and visualize product ideas.',
          'Reduced early market research and concept iteration cycles by 50%.',
        ],
      },
      {
        role: 'HR Intern & Headhunting Intern',
        company: 'Fonterra Trading & Zeshi Enterprise',
        location: 'Shanghai, China',
        period: '12.2021 – 06.2023',
        summary: 'Cross-department hiring coordination, vendor negotiation support, and FMCG talent research.',
        highlights: [
          'Coordinated recruitment workflows across departments and supported HR contract and supplier discussions at Fonterra.',
          'Conducted targeted FMCG candidate mapping and structured client matching at Zeshi Enterprise.',
        ],
      },
    ],
    credentialsHeading: 'Education, languages, and tools',
    educationLabel: 'Education',
    languagesLabel: 'Languages',
    toolsLabel: 'Tools and methods',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: 'Triple Master in International Management (MIEX)',
        school: 'ICN Business School (France and Germany) · University of Bologna (Italy)',
        note: 'Graduated as Valedictorian (Major de promotion)',
        focus: 'Marketing and brand analytics, international strategy, supply chain, and final thesis on brand storytelling.',
      },
      {
        period: '09.2019 – 06.2023',
        degree: 'Bachelor of Management in Human Resource Management',
        school: 'East China University of Science and Technology (Shanghai, China)',
        focus: 'Business management, organizational behavior, and applied statistics.',
      },
    ],
    languages: [
      { name: 'Chinese', level: 'Native' },
      { name: 'English', level: 'C1 (Full professional proficiency)' },
      { name: 'German', level: 'A2 (Progressing toward B1)' },
    ],
    toolGroups: [
      { label: 'Analytics', items: 'Excel (PivotTables, VLOOKUP), Power BI, SPSS, Shopify Analytics' },
      { label: 'Marketing and design', items: 'Figma, Canva, Trello, SCRUM, SEO and GEO' },
      { label: 'AI research stack', items: 'ChatGPT, Claude, Midjourney, Adobe Firefly' },
    ],
    journalHeading: 'Journal',
    journalIntro: 'Notes on European B2B logistics marketing, social media trust, and inbound search changes.',
    journalAllLabel: 'View all articles',
    journalReadLabel: 'Read article',
    contactBand: {
      heading: 'Contact and CV',
      body: 'Based in Düsseldorf and open to brand marketing, shopper marketing, e-commerce, or commercial roles in Germany. Download the English PDF CV or write directly.',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      copyFailed: 'Could not copy automatically. Use the email link instead.',
      emailDirect: 'Send email',
      linkedinLabel: 'LinkedIn profile',
    },
    footer: {
      colNav: 'Pages',
      colWork: 'Case Studies',
      colResources: 'Resources',
      legalNote: 'Düsseldorf, Germany · Personal portfolio, no commercial tracking beyond GA4.',
      imprintSummary: 'Contact: Hongtao Yu, Düsseldorf · hongtaoyu94@gmail.com',
    },
    ui: {
      breadcrumbsLabel: 'Breadcrumb',
      backToWork: 'All case studies',
      backToJournal: 'All articles',
      keyTakeaway: 'Summary',
      onThisPage: 'On this page',
      relatedArticles: 'Related reading',
      relatedWork: 'Related case studies',
      allCategories: 'All',
      showingCount: 'Showing',
      noMatches: 'No entries match this filter.',
      resetFilter: 'Show all entries',
      workPageTitle: 'Case Studies',
      workPageSeoTitle: 'Marketing & Retail Case Studies | Hongtao Yu',
      workPageDesc: 'Detailed project breakdowns across Barilla FMCG innovation, Oddys.co e-commerce growth, dm-drogerie markt retail strategy, and brand storytelling research.',
      journalPageTitle: 'Journal',
      journalPageSeoTitle: 'Marketing & Strategy Journal | Hongtao Yu',
      journalPageDesc: 'Articles on cross-border logistics B2B marketing, social media authenticity, inbound marketing in the zero-click era, and European brand storytelling.',
      aboutPageTitle: 'About and Credentials',
      aboutPageSeoTitle: 'About Hongtao Yu | Credentials & CV, Düsseldorf',
      aboutPageDesc: 'Background, Triple Master Valedictorian honor, languages, tools, and direct contact details for Hongtao Yu in Düsseldorf.',
      aboutLead:
        'I hold a Triple Master in International Management from ICN Business School and the University of Bologna (Valedictorian) and live in Düsseldorf. My background connects European FMCG innovation, early-stage Shopify growth, and hands-on German retail.',
      aboutTargetRolesHeading: 'Target roles in Germany',
      aboutTargetRoles: [
        'Brand Marketing and Junior Brand Management',
        'Shopper Marketing and Trade Marketing',
        'E-Commerce Operations and Digital Growth',
        'Retail Operations and Commercial Management Trainee Programs',
      ],
      aboutContactHeading: 'Direct contact',
      cvFormatNote: 'PDF, English version (2026)',
    },
  },

  de: {
    metaTitle: 'Hongtao Yu | Brand Marketing & Retail, Düsseldorf',
    metaDesc:
      'Hongtao Yu, Jahrgangsbester (Valedictorian) im Triple Master International Management in Düsseldorf. Praxis bei Barilla, Oddys.co und Go Asia.',
    personJobTitle: 'Brand Marketing und Retail Operations',
    personDescription:
      'Absolvent im International Management in Düsseldorf mit Erfahrung bei Barilla Group, Oddys.co und Go Asia in FMCG-Innovation, E-Commerce und deutschem Einzelhandel.',
    skipToContent: 'Zum Hauptinhalt springen',
    menuOpenLabel: 'Navigationsmenü öffnen',
    menuCloseLabel: 'Navigationsmenü schließen',
    nav: {
      home: 'Startseite',
      work: 'Fallstudien',
      journal: 'Journal',
      about: 'Profil',
      contact: 'Kontakt',
      downloadCv: 'Lebenslauf laden',
      cvNote: 'Englisches PDF',
    },
    hero: {
      locationLine: 'Düsseldorf, Deutschland · Offen für Vollzeitpositionen',
      headline: 'Hongtao Yu. Brand Marketing, E-Commerce und Retail Operations.',
      intro:
        'Jahrgangsbester (Valedictorian) im Triple Master International Management (ICN Business School und Universität Bologna). Ich habe bei Barilla KI-gestützte Produktkonzepte entwickelt, bei Oddys.co Shopify-Traffic und Creator-Kampagnen ausgebaut und bei Go Asia in Berlin POS-Aktionen umgesetzt.',
      primaryCta: 'Lebenslauf herunterladen (EN PDF)',
      secondaryCta: 'Fallstudien ansehen',
      portraitAlt: 'Porträt von Hongtao Yu in Düsseldorf',
      portraitCaption: 'MIEX Triple Master Jahrgangsbester (Frankreich, Italien, Deutschland)',
    },
    outcomesHeading: 'Ausgewählte Ergebnisse aus bisherigen Stationen',
    outcomes: [
      { figure: '-50 %', label: 'Research-Zyklus', context: 'Synthetische Personas bei der Barilla Group' },
      { figure: '3 von 30+', label: 'Konzepte inkubiert', context: '14-wöchiger Gen-AI-Sprint bei Barilla' },
      { figure: '+10 % / -15 %', label: 'Besucher / Absprungrate', context: 'Shopify-SEO und UX-Optimierung bei Oddys.co' },
      { figure: '200 / 5', label: 'Creator / Partner', context: 'Influencer-Datenbank und aktive UGC-Kampagnen' },
    ],
    featuredWorkHeading: 'Ausgewählte Fallstudie',
    featuredWorkIntro: 'Ein konkreter Einblick, wie Konsumentenforschung und generative KI die frühe Produktentwicklung in einem FMCG-Konzern verkürzt haben.',
    featuredWorkReadLabel: 'Fallstudie lesen',
    moreWorkHeading: 'Weitere Projekte und Forschung',
    moreWorkAllLabel: 'Alle Fallstudien ansehen',
    scopeHeading: 'Wo ich ein Team konkret unterstütze',
    scopeIntro: 'Praxiserfahrung an der Schnittstelle aus europäischer Markenarbeit, digitalem Wachstum und deutschem Lebensmitteleinzelhandel.',
    scopes: [
      {
        heading: 'Marke, Shopper und POS-Umsetzung',
        description: 'Kundenbeobachtung und Kategoriedaten in klare Positionierung und Sichtbarkeit am Regal übersetzen.',
        points: [
          'Marktsegmentierung, Wettbewerbsanalyse und Produktkonzepte',
          'Shopper Journey Mapping vom Markteingang bis zum Point of Sale',
          'POS-Promotions, Zweitplatzierungen und Warenfluss im deutschen Handel',
          'Abstimmung zwischen Marketing, Vertrieb und Filialteams',
        ],
      },
      {
        heading: 'Digitales Marketing, UGC und Analyse',
        description: 'Shop-Performance messen, passende Creator gewinnen und pragmatische KI-Workflows einsetzen.',
        points: [
          'Shopify-Pflege, SEO-Struktur und laufende Traffic-Auswertung',
          'Aufbau von Creator-Datenbanken, Akquise und UGC-Steuerung',
          'Excel (PivotTables, SVERWEIS), Power BI und SPSS für Auswertungen',
          'KI-gestützte Personas sowie Klick-Prototypen in Figma und Canva',
        ],
      },
    ],
    experienceHeading: 'Berufserfahrung',
    experiences: [
      {
        role: 'Store Assistant (Teilzeit)',
        company: 'Go Asia',
        location: 'Berlin, Deutschland',
        period: '03.2026 – 06.2026',
        summary: 'Umsetzung von POS-Aktionen und laufende Filialprozesse im deutschen Einzelhandel.',
        highlights: [
          'Aufbau von POS-Promotions, Aktionsflächen und Produktplatzierungen zur Erhöhung der Sichtbarkeit.',
          'Direkter Einblick in Kaufimpulse, Warenverfügbarkeit und Abläufe auf der Verkaufsfläche.',
        ],
      },
      {
        role: 'Sales und Operations Praktikant',
        company: 'Oddys.co',
        location: 'Berlin, Deutschland',
        period: '05.2025 – 09.2025',
        summary: 'E-Commerce-Optimierung, SEO, Creator-Partnerschaften und operative Prozesse im Startup.',
        highlights: [
          'Steigerung der monatlichen Unique Visitors um 10 % und Senkung der Absprungrate um 15 % durch Shopify- und SEO-Maßnahmen.',
          'Aufbau einer Datenbank mit 200 Creatorn, Qualifizierung von über 100 Profilen und Abschluss von 5 aktiven Kooperationen.',
          'Erstellung eines funktionalen Figma-App-Prototyps für Partnergespräche sowie Strukturierung von Trello-Workflows.',
        ],
      },
      {
        role: 'Marketing Praktikant',
        company: 'Barilla Group',
        location: 'Parma, Italien',
        period: '04.2024 – 07.2024',
        summary: 'Konsumenten-Insights und KI-gestützte Produktideen in der FMCG-Markeninnovation.',
        highlights: [
          'Leitung einer 14-wöchigen Design-Thinking-Initiative mit 4 Zielsegmenten und über 30 Konzepten, davon 3 in der Inkubation.',
          'Einsatz von ChatGPT, Claude, Midjourney und Adobe Firefly für synthetische Personas und Konzeptvisualisierung.',
          'Verkürzung früher Marktforschungs- und Iterationszyklen um 50 %.',
        ],
      },
      {
        role: 'HR- und Headhunting-Praktika',
        company: 'Fonterra Trading & Zeshi Enterprise',
        location: 'Shanghai, China',
        period: '12.2021 – 06.2023',
        summary: 'Abteilungsübergreifendes Recruiting, Vertragsunterstützung und FMCG-Marktrecherche.',
        highlights: [
          'Koordination von Bewerbungsprozessen und Unterstützung bei Lieferanten- und Vertragsgesprächen bei Fonterra.',
          'Gezielte FMCG-Kandidatensuche und datengestütztes Profil-Matching bei Zeshi Enterprise.',
        ],
      },
    ],
    credentialsHeading: 'Ausbildung, Sprachen und Werkzeuge',
    educationLabel: 'Ausbildung',
    languagesLabel: 'Sprachen',
    toolsLabel: 'Werkzeuge und Methoden',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: 'Triple Master in International Management (MIEX)',
        school: 'ICN Business School (Frankreich und Deutschland) · Universität Bologna (Italien)',
        note: 'Abschluss als Jahrgangsbester (Major de promotion / Valedictorian)',
        focus: 'Marketing und Brand Analytics, internationale Strategie, Supply Chain sowie Masterarbeit zu Brand Storytelling.',
      },
      {
        period: '09.2019 – 06.2023',
        degree: 'Bachelor of Management in Human Resource Management',
        school: 'East China University of Science and Technology (Shanghai, China)',
        focus: 'Betriebswirtschaft, Organisationspsychologie und angewandte Statistik.',
      },
    ],
    languages: [
      { name: 'Chinesisch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'C1 (Verhandlungssicher)' },
      { name: 'Deutsch', level: 'A2 (Aktuell auf dem Weg zu B1)' },
    ],
    toolGroups: [
      { label: 'Analyse', items: 'Excel (PivotTables, SVERWEIS), Power BI, SPSS, Shopify Analytics' },
      { label: 'Marketing und Gestaltung', items: 'Figma, Canva, Trello, SCRUM, SEO und GEO' },
      { label: 'KI-Werkzeuge', items: 'ChatGPT, Claude, Midjourney, Adobe Firefly' },
    ],
    journalHeading: 'Journal',
    journalIntro: 'Beiträge über europäisches B2B-Logistik-Marketing, Glaubwürdigkeit in sozialen Medien und Inbound-Suche.',
    journalAllLabel: 'Alle Artikel ansehen',
    journalReadLabel: 'Artikel lesen',
    contactBand: {
      heading: 'Kontakt und Lebenslauf',
      body: 'Standort Düsseldorf, offen für Positionen im Brand Marketing, Shopper Marketing, E-Commerce oder Vertrieb in Deutschland. Laden Sie den englischen Lebenslauf als PDF herunter oder schreiben Sie direkt.',
      copyEmail: 'E-Mail kopieren',
      copied: 'E-Mail kopiert',
      copyFailed: 'Automatisches Kopieren nicht möglich. Bitte den E-Mail-Link nutzen.',
      emailDirect: 'E-Mail schreiben',
      linkedinLabel: 'LinkedIn-Profil',
    },
    footer: {
      colNav: 'Seiten',
      colWork: 'Fallstudien',
      colResources: 'Ressourcen',
      legalNote: 'Düsseldorf, Deutschland · Persönliches Portfolio ohne Werbetracking außer GA4.',
      imprintSummary: 'Kontakt: Hongtao Yu, Düsseldorf · hongtaoyu94@gmail.com',
    },
    ui: {
      breadcrumbsLabel: 'Brotkrumennavigation',
      backToWork: 'Alle Fallstudien',
      backToJournal: 'Alle Artikel',
      keyTakeaway: 'Kurzfassung',
      onThisPage: 'Auf dieser Seite',
      relatedArticles: 'Passende Artikel',
      relatedWork: 'Passende Fallstudien',
      allCategories: 'Alle',
      showingCount: 'Angezeigt:',
      noMatches: 'Keine Einträge für diesen Filter gefunden.',
      resetFilter: 'Alle Einträge anzeigen',
      workPageTitle: 'Fallstudien',
      workPageSeoTitle: 'Marketing- & Retail-Fallstudien | Hongtao Yu',
      workPageDesc: 'Projektberichte zu Barilla FMCG-Innovation, Oddys.co E-Commerce-Wachstum, dm-drogerie markt und Brand Storytelling.',
      journalPageTitle: 'Journal',
      journalPageSeoTitle: 'Journal für Marketing & Strategie | Hongtao Yu',
      journalPageDesc: 'Fachartikel zu B2B-Logistik-Marketing in Europa, Social Media Authentizität, Inbound Marketing und Markenstrategie.',
      aboutPageTitle: 'Profil und Qualifikationen',
      aboutPageSeoTitle: 'Über Hongtao Yu | Profil & Lebenslauf, Düsseldorf',
      aboutPageDesc: 'Werdegang, Valedictorian-Auszeichnung, Sprachkenntnisse, Werkzeuge und direkter Kontakt zu Hongtao Yu in Düsseldorf.',
      aboutLead:
        'Ich habe den Triple Master in International Management an der ICN Business School und der Universität Bologna als Jahrgangsbester abgeschlossen und lebe in Düsseldorf. Meine Erfahrung verbindet europäische FMCG-Innovation, E-Commerce-Wachstum und Praxis im deutschen Handel.',
      aboutTargetRolesHeading: 'Gesuchte Positionen in Deutschland',
      aboutTargetRoles: [
        'Brand Marketing und Junior Brand Management',
        'Shopper Marketing und Trade Marketing',
        'E-Commerce Operations und Digitales Marketing',
        'Retail Operations und Commercial Traineeprogramme',
      ],
      aboutContactHeading: 'Direkter Kontakt',
      cvFormatNote: 'PDF, englische Fassung (2026)',
    },
  },

  zh: {
    metaTitle: '于洪涛 Hongtao Yu | 品牌营销与欧洲零售运营（杜塞尔多夫）',
    metaDesc:
      '于洪涛个人主页，现居德国杜塞尔多夫。ICN 商学院与博洛尼亚大学国际管理三硕士全届第一，拥有百味来快消创新、电商增长与德国本土零售经验。',
    personJobTitle: '品牌营销与零售运营',
    personDescription:
      '现居德国杜塞尔多夫的国际管理硕士毕业生（全届第一），曾就职于百味来集团、Oddys.co 与 Go Asia，覆盖快消创新、独立站增长与德国零售执行。',
    skipToContent: '跳至正文内容',
    menuOpenLabel: '打开导航菜单',
    menuCloseLabel: '关闭导航菜单',
    nav: {
      home: '首页',
      work: '案例复盘',
      journal: '随笔',
      about: '关于',
      contact: '联系',
      downloadCv: '下载简历',
      cvNote: '英文版 PDF',
    },
    hero: {
      locationLine: '德国杜塞尔多夫 · 寻找全职营销与商业运营岗位',
      headline: '于洪涛。品牌营销、电商增长与德国零售运营。',
      intro:
        '法国 ICN 商学院与意大利博洛尼亚大学国际管理三硕士全届第一（Valedictorian）。曾在百味来推进 AI 辅助新品概念孵化，在柏林初创 Oddys.co 负责 Shopify 增长与红人合作，并在德国 Go Asia 门店一线执行 POS 促销。',
      primaryCta: '下载简历（英文 PDF）',
      secondaryCta: '查看案例复盘',
      portraitAlt: '于洪涛在德国杜塞尔多夫的个人肖像',
      portraitCaption: 'MIEX 国际管理三硕士全届第一（法 · 意 · 德）',
    },
    outcomesHeading: '近期工作的可量化结果',
    outcomes: [
      { figure: '-50%', label: '调研迭代周期', context: '百味来 AI 合成消费者画像项目' },
      { figure: '3 / 30+', label: '概念进入孵化', context: '百味来 14 周生成式 AI 设计思维项目' },
      { figure: '+10% / -15%', label: '月访客 / 跳出率', context: 'Oddys.co 独立站 SEO 与页面体验优化' },
      { figure: '200 / 5', label: '创作者库 / 签约', context: '垂直达人筛选建库与 UGC 内容合作' },
    ],
    featuredWorkHeading: '重点案例复盘',
    featuredWorkIntro: '详细拆解如何在欧洲快消企业内部，用消费者洞察与生成式 AI 压缩新品前期验证周期。',
    featuredWorkReadLabel: '阅读完整案例',
    moreWorkHeading: '更多项目与研究',
    moreWorkAllLabel: '查看全部案例',
    scopeHeading: '在团队中能承接的工作',
    scopeIntro: '横跨欧洲快消品牌沟通、线上独立站获客，以及德国本地零售货架执行。',
    scopes: [
      {
        heading: '品牌策略、购物者洞察与零售落地',
        description: '把消费者调研和品类数据转化为清晰的货架可见度与产品定位。',
        points: [
          '目标人群细分、竞品品类对标与新品概念拆解',
          '从进店动线到 POS 成交触点的购物者旅程梳理',
          '德国零售门店的 POS 促销搭台、陈列维护与库存配合',
          '市场、销售与门店团队之间的跨部门沟通推进',
        ],
      },
      {
        heading: '数字营销、红人 UGC 与数据分析',
        description: '围绕独立站流量表现、创作者筛选与实用 AI 工作流展开执行。',
        points: [
          'Shopify 独立站维护、SEO 基础结构与访问数据分析',
          '创作者数据库搭建、互动率筛选与 UGC 合作推进',
          'Excel（数据透视表、VLOOKUP）、Power BI 与 SPSS 数据分析',
          '生成式 AI 合成画像验证，以及 Figma 与 Canva 快速原型制作',
        ],
      },
    ],
    experienceHeading: '工作经历',
    experiences: [
      {
        role: '门店零售助理（兼职）',
        company: 'Go Asia',
        location: '德国 · 柏林',
        period: '03.2026 – 06.2026',
        summary: '在德国本地商超一线执行 POS 促销、货架陈列与日常门店运营。',
        highlights: [
          '落地门店 POS 促销搭台、主题陈列与货架摆放，提升活动可见度与顾客互动。',
          '一线积累德国商超的库存流转、补货节奏及本地消费者的即时购买习惯。',
        ],
      },
      {
        role: '销售与运营实习生',
        company: 'Oddys.co',
        location: '德国 · 柏林',
        period: '05.2025 – 09.2025',
        summary: '负责初创品牌的 Shopify 独立站优化、SEO 获客、红人建联与协作流程。',
        highlights: [
          '通过整合数字营销与 SEO 优化，使月独立访客增长 10%，页面跳出率下降 15%。',
          '建立 200 位创作者数据库，筛选评估 100+ 达人并签约 5 项活跃品牌合作以产出 UGC。',
          '用 Figma 制作可交互移动端原型支持对外路演，并用 Trello 梳理团队日常交付流。',
        ],
      },
      {
        role: '市场实习生',
        company: 'Barilla Group（百味来集团）',
        location: '意大利 · 帕尔马',
        period: '04.2024 – 07.2024',
        summary: '在快消品牌创新团队中推进消费者研究与生成式 AI 概念开发。',
        highlights: [
          '主导 14 周设计思维项目，定位 4 个高潜力细分人群并产出 30+ 产品概念，推动 3 个进入官方孵化。',
          '评估并落地 ChatGPT、Claude、Midjourney 与 Adobe Firefly，构建合成画像与视觉原型。',
          '借助 AI 合成调研将前期市场研究与概念迭代周期压缩 50%。',
        ],
      },
      {
        role: '人力资源与猎头实习生',
        company: '恒天然（Fonterra）& 泽石企管',
        location: '中国 · 上海',
        period: '12.2021 – 06.2023',
        summary: '积累跨部门招聘协调、供应商合同支持与快消行业定向寻访经验。',
        highlights: [
          '在恒天然协调多部门招聘进度，支持 HR 合同与供应商沟通工作。',
          '在泽石企管针对快消客户开展定向寻访与数据化候选人评估匹配。',
        ],
      },
    ],
    credentialsHeading: '教育背景、语言与工具',
    educationLabel: '教育背景',
    languagesLabel: '工作语言',
    toolsLabel: '常用工具与方法',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: '国际管理三硕士学位（MIEX 项目）',
        school: '法国 ICN 商学院（法国 / 德国）· 意大利博洛尼亚大学',
        note: '全届第一毕业（Major de promotion / Valedictorian）',
        focus: '市场营销与品牌分析、国际战略、供应链管理，毕业论文研究感性与理性品牌叙事。',
      },
      {
        period: '09.2019 – 06.2023',
        degree: '人力资源管理 · 管理学学士',
        school: '华东理工大学（中国 · 上海）',
        focus: '企业管理、组织行为学与应用统计学。',
      },
    ],
    languages: [
      { name: '中文', level: '母语' },
      { name: '英语', level: 'C1（流利工作语言）' },
      { name: '德语', level: 'A2（正向 B1 进阶）' },
    ],
    toolGroups: [
      { label: '数据分析', items: 'Excel（数据透视表、VLOOKUP）、Power BI、SPSS、Shopify Analytics' },
      { label: '营销与设计', items: 'Figma、Canva、Trello、SCRUM、SEO 与 GEO' },
      { label: 'AI 调研工具', items: 'ChatGPT、Claude、Midjourney、Adobe Firefly' },
    ],
    journalHeading: '行业随笔',
    journalIntro: '关于出海物流 B2B 营销、社交媒体信任与零点击时代集客策略的观察记录。',
    journalAllLabel: '查看全部文章',
    journalReadLabel: '阅读全文',
    contactBand: {
      heading: '联系与简历下载',
      body: '现居德国杜塞尔多夫，开放品牌营销、购物者营销、电商运营与商业管培类全职机会。可直接下载英文版 PDF 简历或邮件联系。',
      copyEmail: '复制邮箱',
      copied: '已复制邮箱',
      copyFailed: '无法自动复制，请直接点击邮件链接联系。',
      emailDirect: '发送邮件',
      linkedinLabel: 'LinkedIn 主页',
    },
    footer: {
      colNav: '导航',
      colWork: '案例复盘',
      colResources: '索引与文件',
      legalNote: '德国杜塞尔多夫 · 个人作品集站点，除基础 GA4 外无商业广告追踪。',
      imprintSummary: '联系：于洪涛（Hongtao Yu），杜塞尔多夫 · hongtaoyu94@gmail.com',
    },
    ui: {
      breadcrumbsLabel: '面包屑导航',
      backToWork: '全部案例复盘',
      backToJournal: '全部随笔',
      keyTakeaway: '核心结论',
      onThisPage: '本页目录',
      relatedArticles: '延伸阅读',
      relatedWork: '相关案例复盘',
      allCategories: '全部',
      showingCount: '当前显示',
      noMatches: '该分类下暂无内容。',
      resetFilter: '查看全部',
      workPageTitle: '案例复盘',
      workPageSeoTitle: '品牌营销与零售案例复盘 | 于洪涛',
      workPageDesc: '涵盖百味来 AI 新品创新、Oddys.co 独立站与 UGC 增长、dm-drogerie markt 零售方案及品牌叙事论文的详细复盘。',
      journalPageTitle: '行业随笔',
      journalPageSeoTitle: '营销与策略随笔 | 于洪涛',
      journalPageDesc: '记录出海物流 B2B 营销、社交媒体真实感、零点击时代集客营销与欧洲品牌叙事的思考。',
      aboutPageTitle: '关于与资质背景',
      aboutPageSeoTitle: '关于于洪涛 | 学历荣誉与简历，杜塞尔多夫',
      aboutPageDesc: '于洪涛的个人简介、国际管理三硕士全届第一荣誉、多语能力、常用工具与杜塞尔多夫联系方式。',
      aboutLead:
        '我毕业于法国 ICN 商学院与意大利博洛尼亚大学联合国际管理三硕士项目（全届第一），现居德国杜塞尔多夫。工作经历串联了欧洲快消创新、电商独立站增长与德国商超零售一线。',
      aboutTargetRolesHeading: '德国求职目标方向',
      aboutTargetRoles: [
        '品牌营销（Brand Marketing）与初级品牌管理',
        '购物者营销（Shopper Marketing）与渠道行销',
        '电商运营（E-Commerce Operations）与数字增长',
        '零售运营与企业商业管培生（Commercial Trainee）',
      ],
      aboutContactHeading: '直接联系',
      cvFormatNote: '英文版 PDF（2026）',
    },
  },
};

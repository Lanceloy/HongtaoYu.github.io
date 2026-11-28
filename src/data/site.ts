import type { Lang } from '../utils/paths';

export const SITE_CONFIG = {
  name: 'Hongtao Yu',
  siteUrl: 'https://lanceloy.github.io/HongtaoYu.github.io',
  ga4Id: 'G-ZEPK09RDKH',
  email: 'hongtaoyu94@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hongtao-yu',
  github: 'https://github.com/Lanceloy',
  // ★ 更换头像：将新图片放到 public/images/ 下并改这里的文件名
  avatarPath: '/images/avatar.jpg',
  avatarFallback:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  // ★ 更换简历：将新 PDF 放到 public/cv/ 下并改这里的文件名
  cvPdfPath: '/cv/Hongtao_Yu_CV_2026.pdf',
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  accent: 'rational' | 'growth' | 'emotional';
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  tag: string;
  title: string;
  answerFirst: string;
  details: string;
  metrics: string[];
  accent: 'rational' | 'emotional' | 'growth';
}

export interface LocaleContent {
  metaTitle: string;
  metaDesc: string;
  nav: {
    about: string;
    capabilities: string;
    experience: string;
    projects: string;
    blog: string;
    downloadCv: string;
    cvTooltip: string;
  };
  hero: {
    badge: string;
    titlePart1: string;
    titleHighlight1: string;
    titleConnector: string;
    titleHighlight2: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    valedictorianCaption: string;
  };
  metrics: { value: string; label: string; sub: string }[];
  bentoTitle: string;
  bentoSubtitle: string;
  bentoCards: {
    tag: string;
    title: string;
    desc: string;
    items: string[];
    span?: string;
  }[];
  experienceTitle: string;
  experiences: ExperienceItem[];
  projectsTitle: string;
  projects: ProjectItem[];
  educationTitle: string;
  education: {
    period: string;
    degree: string;
    school: string;
    badge?: string;
    focus: string;
  }[];
  blogSection: {
    title: string;
    subtitle: string;
    viewAll: string;
    readArticle: string;
    emptyNote: string;
  };
  footer: {
    heading: string;
    sub: string;
    copyEmail: string;
    copied: string;
  };
}

export const CONTENT: Record<Lang, LocaleContent> = {
  en: {
    metaTitle: 'Hongtao Yu | Marketing Strategy, International Management & Growth',
    metaDesc:
      'Portfolio of Hongtao Yu — Valedictorian in International Management (ICN & Bologna), based in Düsseldorf. Bridging AI-driven marketing strategy, FMCG innovation, e-commerce growth, and German retail insight.',
    nav: {
      about: 'About',
      capabilities: 'Strengths',
      experience: 'Experience',
      projects: 'Case Studies',
      blog: 'Blog',
      downloadCv: 'Download CV (EN)',
      cvTooltip: 'English PDF · 2026 Edition',
    },
    hero: {
      badge: 'Based in Düsseldorf, Germany · Open to Marketing & Commercial Roles',
      titlePart1: 'Bridging',
      titleHighlight1: 'AI-Driven Strategy',
      titleConnector: '&',
      titleHighlight2: 'Human Brand Storytelling.',
      intro:
        "I'm Hongtao Yu — Valedictorian of the Triple Master's in International Management (ICN Business School & University of Bologna). A fast-learning hybrid marketer uniting FMCG innovation, e-commerce SEO/UGC growth, and hands-on German retail execution.",
      ctaPrimary: 'Download CV (EN PDF)',
      ctaSecondary: 'Explore Case Studies',
      valedictorianCaption: 'Major de promotion · Valedictorian (FR · IT · DE)',
    },
    metrics: [
      { value: 'Top 1', label: 'Valedictorian', sub: 'Triple Master’s in Int. Management' },
      { value: '-50%', label: 'Research Cycle', sub: 'Gen-AI Personas & 3 Incubated Concepts @ Barilla' },
      { value: '+10% / -15%', label: 'Traffic / Bounce', sub: 'SEO & 200-Creator UGC Engine @ Oddys.co' },
      { value: '3 Markets', label: 'CN · IT · DE', sub: 'Chinese (Native) · English (C1) · German (A2→B1)' },
    ],
    bentoTitle: 'Hybrid Capabilities',
    bentoSubtitle: 'Combining structured international management with rapid hands-on execution.',
    bentoCards: [
      {
        tag: '01 · Brand & Consumer Insight',
        title: 'FMCG Innovation & Storytelling',
        desc: 'Translating consumer psychology and shopper journeys into differentiated positioning and product concepts.',
        items: ['Brand Storytelling', 'Consumer Insights', 'Market Segmentation', 'Shopper Journey Mapping', 'Competitor Analysis'],
        span: 'md:col-span-2',
      },
      {
        tag: '02 · Exploration & Tech',
        title: 'AI-Native Marketing & Analytics',
        desc: 'Rapidly adopting emerging AI tools to accelerate ideation, synthetic persona testing, and performance analysis.',
        items: ['Gen-AI Workflows', 'Synthetic Personas', 'Power BI', 'SPSS', 'Excel (Pivot/VLOOKUP)', 'SEO & GEO'],
      },
      {
        tag: '03 · Digital & Offline Execution',
        title: 'Omnichannel Growth & German Retail',
        desc: 'Hands-on across both digital funnels (Shopify, UGC, Figma) and physical German retail floors (POS promotions & merchandising).',
        items: ['Shopify Analytics', 'UGC & Influencer Outreach', 'POS Promotions', 'Merchandising', 'Figma & Canva', 'Trello / SCRUM'],
        span: 'md:col-span-2',
      },
      {
        tag: '04 · Cross-Cultural Edge',
        title: 'Fast Learner Across Borders',
        desc: 'Studied and worked across China, France, Italy, and Germany—adaptable to startups and heritage enterprises alike.',
        items: ['Chinese (Native)', 'English (C1)', 'German (A2→B1)', 'Cross-Functional Ops'],
      },
    ],
    experienceTitle: 'Professional Experience',
    experiences: [
      {
        role: 'Store Assistant (Part-time)',
        company: 'Go Asia',
        location: 'Berlin, Germany',
        period: '03.2026 – 06.2026',
        accent: 'growth',
        summary: 'Grounded my European brand theory in real German grocery retail and point-of-sale shopper behavior.',
        highlights: [
          'Executed POS promotions, promotional displays, and strategic product placement to lift campaign visibility and shopper engagement.',
          'Gained first-hand insight into German retail floor operations, inventory flow, and consumer purchase triggers.',
        ],
      },
      {
        role: 'Sales & Operations Intern',
        company: 'Oddys.co',
        location: 'Berlin, Germany',
        period: '05.2025 – 09.2025',
        accent: 'rational',
        summary: 'Owned end-to-end e-commerce growth, SEO optimization, and creator-led UGC acquisition in a fast-moving startup.',
        highlights: [
          'Drove +10% monthly unique visitors and -15% bounce rate through integrated digital marketing, Shopify UX improvements, and SEO.',
          'Built a 200-creator database, qualified 100+ influencers, and secured 5 active brand partnerships generating high-converting UGC.',
          'Designed functional Figma mobile prototypes for partner pitches and established Trello operational workflows.',
        ],
      },
      {
        role: 'Marketing Intern (Innovation)',
        company: 'Barilla Group',
        location: 'Parma, Italy',
        period: '04.2024 – 07.2024',
        accent: 'emotional',
        summary: 'Pioneered generative AI workflows inside a heritage FMCG leader to accelerate consumer insight and product incubation.',
        highlights: [
          'Spearheaded a 14-week Design Thinking initiative with Gen-AI, uncovering 4 high-potential segments and 30+ concepts—advancing 3 into official incubation.',
          'Evaluated and deployed ChatGPT, Claude, Midjourney, and Adobe Firefly to build synthetic consumer personas and concept visuals.',
          'Cut market research and ideation iteration cycles by 50% while scaling cross-functional brainstorming output.',
        ],
      },
      {
        role: 'HR & Headhunting Internships',
        company: 'Fonterra Trading & Zeshi Enterprise',
        location: 'Shanghai, China',
        period: '12.2021 – 06.2023',
        accent: 'rational',
        summary: 'Built early commercial empathy, stakeholder negotiation, and FMCG market mapping fundamentals.',
        highlights: [
          'Coordinated cross-departmental hiring and supported HR contract & vendor negotiations at Fonterra.',
          'Executed targeted FMCG talent mapping and data-informed candidate evaluation at Zeshi.',
        ],
      },
    ],
    projectsTitle: 'Selected Case Studies & Research',
    projects: [
      {
        tag: 'Master’s Thesis · Empirical Research',
        title: 'Emotional vs. Rational Brand Storytelling',
        answerFirst: 'Conclusion: Emotional narratives drive significantly higher recall, while rational proof points are essential to close trust in high-consideration purchases.',
        details: 'Analyzed how emotional versus rational brand messaging shapes consumer trust and perception across cultural contexts, forming the strategic backbone of my dual-track marketing approach.',
        metrics: ['Consumer Trust', 'Cross-Cultural Insights', 'SPSS Analytics'],
        accent: 'growth',
      },
      {
        tag: 'Retail Strategy · Germany',
        title: 'dm-drogerie markt: Zero-Waste Shopper Concept',
        answerFirst: 'Conclusion: Sustainable retail scales in Germany only when paired with familiar convenience—modeled directly on existing "Pfand" deposit habits.',
        details: 'Mapped in-store customer journeys and operational touchpoints to design a reusable packaging system connecting POS visibility, logistics feasibility, and dm’s sustainability mission.',
        metrics: ['Shopper Journey', 'POS Visibility', 'SCRUM'],
        accent: 'emotional',
      },
      {
        tag: 'Luxury Brand Strategy',
        title: "Sotheby's International Realty Berlin",
        answerFirst: 'Conclusion: Repositioning luxury real estate from "property brokerage" to "cultural lifestyle curation" bridges Sotheby’s auction heritage with modern buyers.',
        details: 'Developed a localized Berlin brand storytelling framework integrating AR/VR concepts where prospective buyers preview curated art installations inside listed residences.',
        metrics: ['Brand Positioning', 'AR/VR Experience', 'Lifestyle Curation'],
        accent: 'rational',
      },
    ],
    educationTitle: 'Education & Honors',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: "Triple Master's Degree in International Management (MIEX)",
        school: 'ICN Business School (France & Germany) · University of Bologna (Italy)',
        badge: 'Valedictorian / Major de promotion',
        focus: 'Marketing & Brand Analytics, International Strategy, Supply Chain & Innovation.',
      },
      {
        period: '09.2019 – 06.2023',
        degree: 'Bachelor of Management in Human Resource Management',
        school: 'East China University of Science and Technology (Shanghai, China)',
        focus: 'Business Management, Organizational Behavior, Statistics & Analytics.',
      },
    ],
    blogSection: {
      title: 'Journal & Insights',
      subtitle: 'Essays on marketing strategy, AI exploration, and visual perspectives from Europe.',
      viewAll: 'View all articles →',
      readArticle: 'Read article →',
      emptyNote: 'More articles coming soon.',
    },
    footer: {
      heading: "Let's build something measurable and memorable.",
      sub: 'Based in Düsseldorf, Germany · Available for Brand Marketing, Digital Growth & Commercial roles.',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
    },
  },

  de: {
    metaTitle: 'Hongtao Yu | Marketingstrategie, International Management & Wachstum',
    metaDesc:
      'Portfolio von Hongtao Yu — Jahrgangsbester (Valedictorian) im Triple Master International Management, Standort Düsseldorf. FMCG-Innovation, E-Commerce-Wachstum & deutscher Einzelhandel.',
    nav: {
      about: 'Profil',
      capabilities: 'Kompetenzen',
      experience: 'Erfahrung',
      projects: 'Fallstudien',
      blog: 'Blog',
      downloadCv: 'Lebenslauf (EN)',
      cvTooltip: 'Englische PDF-Version · 2026',
    },
    hero: {
      badge: 'Standort Düsseldorf · Offen für Marketing- & Commercial-Positionen',
      titlePart1: 'Zwischen',
      titleHighlight1: 'KI-gestützter Strategie',
      titleConnector: '&',
      titleHighlight2: 'menschlichem Storytelling.',
      intro:
        'Ich bin Hongtao Yu — Jahrgangsbester (Valedictorian) im Triple Master International Management (ICN Business School & Universität Bologna). Als lernstarker Allrounder verbinde ich FMCG-Markeninnovation, E-Commerce-Wachstum und Praxis im deutschen Einzelhandel.',
      ctaPrimary: 'Lebenslauf laden (EN PDF)',
      ctaSecondary: 'Fallstudien entdecken',
      valedictorianCaption: 'Jahrgangsbester · Major de promotion (FR · IT · DE)',
    },
    metrics: [
      { value: 'Top 1', label: 'Valedictorian', sub: 'Triple Master International Management' },
      { value: '-50%', label: 'Research-Zyklus', sub: 'Gen-AI Personas & 3 inkubierte Konzepte @ Barilla' },
      { value: '+10% / -15%', label: 'Traffic / Bounce', sub: 'SEO & 200-Creator UGC-Aufbau @ Oddys.co' },
      { value: '3 Märkte', label: 'CN · IT · DE', sub: 'Chinesisch · Englisch (C1) · Deutsch (A2→B1)' },
    ],
    bentoTitle: 'Kompetenzprofil',
    bentoSubtitle: 'Strukturiertes internationales Management kombiniert mit schneller operativer Umsetzung.',
    bentoCards: [
      {
        tag: '01 · Marke & Consumer Insights',
        title: 'FMCG-Innovation & Storytelling',
        desc: 'Übersetzung von Konsumentenpsychologie und Shopper Journeys in präzise Positionierung und Produktkonzepte.',
        items: ['Brand Storytelling', 'Consumer Insights', 'Marktsegmentierung', 'Shopper Journey', 'Wettbewerbsanalyse'],
        span: 'md:col-span-2',
      },
      {
        tag: '02 · Exploration & Tech',
        title: 'KI-gestütztes Marketing & Daten',
        desc: 'Schnelle Adaption neuer KI-Tools für Ideenfindung, synthetische Personas und fundierte Performance-Analysen.',
        items: ['Gen-AI Workflows', 'Synthetische Personas', 'Power BI', 'SPSS', 'Excel', 'SEO & GEO'],
      },
      {
        tag: '03 · Digital & POS-Praxis',
        title: 'Omnichannel & Deutscher Handel',
        desc: 'Praxiserfahrung vom digitalen Funnel (Shopify, UGC, Figma) bis zur POS-Umsetzung im deutschen Lebensmitteleinzelhandel.',
        items: ['Shopify Analytics', 'UGC & Influencer', 'POS-Promotions', 'Merchandising', 'Figma / Canva', 'Trello / SCRUM'],
        span: 'md:col-span-2',
      },
      {
        tag: '04 · Interkulturelle Stärke',
        title: 'Schnelle Lernkurve über Grenzen hinweg',
        desc: 'Studien- und Arbeitserfahrung in China, Frankreich, Italien und Deutschland — agil im Startup wie im Konzern.',
        items: ['Chinesisch (Muttersprache)', 'Englisch (C1)', 'Deutsch (A2→B1)', 'Cross-Functional Ops'],
      },
    ],
    experienceTitle: 'Berufserfahrung',
    experiences: [
      {
        role: 'Store Assistant (Teilzeit)',
        company: 'Go Asia',
        location: 'Berlin, Deutschland',
        period: '03.2026 – 06.2026',
        accent: 'growth',
        summary: 'Direkte Praxiserfahrung am Point of Sale im deutschen Einzelhandel und im täglichen Kundenkontakt.',
        highlights: [
          'Umsetzung von POS-Promotions, Aktionsflächen und Produktplatzierungen zur Steigerung der Kampagnensichtbarkeit.',
          'Praxisnahes Verständnis für Filialprozesse, Warenfluss und Kaufimpulse im deutschen Markt.',
        ],
      },
      {
        role: 'Sales & Operations Praktikant',
        company: 'Oddys.co',
        location: 'Berlin, Deutschland',
        period: '05.2025 – 09.2025',
        accent: 'rational',
        summary: 'Aufbau von E-Commerce-Wachstum, SEO-Maßnahmen und Creator-UGC-Kampagnen in einem dynamischen Startup.',
        highlights: [
          '+10 % monatliche Unique Visitors und -15 % Absprungrate durch integriertes Digital Marketing, SEO und Shopify-Optimierung.',
          'Aufbau einer Datenbank mit 200 Creatorn sowie Abschluss von 5 aktiven Markenpartnerschaften für konversionsstarken UGC.',
          'Entwicklung funktionaler Figma-App-Prototypen für Partner-Pitches sowie Einführung von Trello-Workflows.',
        ],
      },
      {
        role: 'Marketing Praktikant (Innovation)',
        company: 'Barilla Group',
        location: 'Parma, Italien',
        period: '04.2024 – 07.2024',
        accent: 'emotional',
        summary: 'Einsatz generativer KI in einem globalen FMCG-Traditionsunternehmen zur Beschleunigung von Produktinnovationen.',
        highlights: [
          'Leitung einer 14-wöchigen Gen-AI Design-Thinking-Initiative: 4 Zielsegmente, 30+ Produktkonzepte, davon 3 in der offiziellen Inkubation.',
          'Evaluation und Einsatz von ChatGPT, Claude, Midjourney und Firefly für synthetische Personas und Konzeptvisualisierung.',
          'Verkürzung der Marktforschungs- und Iterationszyklen um 50 %.',
        ],
      },
      {
        role: 'HR & Headhunting Praktika',
        company: 'Fonterra Trading & Zeshi Enterprise',
        location: 'Shanghai, China',
        period: '12.2021 – 06.2023',
        accent: 'rational',
        summary: 'Fundament in Stakeholder-Kommunikation, Vertragsverhandlung und FMCG-Marktrecherche.',
        highlights: [
          'Koordination abteilungsübergreifender Recruiting-Prozesse und Unterstützung bei Lieferantenverhandlungen bei Fonterra.',
          'Gezielte FMCG-Marktanalysen und datenbasierte Kandidatenbewertung bei Zeshi.',
        ],
      },
    ],
    projectsTitle: 'Ausgewählte Fallstudien & Forschung',
    projects: [
      {
        tag: 'Masterarbeit · Empirische Forschung',
        title: 'Emotionales vs. Rationales Brand Storytelling',
        answerFirst: 'Ergebnis: Emotionale Geschichten steigern die Markenerinnerung deutlich, während rationale Belege bei erklärungsbedürftigen Käufen Vertrauen sichern.',
        details: 'Untersuchung der Wirkung emotionaler und rationaler Markenkommunikation auf Konsumentenvertrauen und Markenwahrnehmung.',
        metrics: ['Konsumentenvertrauen', 'Interkulturelle Analyse', 'SPSS'],
        accent: 'growth',
      },
      {
        tag: 'Retail-Strategie · Deutschland',
        title: 'dm-drogerie markt: Mehrweg-Shopper-Konzept',
        answerFirst: 'Ergebnis: Nachhaltigkeit im deutschen Handel skaliert nur bei hoher Alltagstauglichkeit — angelehnt an das vertraute Pfand-Prinzip.',
        details: 'Analyse der In-Store-Touchpoints und Entwurf eines skalierbaren Mehrweg-Verpackungskonzepts für höhere POS-Sichtbarkeit und Nachhaltigkeit.',
        metrics: ['Shopper Journey', 'POS-Sichtbarkeit', 'SCRUM'],
        accent: 'emotional',
      },
      {
        tag: 'Luxus-Markenstrategie',
        title: "Sotheby's International Realty Berlin",
        answerFirst: 'Ergebnis: Die Positionierung als „Kurator von Lebensstilen“ verbindet das Auktionshaus-Erbe mit modernen Immobilienkäufern.',
        details: 'Entwicklung eines lokalisierten Berliner Storytelling-Konzepts inklusive AR/VR-Ansätzen zur Kunstinszenierung in Objekten.',
        metrics: ['Markenpositionierung', 'AR/VR-Konzept', 'Lifestyle'],
        accent: 'rational',
      },
    ],
    educationTitle: 'Ausbildung & Auszeichnungen',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: 'Triple Master in International Management (MIEX)',
        school: 'ICN Business School (Frankreich & Deutschland) · Universität Bologna (Italien)',
        badge: 'Jahrgangsbester / Valedictorian',
        focus: 'Marketing & Brand Analytics, Internationale Strategie, Supply Chain & Innovation.',
      },
      {
        period: '09.2019 – 06.2023',
        degree: 'Bachelor of Management in Human Resource Management',
        school: 'East China University of Science and Technology (Shanghai, China)',
        focus: 'Betriebswirtschaft, Organisationspsychologie, Statistik & Datenanalyse.',
      },
    ],
    blogSection: {
      title: 'Journal & Perspektiven',
      subtitle: 'Artikel über Marketingstrategie, KI-Experimente und visuelle Eindrücke aus Europa.',
      viewAll: 'Alle Artikel ansehen →',
      readArticle: 'Artikel lesen →',
      emptyNote: 'Weitere Artikel folgen in Kürze.',
    },
    footer: {
      heading: 'Lassen Sie uns messbare Markengeschichten gestalten.',
      sub: 'Standort Düsseldorf · Offen für Brand Marketing, Digital Growth & Retail Operations.',
      copyEmail: 'E-Mail kopieren',
      copied: 'Kopiert!',
    },
  },

  zh: {
    metaTitle: '于洪涛 (Hongtao Yu) | 国际管理与复合型营销策略师',
    metaDesc:
      '于洪涛个人主页 —— ICN 商学院与博洛尼亚大学国际管理三硕士全届第一（Valedictorian），现居德国杜塞尔多夫。专注快消品牌创新、AI 驱动营销增长与欧洲零售实战。',
    nav: {
      about: '关于我',
      capabilities: '核心优势',
      experience: '工作经历',
      projects: '项目复盘',
      blog: '博客文章',
      downloadCv: '下载简历 (EN)',
      cvTooltip: '英文版 PDF · 2026 最新版',
    },
    hero: {
      badge: '坐标德国杜塞尔多夫 · 开放品牌营销 / 商业增长 / 零售运营机会',
      titlePart1: '连接',
      titleHighlight1: 'AI 驱动的理性策略',
      titleConnector: '与',
      titleHighlight2: '打动人心的品牌叙事。',
      intro:
        '我是于洪涛（Hongtao Yu），法国 ICN 商学院与意大利博洛尼亚大学国际管理三硕士全届第一（Valedictorian）。作为持续探索、可快速学习的复合型营销人才，我横跨欧洲快消品牌创新、电商增长与德国本土零售一线，擅长将前沿工具与消费者洞察转化为可量化的商业结果。',
      ctaPrimary: '下载简历 (EN PDF)',
      ctaSecondary: '查看核心项目复盘',
      valedictorianCaption: '全届第一 · Major de promotion（法 · 意 · 德）',
    },
    metrics: [
      { value: 'Top 1', label: '全届第一 Valedictorian', sub: '欧洲国际管理三硕士 (MIEX)' },
      { value: '-50%', label: '调研周期压缩', sub: 'Barilla Gen-AI 创新项目 · 3 个概念进入孵化' },
      { value: '+10% / -15%', label: '访客增长 / 跳出下降', sub: 'Oddys.co SEO 优化与 200 位博主 UGC 库' },
      { value: '中 · 意 · 德', label: '跨文化多语实战', sub: '中文母语 · 英语 C1 · 德语 A2 进阶 B1' },
    ],
    bentoTitle: '复合型能力矩阵',
    bentoSubtitle: '以国际管理全局视角为底座，兼具前沿 AI 探索力与一线落地执行力。',
    bentoCards: [
      {
        tag: '01 · 品牌策略与消费者洞察',
        title: '快消品牌创新与叙事',
        desc: '将消费者心理与购物者旅程拆解为清晰的差异化定位和可落地的产品概念。',
        items: ['品牌叙事', '消费者洞察', '市场细分', '购物者旅程拆解', '竞品与品类分析'],
        span: 'md:col-span-2',
      },
      {
        tag: '02 · 探索欲与快速学习',
        title: 'AI 原生营销与数据分析',
        desc: '第一时间吸收并落地前沿 AI 与 MarTech 工具，用于合成用户调研、创意可视化与数据复盘。',
        items: ['Gen-AI 工作流', '合成消费者画像', 'Power BI', 'SPSS', 'Excel 数据分析', 'SEO / GEO'],
      },
      {
        tag: '03 · 线上增长 × 线下零售',
        title: '全渠道增长与德国零售实战',
        desc: '既能跑通 Shopify、SEO 与达人 UGC 线上转化，也扎根德国线下超市一线掌握 POS 促销与陈列逻辑。',
        items: ['Shopify 运营分析', '红人拓展与 UGC', 'POS 促销执行', '货架陈列管理', 'Figma / Canva', 'Trello 敏捷协作'],
        span: 'md:col-span-2',
      },
      {
        tag: '04 · 跨文化适应力',
        title: '多市场无缝切换',
        desc: '拥有中国、法国、意大利、德国四国学习与工作经历，既适应 0-1 初创快节奏，也熟悉跨国企业协作。',
        items: ['中文（母语）', '英语（C1 流利）', '德语（A2→B1）', '跨部门沟通协调'],
      },
    ],
    experienceTitle: '核心工作经历',
    experiences: [
      {
        role: '门店零售助理（兼职）',
        company: 'Go Asia',
        location: '德国 · 柏林',
        period: '03.2026 – 06.2026',
        accent: 'growth',
        summary: '深入德国本土零售一线，补齐从“品牌策划”到“货架终端转化”的最后一块拼图。',
        highlights: [
          '负责门店 POS 促销落地、主题陈列与货架动线优化，直接提升活动可见度与进店购物者互动。',
          '一线掌握德国零售门店运营节奏、库存周转及本土消费者的即时购买决策触发点。',
        ],
      },
      {
        role: '销售与运营实习生',
        company: 'Oddys.co',
        location: '德国 · 柏林',
        period: '05.2025 – 09.2025',
        accent: 'rational',
        summary: '在初创团队中独立推进电商独立站增长、SEO 改造、红人建联与产品原型设计。',
        highlights: [
          '搭建并维护 Shopify 独立站，通过整合数字营销与 SEO 优化，实现月独立访客提升 10%、跳出率降低 15%。',
          '从 0 搭建含 200 位垂直创作者的达人数据库，深度筛选 100+ 博主并签约 5 项活跃品牌合作，持续产出高转化 UGC。',
          '使用 Figma 独立设计移动端交互原型用于外部商务路演，并建立 Trello 团队协作流提升交付透明度。',
        ],
      },
      {
        role: '市场创新实习生',
        company: 'Barilla Group（百味来集团）',
        location: '意大利 · 帕尔马',
        period: '04.2024 – 07.2024',
        accent: 'emotional',
        summary: '在欧洲百年快消巨头内部引入生成式 AI 工作流，重塑市场调研与新品概念孵化效率。',
        highlights: [
          '主导为期 14 周的 AI 驱动设计思维项目：定位 4 个高潜力细分市场，产出 30+ 新品概念，成功推动 3 个进入官方孵化管线。',
          '系统评估并部署 ChatGPT、Claude、Midjourney 与 Adobe Firefly，构建 AI 合成消费者画像与视觉原型。',
          '借助 AI 合成调研将市场验证与概念迭代周期压缩 50%，显著放大跨职能团队的创意产出。',
        ],
      },
      {
        role: '人力资源与猎头实习经历',
        company: '恒天然（Fonterra）& 泽石企管',
        location: '中国 · 上海',
        period: '12.2021 – 06.2023',
        accent: 'rational',
        summary: '打下扎实的跨部门推进、商务谈判及快消行业图谱研究基本功。',
        highlights: [
          '在恒天然协调多部门招聘全流程，支持 HR 合同与供应商商务谈判，深化对跨国企业运作的理解。',
          '在泽石专注快消行业定向寻访，以数据化、客户导向的方法精准匹配人才画像与岗位需求。',
        ],
      },
    ],
    projectsTitle: '精选项目复盘与研究',
    projects: [
      {
        tag: '硕士毕业论文 · 实证研究',
        title: '感性 vs. 理性品牌叙事对消费者信任的影响',
        answerFirst: '核心结论：感性故事能大幅提升品牌记忆度，但在高客单/高决策门槛品类中，必须配合清晰的数据与理性论据才能完成最终信任闭环。',
        details: '系统研究感性与理性叙事在不同文化语境下对消费者信任与品牌感知的作用机制，也是我“数据 + 叙事”双轨营销理念的理论基石。',
        metrics: ['消费者信任', '跨文化洞察', 'SPSS 实证分析'],
        accent: 'growth',
      },
      {
        tag: '零售策略 · 德国市场',
        title: 'dm-drogerie markt 可重复包装与购物者体验方案',
        answerFirst: '核心结论：德国市场的环保创新只有融入本土习惯才能规模化——我们将方案直接嫁接至德国人高度熟悉的“Pfand（押金回收）”心智模型。',
        details: '完整拆解门店购物者动线与运营触点，将包装设计、POS 货架可见度与 dm 可持续战略结合，输出具备落地可行性的零售方案。',
        metrics: ['购物者旅程', 'POS 可见度', 'SCRUM 敏捷'],
        accent: 'emotional',
      },
      {
        tag: '高端品牌策略',
        title: '苏富比国际地产（柏林）生活方式叙事重塑',
        answerFirst: '核心结论：将豪宅营销从“房产中介”升维为“城市生活方式策展人”，打通苏富比拍卖行百年艺术基因与高端客群。',
        details: '结合柏林在地文化重构品牌叙事，并提出 AR/VR 看房与虚拟艺术品预展体验方案。',
        metrics: ['品牌定位', 'AR/VR 体验构想', '生活方式策展'],
        accent: 'rational',
      },
    ],
    educationTitle: '教育背景与荣誉',
    education: [
      {
        period: '09.2023 – 01.2026',
        degree: '国际管理三硕士学位（MIEX 项目）',
        school: '法国 ICN 商学院（法国 / 德国）· 意大利博洛尼亚大学',
        badge: '全届第一 / Valedictorian',
        focus: '市场营销与品牌分析、国际战略管理、供应链与创新管理。',
      },
      {
        period: '09.2019 – 06.2023',
        degree: '人力资源管理 · 管理学学士',
        school: '华东理工大学（中国 · 上海）',
        focus: '企业管理、组织行为学、统计学与商业分析。',
      },
    ],
    blogSection: {
      title: '博客与思考随笔',
      subtitle: '记录关于营销策略、AI 实践探索与欧洲城市观察的独立思考。',
      viewAll: '查看全部文章 →',
      readArticle: '阅读全文 →',
      emptyNote: '更多深度文章持续更新中。',
    },
    footer: {
      heading: '期待与您共同打造可量化、有温度的品牌增长。',
      sub: '现居德国杜塞尔多夫 · 欢迎联系交流品牌营销、数字增长与欧洲商业合作。',
      copyEmail: '复制邮箱',
      copied: '已复制！',
    },
  },
};

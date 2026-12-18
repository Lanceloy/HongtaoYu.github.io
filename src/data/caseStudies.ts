import type { Lang } from '../utils/paths';

export interface CaseStudy {
  slug: string;
  categoryKey: 'fmcg' | 'ecommerce' | 'retail' | 'research';
  year: string;
  organization: string;
  location: string;
  role: string;
  coverImage?: string;
  relatedBlogSlugs: string[];
  locales: Record<
    Lang,
    {
      categoryLabel: string;
      title: string;
      seoTitle: string;
      description: string;
      headlineOutcome: string;
      summary: string;
      context: string;
      approach: string[];
      results: { metric: string; detail: string }[];
      tools: string[];
      reflection: string;
    }
  >;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'barilla-ai-innovation',
    categoryKey: 'fmcg',
    year: '2024',
    organization: 'Barilla Group',
    location: 'Parma, Italy',
    role: 'Marketing Intern',
    relatedBlogSlugs: ['inbound-marketing-zero-click-era', 'social-media-marketing-authenticity'],
    locales: {
      en: {
        categoryLabel: 'FMCG Innovation',
        title: 'AI-Assisted Product Ideation at Barilla Group',
        seoTitle: 'Barilla AI Product Ideation Case Study | Hongtao Yu',
        description:
          'How a 14-week generative AI Design Thinking sprint at Barilla Group identified 4 market segments, generated 30+ concepts, and cut research cycles by 50%.',
        headlineOutcome: '50% shorter research cycles and 3 concepts advanced into official incubation',
        summary:
          'Inside Barilla Group in Parma, I led a 14-week Design Thinking initiative pairing consumer insights with generative AI personas to speed up early FMCG concept development.',
        context:
          'Early-stage product ideation in established food companies often slows down between raw consumer insight gathering, persona drafting, and visual concept prototyping. Our cross-functional team wanted to test whether generative AI could compress early iterations without losing grounding in real consumption occasions.',
        approach: [
          'Evaluated and combined ChatGPT, Claude, Midjourney, and Adobe Firefly into a structured workflow for persona exploration and visual concept drafts.',
          'Mapped target audience needs, motivations, and consumption occasions alongside competitive and category analyses.',
          'Facilitated weekly cross-functional brainstorming sessions to pressure-test AI-assisted drafts against real FMCG market feasibility.',
        ],
        results: [
          { metric: '4 segments', detail: 'High-potential target market segments defined for further exploration.' },
          { metric: '30+ concepts', detail: 'Structured product concepts drafted and visualized across the 14-week sprint.' },
          { metric: '3 incubated', detail: 'Selected concepts advanced into the official internal incubation pipeline.' },
          { metric: '-50% cycle time', detail: 'Faster early-stage market research and concept iteration via synthetic personas.' },
        ],
        tools: ['Design Thinking', 'ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Market Segmentation'],
        reflection:
          'Synthetic personas do not replace human consumers, but they remove weeks of blank-page friction so cross-functional teams can test sharper questions earlier.',
      },
      de: {
        categoryLabel: 'FMCG-Innovation',
        title: 'KI-gestützte Produktentwicklung bei der Barilla Group',
        seoTitle: 'Barilla KI-Produktinnovation Fallstudie | Hongtao Yu',
        description:
          'Wie eine 14-wöchige Design-Thinking-Initiative mit generativer KI bei Barilla 4 Marktsegmente identifizierte, über 30 Konzepte lieferte und Research-Zyklen halbierte.',
        headlineOutcome: '50 % kürzere Research-Zyklen und 3 Konzepte in der offiziellen Inkubation',
        summary:
          'Bei der Barilla Group in Parma leitete ich eine 14-wöchige Design-Thinking-Initiative, die Konsumenten-Insights mit generativer KI für frühe FMCG-Produktkonzepte verband.',
        context:
          'Frühe Produktentwicklung in großen Lebensmittelunternehmen verliert häufig Zeit zwischen Marktanalyse, Persona-Ausarbeitung und erster Konzeptvisualisierung. Ziel war es zu prüfen, wie generative KI diese Schleifen beschleunigt, ohne den Bezug zu realen Konsumanlässen zu verlieren.',
        approach: [
          'Evaluation und Kombination von ChatGPT, Claude, Midjourney und Adobe Firefly in einem klaren Ablauf für Personas und Konzeptskizzen.',
          'Ausarbeitung von Bedürfnissen, Motiven und Konsumanlässen kombiniert mit Markt- und Wettbewerbsanalysen.',
          'Begleitung wöchentlicher abteilungsübergreifender Brainstorming-Runden zur realistischen Bewertung der Entwürfe.',
        ],
        results: [
          { metric: '4 Segmente', detail: 'Potenzialstarke Zielsegmente für die weitere Produktentwicklung eingegrenzt.' },
          { metric: '30+ Konzepte', detail: 'Produktideen innerhalb von 14 Wochen strukturiert ausgearbeitet und visualisiert.' },
          { metric: '3 inkubiert', detail: 'Ausgewählte Konzepte in die offizielle interne Inkubations-Pipeline übernommen.' },
          { metric: '-50 % Zykluszeit', detail: 'Deutlich schnellere Marktforschungs- und Iterationsschleifen durch synthetische Personas.' },
        ],
        tools: ['Design Thinking', 'ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Marktsegmentierung'],
        reflection:
          'Synthetische Personas ersetzen keine echte Marktforschung, beseitigen aber frühe Reibungsverluste, sodass Teams schneller gezielte Fragen testen können.',
      },
      zh: {
        categoryLabel: '快消创新',
        title: '百味来集团（Barilla）：生成式 AI 辅助新品概念孵化',
        seoTitle: '百味来 AI 新品概念孵化案例复盘 | 俞鸿涛',
        description:
          '复盘在意大利百味来集团主导的 14 周 AI 设计思维项目：定位 4 个细分市场、产出 30+ 概念、3 个进入官方孵化并将前期调研周期缩短 50%。',
        headlineOutcome: '前期调研周期缩短 50%，3 个新品概念进入官方孵化管线',
        summary:
          '在意大利帕尔马百味来集团市场部，主导为期 14 周的设计思维项目，将消费者洞察与生成式 AI 合成画像结合，加速快消新品前期概念迭代。',
        context:
          '传统大型食品企业的新品立项前期，往往在消费者调研整理、画像撰写与概念可视化之间耗时较长。跨职能团队希望验证生成式 AI 能否在贴合真实消费场景的前提下，压缩早期试错周期。',
        approach: [
          '系统评估并串联 ChatGPT、Claude、Midjourney 与 Adobe Firefly，搭建从合成消费者画像到概念视觉草案的工作流。',
          '结合市场与竞品分析，拆解不同目标群体的核心需求、动机与具体食用场景。',
          '参与并推动每周跨部门头脑风暴，从快消落地可行性出发筛选并迭代 AI 辅助产出的草案。',
        ],
        results: [
          { metric: '4 个细分市场', detail: '明确 4 个具备增长潜力的目标消费细分方向。' },
          { metric: '30+ 产品概念', detail: '在 14 周项目周期内完成系统梳理与可视化呈现。' },
          { metric: '3 个进入孵化', detail: '成功推动 3 个高匹配度概念进入企业官方孵化管线。' },
          { metric: '周期缩短 50%', detail: '通过 AI 合成画像大幅压缩前期调研与概念打磨耗时。' },
        ],
        tools: ['Design Thinking', 'ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', '市场细分'],
        reflection:
          'AI 合成画像并不能替代真实消费者测试，但它能在立项最初几周迅速暴露盲区，让团队带着更锋利的问题进入下一轮验证。',
      },
    },
  },
  {
    slug: 'oddys-ecommerce-growth',
    categoryKey: 'ecommerce',
    year: '2025',
    organization: 'Oddys.co',
    location: 'Berlin, Germany',
    role: 'Sales and Operations Intern',
    relatedBlogSlugs: ['social-media-marketing-authenticity', 'inbound-marketing-zero-click-era'],
    locales: {
      en: {
        categoryLabel: 'E-Commerce & UGC',
        title: 'Shopify Growth, SEO, and Creator UGC at Oddys.co',
        seoTitle: 'Oddys.co Shopify SEO & UGC Case Study | Hongtao Yu',
        description:
          'How SEO updates, Shopify UX improvements, and a 200-creator outreach database lifted monthly unique visitors by 10% and cut bounce rate by 15% at Oddys.co.',
        headlineOutcome: '+10% monthly unique visitors, -15% bounce rate, and 5 active creator partnerships',
        summary:
          'At Berlin startup Oddys.co, I rebuilt daily operational tracking, improved the Shopify store for search and retention, and ran end-to-end creator outreach.',
        context:
          'As an early-stage e-commerce brand, Oddys.co needed consistent organic discovery, clearer landing journeys on Shopify, and authentic creator-made video content without burning paid acquisition budget.',
        approach: [
          'Audited Shopify traffic and engagement reports to reorganize page layout, copy clarity, and on-page SEO fundamentals.',
          'Built a structured database of 200 creators tracking engagement rates and audience fit, then qualified 100+ profiles for outreach.',
          'Designed a functional Figma mobile app prototype for partner pitches and introduced Trello workflows to clarify daily task ownership.',
        ],
        results: [
          { metric: '+10% visitors', detail: 'Growth in monthly unique visitors following SEO and digital campaign updates.' },
          { metric: '-15% bounce rate', detail: 'Lower single-page exits after improving Shopify layout and content clarity.' },
          { metric: '200 creators', detail: 'Structured influencer database built with engagement metrics for repeatable outreach.' },
          { metric: '5 partnerships', detail: 'Active brand partnerships secured, delivering ongoing user-generated content.' },
        ],
        tools: ['Shopify Analytics', 'SEO', 'Creator Outreach', 'Figma', 'Trello'],
        reflection:
          'In an early-stage team, traffic numbers only become useful when tied directly to creative context. Matching creator storytelling with cleaner landing pages produced stronger gains than either change alone.',
      },
      de: {
        categoryLabel: 'E-Commerce & UGC',
        title: 'Shopify-Wachstum, SEO und Creator-UGC bei Oddys.co',
        seoTitle: 'Oddys.co Shopify-SEO & UGC Fallstudie | Hongtao Yu',
        description:
          'Wie Shopify-Optimierung, SEO und eine Datenbank mit 200 Creatorn die monatlichen Unique Visitors um 10 % steigerten und die Absprungrate um 15 % senkten.',
        headlineOutcome: '+10 % monatliche Unique Visitors, -15 % Absprungrate und 5 aktive Kooperationen',
        summary:
          'Beim Berliner Startup Oddys.co optimierte ich den Shopify-Store für SEO und Nutzerführung, baute die Creator-Akquise auf und strukturierte tägliche Abläufe.',
        context:
          'Als junges E-Commerce-Unternehmen brauchte Oddys.co verlässlichere organische Reichweite, eine klarere Nutzerführung im Shop und glaubwürdige Creator-Inhalte bei schlankem Budget.',
        approach: [
          'Auswertung von Shopify-Traffic und Verhaltensdaten zur Verbesserung von Seitenstruktur, Inhalten und On-Page-SEO.',
          'Aufbau einer Datenbank mit 200 Creatorn inklusive Engagement-Kennzahlen sowie Qualifizierung von über 100 Profilen.',
          'Entwurf eines klickbaren Figma-Prototyps für Partnergespräche und Einführung übersichtlicher Trello-Workflows.',
        ],
        results: [
          { metric: '+10 % Besucher', detail: 'Zuwachs bei monatlichen Unique Visitors durch integrierte SEO- und Marketingmaßnahmen.' },
          { metric: '-15 % Absprungrate', detail: 'Spürbar stabilere Verweildauer nach der Überarbeitung von Layout und Inhalten.' },
          { metric: '200 Creator', detail: 'Strukturierte Influencer-Datenbank mit Engagement-Werten für wiederholbare Kampagnen.' },
          { metric: '5 Partnerschaften', detail: 'Aktive Marken-Kooperationen mit laufendem User-Generated Content abgeschlossen.' },
        ],
        tools: ['Shopify Analytics', 'SEO', 'Influencer-Akquise', 'Figma', 'Trello'],
        reflection:
          'Gerade im Startup entfalten Shop-Zahlen erst im Zusammenspiel mit den Inhalten ihren Wert: Erst die Kombination aus passendem Creator-Content und klaren Produktseiten verbesserte beide Kennzahlen nachhaltig.',
      },
      zh: {
        categoryLabel: '电商与 UGC',
        title: 'Oddys.co（柏林）：Shopify 独立站增长、SEO 与红人 UGC',
        seoTitle: 'Oddys.co Shopify 增长与红人 UGC 案例 | 俞鸿涛',
        description:
          '复盘在柏林初创公司 Oddys.co 通过 Shopify 体验与 SEO 优化实现月独立访客 +10%、跳出率 -15%，并搭建 200 位创作者数据库签约 5 项合作的过程。',
        headlineOutcome: '月独立访客 +10%、跳出率 -15%，搭建 200 人达人库并签约 5 项活跃合作',
        summary:
          '在柏林初创团队 Oddys.co 兼顾线上增长与日常运营，围绕 Shopify 独立站 SEO 优化、垂直红人建联、Figma 路演原型与 Trello 流程梳理展开落地。',
        context:
          '作为早期电商初创品牌，Oddys.co 需要在控制付费广告预算的前提下，同时提升自然搜索流量、优化独立站承接体验，并建立可持续的创作者 UGC 供给。',
        approach: [
          '持续复盘 Shopify 流量与停留数据，针对跳出偏高的落地页重构信息排布与基础 SEO 结构。',
          '从 0 搭建含 200 位创作者的数据库（含互动率等核心指标），筛选评估 100+ 账号并推进全流程建联。',
          '使用 Figma 独立设计可演示移动端原型用于对外商务沟通，并搭建 Trello 看板提高团队日常任务透明度。',
        ],
        results: [
          { metric: '月访客 +10%', detail: '整合数字营销与 SEO 基础优化后，月度独立访客稳步提升。' },
          { metric: '跳出率 -15%', detail: '优化 Shopify 页面动线与内容清晰度后，单页流失明显减少。' },
          { metric: '200 位创作者', detail: '沉淀可复用的垂直达人数据库与互动率筛选标准。' },
          { metric: '5 项品牌合作', detail: '顺利签约 5 位活跃创作者，持续输出高转化 UGC 素材。' },
        ],
        tools: ['Shopify Analytics', 'SEO', '红人建联与 UGC', 'Figma', 'Trello'],
        reflection:
          '在早期电商团队里，把前端内容叙事和后台承接页打通，往往比单独拉升某一项曝光指标更能带来扎实的转化改善。',
      },
    },
  },
  {
    slug: 'dm-shopper-concept',
    categoryKey: 'retail',
    year: '2025',
    organization: 'dm-drogerie markt (Academic Case Study)',
    location: 'Germany',
    role: 'Retail Strategy Team Project',
    relatedBlogSlugs: ['cross-border-logistics-b2b-marketing', 'architecture-of-silence'],
    locales: {
      en: {
        categoryLabel: 'German Retail',
        title: 'Reusable Packaging & Shopper Journey for dm-drogerie markt',
        seoTitle: 'dm-drogerie markt Shopper Journey Case Study | Hongtao Yu',
        description:
          'Academic retail strategy case study mapping German in-store shopper journeys and Pfand-aligned reusable packaging operations for dm-drogerie markt.',
        headlineOutcome: 'In-store reusable packaging concept modeled on familiar German Pfand deposit habits',
        summary:
          'An applied retail strategy study analyzing German drugstore shopper flows, POS visibility, and operational feasibility for reusable food packaging at dm-drogerie markt.',
        context:
          'German shoppers show strong stated interest in sustainable packaging, yet adoption often stalls in store aisles when refill or return steps require extra effort or unfamiliar routines.',
        approach: [
          'Mapped the complete in-store customer journey from shelf discovery to checkout and return touchpoints.',
          'Aligned the deposit-and-return loop with existing German Pfand habits to reduce behavioral friction.',
          'Ran iterative SCRUM sprints connecting packaging visibility at POS, store-floor handling, and dm sustainability goals.',
        ],
        results: [
          { metric: 'Shopper journey', detail: 'End-to-end touchpoint map pinpointing friction points at shelf and return stations.' },
          { metric: 'Pfand alignment', detail: 'Deposit structure adapted to existing German consumer habits instead of inventing new rules.' },
          { metric: 'POS & ops link', detail: 'Market-entry blueprint balancing visual clarity on shelves with store staff workflows.' },
        ],
        tools: ['Shopper Journey Mapping', 'POS Visibility', 'SCRUM', 'Retail Operations'],
        reflection:
          'Sustainability concepts work in everyday German retail only when convenience matches familiar store routines. My later floor work at Go Asia reinforced how critical staff simplicity is at the point of sale.',
      },
      de: {
        categoryLabel: 'Deutscher Handel',
        title: 'Mehrweg-Verpackung und Shopper Journey für dm-drogerie markt',
        seoTitle: 'dm-drogerie markt Shopper-Konzept Fallstudie | Hongtao Yu',
        description:
          'Praxisnahe Fallstudie zu In-Store-Touchpoints, POS-Sichtbarkeit und einem am Pfand-System orientierten Mehrwegkonzept für dm-drogerie markt.',
        headlineOutcome: 'Mehrwegkonzept am Point of Sale, angelehnt an gewohnte deutsche Pfand-Abläufe',
        summary:
          'Eine Retail-Strategie-Fallstudie zur Analyse von Kundenwegen, POS-Sichtbarkeit und Filialabläufen für wiederverwendbare Lebensmittelverpackungen bei dm-drogerie markt.',
        context:
          'Viele Kundinnen und Kunden in Deutschland wünschen sich nachhaltige Verpackungen, brechen jedoch im Markt ab, sobald Abfüllen oder Rückgabe zusätzliche Hürden verursachen.',
        approach: [
          'Vollständige Kartierung der In-Store-Shopper-Journey vom Regal bis zur Kasse und Rückgabe.',
          'Anlehnung des Pfand- und Rückgabeprozesses an vertraute deutsche Pfandgewohnheiten.',
          'Iterative Ausarbeitung nach SCRUM-Prinzipien mit Fokus auf Regalsichtbarkeit, Filialaufwand und Nachhaltigkeitsziele.',
        ],
        results: [
          { metric: 'Shopper Journey', detail: 'Detaillierte Touchpoint-Karte mit klaren Reibungspunkten am Regal und bei der Rückgabe.' },
          { metric: 'Pfand-Logik', detail: 'Vertrautes Rückgabemodell statt erklärungsbedürftiger Sonderregeln.' },
          { metric: 'POS & Filiale', detail: 'Markteintrittskonzept, das Sichtbarkeit am Regal mit realistischen Filialprozessen verbindet.' },
        ],
        tools: ['Shopper Journey Mapping', 'POS-Sichtbarkeit', 'SCRUM', 'Retail Operations'],
        reflection:
          'Nachhaltige Handelskonzepte funktionieren im Alltag nur dann, wenn sie für Kundschaft und Filialpersonal gleichermaßen unkompliziert bleiben.',
      },
      zh: {
        categoryLabel: '德国零售',
        title: 'dm-drogerie markt：可重复包装与门店购物者旅程方案',
        seoTitle: 'dm-drogerie markt 德国零售购物者方案 | 俞鸿涛',
        description:
          '围绕德国日化零售商 dm-drogerie markt 拆解门店购物者动线、POS 货架可见度，以及嫁接德国 Pfand 押金习惯的可重复包装落地方案。',
        headlineOutcome: '嫁接德国本土 Pfand 押金习惯的门店可重复包装与 POS 落地方案',
        summary:
          '针对德国连锁零售商 dm-drogerie markt 的学术实战案例研究，聚焦门店购物者动线、货架可见度与可重复食品包装的运营可行性。',
        context:
          '德国消费者对环保包装抱有较高意愿，但在真实逛店场景里，一旦灌装或退还流程过于繁琐、偏离既有购物习惯，复购率就会迅速下滑。',
        approach: [
          '完整拆解顾客从进店发现商品、货架决策、结账到空盒归还的全链路门店触点。',
          '将押金与回收机制直接对齐德国消费者高度熟悉的“Pfand（瓶罐押金）”心智，降低教育成本。',
          '采用 SCRUM 敏捷迭代方式，同步平衡 POS 货架视觉辨识度、门店店员操作负担与品牌可持续目标。',
        ],
        results: [
          { metric: '完整触点图谱', detail: '定位货架识别与空盒回收环节的关键摩擦点并给出对应改造方案。' },
          { metric: '本土心智嫁接', detail: '以德国既有 Pfand 机制为蓝本，减少消费者行为迁移阻力。' },
          { metric: 'POS 与运营平衡', detail: '输出兼顾货架曝光与门店后场操作效率的入市方案。' },
        ],
        tools: ['购物者旅程拆解', 'POS 可见度', 'SCRUM', '零售运营'],
        reflection:
          '环保概念在德国大众零售中能否规模化，取决于便利性是否贴合日常习惯；后来在柏林 Go Asia 门店一线的经历，更印证了“不增加店员额外负担”对 POS 落地的重要性。',
      },
    },
  },
  {
    slug: 'brand-storytelling-thesis',
    categoryKey: 'research',
    year: '2025',
    organization: 'ICN Business School & University of Bologna',
    location: 'MIEX Master Thesis',
    role: 'Primary Researcher',
    relatedBlogSlugs: ['architecture-of-silence', 'social-media-marketing-authenticity'],
    locales: {
      en: {
        categoryLabel: 'Empirical Research',
        title: 'Emotional vs. Rational Brand Storytelling: Master Thesis',
        seoTitle: 'Emotional vs Rational Brand Storytelling Thesis | Hongtao Yu',
        description:
          'MIEX Master thesis examining how emotional and rational brand storytelling approaches affect consumer trust and brand perception.',
        headlineOutcome: 'Valedictorian MIEX research analyzing how emotional and rational framing shape consumer trust',
        summary:
          'My final thesis for the Triple Master in International Management examined how emotional storytelling and rational product messaging influence consumer trust and brand perception.',
        context:
          'Brand teams often debate whether to lead campaigns with emotional narrative or rational proof. In cross-border markets, over-indexing on emotion can feel hollow without proof, while pure feature lists fail to stick in memory.',
        approach: [
          'Reviewed academic literature on narrative persuasion, brand trust, and rational versus affective message processing.',
          'Designed an empirical survey study measuring consumer trust and brand perception across emotional and rational storytelling framings.',
          'Analyzed response patterns using SPSS to isolate where emotional framing builds attention and where rational evidence supports purchase confidence.',
        ],
        results: [
          { metric: 'Trust mechanism', detail: 'Mapped the distinct roles of affective recall and rational credibility in brand evaluation.' },
          { metric: 'Strategic takeaway', detail: 'Emotional narrative earns initial attention; concrete rational evidence secures trust in higher-consideration decisions.' },
          { metric: 'Program honor', detail: 'Completed as part of the MIEX Triple Master degree, graduating as Valedictorian.' },
        ],
        tools: ['Market Research', 'Survey Design', 'SPSS Statistics', 'Brand Positioning'],
        reflection:
          'The core finding directly informs how I approach both B2B and consumer marketing today: pair human clarity with verifiable facts rather than treating them as opposites.',
      },
      de: {
        categoryLabel: 'Empirische Forschung',
        title: 'Emotionales vs. Rationales Brand Storytelling: Masterarbeit',
        seoTitle: 'Brand Storytelling Masterarbeit (MIEX) | Hongtao Yu',
        description:
          'Masterarbeit im MIEX-Programm zur Wirkung emotionaler und rationaler Markenkommunikation auf Konsumentenvertrauen und Markenwahrnehmung.',
        headlineOutcome: 'Empirische MIEX-Masterarbeit zur Wirkung emotionaler und rationaler Markenbotschaften',
        summary:
          'Meine Abschlussarbeit im Triple Master International Management untersuchte, wie emotionales und rationales Brand Storytelling Konsumentenvertrauen und Markenwahrnehmung beeinflussen.',
        context:
          'In der Markenführung stehen Teams oft vor der Frage, ob Kampagnen primär emotional erzählen oder rational argumentieren sollen – besonders in internationalen Märkten mit unterschiedlichen Erwartungen an Belege.',
        approach: [
          'Aufarbeitung der Fachliteratur zu narrativer Kommunikation, Markenvertrauen und rationaler Informationsverarbeitung.',
          'Konzeption einer empirischen Befragung zu Vertrauen und Wahrnehmung unter emotionalen versus rationalen Botschaften.',
          'Statistische Auswertung mit SPSS zur Trennung von Aufmerksamkeitseffekten und vertrauensbildenden Fakten.',
        ],
        results: [
          { metric: 'Vertrauensmechanik', detail: 'Klare Abgrenzung zwischen emotionaler Erinnerbarkeit und rationaler Glaubwürdigkeit.' },
          { metric: 'Praxisfazit', detail: 'Emotionale Geschichten öffnen die Aufmerksamkeit; nachprüfbare Fakten stützen die Kaufentscheidung.' },
          { metric: 'Auszeichnung', detail: 'Bestandteil des MIEX Triple Masters mit Abschluss als Jahrgangsbester (Valedictorian).' },
        ],
        tools: ['Marktforschung', 'Fragebogendesign', 'SPSS Statistik', 'Markenpositionierung'],
        reflection:
          'Dieses Ergebnis prägt bis heute meine Arbeitsweise im B2B- und Konsumgütermarketing: menschliche Verständlichkeit und belastbare Belege gehören zusammen.',
      },
      zh: {
        categoryLabel: '实证研究',
        title: '感性与理性品牌叙事对消费者信任的影响（硕士论文）',
        seoTitle: '感性与理性品牌叙事硕士论文研究 | 俞鸿涛',
        description:
          'MIEX 国际管理硕士毕业论文，通过实证调研与 SPSS 分析探讨感性故事与理性论据如何分别影响消费者信任与品牌感知。',
        headlineOutcome: 'MIEX 全届第一毕业论文：拆解感性与理性叙事对消费者信任的不同作用',
        summary:
          '国际管理三硕士毕业论文，系统研究感性品牌叙事与理性信息表达在不同语境下对消费者信任与品牌感知的作用机制。',
        context:
          '品牌团队在策划传播时经常面临两难：只讲情绪故事容易显得空洞，只摆参数卖点又难以留下记忆。跨文化市场中，这种平衡尤为关键。',
        approach: [
          '梳理品牌叙事说服力、消费者信任建立与理性信息加工相关的学术文献。',
          '设计实证问卷对比感性与理性两种叙事框架下的消费者信任与品牌认知差异。',
          '运用 SPSS 进行统计分析，区分感性记忆唤起与理性信任闭环各自的触发条件。',
        ],
        results: [
          { metric: '信任机制拆解', detail: '厘清情绪共鸣与理性证据在品牌评估不同阶段的分工。' },
          { metric: '实践启发', detail: '感性叙事负责赢得注意力，扎实可验证的事实依据决定高门槛决策的信任闭环。' },
          { metric: '学位荣誉', detail: '作为 MIEX 三硕士核心成果完成，并以全届第一（Valedictorian）毕业。' },
        ],
        tools: ['市场调研', '问卷设计', 'SPSS 统计分析', '品牌定位'],
        reflection:
          '这项研究直接构成了我今天做 B2B 与消费品营销的底层习惯：先把真实可查的事实摆清楚，再用克制、易懂的叙事把它讲明白。',
      },
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

(function () {
  const storageKey = "menaReportLanguage";
  const root = document.documentElement;
  const button = document.getElementById("languageToggle");
  if (!button) return;

  const icon = button.querySelector(".theme-toggle__icon");
  const text = button.querySelector(".theme-toggle__text");

  const translations = {
    en: {
      nav: ["Eagle view", "Case studies", "Simulations", "Use cases", "Signals", "Ranking", "Dossiers", "Sources"],
      hero: {
        eyebrow: "MENA demand scan · more data · detailed feasibility",
        title: 'An <em>eagle view</em> and deep dives on the best startup ideas for MENA.',
        copy: "This report ranks the most demand-rich startup opportunities for the Middle East and North Africa, then drills into the top bets with investor-style feasibility analysis. The focus is on what buyers will pay for now, which ideas can ship with a small team, and where regional execution has a genuine edge.",
        actions: [
          "<strong>Top pick:</strong> AI-native B2B service companies",
          "<strong>Best moat:</strong> compliance automation",
          "<strong>Best operator fit:</strong> vertical SaaS"
        ],
        stats: [
          ["Buyer readiness", "UAE and KSA consumers have used GenAI tools, which lowers education cost for AI-first products."],
          ["Enterprise pressure", "Deloitte says 69% of regional organizations plan higher AI investment, which turns curiosity into budget momentum."],
          ["Compliance urgency", "The EU AI Act is fully applicable on 2 August 2026, which creates a real deadline for governance tooling."],
          ["Cost of failure", "Average data-breach cost in the Middle East in 2025. Security and compliance are not abstract problems."]
        ],
        verdict: {
          kicker: "Executive verdict",
          headline: "Build for outcomes, governance, or one broken workflow.",
          copy: "If you want speed, choose AI-native services. If you want defensibility, choose compliance automation. If you have direct operator access, choose vertical SaaS.",
          minis: [
            ["Launch order", "UAE -> Saudi -> Qatar"],
            ["Best first buyer", "CFO / risk / ops"],
            ["Best margin shape", "Outcome-led + sticky data"]
          ]
        }
      },
      heroPanelTitle: "What the signal says",
      simPanel: ["Scenario models", "Animated simulations for the three leading ideas. Each one turns the evidence into a plausible operating trajectory."],
      sections: {
        cases: ["02 - simulated demand cases", "Three high-demand scenarios, modeled end to end", "These are not claimed customer wins. They are realistic, data-anchored simulations of what demand can look like once the right startup wedges itself into a painful workflow."],
        simulations: ["03 - simulation lab", "Animated demand simulations", "These models are deliberately simple. They show how the market logic behaves when you turn the insights into a launch sequence, a revenue curve, or a compliance curve."],
        usecases: ["04 - use case atlas", "Where demand shows up first", "The strongest opportunities become obvious when they are translated into real workflows. This section maps the report into the concrete jobs MENA buyers already pay to solve."],
        eagle: ["05 - eagle view", "One-screen answer", "If you only remember one thing from the report, make it this: MENA is ready for products that convert AI into a paid outcome, not just another dashboard."],
        signals: ["06 - market signals", "Current data that changes the answer", "These are the market signals that matter for the ranking, and they are the reason the top three ideas sit above the rest."],
        ranking: ["07 - ranking", "Scoreboard and comparison", "The model weights demand, timing, buildability, margin, and MENA execution fit. Scores are directional, but the ranking logic is intentionally opinionated."],
        dossiers: ["08 - deep dive", "Top three feasibility studies", "Each dossier is built to answer the practical questions: who buys, why now, what to build first, how to sell it, and where the risks sit."],
        watchlist: ["09 - watchlist", "Runner-ups worth tracking", "These are viable, but they are not the first thing I would build unless you have a special advantage."],
        sources: ["10 - sources and method", "Where the data came from", "The report uses public market sources and current regulatory references. It also corrects the AI Act timing language so it matches the official EU timeline."]
      },
      usecases: {
        introKicker: "Why this matters",
        introTitle: "Demand is rarely generic. It appears as customer service, document work, onboarding, fraud review, dispatch, reporting, or sustainability analysis.",
        introCopy: "World Bank research says AI adoption in the region is still rare among smaller firms, with customer service and data analytics accounting for much of what is already happening. GSMA says MENA enterprises are investing heavily in smarter healthcare, safer transport, more efficient energy use, and stronger cybersecurity. That is the practical opening for startup founders.",
        sector: "Demand index"
      },
      casesIntro: ["Why this section exists", "Demand gets easier to believe when you can see the buyer, the trigger, the pilot, and the payoff.", "The report is stronger when it shows how the opportunity turns into revenue. Below, each case study simulates a believable customer, a measurable trigger, and a first sale path. The numbers are not marketing fluff; they are decision aids built from the research above."],
      caseBars: ["AI-native services", "Compliance automation", "Vertical SaaS"],
      eaglePanels: [
        ["Best overall startup bet", "AI-native B2B service companies are the fastest route to revenue because the buyer already understands the outcome and the team can charge for work completed."],
        ["Best moat play", "Compliance automation has the cleanest urgency. The EU AI Act deadline, breach economics, and AI governance gaps all create a budget trigger, not just interest."],
        ["Best operator play", "Vertical SaaS wins if you have real access to one messy industry. The MENA wedge is still mobile-first, Arabic-aware, and built for under-digitized workflows."]
      ],
      board: [
        ["Founder fit", "Service-led team", "Pick AI-native services if you know how to sell outcomes, manage quality, and move fast with a small team."],
        ["Regulated edge", "Security / compliance", "Pick governance tooling if you can sell to legal, risk, finance, or security buyers and survive longer sales cycles."],
        ["Operator edge", "Vertical workflow", "Pick vertical SaaS if you have domain access in construction, field service, logistics, clinics, or a similar fragmented market."],
        ["Launch order", "UAE -> KSA -> Qatar", "Start where purchasing power and digital adoption are already visible, then expand when the playbook is repeatable."]
      ],
      signalsCards: [
        ["Consumer AI adoption is real", "Deloitte's Digital Consumer Trends 2025 says 58% of UAE and Saudi consumers have used GenAI tools, which means AI is already normal enough for product adoption to be faster than in many western markets."],
        ["Enterprise demand is high, execution is weak", "Over 80% of organizations in the Middle East feel pressure to adopt AI, 69% plan to increase AI investment, and many still lack the talent and capability to scale it. That gap is startup territory."],
        ["The cost of insecurity is large", "IBM's 2025 Middle East data-breach report puts the average cost at SAR 27 million. This makes security, evidence, and compliance software a budget item, not a nice-to-have."],
        ["The market is fragmented enough to serve", "OECD says SMEs represent over 90% of enterprises in the MENA region. Fragmented markets are exactly where a focused vertical SaaS or service play can win."],
        ["Skills demand is shifting toward AI", "World Bank research says nearly one in three online jobs in the region require at least one digital skill, and Saudi AI talent hiring was close to 29% of overall hiring in 2024."],
        ["Reporting and sustainability are becoming automated", "Middle East C-suite sustainability research shows 56% use technology for external reporting and 82% use AI to advance sustainability goals, which keeps ESG automation on the radar."]
      ]
    },
    ar: {
      nav: ["رؤية شاملة", "دراسات حالة", "محاكاة", "حالات استخدام", "إشارات", "الترتيب", "تفاصيل", "المصادر"],
      hero: {
        eyebrow: "مسح الطلب في الشرق الأوسط وشمال أفريقيا · بيانات أكثر · قابلية تنفيذ أعمق",
        title: 'رؤية <em>شاملة</em> وتحليلات معمقة لأفضل أفكار الشركات الناشئة في MENA.',
        copy: "يرتب هذا التقرير أكثر فرص الشركات الناشئة التي يزداد عليها الطلب في الشرق الأوسط وشمال أفريقيا، ثم يتعمق في أفضل الخيارات من خلال دراسة قابلية التنفيذ بأسلوب أقرب للمستثمرين. التركيز هنا على ما سيدفع المشترون مقابله الآن، وما الذي يمكن بناؤه بفريق صغير، وأين توجد أفضلية حقيقية للتنفيذ الإقليمي.",
        actions: [
          "<strong>الخيار الأفضل:</strong> شركات خدمات B2B أصلية بالذكاء الاصطناعي",
          "<strong>أفضل تحصين:</strong> أتمتة الامتثال",
          "<strong>أفضل ملاءمة للمؤسس المشغل:</strong> البرمجيات العمودية"
        ],
        stats: [
          ["جاهزية المشتري", "استخدم مستهلكو الإمارات والسعودية أدوات الذكاء الاصطناعي التوليدي، مما يقلل تكلفة التثقيف للمنتجات المعتمدة على الذكاء الاصطناعي."],
          ["ضغط المؤسسات", "يشير ديلويت إلى أن 69% من المؤسسات الإقليمية تخطط لزيادة الاستثمار في الذكاء الاصطناعي، ما يحول الاهتمام إلى ميزانية فعلية."],
          ["إلحاح الامتثال", "يصبح قانون الذكاء الاصطناعي الأوروبي قابلاً للتطبيق الكامل في 2 أغسطس 2026، ما يخلق موعداً نهائياً حقيقياً لأدوات الحوكمة."],
          ["تكلفة الفشل", "متوسط تكلفة خرق البيانات في الشرق الأوسط في 2025. الأمن والامتثال ليسا مشكلتين نظريتين."]
        ],
        verdict: {
          kicker: "الخلاصة التنفيذية",
          headline: "ابنِ لحلّ النتيجة أو الحوكمة أو سير عمل واحد معطل.",
          copy: "إذا أردت السرعة، فابدأ بخدمات الذكاء الاصطناعي الأصلية. وإذا أردت التحصين، فاختر أتمتة الامتثال. وإذا كانت لديك قنوات مباشرة مع المشغلين، فاختر البرمجيات العمودية.",
          minis: [
            ["ترتيب الإطلاق", "الإمارات -> السعودية -> قطر"],
            ["أول مشتري", "المدير المالي / المخاطر / العمليات"],
            ["أفضل شكل للهوامش", "عائد قائم على النتيجة + بيانات لاصقة"]
          ]
        }
      },
      heroPanelTitle: "ما الذي تقوله الإشارة",
      simPanel: ["نماذج السيناريو", "محاكاة متحركة للأفكار الثلاثة الأولى. كل واحدة تحوّل الأدلة إلى مسار تشغيلي معقول."],
      sections: {
        cases: ["02 - حالات طلب محاكاة", "ثلاث سيناريوهات مرتفعة الطلب، موضحة من البداية للنهاية", "هذه ليست قصص نجاح فعلية لعملاء، بل محاكاة واقعية مدعومة بالبيانات لما يمكن أن يبدو عليه الطلب عندما تدخل الشركة الناشئة إلى سير عمل مؤلم."],
        simulations: ["03 - مختبر المحاكاة", "محاكاة طلب متحركة", "هذه النماذج بسيطة عمداً. فهي توضح كيف يتصرف منطق السوق عندما نحول الإشارات إلى تسلسل إطلاق أو منحنى إيرادات أو منحنى امتثال."],
        usecases: ["04 - خريطة حالات الاستخدام", "أين يظهر الطلب أولاً", "تصبح الفرص الأقوى أوضح عندما نحولها إلى سير عمل حقيقي. يربط هذا القسم التقرير بالمهام العملية التي يدفع المشترون في MENA مقابل حلها."],
        eagle: ["05 - الرؤية الشاملة", "الإجابة في شاشة واحدة", "إذا احتفظت بفكرة واحدة فقط من التقرير، فلتكن هذه: MENA جاهزة لمنتجات تحول الذكاء الاصطناعي إلى نتيجة مدفوعة، وليس مجرد لوحة بيانات أخرى."],
        signals: ["06 - إشارات السوق", "بيانات حالية تغير الإجابة", "هذه هي الإشارات السوقية المهمة في الترتيب، وهي السبب في أن الأفكار الثلاث الأولى تتقدم على البقية."],
        ranking: ["07 - الترتيب", "لوحة النتائج والمقارنة", "يوازن النموذج بين الطلب والتوقيت وقابلية البناء والهوامش وملاءمة التنفيذ في MENA. الدرجات إرشادية، لكن منطق الترتيب متعمد وحاسم."],
        dossiers: ["08 - التفصيل", "دراسات الجدوى للأفكار الثلاثة الأولى", "كل ملف يجيب عن الأسئلة العملية: من يشتري، ولماذا الآن، وما الذي يجب بناؤه أولاً، وكيف نبيعه، وأين تقع المخاطر."],
        watchlist: ["09 - قائمة المتابعة", "الخيارات الثانوية التي تستحق المراقبة", "هذه أفكار قابلة للتنفيذ، لكنها ليست أول ما أوصي ببنائه إلا إذا كانت لديك أفضلية خاصة."],
        sources: ["10 - المصادر والمنهج", "من أين جاءت البيانات", "يعتمد التقرير على مصادر سوق عامة ومراجع تنظيمية حديثة. كما يصحح لغة توقيت قانون الذكاء الاصطناعي الأوروبي لتطابق الجدول الرسمي."]
      },
      usecases: {
        introKicker: "لماذا هذا مهم",
        introTitle: "الطلب نادراً ما يكون عاماً. يظهر في خدمة العملاء، والعمل على المستندات، والإعداد، ومراجعة الاحتيال، وإدارة التوزيع، والتقارير، أو تحليل الاستدامة.",
        introCopy: "تشير أبحاث البنك الدولي إلى أن تبني الذكاء الاصطناعي في المنطقة لا يزال نادراً بين الشركات الصغيرة، وأن أكثر الاستخدامات شيوعاً هي خدمة العملاء وتحليل البيانات. كما تقول GSMA إن شركات MENA تستثمر بقوة في الرعاية الصحية الأذكى، والنقل الأكثر أماناً، وكفاءة الطاقة، والأمن السيبراني الأقوى. وهذا هو الباب العملي للمؤسسين.",
        sector: "مؤشر الطلب"
      },
      casesIntro: ["لماذا هذا القسم مهم", "تصبح الفكرة أسهل تصديقاً عندما ترى المشتري والمحفز والتجربة والعائد.", "يكون التقرير أقوى عندما يوضح كيف تتحول الفرصة إلى إيراد. في ما يلي، تحاكي كل دراسة حالة عميلاً معقولاً ومحفزاً قابلاً للقياس ومسار بيع أولي. هذه الأرقام ليست زينة تسويقية؛ بل أدوات لاتخاذ القرار مبنية على الأبحاث أعلاه."],
      caseBars: ["خدمات أصلية بالذكاء الاصطناعي", "أتمتة الامتثال", "البرمجيات العمودية"],
      eaglePanels: [
        ["أفضل خيار إجمالي", "شركات خدمات B2B أصلية بالذكاء الاصطناعي هي أسرع طريق إلى الإيرادات لأن المشتري يفهم النتيجة بالفعل ويمكن للفريق أن يتقاضى أجره مقابل العمل المنجز."],
        ["أفضل تحصين", "تتمتع أتمتة الامتثال بأوضح إلحاح. موعد قانون الذكاء الاصطناعي الأوروبي، واقتصاديات الاختراق، وفجوات حوكمة الذكاء الاصطناعي كلها تصنع محفزاً للميزانية، وليس مجرد اهتمام."],
        ["أفضل خيار تشغيلي", "تفوز البرمجيات العمودية إذا كانت لديك وصول حقيقي إلى صناعة واحدة معقدة. لا تزال نافذة MENA الأمثل هنا متحركة أولاً على الهاتف، واعية بالعربية، ومبنية لسير العمل الأقل رقمنة."]
      ],
      board: [
        ["ملاءمة المؤسس", "فريق يقوده الخدمات", "اختر خدمات الذكاء الاصطناعي الأصلية إذا كنت تجيد بيع النتائج، وإدارة الجودة، والتحرك بسرعة بفريق صغير."],
        ["أفضلية تنظيمية", "الأمن / الامتثال", "اختر أدوات الحوكمة إذا كنت تستطيع البيع لفرق القانون والمخاطر والمالية والأمن، وتتحمل دورات بيع أطول."],
        ["أفضلية المشغل", "سير عمل عمودي", "اختر البرمجيات العمودية إذا كانت لديك خبرة قطاعية في البناء أو الخدمات الميدانية أو اللوجستيات أو العيادات أو سوق مجزأ مشابه."],
        ["ترتيب الإطلاق", "الإمارات -> السعودية -> قطر", "ابدأ في الأسواق التي تظهر فيها القوة الشرائية والتبني الرقمي بالفعل، ثم توسع عندما يصبح playbook قابلاً للتكرار."]
      ],
      signalsCards: [
        ["تبني المستهلك للذكاء الاصطناعي حقيقي", "تقول Deloitte Digital Consumer Trends 2025 إن 58% من مستهلكي الإمارات والسعودية استخدموا أدوات GenAI، ما يعني أن الذكاء الاصطناعي أصبح بالفعل طبيعياً بما يكفي لتسريع تبني المنتجات أكثر من كثير من الأسواق الغربية."],
        ["الطلب المؤسسي مرتفع، والتنفيذ ضعيف", "يشعر أكثر من 80% من المؤسسات في الشرق الأوسط بضغط لاعتماد الذكاء الاصطناعي، ويخطط 69% لزيادة الاستثمار فيه، بينما لا يزال كثيرون يفتقرون إلى المواهب والقدرة على التوسع. هذه الفجوة هي أرض الشركات الناشئة."],
        ["تكلفة انعدام الأمان مرتفعة", "يضع تقرير IBM 2025 عن خرق البيانات في الشرق الأوسط متوسط التكلفة عند 27 مليون ريال سعودي. وهذا يجعل الأمن والأدلة والامتثال بنود ميزانية، لا كماليات."],
        ["السوق مجزأ بما يكفي للخدمة", "تقول OECD إن الشركات الصغيرة تمثل أكثر من 90% من مؤسسات MENA. والأسواق المجزأة هي بالضبط المكان الذي تستطيع فيه برمجيات عمودية مركزة أو خدمة متخصصة الفوز."],
        ["الطلب على المهارات يتحول نحو الذكاء الاصطناعي", "تشير أبحاث البنك الدولي إلى أن ما يقرب من وظيفة من كل ثلاث وظائف منشورة عبر الإنترنت في المنطقة تتطلب مهارة رقمية واحدة على الأقل، وأن توظيف مواهب الذكاء الاصطناعي في السعودية كان قريباً من 29% من إجمالي التوظيف في 2024."],
        ["التقارير والاستدامة تتجه إلى الأتمتة", "تظهر أبحاث C-suite للاستدامة في الشرق الأوسط أن 56% يستخدمون التكنولوجيا للتقرير الخارجي، و82% يستخدمون الذكاء الاصطناعي لدعم أهداف الاستدامة، ما يبقي أتمتة ESG على الخريطة."]
      ]
    }
  };

  function readStorage() {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (e) {}
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el && typeof value === "string") el.textContent = value;
  }

  function setHTML(selector, value) {
    const el = document.querySelector(selector);
    if (el && typeof value === "string") el.innerHTML = value;
  }

  function setTexts(selector, values) {
    const els = document.querySelectorAll(selector);
    els.forEach((el, index) => {
      if (values[index] !== undefined) el.textContent = values[index];
    });
  }

  function applyStaticText(lang) {
    const copy = translations[lang] || translations.en;

    root.dataset.lang = lang;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    setTexts(".topnav a", copy.nav);
    setText(".hero .eyebrow", copy.hero.eyebrow);
    setHTML(".hero-title", copy.hero.title);
    setText(".hero-copy", copy.hero.copy);
    setHTML(".hero-actions", copy.hero.actions.map((item) => `<span class="pill hot">${item}</span>`).join(""));

    const stats = document.querySelectorAll(".hero-stats .stat");
    stats.forEach((stat, index) => {
      const label = stat.querySelector(".label");
      const desc = stat.querySelector(".desc");
      if (copy.hero.stats[index]) {
        if (label) label.textContent = copy.hero.stats[index][0];
        if (desc) desc.textContent = copy.hero.stats[index][1];
      }
    });

    setText(".hero-verdict .kicker", copy.hero.verdict.kicker);
    setText(".hero-verdict .headline", copy.hero.verdict.headline);
    setText(".hero-verdict .copy", copy.hero.verdict.copy);
    const mini = document.querySelectorAll(".hero-verdict .mini");
    mini.forEach((node, index) => {
      const span = node.querySelector("span");
      const strong = node.querySelector("strong");
      if (copy.hero.verdict.minis[index]) {
        if (span) span.textContent = copy.hero.verdict.minis[index][0];
        if (strong) strong.textContent = copy.hero.verdict.minis[index][1];
      }
    });

    const sectionMap = [
      ["#cases .section-kicker", copy.sections.cases[0], "#cases .section-title", copy.sections.cases[1], "#cases .section-note", copy.sections.cases[2]],
      ["#usecases .section-kicker", copy.sections.usecases[0], "#usecases .section-title", copy.sections.usecases[1], "#usecases .section-note", copy.sections.usecases[2]],
      ["#eagle .section-kicker", copy.sections.eagle[0], "#eagle .section-title", copy.sections.eagle[1], "#eagle .section-note", copy.sections.eagle[2]],
      ["#signals .section-kicker", copy.sections.signals[0], "#signals .section-title", copy.sections.signals[1], "#signals .section-note", copy.sections.signals[2]],
      ["#ranking .section-kicker", copy.sections.ranking[0], "#ranking .section-title", copy.sections.ranking[1], "#ranking .section-note", copy.sections.ranking[2]],
      ["#dossiers .section-kicker", copy.sections.dossiers[0], "#dossiers .section-title", copy.sections.dossiers[1], "#dossiers .section-note", copy.sections.dossiers[2]],
      ["#watchlist .section-kicker", copy.sections.watchlist[0], "#watchlist .section-title", copy.sections.watchlist[1], "#watchlist .section-note", copy.sections.watchlist[2]],
      ["#sources .section-kicker", copy.sections.sources[0], "#sources .section-title", copy.sections.sources[1], "#sources .section-note", copy.sections.sources[2]]
    ];
    sectionMap.forEach((entry) => {
      setText(entry[0], entry[1]);
      setText(entry[2], entry[3]);
      setText(entry[4], entry[5]);
    });

    setText("#usecases .eyebrow-mini", copy.usecases.introKicker);
    setText("#usecases .usecase-intro h3", copy.usecases.introTitle);
    setText("#usecases .usecase-intro p", copy.usecases.introCopy);
    setText("#cases .case-intro .eyebrow-mini", copy.casesIntro[0]);
    setText("#cases .case-intro h3", copy.casesIntro[1]);
    setText("#cases .case-intro p", copy.casesIntro[2]);
    setTexts("#cases .case-bars .case-bar span", copy.caseBars);
    setTexts("#simulations .section-kicker, #simulations .section-title, #simulations .section-note", copy.sections.simulations);
    setText("#simulations .panel-title", copy.simPanel[0]);
    setText("#simulations .panel-sub", copy.simPanel[1]);
    setText(".hero-panel h3", copy.heroPanelTitle);
    const eaglePanels = document.querySelectorAll("#eagle .grid-3 .panel");
    eaglePanels.forEach((panel, index) => {
      const title = panel.querySelector("h3");
      const body = panel.querySelector("p");
      if (copy.eaglePanels[index]) {
        if (title) title.textContent = copy.eaglePanels[index][0];
        if (body) body.textContent = copy.eaglePanels[index][1];
      }
    });
    const boardCards = document.querySelectorAll("#eagle .board-card");
    boardCards.forEach((card, index) => {
      const kicker = card.querySelector(".kicker");
      const big = card.querySelector(".big");
      const body = card.querySelector(".body");
      if (copy.board[index]) {
        if (kicker) kicker.textContent = copy.board[index][0];
        if (big) big.textContent = copy.board[index][1];
        if (body) body.textContent = copy.board[index][2];
      }
    });
    const signalsCards = document.querySelectorAll("#signals .metric-card");
    signalsCards.forEach((card, index) => {
      const title = card.querySelector("h3");
      const body = card.querySelector("p");
      if (copy.signalsCards[index]) {
        if (title) title.textContent = copy.signalsCards[index][0];
        if (body) body.textContent = copy.signalsCards[index][1];
      }
    });
    setText("#sources .grid-2 .panel:nth-of-type(1) .panel-title", lang === "ar" ? "المنهجية" : "Methodology");
    setText("#sources .grid-2 .panel:nth-of-type(1) .panel-sub", lang === "ar" ? "تم بناء الدرجات عبر خمسة أبعاد: ضغط الطلب، والتوقيت، وقابلية البناء، وإمكانات الهوامش، وملاءمة التنفيذ في MENA." : "Scores were built from five dimensions: demand pressure, timing, buildability, margin potential, and MENA execution fit.");
    setText("#sources .grid-2 .panel:nth-of-type(2) .panel-title", lang === "ar" ? "الاستشهادات الرئيسية" : "Key citations");
    setText("#sources .grid-2 .panel:nth-of-type(2) .panel-sub", lang === "ar" ? "الروابط أدناه هي المصادر التي أثرت في الترتيب أكثر من غيرها." : "The links below are the sources that moved the ranking most.");

    const headerButton = document.getElementById("languageToggle");
    if (headerButton) {
      headerButton.setAttribute("aria-pressed", lang === "ar" ? "true" : "false");
      if (icon) icon.textContent = lang === "ar" ? "EN" : "AR";
      if (text) text.textContent = lang === "ar" ? "EN" : "AR";
      headerButton.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "Switch to Arabic");
    }

    setText("footer.foot", lang === "ar" ? "تقرير طلب الشركات الناشئة في MENA - 2026. بُني باستخدام مصادر عامة والملف الأساسي الموجود في هذا المجلد." : "MENA Startup Demand Report - 2026. Built from public sources and the seed report in this folder.");
  }

  function getLang() {
    return root.dataset.lang === "ar" ? "ar" : "en";
  }

  function setLang(next) {
    const lang = next === "ar" ? "ar" : "en";
    writeStorage(lang);
    applyStaticText(lang);
    window.dispatchEvent(new CustomEvent("report-language-change", { detail: { lang } }));
  }

  const initial = readStorage() === "ar" ? "ar" : "en";
  applyStaticText(initial);

  button.addEventListener("click", () => {
    setLang(getLang() === "ar" ? "en" : "ar");
  });

  window.reportI18n = {
    getLang,
    setLang,
    t: (keyPath) => {
      const lang = getLang();
      const parts = keyPath.split(".");
      let current = translations[lang] || translations.en;
      for (const part of parts) current = current?.[part];
      if (current === undefined) {
        current = translations.en;
        for (const part of parts) current = current?.[part];
      }
      return current;
    }
  };
})();

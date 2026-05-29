(function () {
  const root = document.documentElement;
  const atlas = document.getElementById("usecaseAtlas");
  if (!atlas) return;

  const content = {
    en: [
      {
        accent: "lime",
        sector: "SME AI",
        title: "Customer service and analytics for small businesses",
        summary: "The World Bank’s MENAAP research says AI adoption is still rare among smaller firms, and the most common use cases are customer service and data analytics. That makes a simple support-and-insights layer a very natural wedge.",
        buyer: "Owners, ops managers, and sales leads",
        trigger: "A busy inbox, slow replies, and no time to build a proper analytics stack.",
        score: 86,
        spark: [18, 28, 36, 49, 63, 78],
        useCases: [
          "Arabic-English support chat with human escalation",
          "Lead triage, quote drafting, and FAQ response automation",
          "Daily sales, cashflow, and customer trend summaries"
        ],
        sources: ["worldBankMenaAIAdoption", "worldBankSkills", "worldBankDigital"]
      },
      {
        accent: "blue",
        sector: "Banking AI",
        title: "Fraud, onboarding, and credit workflows for banks",
        summary: "Deloitte’s financial-institution research says the easiest AI use cases to start with are fraud detection and customer experience. WEF and Deloitte also point to onboarding, credit scoring, and early-warning signals as the next practical layer.",
        buyer: "Risk, fraud, product, and digital banking teams",
        trigger: "Manual reviews are slow, fraud pressure is high, and digital acquisition keeps growing.",
        score: 90,
        spark: [22, 34, 45, 58, 71, 85],
        useCases: [
          "Fraud detection and transaction monitoring",
          "Customer onboarding and KYC review",
          "Credit scoring, early warnings, and support chat"
        ],
        sources: ["wefBankingAI", "deloitteBankingAI", "stateAI"]
      },
      {
        accent: "amber",
        sector: "Compliance",
        title: "AI Act readiness and audit evidence automation",
        summary: "The EU AI Act fully applies on 2 August 2026. That deadline turns AI inventories, policy packs, and evidence trails into budget items for GCC firms that sell into Europe or operate in regulated markets.",
        buyer: "Compliance, legal, security, and governance teams",
        trigger: "Audit evidence is scattered across tools, spreadsheets, and inboxes.",
        score: 94,
        spark: [20, 33, 52, 66, 79, 92],
        useCases: [
          "AI inventory and model register tracking",
          "Evidence collection for controls and policies",
          "Audit-ready exports and decision logs"
        ],
        sources: ["aiAct", "aiActFaq", "ibmBreach"]
      },
      {
        accent: "rose",
        sector: "Field Ops",
        title: "Dispatch, invoicing, and reminders for field services",
        summary: "MENA’s fragmented SME base makes field workflows a strong fit for vertical SaaS. The practical opportunity is not a generic platform, but a mobile-first system that turns jobs into invoices and follow-up automatically.",
        buyer: "Owner-operators, dispatchers, and service managers",
        trigger: "Work is still coordinated through calls, WhatsApp, and spreadsheets.",
        score: 88,
        spark: [12, 24, 37, 48, 67, 82],
        useCases: [
          "Job scheduling and dispatch",
          "Mobile completion notes and photo capture",
          "Instant invoice creation and payment reminders"
        ],
        sources: ["oecdMena", "worldBankSkills", "worldBankDigital"]
      },
      {
        accent: "violet",
        sector: "Sustainable Finance",
        title: "ESG scanning and opportunity discovery",
        summary: "The World Economic Forum says AI can scan market developments, evaluate them against sustainable-finance criteria, and uncover organizations that may need financing. That turns sustainability from reporting burden into revenue discovery.",
        buyer: "Sustainability, financing, and corporate strategy teams",
        trigger: "The reporting burden is growing, but the data lives in messy PDFs and unstructured disclosures.",
        score: 81,
        spark: [16, 25, 33, 47, 60, 74],
        useCases: [
          "Market scanning for sustainable-finance opportunities",
          "Disclosure reading and criteria matching",
          "Portfolio and pipeline scoring for climate capital"
        ],
        sources: ["wefSustainableFinance", "sustainability", "worldBankDigital"]
      },
      {
        accent: "teal",
        sector: "Infrastructure AI",
        title: "Healthcare, transport, and energy optimization",
        summary: "GSMA says MENA enterprises are investing in smarter healthcare, safer transport, more efficient energy use, and stronger cybersecurity. That is a real use-case map for AI products that sit close to operations and sensor-rich workflows.",
        buyer: "Operations leaders and digital transformation teams",
        trigger: "Critical sectors need better throughput, lower waste, and stronger resilience.",
        score: 84,
        spark: [14, 27, 39, 53, 67, 80],
        useCases: [
          "Patient routing and appointment optimization",
          "Fleet safety, routing, and predictive maintenance",
          "Energy-demand optimization and anomaly detection"
        ],
        sources: ["gsmaMena2025", "gsmaEnterprise2024", "worldBankAI"]
      }
    ],
    ar: [
      {
        accent: "lime",
        sector: "ذكاء SMEs",
        title: "خدمة العملاء والتحليلات للشركات الصغيرة",
        summary: "تقول أبحاث البنك الدولي حول MENAAP إن تبني الذكاء الاصطناعي لا يزال نادراً بين الشركات الأصغر، وأن أكثر الاستخدامات شيوعاً هي خدمة العملاء وتحليل البيانات. وهذا يجعل طبقة الدعم والرؤى مدخلاً طبيعياً جداً.",
        buyer: "المالكون، ومديرو العمليات، وقادة المبيعات",
        trigger: "صندوق وارد مزدحم، ردود بطيئة، ولا وقت لبناء منصة تحليلات مناسبة.",
        score: 86,
        spark: [18, 28, 36, 49, 63, 78],
        useCases: [
          "دردشة دعم عربي-إنجليزي مع تصعيد إلى موظف",
          "فرز العملاء المحتملين، وصياغة العروض، وأتمتة الرد على الأسئلة الشائعة",
          "ملخصات يومية للمبيعات والسيولة واتجاهات العملاء"
        ],
        sources: ["worldBankMenaAIAdoption", "worldBankSkills", "worldBankDigital"]
      },
      {
        accent: "blue",
        sector: "ذكاء مصرفي",
        title: "مكافحة الاحتيال والإعداد والائتمان للبنوك",
        summary: "تشير أبحاث ديلويت حول المؤسسات المالية إلى أن أسهل حالات الاستخدام للبدء بها هي كشف الاحتيال وتجربة العميل. كما تشير WEF وديلويت إلى الإعداد، والتصنيف الائتماني، وإشارات الإنذار المبكر كطبقة عملية تالية.",
        buyer: "فرق المخاطر والاحتيال والمنتجات والخدمات الرقمية",
        trigger: "المراجعات اليدوية بطيئة، والضغط الاحتيالي مرتفع، والاستحواذ الرقمي يزداد باستمرار.",
        score: 90,
        spark: [22, 34, 45, 58, 71, 85],
        useCases: [
          "كشف الاحتيال ومراقبة المعاملات",
          "إعداد العميل ومراجعة معرفة العميل (KYC)",
          "التصنيف الائتماني، والإنذارات المبكرة، ودعم المحادثة"
        ],
        sources: ["wefBankingAI", "deloitteBankingAI", "stateAI"]
      },
      {
        accent: "amber",
        sector: "الامتثال",
        title: "جاهزية قانون الذكاء الاصطناعي وأتمتة أدلة التدقيق",
        summary: "يصبح قانون الذكاء الاصطناعي الأوروبي قابلاً للتطبيق الكامل في 2 أغسطس 2026. هذا الموعد يحول قوائم أصول الذكاء الاصطناعي، وحزم السياسات، ومسارات الأدلة إلى بنود ميزانية حقيقية للشركات الخليجية التي تبيع إلى أوروبا أو تعمل في أسواق منظمة.",
        buyer: "فرق الامتثال والقانون والأمن والحوكمة",
        trigger: "أدلة التدقيق موزعة بين أدوات وجداول بريدية وصناديق وارد.",
        score: 94,
        spark: [20, 33, 52, 66, 79, 92],
        useCases: [
          "تتبع مخزون الذكاء الاصطناعي وسجل النماذج",
          "جمع الأدلة للضوابط والسياسات",
          "تصدير جاهز للتدقيق وسجلات اتخاذ القرار"
        ],
        sources: ["aiAct", "aiActFaq", "ibmBreach"]
      },
      {
        accent: "rose",
        sector: "العمليات الميدانية",
        title: "التوزيع والفوترة والتذكيرات لخدمات الميدان",
        summary: "تجعل قاعدة الشركات الصغيرة المجزأة في MENA سير العمل الميداني مناسباً جداً للبرمجيات العمودية. الفرصة العملية ليست منصة عامة، بل نظاماً للهاتف المحمول يحول المهام إلى فواتير ومتابعة تلقائياً.",
        buyer: "المالكون والموزعون ومديرو الخدمات",
        trigger: "لا يزال العمل يُنسق عبر المكالمات وواتساب وجداول البيانات.",
        score: 88,
        spark: [12, 24, 37, 48, 67, 82],
        useCases: [
          "جدولة المهام والتوزيع",
          "ملاحظات إكمال العمل والتقاط الصور من الهاتف",
          "إنشاء فوري للفواتير وتذكيرات السداد"
        ],
        sources: ["oecdMena", "worldBankSkills", "worldBankDigital"]
      },
      {
        accent: "violet",
        sector: "التمويل المستدام",
        title: "مسح ESG واكتشاف الفرص",
        summary: "تقول World Economic Forum إن الذكاء الاصطناعي يستطيع مسح تطورات السوق، وتقييمها وفق معايير التمويل المستدام، وكشف الجهات التي قد تحتاج إلى تمويل. وهذا يحول الاستدامة من عبء تقريري إلى اكتشاف للإيرادات.",
        buyer: "فرق الاستدامة والتمويل والاستراتيجية المؤسسية",
        trigger: "تزداد متطلبات التقرير، لكن البيانات لا تزال داخل ملفات PDF وبيانات غير منظمة.",
        score: 81,
        spark: [16, 25, 33, 47, 60, 74],
        useCases: [
          "مسح السوق لفرص التمويل المستدام",
          "قراءة الإفصاحات ومطابقة المعايير",
          "ترتيب المحافظ وخطوط الفرص لرأس المال المناخي"
        ],
        sources: ["wefSustainableFinance", "sustainability", "worldBankDigital"]
      },
      {
        accent: "teal",
        sector: "بنية تحتية ذكية",
        title: "تحسين الرعاية الصحية والنقل والطاقة",
        summary: "تقول GSMA إن شركات MENA تستثمر في رعاية صحية أذكى، ونقل أكثر أماناً، واستخدام أكثر كفاءة للطاقة، وأمن سيبراني أقوى. هذه خريطة استخدام حقيقية لمنتجات الذكاء الاصطناعي المرتبطة بالعمليات والبيئات الغنية بالاستشعار.",
        buyer: "قادة العمليات وفرق التحول الرقمي",
        trigger: "القطاعات الحيوية تحتاج إلى إنتاجية أعلى وهدر أقل ومرونة أكبر.",
        score: 84,
        spark: [14, 27, 39, 53, 67, 80],
        useCases: [
          "توجيه المرضى وتحسين المواعيد",
          "سلامة الأسطول والتوجيه والصيانة التنبؤية",
          "تحسين الطلب على الطاقة وكشف الشذوذ"
        ],
        sources: ["gsmaMena2025", "gsmaEnterprise2024", "worldBankAI"]
      }
    ]
  };

  function hexToRgb(hex) {
    if (!hex) return null;
    const raw = hex.replace("#", "");
    if (raw.length === 3) {
      return [
        parseInt(raw[0] + raw[0], 16),
        parseInt(raw[1] + raw[1], 16),
        parseInt(raw[2] + raw[2], 16)
      ];
    }
    if (raw.length !== 6) return null;
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16)
    ];
  }

  function rgba(hex, alpha) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  }

  function colorFor(accent) {
    const map = {
      lime: getComputedStyle(root).getPropertyValue("--accent").trim() || "#c6f25b",
      blue: getComputedStyle(root).getPropertyValue("--blue").trim() || "#8cb1ff",
      amber: getComputedStyle(root).getPropertyValue("--amber").trim() || "#ffc463",
      rose: getComputedStyle(root).getPropertyValue("--rose").trim() || "#ff8fa6",
      violet: getComputedStyle(root).getPropertyValue("--violet").trim() || "#bf95ff",
      teal: getComputedStyle(root).getPropertyValue("--accent2").trim() || "#76dfd0"
    };
    return map[accent] || map.lime;
  }

  function spark(values, accent) {
    const w = 420;
    const h = 116;
    const pad = 12;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    const step = (w - pad * 2) / (values.length - 1);
    const points = values.map((value, index) => {
      const x = pad + index * step;
      const y = h - pad - ((value - min) / range) * (h - pad * 2);
      return { x, y };
    });
    const line = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
    const area = `${line} L ${pad + (values.length - 1) * step} ${h - pad} L ${pad} ${h - pad} Z`;
    const color = colorFor(accent);
    return `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="use-grad-${accent}" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="${rgba(color, 0.35)}"></stop>
            <stop offset="100%" stop-color="${rgba(color, 0.02)}"></stop>
          </linearGradient>
        </defs>
        <path class="usecase-area" d="${area}" style="fill:url(#use-grad-${accent});"></path>
        <path class="usecase-line" d="${line}" style="stroke:${color};"></path>
        ${points.map((point, index) => `<circle cx="${point.x}" cy="${point.y}" r="4" style="fill:${color}; animation-delay:${index * 90}ms"></circle>`).join("")}
      </svg>
    `;
  }

  function sourcePills(keys) {
    return keys.map((key) => {
      const item = window.sourceData && window.sourceData[key];
      if (!item) return "";
      return `<a class="usecase-source" href="${item.url}" target="_blank" rel="noreferrer">${item.name}</a>`;
    }).join("");
  }

  function animateCount(el) {
    const raw = el.getAttribute("data-target") || "";
    const numeric = raw.replace(/[^\d.]/g, "");
    if (!numeric) return;
    const isDecimal = numeric.includes(".");
    const target = parseFloat(numeric);
    const prefix = raw.match(/^[^\d.]*/)?.[0] || "";
    const suffix = raw.match(/[^\d.]*$/)?.[0] || "";
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target * eased;
      el.textContent = `${prefix}${isDecimal ? value.toFixed(1) : Math.round(value)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  function render() {
    const lang = window.reportI18n?.getLang?.() || root.dataset.lang || "en";
    const items = content[lang] || content.en;
    const sectorLabel = window.reportI18n?.t("usecases.sector") || "Demand index";

    atlas.innerHTML = items.map((item) => {
      const color = colorFor(item.accent);
      return `
        <article class="usecase-card reveal" data-accent="${item.accent}" style="--use:${color}">
          <div class="usecase-head">
            <div>
              <div class="usecase-kicker">${item.sector}</div>
              <h3>${item.title}</h3>
            </div>
            <div class="usecase-score">
              <span>${sectorLabel}</span>
              <strong class="count-up" data-target="${item.score}">${item.score}</strong>
            </div>
          </div>
          <p class="usecase-summary">${item.summary}</p>
          <div class="usecase-spark">${spark(item.spark, item.accent)}</div>
          <div class="usecase-meta">
            <span class="chip hot">${lang === "ar" ? "المشتري: " : "Buyer: "}${item.buyer}</span>
            <span class="chip">${lang === "ar" ? "المحفز: " : "Trigger: "}${item.trigger}</span>
          </div>
          <div class="usecase-columns">
            <div>
              <div class="usecase-label">${lang === "ar" ? "حالات الاستخدام الأعلى قيمة" : "High-value use cases"}</div>
              <ul class="usecase-list">
                ${item.useCases.map((useCase) => `<li>${useCase}</li>`).join("")}
              </ul>
            </div>
            <div>
              <div class="usecase-label">${lang === "ar" ? "لماذا يعمل هذا المدخل" : "Why this wedge works"}</div>
              <p class="usecase-copy">${item.summary}</p>
              <div class="usecase-sources">
                ${sourcePills(item.sources)}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    const cards = [...document.querySelectorAll(".usecase-card")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".count-up").forEach((el) => {
          if (el.dataset.counted) return;
          el.dataset.counted = "1";
          animateCount(el);
        });
      });
    }, { threshold: 0.22 });

    cards.forEach((card, index) => {
      card.style.setProperty("--delay", `${Math.min(index * 45, 300)}ms`);
      card.classList.add("reveal");
      observer.observe(card);
    });

    requestAnimationFrame(() => {
      cards.forEach((card) => card.classList.add("visible"));
    });
  }

  render();

  window.addEventListener("report-language-change", render);
})();

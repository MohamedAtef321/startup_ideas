(function () {
  const root = document.documentElement;
  const insights = {
    en: [
      {
        accent: "lime",
        label: "AI investment",
        value: "69%",
        copy: "Middle East organizations planning higher AI spend in Deloitte’s latest outlook."
      },
      {
        accent: "blue",
        label: "Adoption pressure",
        value: "80%+",
        copy: "Organizations feeling pressure to adopt AI, which makes the category feel inevitable."
      },
      {
        accent: "amber",
        label: "EU AI Act",
        value: "2 Aug 2026",
        copy: "The date that forces governance, evidence, and policy workflows into budget conversations."
      },
      {
        accent: "rose",
        label: "Breach cost",
        value: "SAR 27M",
        copy: "Middle East average data-breach cost from IBM’s 2025 report."
      },
      {
        accent: "violet",
        label: "SME density",
        value: "90%+",
        copy: "SMEs represent over 90% of MENA enterprises, keeping the region fragmented and opportunity-rich."
      },
      {
        accent: "teal",
        label: "Digital skills",
        value: "1 in 3",
        copy: "Online jobs in MENA requiring at least one digital skill, showing real labor-market pull."
      }
    ],
    ar: [
      {
        accent: "lime",
        label: "الاستثمار في الذكاء الاصطناعي",
        value: "69%",
        copy: "مؤسسات الشرق الأوسط التي تخطط لزيادة الإنفاق على الذكاء الاصطناعي وفق أحدث توقعات ديلويت."
      },
      {
        accent: "blue",
        label: "ضغط التبني",
        value: "80%+",
        copy: "مؤسسات تشعر بضغط لاعتماد الذكاء الاصطناعي، ما يجعل الفئة تبدو حتمية."
      },
      {
        accent: "amber",
        label: "قانون الذكاء الاصطناعي الأوروبي",
        value: "2 Aug 2026",
        copy: "الموعد الذي يحول الحوكمة والأدلة والسياسات إلى بنود ميزانية حقيقية."
      },
      {
        accent: "rose",
        label: "تكلفة الخرق",
        value: "SAR 27M",
        copy: "متوسط تكلفة خرق البيانات في الشرق الأوسط من تقرير IBM لعام 2025."
      },
      {
        accent: "violet",
        label: "كثافة الشركات الصغيرة",
        value: "90%+",
        copy: "تشكل الشركات الصغيرة أكثر من 90% من مؤسسات MENA، ما يبقي السوق مجزأة وغنية بالفرص."
      },
      {
        accent: "teal",
        label: "المهارات الرقمية",
        value: "1 in 3",
        copy: "وظائف عبر الإنترنت في MENA تتطلب مهارة رقمية واحدة على الأقل، ما يؤكد وجود طلب سوقي حقيقي."
      }
    ]
  };

  const simulations = {
    en: [
      {
        accent: "lime",
        title: "Revenue ramp simulation",
        kicker: "AI-native services",
        summary: "A small services-led startup can move from pilots to meaningful revenue quickly when the first workflow is narrow and outcomes are easy to explain.",
        stats: [
          { label: "Month 1 MRR", value: "$2k", txt: "pilot-only revenue" },
          { label: "Month 3 MRR", value: "$12k", txt: "after first conversions" },
          { label: "Month 6 MRR", value: "$35k", txt: "with one repeatable workflow" }
        ],
        values: [2, 5, 9, 16, 25, 35],
        axis: ["M1", "M2", "M3", "M4", "M5", "M6"],
        steps: [
          "Sell a fixed deliverable and keep the QA loop human-supervised.",
          "Convert the pilot into a repeatable package, then price on outcomes.",
          "Expand inside the account once trust and throughput are stable."
        ]
      },
      {
        accent: "blue",
        title: "Compliance risk compression",
        kicker: "Governance automation",
        summary: "A compliance product becomes urgent when it turns a hard deadline and expensive breach exposure into continuous readiness.",
        stats: [
          { label: "Initial risk", value: "92", txt: "manual, fragmented, and exposed" },
          { label: "After setup", value: "54", txt: "evidence and policy live in one place" },
          { label: "At steady state", value: "22", txt: "continuous monitoring and audit trail" }
        ],
        values: [92, 84, 72, 55, 38, 22],
        axis: ["Now", "W1", "W2", "W4", "W8", "W12"],
        steps: [
          "Pick one framework and one buyer group.",
          "Connect the relevant systems and start collecting evidence.",
          "Turn the output into audit-ready reports and policy logs."
        ]
      },
      {
        accent: "amber",
        title: "Vertical SaaS adoption curve",
        kicker: "Field workflows",
        summary: "Vertical software starts slowly because the market is manual, then accelerates once users see fewer missed jobs and faster cash collection.",
        stats: [
          { label: "Adoption", value: "27", txt: "active customers after a sticky rollout" },
          { label: "No-shows", value: "-18%", txt: "fewer missed appointments" },
          { label: "Invoice speed", value: "3x", txt: "faster capture to billing" }
        ],
        values: [1, 2, 4, 8, 16, 27],
        axis: ["Pilot", "5", "10", "15", "20", "25+"],
        steps: [
          "Start with one workflow the team already does on paper or WhatsApp.",
          "Make the mobile UX obvious and low-friction.",
          "Use workflow history and reminders to create stickiness."
        ]
      }
    ],
    ar: [
      {
        accent: "lime",
        title: "محاكاة نمو الإيرادات",
        kicker: "خدمات أصلية بالذكاء الاصطناعي",
        summary: "يمكن لشركة خدمات صغيرة أن تنتقل من التجارب إلى إيرادات مهمة بسرعة عندما يكون سير العمل الأول ضيقاً والنتائج سهلة الشرح.",
        stats: [
          { label: "MRR الشهر 1", value: "$2k", txt: "إيراد قائم على التجارب" },
          { label: "MRR الشهر 3", value: "$12k", txt: "بعد أولى التحويلات" },
          { label: "MRR الشهر 6", value: "$35k", txt: "مع سير عمل واحد قابل للتكرار" }
        ],
        values: [2, 5, 9, 16, 25, 35],
        axis: ["M1", "M2", "M3", "M4", "M5", "M6"],
        steps: [
          "بع حلًا نهائياً ثابتاً مع إبقاء حلقة الجودة تحت إشراف بشري.",
          "حوّل التجربة إلى حزمة قابلة للتكرار ثم سعّر حسب النتيجة.",
          "وسع الحساب بعد تثبيت الثقة والإنتاجية."
        ]
      },
      {
        accent: "blue",
        title: "تقليص مخاطر الامتثال",
        kicker: "أتمتة الحوكمة",
        summary: "يصبح منتج الامتثال ملحاً عندما يحول موعداً نهائياً صارماً وتعرضاً مكلفاً للخرق إلى جاهزية مستمرة.",
        stats: [
          { label: "الخطر الأولي", value: "92", txt: "يدوي ومجزأ ومعرض" },
          { label: "بعد الإعداد", value: "54", txt: "الأدلة والسياسات في مكان واحد" },
          { label: "حالة الاستقرار", value: "22", txt: "مراقبة مستمرة ومسار تدقيق" }
        ],
        values: [92, 84, 72, 55, 38, 22],
        axis: ["الآن", "W1", "W2", "W4", "W8", "W12"],
        steps: [
          "اختر إطار عمل واحداً ومجموعة مشتري واحدة.",
          "صّل الأنظمة ذات الصلة وابدأ في جمع الأدلة.",
          "حوّل الناتج إلى تقارير وسياسات وسجلات قرار جاهزة للتدقيق."
        ]
      },
      {
        accent: "amber",
        title: "منحنى تبني البرمجيات العمودية",
        kicker: "سير العمل الميداني",
        summary: "تبدأ البرمجيات العمودية ببطء لأن السوق يدوي، ثم تتسارع عندما يرى المستخدمون قلة المواعيد الضائعة وسرعة أكبر في التحصيل.",
        stats: [
          { label: "التبني", value: "27", txt: "عميل نشط بعد إطلاق ملتصق" },
          { label: "المواعيد الضائعة", value: "-18%", txt: "مواعيد فائتة أقل" },
          { label: "سرعة الفوترة", value: "3x", txt: "تحصيل أسرع" }
        ],
        values: [1, 2, 4, 8, 16, 27],
        axis: ["تجربة", "5", "10", "15", "20", "25+"],
        steps: [
          "ابدأ بسير العمل الذي يفعله الفريق أصلاً على الورق أو واتساب.",
          "اجعل تجربة الهاتف واضحة وقليلة الاحتكاك.",
          "استخدم سجل العمل والتذكيرات لصنع الالتصاق."
        ]
      }
    ]
  };

  const insightDeck = document.getElementById("insightDeck");
  const simulationGrid = document.getElementById("simulationGrid");
  if (!insightDeck || !simulationGrid) return;

  const countablePattern = /^[\$\-\s]*\d[\d,.\s]*([kKmM%+xX]|M|B)?$/;

  const svgTemplate = (values, accent) => {
    const w = 520;
    const h = 160;
    const pad = 14;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    const stepX = (w - pad * 2) / (values.length - 1);
    const points = values.map((v, i) => {
      const x = pad + i * stepX;
      const y = h - pad - ((v - min) / range) * (h - pad * 2);
      return { x, y };
    });
    const line = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    const area = `${line} L ${pad + (values.length - 1) * stepX} ${h - pad} L ${pad} ${h - pad} Z`;
    const color = getComputedStyle(root).getPropertyValue({
      lime: "--accent",
      blue: "--blue",
      amber: "--amber",
      rose: "--rose",
      violet: "--violet",
      teal: "--accent2"
    }[accent] || "--accent").trim() || "#c6f25b";
    return `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="grad-${accent}" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.28" />
            <stop offset="100%" stop-color="${color}" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <path class="sim-area" d="${area}" style="fill:url(#grad-${accent});"></path>
        <path class="sim-line" d="${line}"></path>
        <g class="sim-dots">${points.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="4.5" style="animation-delay:${i * 120}ms"></circle>`).join("")}</g>
      </svg>
    `;
  };

  function animateCount(el) {
    const raw = el.getAttribute("data-target") || "";
    if (!countablePattern.test(raw)) return;
    const numeric = raw.replace(/[^\d.]/g, "");
    if (!numeric) return;
    const isDecimal = numeric.includes(".");
    const target = parseFloat(numeric);
    const prefix = raw.match(/^[^\d.]*/)?.[0] || "";
    const suffix = raw.match(/[^\d.]*$/)?.[0] || "";
    const duration = 1100;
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
    const insightList = insights[lang] || insights.en;
    const simList = simulations[lang] || simulations.en;

    insightDeck.innerHTML = insightList.map((item) => `
      <article class="insight-card reveal" data-accent="${item.accent}">
        <div class="insight-label">${item.label}</div>
        <div class="insight-value count-up" data-target="${item.value}">${item.value}</div>
        <div class="insight-copy">${item.copy}</div>
        <div class="insight-meta">
          <span class="chip hot">${lang === "ar" ? "إشارة حالية" : "Current signal"}</span>
          <span class="chip">${item.accent}</span>
        </div>
      </article>
    `).join("");

    simulationGrid.innerHTML = simList.map((sim) => `
      <article class="sim-card reveal" data-accent="${sim.accent}">
        <div class="sim-head">
          <div>
            <div class="sim-kicker">${sim.kicker}</div>
            <h3>${sim.title}</h3>
            <p>${sim.summary}</p>
          </div>
          <div class="sim-kicker">${lang === "ar" ? "محاكاة" : "Simulated"}</div>
        </div>
        <div class="sim-chart">${svgTemplate(sim.values, sim.accent)}</div>
        <div class="sim-metrics">
          ${sim.stats.map((s) => `
            <div class="metric-pill">
              <div class="lab">${s.label}</div>
              <div class="val count-up" data-target="${s.value}">${s.value}</div>
              <div class="txt">${s.txt}</div>
            </div>
          `).join("")}
        </div>
        <div class="sim-steps">
          ${sim.steps.map((step, idx) => `
            <div class="sim-step">
              <div class="n">${idx + 1}</div>
              <div>${step}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");

    const allTargets = [...document.querySelectorAll(".count-up"), ...document.querySelectorAll(".sim-card"), ...document.querySelectorAll(".insight-card")];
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
    }, { threshold: 0.2 });

    allTargets.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.setProperty("--delay", `${Math.min(index * 40, 260)}ms`);
      observer.observe(el);
    });

    requestAnimationFrame(() => {
      allTargets.forEach((el) => el.classList.add("visible"));
    });
  }

  render();
  window.addEventListener("report-language-change", render);
})();

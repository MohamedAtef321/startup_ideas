(function () {
  const themeKey = "menaReportThemeMode";
  const paletteKey = "menaReportPalette";
  const allowedPalettes = new Set(["aurora", "desert", "ocean", "sunset", "plum", "graphite"]);
  const root = document.documentElement;
  const button = document.getElementById("themeToggle");
  const paletteSelect = document.getElementById("paletteSelect");
  if (!button || !paletteSelect) return;

  const icon = button.querySelector(".theme-toggle__icon");
  const text = button.querySelector(".theme-toggle__text");

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function hexToRgb(hex) {
    if (!hex) return null;
    const normalized = hex.trim();
    if (normalized.startsWith("rgb")) {
      const match = normalized.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/i);
      if (!match) return null;
      return [Number(match[1]), Number(match[2]), Number(match[3])];
    }
    const raw = normalized.replace("#", "");
    if (raw.length === 3) {
      const expanded = raw.split("").map((char) => char + char).join("");
      return hexToRgb(`#${expanded}`);
    }
    if (raw.length !== 6) return null;
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16)
    ];
  }

  function rgba(color, alpha) {
    const rgb = hexToRgb(color);
    if (!rgb) return color;
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  }

  function getCssColor(name) {
    return getComputedStyle(root).getPropertyValue(name).trim();
  }

  function paletteColors() {
    const accent = getCssColor("--accent") || "#c6f25b";
    const accent2 = getCssColor("--accent2") || "#76dfd0";
    const blue = getCssColor("--blue") || "#8cb1ff";
    const amber = getCssColor("--amber") || "#ffc463";
    const violet = getCssColor("--violet") || "#bf95ff";
    const rose = getCssColor("--rose") || "#ff8fa6";
    return [accent, blue, amber, violet, rose, accent2];
  }

  function updateCharts(theme, palette) {
    const charts = window.__reportCharts || {};
    const paletteSet = paletteColors(palette);
    const backgroundAlpha = theme === "light" ? 0.18 : 0.24;
    const radarAlpha = theme === "light" ? 0.10 : 0.16;

    Object.values(charts).forEach((chart) => {
      if (!chart || !chart.options) return;

      if (chart.config.type === "bar") {
        const dataset = chart.data.datasets[0];
        if (dataset) {
          dataset.backgroundColor = paletteSet.map((color) => rgba(color, backgroundAlpha));
          dataset.borderColor = paletteSet.map((color) => rgba(color, 0.95));
        }
        chart.options.scales.x.ticks.color = theme === "light" ? "#667083" : "#8c94a3";
        chart.options.scales.x.grid.color = theme === "light" ? "rgba(24,30,38,0.07)" : "rgba(255,255,255,0.05)";
        chart.options.scales.x.border.color = theme === "light" ? "rgba(24,30,38,0.12)" : "rgba(255,255,255,0.08)";
        chart.options.scales.y.ticks.color = theme === "light" ? "#667083" : "#8c94a3";
        chart.options.scales.y.border.color = theme === "light" ? "rgba(24,30,38,0.12)" : "rgba(255,255,255,0.08)";
        chart.options.plugins.tooltip.backgroundColor = theme === "light" ? "#ffffff" : "#111722";
        chart.options.plugins.tooltip.borderColor = theme === "light" ? "rgba(24,30,38,0.10)" : "rgba(255,255,255,0.12)";
        chart.options.plugins.tooltip.titleColor = theme === "light" ? "#151c26" : "#f5f2ea";
        chart.options.plugins.tooltip.bodyColor = theme === "light" ? "#455063" : "#afb5c0";
      }

      if (chart.config.type === "radar") {
        chart.data.datasets.forEach((dataset, index) => {
          const color = paletteSet[index % paletteSet.length];
          dataset.borderColor = color;
          dataset.backgroundColor = rgba(color, radarAlpha);
          dataset.pointBackgroundColor = color;
          dataset.pointBorderColor = color;
        });
        chart.options.scales.r.pointLabels.color = theme === "light" ? "#344055" : "#d9dde5";
        chart.options.scales.r.grid.color = theme === "light" ? "rgba(24,30,38,0.08)" : "rgba(255,255,255,0.08)";
        chart.options.scales.r.angleLines.color = theme === "light" ? "rgba(24,30,38,0.08)" : "rgba(255,255,255,0.08)";
        chart.options.plugins.legend.labels.color = theme === "light" ? "#455063" : "#afb5c0";
      }

      chart.update();
    });
  }

  function applyState(nextTheme, nextPalette) {
    const theme = nextTheme === "light" ? "light" : "dark";
    const palette = allowedPalettes.has(nextPalette) ? nextPalette : "aurora";

    root.dataset.theme = theme;
    root.dataset.palette = palette;
    paletteSelect.value = palette;
    button.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    if (text) text.textContent = theme === "light" ? "Dark" : "Light";
    if (icon) icon.textContent = theme === "light" ? "☼" : "◐";

    writeStorage(themeKey, theme);
    writeStorage(paletteKey, palette);
    updateCharts(theme, palette);
  }

  const savedTheme = readStorage(themeKey);
  const savedPalette = readStorage(paletteKey);
  const preferredTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const preferredPalette = allowedPalettes.has(savedPalette) ? savedPalette : (root.dataset.palette || "aurora");

  applyState(preferredTheme, preferredPalette);

  button.addEventListener("click", () => {
    applyState(root.dataset.theme === "light" ? "dark" : "light", root.dataset.palette || "aurora");
  });

  paletteSelect.addEventListener("change", (event) => {
    applyState(root.dataset.theme || "dark", event.target.value);
  });

  // Keep charts in sync if fonts or page layout settle after the first paint.
  window.addEventListener("load", () => {
    updateCharts(root.dataset.theme || "dark", root.dataset.palette || "aurora");
  }, { once: true });
})();

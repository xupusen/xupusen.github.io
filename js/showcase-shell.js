/**
 * 共享展示壳控制脚本：
 * 1) 顶部「软件体验 / 设计复盘」双视图切换（支持 #review 锚点直达复盘）
 * 2) 自动读取 window.LIVE_ENDPOINTS，在后期配置真域名服务时显示直达入口，未配置则稳妥运行简历展示版
 */
(function () {
  "use strict";

  function initShowcaseShell() {
    const buttons = document.querySelectorAll("[data-sc-mode]");
    const panels = document.querySelectorAll("[data-sc-panel]");
    if (buttons.length && panels.length) {
      const setMode = (mode) => {
        buttons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.scMode === mode));
        });
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.scPanel !== mode;
        });
      };

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.scMode;
          setMode(mode);
          if (mode === "review" && window.location.hash !== "#review") {
            history.replaceState(null, "", "#review");
          } else if (mode === "app" && window.location.hash === "#review") {
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }
        });
      });

      setMode(window.location.hash === "#review" ? "review" : "app");
    }

    const slot = document.querySelector("[data-live-slot]");
    if (!slot) return;
    const key = slot.dataset.liveSlot;
    const cfg = window.LIVE_ENDPOINTS && window.LIVE_ENDPOINTS[key];
    if (cfg && cfg.liveUrl) {
      const link = document.createElement("a");
      link.className = "sc-live-link";
      link.href = cfg.liveUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = (cfg.label || "打开真服务") + " ↗";
      slot.appendChild(link);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShowcaseShell);
  } else {
    initShowcaseShell();
  }
})();

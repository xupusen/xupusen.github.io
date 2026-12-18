(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const VALID_SECTIONS = new Set(DATA.nav.map((item) => item.id));
  const LEGACY_SECTION_MAP = Object.freeze({
    software: "projects",
    toolbox: "projects",
    experiments: "projects",
    skills: "about"
  });

  const ARCHIVE_GROUPS = Array.isArray(window.TOOLS_ARCHIVE) ? window.TOOLS_ARCHIVE : [];
  const VALID_GROUPS = new Set([
    ...(DATA.projectsPage.coreCases || []).map((c) => c.groupKey),
    ...ARCHIVE_GROUPS.map((g) => g.key),
    "more"
  ]);
  const VALID_PROJECT_IDS = new Set([
    ...(DATA.projectsPage.coreCases || []).map((c) => c.id),
    ...ARCHIVE_GROUPS.flatMap((g) => g.items.map((it) => it.id))
  ]);

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReduced = reducedMotionQuery.matches;

  const state = {
    activeSection: null,
    resumeLang: "zh",
    litIndex: 0,
    hoverActive: false,
    pointerActive: false,
    pointerX: 0,
    pointerY: 0,
    chatOpen: false,
    chatSeeded: false,
    highlightTimer: null,
    lastHeroTrigger: null,
    lastChatTrigger: null
  };

  /* ------------------------------------------------------------------------
     DOM 引用
     ------------------------------------------------------------------------ */
  const heroGreeting = document.getElementById("heroGreeting");
  const heroName = document.getElementById("heroName");
  const heroSub = document.getElementById("heroSub");
  const heroMenu = document.getElementById("heroMenu");
  const heroStage = document.getElementById("heroStage");
  const sheet = document.getElementById("sheet");
  const sheetBar = document.getElementById("sheetBar");
  const sheetProgress = document.getElementById("sheetProgress");
  const sheetTabs = document.getElementById("sheetTabs");
  const sheetBody = document.getElementById("sheetBody");
  const sheetClose = document.getElementById("sheetClose");
  const sheetChatBtn = document.getElementById("sheetChatBtn");
  const brandHome = document.getElementById("brandHome");
  const backToLamp = document.getElementById("backToLamp");
  const nextSheetLink = document.getElementById("nextSheetLink");

  const beamCanvas = document.getElementById("beamCanvas");
  const beamCtx = beamCanvas.getContext("2d");
  const lampLower = document.getElementById("lampLower");
  const lampUpper = document.getElementById("lampUpper");
  const lampHead = document.getElementById("lampHead");
  const lampEmitTop = document.getElementById("lampEmitTop");
  const lampEmitBot = document.getElementById("lampEmitBot");
  const lampNeckPivot = document.getElementById("lampNeckPivot");

  const chatLaunch = document.getElementById("chatLaunch");
  const chatDrawer = document.getElementById("chatDrawer");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const chatChips = document.getElementById("chatChips");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncSheetBarHeight() {
    if (!sheet || !sheetBar) return;
    const h = Math.ceil(sheetBar.getBoundingClientRect().height || 76);
    sheet.style.setProperty("--sheet-bar-h", `${h}px`);
  }

  /* ------------------------------------------------------------------------
     初始化首屏与导航栏
     ------------------------------------------------------------------------ */
  function initHeroAndChrome() {
    heroGreeting.textContent = DATA.profile.greeting;
    heroName.textContent = DATA.profile.name;
    heroSub.textContent = DATA.profile.role;

    heroMenu.innerHTML = DATA.nav
      .map(
        (item, idx) => `
          <li class="menu__item">
            <a class="menu__link ${idx <= 1 ? "is-lit" : ""}" href="#${item.id}" data-index="${idx}" data-section="${item.id}">
              <span class="menu__badge" aria-hidden="true">
                <svg class="menu__ring" viewBox="0 0 36 36">
                  <circle class="menu__ring-circle" cx="18" cy="18" r="15.5" />
                </svg>
                <span class="menu__roman">${esc(item.roman)}</span>
              </span>
              <span class="menu__label">${esc(item.label)}</span>
            </a>
          </li>
        `
      )
      .join("");

    sheetTabs.innerHTML = DATA.nav
      .map(
        (item) => `
          <a class="tab" href="#${item.id}" data-tab="${item.id}" aria-label="${esc(item.label)}">
            <span class="tab__pool" aria-hidden="true"></span>
            <span class="tab__full">${esc(item.label)}</span>
            <span class="tab__short" aria-hidden="true">${esc(item.shortLabel || item.label)}</span>
          </a>
        `
      )
      .join("");

    heroMenu.querySelectorAll(".menu__link").forEach((link) => {
      const idx = Number(link.dataset.index);
      link.addEventListener("mouseenter", () => setLitMenu(idx, true));
      link.addEventListener("click", () => {
        state.lastHeroTrigger = link;
        clearSavedProjectState();
      });
      link.addEventListener("focus", () => {
        setLitMenu(idx, true);
        const r = link.getBoundingClientRect();
        state.pointerActive = true;
        state.pointerX = r.left + Math.min(r.width * 0.5, 180);
        state.pointerY = r.top + r.height * 0.5;
      });
    });

    sheetTabs.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        clearSavedProjectState();
      });
    });

    heroMenu.addEventListener("mouseleave", () => {
      state.hoverActive = false;
      updateLitHighlight();
    });

    function aimLamp(point) {
      if (state.activeSection) return;
      const wasActive = state.pointerActive;
      state.pointerActive = true;
      state.pointerX = point.clientX;
      state.pointerY = point.clientY;
      if (window.innerWidth <= 760) {
        // A finger can steer from beside the labels without covering them.
        state.hoverActive = false;
        for (const link of heroMenu.querySelectorAll(".menu__link")) {
          const r = link.getBoundingClientRect();
          if (point.clientY >= r.top && point.clientY <= r.bottom) {
            state.pointerX = r.left + r.width * 0.45;
            state.pointerY = r.top + r.height / 2;
            break;
          }
        }
        updateLitHighlight();
      } else if (!wasActive) updateLitHighlight();
    }

    window.addEventListener("pointerdown", aimLamp, { passive: true });
    window.addEventListener("pointermove", aimLamp, { passive: true });
    // Native scrolling can cancel pointer events on short screens.
    window.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1) aimLamp(e.touches[0]);
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      state.pointerActive = false;
      state.hoverActive = false;
      updateLitHighlight();
    });

    sheetClose.addEventListener("click", closeSheet);
    brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      closeSheet();
    });
    backToLamp.addEventListener("click", (e) => {
      e.preventDefault();
      closeSheet();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.chatOpen) {
          toggleChat(false);
        } else if (state.activeSection) {
          closeSheet();
        }
      }
    });
  }

  function setLitMenu(index, isHover) {
    state.litIndex = index;
    state.hoverActive = Boolean(isHover);
    updateLitHighlight();
  }

  function updateLitHighlight() {
    heroMenu.querySelectorAll(".menu__link").forEach((el, idx) => {
      const lit = state.hoverActive
        ? idx === state.litIndex
        : (!state.pointerActive && idx <= 1);
      el.classList.toggle("is-lit", lit);
    });
  }

  /* ------------------------------------------------------------------------
     机械臂台灯实时追踪（保留原版逆运动学与柔光光束）
     ------------------------------------------------------------------------ */
  const lampPose = {
    lower: -2.0,
    upper: -4.0,
    head: 7.0,
    aimX: 280,
    aimY: 260,
    lastTime: 0,
    initialized: false
  };

  const BASE_SHADE_ANGLE = 170;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function wrapDeg(deg) {
    return ((deg + 180) % 360 + 360) % 360 - 180;
  }

  function resizeBeam() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    beamCanvas.width = Math.floor(window.innerWidth * dpr);
    beamCanvas.height = Math.floor(window.innerHeight * dpr);
    beamCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getRestTargetPoint() {
    const nameRect = heroName.getBoundingClientRect();
    return {
      x: nameRect.left + nameRect.width * 0.45,
      y: nameRect.bottom + 58
    };
  }

  function updateMenuBeamLit(beamOriginX, beamOriginY, aimX, aimY) {
    const links = heroMenu.querySelectorAll(".menu__link");
    const dx = aimX - beamOriginX;
    const dy = aimY - beamOriginY;
    const lenSq = dx * dx + dy * dy || 1;

    links.forEach((link, idx) => {
      const r = link.getBoundingClientRect();
      const lx = r.left + Math.min(r.width * 0.45, 160);
      const ly = r.top + r.height * 0.5;

      const t = clamp(((lx - beamOriginX) * dx + (ly - beamOriginY) * dy) / lenSq, 0, 1.4);
      const projX = beamOriginX + dx * t;
      const projY = beamOriginY + dy * t;
      const perpDist = Math.hypot(lx - projX, ly - projY);

      const litFromBeam = clamp(1 - perpDist / 165, 0, 1);
      const finalLit = (state.hoverActive && idx === state.litIndex)
        ? 1
        : Math.max(litFromBeam, state.pointerActive ? 0 : (idx <= 1 ? 0.92 : 0));

      link.style.setProperty("--lit", finalLit.toFixed(3));
    });
  }

  function drawLampAndBeam(now) {
    const ts = typeof now === "number" ? now : performance.now();
    const dt = lampPose.lastTime ? Math.min(0.05, (ts - lampPose.lastTime) / 1000) : 0.016;
    lampPose.lastTime = ts;

    if (!state.activeSection) {
      const targetPt = state.pointerActive && !prefersReduced
        ? { x: state.pointerX, y: state.pointerY }
        : getRestTargetPoint();

      const neckRect = lampNeckPivot.getBoundingClientRect();
      const nx = neckRect.left + neckRect.width / 2;
      const ny = neckRect.top + neckRect.height / 2;

      let targetLower = -2.2;
      let targetUpper = -4.2;
      let targetHead = 7.5;

      if (nx > 0 && ny > 0) {
        const vx = targetPt.x - nx;
        const vy = targetPt.y - ny;
        const effVx = Math.min(vx, -55);
        const desiredAngle = Math.atan2(vy, effVx) * (180 / Math.PI);
        const totalDelta = clamp(wrapDeg(desiredAngle - BASE_SHADE_ANGLE), -56, 52);

        const normX = clamp(targetPt.x / Math.max(window.innerWidth, 1), 0, 1);
        const normY = clamp(targetPt.y / Math.max(window.innerHeight, 1), 0, 1);

        const reachBias = (0.55 - normX) * 14;
        const heightBias = (0.45 - normY) * 15;

        targetLower = clamp(-reachBias * 0.55 + heightBias * 0.45, -11, 11);
        targetUpper = clamp(totalDelta * 0.34 - reachBias * 0.25, -16, 18);
        targetHead = clamp(totalDelta - targetLower - targetUpper, -48, 48);
      }

      const kHead = (prefersReduced || !lampPose.initialized) ? 1 : 1 - Math.exp(-32 * dt);
      const kArm = (prefersReduced || !lampPose.initialized) ? 1 : 1 - Math.exp(-18 * dt);
      const kAim = (prefersReduced || !lampPose.initialized) ? 1 : 1 - Math.exp(-34 * dt);

      lampPose.lower += (targetLower - lampPose.lower) * kArm;
      lampPose.upper += (targetUpper - lampPose.upper) * kArm;
      lampPose.head += (targetHead - lampPose.head) * kHead;

      lampLower.style.transform = `rotate(${lampPose.lower.toFixed(2)}deg)`;
      lampUpper.style.transform = `rotate(${lampPose.upper.toFixed(2)}deg)`;
      lampHead.style.transform = `rotate(${lampPose.head.toFixed(2)}deg)`;

      lampPose.aimX += (targetPt.x - lampPose.aimX) * kAim;
      lampPose.aimY += (targetPt.y - lampPose.aimY) * kAim;
      lampPose.initialized = true;

      const topR = lampEmitTop.getBoundingClientRect();
      const botR = lampEmitBot.getBoundingClientRect();
      const tx1 = topR.left + topR.width / 2;
      const ty1 = topR.top + topR.height / 2;
      const tx2 = botR.left + botR.width / 2;
      const ty2 = botR.top + botR.height / 2;

      const cx = (tx1 + tx2) / 2;
      const cy = (ty1 + ty2) / 2;

      beamCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (cx > 0 && cy > 0) {
        // On phones the menu extends above the mechanical rotation limit.
        const shadeWorldRad = window.innerWidth <= 760
          ? Math.atan2(lampPose.aimY - cy, lampPose.aimX - cx)
          : ((BASE_SHADE_ANGLE + lampPose.lower + lampPose.upper + lampPose.head) * Math.PI) / 180;
        const ux = Math.cos(shadeWorldRad);
        const uy = Math.sin(shadeWorldRad);

        let px = -uy;
        let py = ux;
        if (py < 0) {
          px = -px;
          py = -py;
        }

        const [topX, topY, botX, botY] = ty1 <= ty2
          ? [tx1, ty1, tx2, ty2]
          : [tx2, ty2, tx1, ty1];

        const reach = Math.max(window.innerWidth * 0.92, 960);
        const farX = cx + ux * reach;
        const farY = cy + uy * reach;

        updateMenuBeamLit(cx, cy, farX, farY);

        const mouthHalf = Math.hypot(botX - topX, botY - topY) * 0.48;
        const outerFarHalf = mouthHalf + reach * 0.22;
        const innerFarHalf = mouthHalf * 0.72 + reach * 0.13;

        const topStartX = topX - ux * 6;
        const topStartY = topY - uy * 6;
        const botStartX = botX - ux * 6;
        const botStartY = botY - uy * 6;

        beamCtx.save();

        const gradOuter = beamCtx.createLinearGradient(cx, cy, farX, farY);
        gradOuter.addColorStop(0, "rgba(254, 254, 255, 0.36)");
        gradOuter.addColorStop(0.28, "rgba(232, 233, 255, 0.22)");
        gradOuter.addColorStop(0.68, "rgba(205, 207, 255, 0.08)");
        gradOuter.addColorStop(1, "rgba(205, 207, 255, 0)");

        beamCtx.filter = "blur(9px)";
        beamCtx.beginPath();
        beamCtx.moveTo(topStartX, topStartY);
        beamCtx.lineTo(farX - px * outerFarHalf, farY - py * outerFarHalf);
        beamCtx.lineTo(farX + px * outerFarHalf, farY + py * outerFarHalf);
        beamCtx.lineTo(botStartX, botStartY);
        beamCtx.closePath();
        beamCtx.fillStyle = gradOuter;
        beamCtx.fill();

        const gradCore = beamCtx.createLinearGradient(cx, cy, farX, farY);
        gradCore.addColorStop(0, "rgba(255, 255, 252, 0.3)");
        gradCore.addColorStop(0.35, "rgba(242, 243, 255, 0.14)");
        gradCore.addColorStop(0.8, "rgba(220, 222, 255, 0.03)");
        gradCore.addColorStop(1, "rgba(220, 222, 255, 0)");

        beamCtx.filter = "blur(16px)";
        beamCtx.beginPath();
        beamCtx.moveTo(cx - px * (mouthHalf * 0.72), cy - py * (mouthHalf * 0.72));
        beamCtx.lineTo(farX - px * innerFarHalf, farY - py * innerFarHalf);
        beamCtx.lineTo(farX + px * innerFarHalf, farY + py * innerFarHalf);
        beamCtx.lineTo(cx + px * (mouthHalf * 0.72), cy + py * (mouthHalf * 0.72));
        beamCtx.closePath();
        beamCtx.fillStyle = gradCore;
        beamCtx.fill();

        beamCtx.restore();
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(drawLampAndBeam);
    }
  }

  /* ------------------------------------------------------------------------
     路由解析与旧版地址兼容（#software / #toolbox / #experiments / ?app=）
     ------------------------------------------------------------------------ */
  function buildCleanUrl(nextHash) {
    const params = new URLSearchParams(window.location.search);
    params.delete("app");
    const qs = params.toString();
    return window.location.pathname + (qs ? `?${qs}` : "") + (nextHash || "");
  }

  function clearSavedProjectState() {
    if (history.state && history.state.lastProjectId) {
      const nextState = Object.assign({}, history.state);
      delete nextState.lastProjectId;
      history.replaceState(nextState, document.title);
    }
  }

  function focusWithoutScroll(el) {
    if (el) {
      const parentDetails = el.closest("details");
      if (parentDetails) parentDetails.open = true;
    }
    if (!el) return;
    if (!el.matches("a, button, input, summary") && !el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "-1");
    }
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }

  function setStageInert(sheetOpen) {
    if (heroStage) {
      heroStage.inert = Boolean(sheetOpen);
      if (sheetOpen) heroStage.setAttribute("aria-hidden", "true");
      else heroStage.removeAttribute("aria-hidden");
    }
    if (sheet) {
      sheet.inert = !sheetOpen;
      sheet.setAttribute("aria-hidden", sheetOpen ? "false" : "true");
    }
  }

  function parseRoute() {
    const params = new URLSearchParams(window.location.search);
    const rawApp = (params.get("app") || "").trim().toLowerCase();
    const validApp = VALID_PROJECT_IDS.has(rawApp) ? rawApp : null;

    const rawHash = (window.location.hash || "").replace(/^#\/?/, "").trim();
    const slashIdx = rawHash.indexOf("/");
    const head = (slashIdx >= 0 ? rawHash.slice(0, slashIdx) : rawHash).trim().toLowerCase();
    const sub = (slashIdx >= 0 ? rawHash.slice(slashIdx + 1) : "").trim().toLowerCase();

    const mapped = LEGACY_SECTION_MAP[head] || head;
    const legacyTarget = head === "toolbox" ? "evidence" : head === "experiments" ? "play" : null;

    if (validApp) {
      const canonicalHash = `#projects/${validApp}`;
      return {
        section: "projects",
        target: validApp,
        canonicalHash,
        shouldCanonicalize: Boolean(rawApp) || window.location.hash !== canonicalHash
      };
    }

    if (VALID_SECTIONS.has(mapped)) {
      if (mapped === "projects") {
        const validSub = (VALID_PROJECT_IDS.has(sub) || VALID_GROUPS.has(sub)) ? sub : null;
        const target = validSub || legacyTarget;
        const canonicalHash = target ? `#projects/${target}` : "#projects";
        return {
          section: "projects",
          target,
          canonicalHash,
          shouldCanonicalize: Boolean(rawApp) || window.location.hash !== canonicalHash
        };
      }
      const canonicalHash = `#${mapped}`;
      return {
        section: mapped,
        target: null,
        canonicalHash,
        shouldCanonicalize: Boolean(rawApp) || window.location.hash !== canonicalHash
      };
    }

    return {
      section: null,
      target: null,
      canonicalHash: "",
      shouldCanonicalize: Boolean(rawApp) || Boolean(window.location.hash)
    };
  }

  function closeSheet() {
    const closingSection = state.activeSection;
    const cleanUrl = buildCleanUrl("");
    if (window.location.hash || new URLSearchParams(window.location.search).has("app")) {
      history.pushState("", document.title, cleanUrl);
    }
    applyRoute({ section: null, target: null, canonicalHash: "", shouldCanonicalize: false, restoreFocusSection: closingSection });
  }

  function scrollToProjectsTarget(targetKey, instant) {
    if (!targetKey) return;
    let el = null;
    if (VALID_PROJECT_IDS.has(targetKey)) {
      el = sheetBody.querySelector(`[data-project="${targetKey}"]`);
    } else if (VALID_GROUPS.has(targetKey)) {
      el = sheetBody.querySelector(`[data-group="${targetKey}"]`);
    }
    if (el) {
      const parentDetails = el.closest("details");
      if (parentDetails) parentDetails.open = true;
    }
    if (!el) return;

    syncSheetBarHeight();
    const barBottom = sheetBar ? sheetBar.getBoundingClientRect().height : 76;
    const sheetRect = sheet.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const nextTop = Math.max(0, elRect.top - sheetRect.top + sheet.scrollTop - barBottom - 20);

    sheet.scrollTo({
      top: nextTop,
      behavior: (instant || prefersReduced) ? "auto" : "smooth"
    });

    sheetBody.querySelectorAll(".is-deep-target").forEach((node) => node.classList.remove("is-deep-target"));
    el.classList.add("is-deep-target");
    clearTimeout(state.highlightTimer);
    state.highlightTimer = setTimeout(() => {
      el.classList.remove("is-deep-target");
    }, 2400);

    const focusEl = el.matches("a, button, [tabindex]")
      ? el
      : el.querySelector("[data-focus-anchor], h3, h4, a");
    if (focusEl) {
      focusWithoutScroll(focusEl);
    }
  }

  function applyRoute(route) {
    if (route.shouldCanonicalize) {
      history.replaceState(history.state, document.title, buildCleanUrl(route.canonicalHash));
    }

    const sectionId = route.section;
    const prevSection = state.activeSection;

    if (sectionId && !prevSection && heroStage && heroStage.contains(document.activeElement)) {
      state.lastHeroTrigger = document.activeElement;
    }

    state.activeSection = sectionId;

    let activeTab = null;
    sheetTabs.querySelectorAll(".tab").forEach((tab) => {
      const isActive = tab.dataset.tab === sectionId;
      tab.classList.toggle("is-active", isActive);
      if (isActive) {
        tab.setAttribute("aria-current", "page");
        activeTab = tab;
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    if (!sectionId) {
      document.body.classList.remove("is-sheet-open");
      sheet.classList.remove("is-open");
      setStageInert(false);
      if (prevSection || route.restoreFocusSection) {
        const fallbackSection = route.restoreFocusSection || prevSection;
        const trigger = (state.lastHeroTrigger && heroStage && heroStage.contains(state.lastHeroTrigger))
          ? state.lastHeroTrigger
          : heroMenu.querySelector(`a[data-section="${fallbackSection}"]`) || heroMenu.querySelector("a");
        focusWithoutScroll(trigger);
      }
      return;
    }

    const sameProjectsStay = sectionId === "projects" && prevSection === "projects" && sheet.classList.contains("is-open");

    if (!sameProjectsStay) {
      renderSection(sectionId);
      sheet.scrollTop = 0;
    }

    document.body.classList.add("is-sheet-open");
    sheet.classList.add("is-open");
    setStageInert(true);
    syncSheetBarHeight();
    updateSheetScrollChrome();

    if (activeTab && !sameProjectsStay) {
      requestAnimationFrame(() => {
        activeTab.scrollIntoView({ inline: "center", block: "nearest", behavior: prefersReduced ? "auto" : "smooth" });
      });
    }

    const idx = DATA.nav.findIndex((n) => n.id === sectionId);
    if (idx >= 0) {
      setLitMenu(idx, true);
      const nextNav = DATA.nav[(idx + 1) % DATA.nav.length];
      if (nextSheetLink && nextNav) {
        nextSheetLink.href = `#${nextNav.id}`;
        nextSheetLink.textContent = `下一站：${nextNav.label} →`;
      }
    }

    const savedBackProject = (!route.target && !sameProjectsStay && sectionId === "projects" && history.state && VALID_PROJECT_IDS.has(history.state.lastProjectId))
      ? history.state.lastProjectId
      : null;

    if (sectionId === "projects") {
      if (route.target) {
        requestAnimationFrame(() => {
          scrollToProjectsTarget(route.target, !sameProjectsStay);
        });
      } else if (savedBackProject) {
        requestAnimationFrame(() => {
          scrollToProjectsTarget(savedBackProject, true);
        });
      } else {
        if (sameProjectsStay) {
          sheet.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
        }
        if (!sameProjectsStay) {
          focusWithoutScroll(document.getElementById("sheetHeading"));
        }
      }
    } else {
      focusWithoutScroll(document.getElementById("sheetHeading"));
    }

    if (sectionId === "journey") {
      requestAnimationFrame(updateJourneySpine);
    }
  }

  function updateSheetScrollChrome() {
    if (!sheetBar || !sheetProgress) return;
    const maxScroll = Math.max(sheet.scrollHeight - sheet.clientHeight, 1);
    const pct = sheet.scrollHeight <= sheet.clientHeight + 2
      ? 100
      : Math.min(100, Math.max(0, (sheet.scrollTop / maxScroll) * 100));
    sheetProgress.style.width = `${pct.toFixed(1)}%`;
    sheetBar.classList.toggle("is-scrolled", sheet.scrollTop > 10);
  }

  /* ------------------------------------------------------------------------
     五大纸页板块渲染
     ------------------------------------------------------------------------ */
  function renderSection(id) {
    switch (id) {
      case "about":
        sheetBody.innerHTML = buildAboutHTML();
        bindAboutEvents();
        break;
      case "projects":
        sheetBody.innerHTML = buildProjectsHTML();
        bindProjectsEvents();
        break;
      case "research":
        sheetBody.innerHTML = buildResearchHTML();
        break;
      case "journey":
        sheetBody.innerHTML = buildJourneyHTML();
        break;
      case "resume":
        sheetBody.innerHTML = buildResumeHTML();
        bindResumeEvents();
        break;
    }
  }

  function buildAboutHTML() {
    const p = DATA.profile;
    const capHtml = (p.capabilities || [])
      .map(
        (cap) => `
          <a class="cap-tile" href="${esc(cap.href)}">
            <span class="cap-tile__title">${esc(cap.title)} <span aria-hidden="true">→</span></span>
            <span class="cap-tile__tools">${esc(cap.tools)}</span>
          </a>
        `
      )
      .join("");

    return `
      <header class="sec-head">
        <div>
          <h2 class="sec-title" id="sheetHeading">认识我<span class="sec-sub">i · about me</span></h2>
          <p class="sec-lede">${esc(p.tagline)}</p>
        </div>
        <div class="sec-art-wrap">
          <img class="sec-art" src="./art/spot-about.png" alt="书桌、打开的笔记本、钢笔、热茶与盆栽的钴蓝版画插图" />
        </div>
      </header>

      <div class="about-grid">
        <div>
          <div class="prose">
            ${p.aboutParagraphs.map((txt) => `<p>${esc(txt)}</p>`).join("")}
          </div>
          <section class="now-note">
            <h3 class="now-note__head">如何联系我</h3>
            <p>邮箱：待补充　微信：待补充</p>
          </section>
        </div>

        <aside class="ct-col" aria-label="GitHub 与简历">
          <div class="ct-list">
            ${p.links
              .map(
                (link) => `
                  <div class="ct sketch">
                    <a class="ct__main" href="${esc(link.href)}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                      <span class="ct__label">${esc(link.label)} ↗</span>
                      <span class="ct__handle">${esc(link.handle)}</span>
                      <span class="ct__desc">${esc(link.desc)}</span>
                    </a>
                    ${
                      link.copyValue
                        ? `<div class="ct__actions">
                             <button class="ct__copy" type="button" data-copy="${esc(link.copyValue)}">复制链接</button>
                           </div>`
                        : ""
                    }
                  </div>
                `
              )
              .join("")}
          </div>

        </aside>
      </div>

      <section class="cap-section" aria-label="能力图谱与项目入口">
        <h3 class="cap-section__head">点开看看我是怎么做的</h3>
        <div class="cap-grid">${capHtml}</div>
      </section>
    `;
  }

  function bindAboutEvents() {
    sheetBody.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copy;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(val);
          } else {
            const ta = document.createElement("textarea");
            ta.value = val;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          const orig = btn.textContent;
          btn.textContent = "已复制 ✓";
          setTimeout(() => {
            btn.textContent = orig;
          }, 1800);
        } catch {
          btn.textContent = "复制失败";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     统一手绘孔版笔触微缩图（viewBox="0 0 64 48", stroke="currentColor"）
     ------------------------------------------------------------------------ */
  function renderWorkGlyph(id) {
    switch (id) {
      case "chief-of-staff":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="22" y="6" width="20" height="10" rx="2" stroke-width="1.8" fill="currentColor" fill-opacity="0.12" />
            <path d="M32 16 V23 M15 23 H49 M15 23 V30 M32 23 V30 M49 23 V30" stroke-width="1.6" stroke-linecap="round" />
            <rect x="8" y="30" width="14" height="11" rx="2" stroke-width="1.5" />
            <rect x="25" y="30" width="14" height="11" rx="2" stroke-width="1.5" />
            <rect x="42" y="30" width="14" height="11" rx="2" stroke-width="1.5" />
          </svg>`;
      case "second-brain":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <g stroke-width="2" stroke-linejoin="round">
              <path d="M5 10h19l5 6h29v26H5z M14 10V5h33v11"/>
              <circle cx="29" cy="27" r="7"/><path d="M34 32l7 6"/>
            </g>
          </svg>`;
      case "voice-flow-cn":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M5 24 H10 L13 15 L17 33 L21 12 L25 35 L29 19 L32 24 H36" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M36 24 L40 24" stroke-width="1.4" stroke-dasharray="2 2" />
            <rect x="42" y="11" width="17" height="26" fill="currentColor" fill-opacity="0.08" stroke-width="1.4" />
            <path d="M46 18 H55 M46 24 H55 M46 30 H52" stroke-width="1.6" stroke-linecap="round" />
          </svg>`;
      case "freepaper":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="6" y="8" width="23" height="32" stroke-width="1.5" />
            <rect x="35" y="8" width="23" height="32" stroke-width="1.5" />
            <rect x="9" y="19" width="17" height="7" fill="currentColor" fill-opacity="0.14" stroke="none" />
            <rect x="38" y="19" width="17" height="7" fill="currentColor" fill-opacity="0.14" stroke="none" />
            <path d="M10 15 H24 M10 22.5 H24 M10 31 H21" stroke-width="1.4" stroke-linecap="round" />
            <path d="M39 15 H53 M39 22.5 H53 M39 31 H50" stroke-width="1.4" stroke-linecap="round" />
            <path d="M29 22.5 H35" stroke-width="1.7" />
          </svg>`;
      case "publisher":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="10" y="13" width="19" height="25" fill="currentColor" fill-opacity="0.09" stroke-width="1.4" />
            <rect x="22" y="10" width="19" height="25" fill="#fefefe" stroke-width="1.5" />
            <rect x="35" y="14" width="19" height="25" fill="#fefefe" stroke-width="1.6" stroke-dasharray="3 2" />
            <path d="M26 17 H37 M26 23 H35 M26 29 H33" stroke-width="1.4" stroke-linecap="round" />
          </svg>`;
      case "archive":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M8 34 H56" stroke-width="1.5" stroke-linecap="round" />
            <path d="M14 30 V38 M26 31 V37 M38 29 V39 M50 31 V37" stroke-width="1.4" />
            <circle cx="38" cy="34" r="3" fill="currentColor" stroke="none" />
            <path d="M18 22 C18 16 22 13 26 13 V17 C24 17 23 18 23 20 H26 V25 H18 Z" fill="currentColor" fill-opacity="0.14" stroke-width="1.4" stroke-linejoin="round" />
            <path d="M32 22 C32 16 36 13 40 13 V17 C38 17 37 18 37 20 H40 V25 H32 Z" fill="currentColor" fill-opacity="0.14" stroke-width="1.4" stroke-linejoin="round" />
          </svg>`;
      case "policy":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="7" y="8" width="21" height="16" stroke-width="1.5" />
            <rect x="36" y="8" width="21" height="16" stroke-width="1.5" />
            <path d="M11 14 H24 M11 19 H21 M40 14 H53 M40 19 H50" stroke-width="1.3" stroke-linecap="round" />
            <path d="M18 24 V30 L32 34 L46 30 V24" stroke-width="1.3" stroke-dasharray="2.5 2" />
            <rect x="12" y="34" width="40" height="7" fill="currentColor" fill-opacity="0.12" stroke-width="1.4" />
            <path d="M18 37.5 H46" stroke-width="1.5" stroke-linecap="round" />
          </svg>`;
      case "zhixu":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M10 39 H56 M10 39 V8" stroke-width="1.5" stroke-linecap="round" />
            <path d="M10 39 L52 10" stroke-width="1.1" stroke-dasharray="3 2.5" opacity="0.6" />
            <path d="M10 39 Q32 -2 54 39" stroke-width="1.7" />
            <path d="M21 39 V22 H34 V17 H39 V20" stroke-width="1.4" stroke-linejoin="round" />
            <circle cx="39" cy="20" r="2.2" fill="currentColor" stroke="none" />
          </svg>`;
      case "gold":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M8 14 H56 M8 34 H56" stroke-width="1.2" stroke-dasharray="3 2.5" opacity="0.58" />
            <rect x="8" y="14" width="48" height="20" fill="currentColor" fill-opacity="0.06" stroke="none" />
            <path d="M8 31 L18 26 L26 29 L35 17 L44 23 L56 16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="35" cy="17" r="2.2" fill="currentColor" stroke="none" />
          </svg>`;
      case "recruitops":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M11 11 H53 M11 16.5 H53 M11 22 H53 M11 27.5 H53 M11 33 H53 M11 38.5 H53" stroke-width="1.2" opacity="0.34" stroke-linecap="round" />
            <path d="M11 11 H43 M11 16.5 H31 M11 22 H47 M11 27.5 H26 M11 33 H39 M11 38.5 H35" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="43" cy="11" r="2" fill="currentColor" stroke="none" />
            <circle cx="47" cy="22" r="2" fill="currentColor" stroke="none" />
            <circle cx="39" cy="33" r="2" fill="currentColor" stroke="none" />
          </svg>`;
      case "resume-editor":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="8" y="7" width="48" height="34" stroke-width="1.5" />
            <line x1="29" y1="7" x2="29" y2="41" stroke-width="1.3" stroke-dasharray="3 2" />
            <rect x="12" y="12" width="13" height="24" fill="currentColor" fill-opacity="0.08" stroke="none" />
            <path d="M14 16 H23 M14 22 H22 M34 15 H51 M34 21 H48 M34 27 H44" stroke-width="1.5" stroke-linecap="round" />
            <path d="M48 25 V33" stroke-width="2" stroke-linecap="round" />
          </svg>`;
      case "jobpulse":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="11" y="11" width="42" height="30" stroke-width="1.6" />
            <line x1="11" y1="19" x2="53" y2="19" stroke-width="1.4" />
            <path d="M21 7 V14 M43 7 V14" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="21" cy="26" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="32" cy="26" r="2.2" fill="currentColor" opacity="0.45" stroke="none" />
            <circle cx="43" cy="26" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="21" cy="34" r="2.2" fill="currentColor" opacity="0.45" stroke="none" />
            <circle cx="32" cy="34" r="3" fill="currentColor" stroke="none" />
          </svg>`;
      case "ripple":
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <ellipse cx="32" cy="25" rx="7" ry="4" stroke-width="1.7" />
            <ellipse cx="32" cy="25" rx="16" ry="9" stroke-width="1.4" opacity="0.78" />
            <ellipse cx="32" cy="25" rx="25" ry="14" stroke-width="1.2" stroke-dasharray="3.5 2.5" opacity="0.54" />
          </svg>`;
      default:
        return `
          <svg class="work-glyph" viewBox="0 0 64 48" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M10 34 C22 28 34 14 54 16" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.45" />
            <circle cx="15" cy="32" r="2" fill="currentColor" opacity="0.5" stroke="none" />
            <circle cx="24" cy="26" r="2.4" fill="currentColor" opacity="0.75" stroke="none" />
            <circle cx="33" cy="22" r="3.2" fill="currentColor" stroke="none" />
            <circle cx="42" cy="18" r="2.3" fill="currentColor" opacity="0.82" stroke="none" />
            <circle cx="51" cy="16" r="1.8" fill="currentColor" opacity="0.58" stroke="none" />
            <circle cx="29" cy="33" r="1.9" fill="currentColor" opacity="0.6" stroke="none" />
            <circle cx="44" cy="30" r="2.1" fill="currentColor" opacity="0.7" stroke="none" />
          </svg>`;
    }
  }

  function buildProjectsHTML() {
    const page = DATA.projectsPage;
    const workRow = (item) => `
      <li class="work-list__item" data-project="${esc(item.id)}">
        <a class="work-row" href="${esc(item.demoUrl)}">
          <span class="work-row__art" aria-hidden="true">${renderWorkGlyph(item.id)}</span>
          <span class="work-row__main">
            <span class="work-row__title">${esc(item.name)}${item.tag ? ` <span class="work-row__tag">${esc(item.tag)}</span>` : ""}</span>
            <span class="work-row__desc">${esc(item.desc)}</span>
            <span class="work-row__boundary">${esc(item.boundary)}</span>
          </span>
          <span class="work-row__go">${esc(item.actionLabel)} <span aria-hidden="true">→</span></span>
        </a>
      </li>
    `;

    const coreHtml = (page.coreCases || [])
      .map(
        (item) => `
          <a class="gallery-card" href="${esc(item.caseUrl)}" data-project="${esc(item.id)}" data-group="${esc(item.groupKey)}">
            <span class="gallery-card__mark">${esc(item.mark)}</span>
            <h3 class="gallery-card__title" tabindex="-1" data-focus-anchor>
              <span aria-hidden="true">${renderWorkGlyph(item.id)}</span>
              <span>${esc(item.name)}</span>
            </h3>
            <p class="gallery-card__summary">${esc(item.summary)}</p>
            <div class="gallery-card__tags">
              ${(item.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}
            </div>
            <span class="gallery-card__go">${esc(item.actionLabel)} <span aria-hidden="true">→</span></span>
          </a>
        `
      )
      .join("");

    const totalArchive = ARCHIVE_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
    const groupsHtml = ARCHIVE_GROUPS
      .map(
        (group) => `
          <section class="cur-group" data-group="${esc(group.key)}" aria-labelledby="grp-${esc(group.key)}">
            <header class="cur-group__head">
              <h4 class="cur-group__title" id="grp-${esc(group.key)}" tabindex="-1" data-focus-anchor>${esc(group.title)}</h4>
            </header>
            <ul class="work-list">
              ${group.items.map(workRow).join("")}
            </ul>
          </section>
        `
      )
      .join("");

    return `
      <div class="cur-page">
        <header class="cur-head">
          <div class="cur-head__top">
            <h2 class="cur-head__title" id="sheetHeading">${esc(page.headline)}</h2>
            <p class="cur-head__folio">${esc(page.folio)}</p>
          </div>
          <p class="cur-head__lede">${esc(page.lede)}</p>
        </header>

        <div class="gallery-grid">${coreHtml}</div>

        <details class="more-drawer" data-group="more">
          <summary class="more-drawer__sum">
            <span>其他 ${totalArchive} 项实践工具（阅读 · 数值实验 · 求职效率）</span>
            <span class="more-drawer__tip">
              <span class="more-drawer__tip-open">点击展开</span>
              <span class="more-drawer__tip-close">点击收起</span>
            </span>
          </summary>
          <div class="more-archive">${groupsHtml}</div>
        </details>

        <p class="cur-footnote">${esc(page.footnote)}</p>
      </div>
    `;
  }

  function bindProjectsEvents() {
    sheetBody.querySelectorAll("[data-project]").forEach((node) => {
      const link = node.matches("a") ? node : node.querySelector("a");
      if (!link) return;
      link.addEventListener("click", () => {
        const projectId = node.dataset.project;
        if (projectId && VALID_PROJECT_IDS.has(projectId)) {
          const nextState = Object.assign({}, history.state || {}, { lastProjectId: projectId });
          history.replaceState(nextState, document.title);
        }
      });
    });
  }

  function buildResearchHTML() {
    const rp = DATA.researchPage;
    const r = rp.highlight;
    // 取得可公开的期刊原文后，放入 public/papers/pm-height-2024.pdf，在卡片内添加直读链接 ./papers/pm-height-2024.pdf。
    const pubs = (rp.publications || [])
      .map(
        (pub) => `
          <article class="pub-card">
            <div class="pub-card__meta">
              <span>${esc(pub.role)} · ${esc(pub.venue)}</span>
              <span>${esc(pub.year)}</span>
            </div>
            <h3 class="pub-card__title">${esc(pub.title)}</h3>
            <p class="pub-card__venue">${esc(pub.citation)}</p>
            <p class="pub-card__note">${esc(pub.note)}</p>
            <a class="case-study__cta" href="${esc(pub.url)}" target="_blank" rel="noopener noreferrer">在知网按篇名检索 ↗</a>
          </article>
        `
      )
      .join("");

    return `
      <header class="sec-head sec-head--compact">
        <div>
          <h2 class="sec-title" id="sheetHeading">科研<span class="sec-sub">iii · research &amp; publications</span></h2>
        </div>
      </header>

      <article class="research-spotlight" aria-labelledby="researchHeading">
        <p class="research-spotlight__kicker">${esc(r.kicker)}</p>
        <h3 class="research-spotlight__title" id="researchHeading">${esc(r.title)}</h3>
        <p class="research-spotlight__summary">${esc(r.summary)}</p>
        <p class="research-spotlight__finding">${esc(r.finding)}</p>
        <figure class="research-spotlight__fig">
          <a href="${esc(r.figureSrc)}" aria-label="放大查看相场图"><img src="${esc(r.figureSrc)}" alt="${esc(r.figureAlt)}" /></a>
          <figcaption>${esc(r.figureCaption)}</figcaption>
        </figure>
        <div class="research-figures">
          <a href="./art/deeponet-arch.png"><img src="./art/deeponet-arch.png" alt="PI-DeepONet 架构与五档参数占比" />模型架构</a>
          <a href="./art/deeponet-summary.png"><img src="./art/deeponet-summary.png" alt="工况覆盖数与最大相对增幅" />分配对比</a>
          <a href="./art/deeponet-coef.png"><img src="./art/deeponet-coef.png" alt="四类方程在不同物性系数下的预测误差" />预测误差</a>
        </div>
        <a class="case-study__cta" href="${esc(r.detailUrl)}">${esc(r.detailLabel)} <span aria-hidden="true">→</span></a>
      </article>

      <section class="pub-section" aria-label="已发表论文">
        <h3 class="pub-section__head">已发表学术论文</h3>
        <div class="pub-list">${pubs}</div>
      </section>
    `;
  }

  function journeyEmblem(school) {
    const gate = school === "henan";
    return `
      <svg class="jr__emblem" viewBox="0 0 160 112" role="img"
           aria-label="${gate ? "河南师大拱门意象" : "嘉兴大学南湖红船意象"}"
           fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
        <defs>
          <pattern id="jr-hatch-${school}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M1 0V4" stroke-width="1.3"/>
          </pattern>
        </defs>
        ${gate ? `
          <path d="M7 95h146M23 100h71m9 0h31M36 105h31M31 26l-6-5m15-2-3-9m86 9 3-9m3 16 6-5"/>
          <path fill="url(#jr-hatch-henan)" d="M17 93V54h29V33h68v21h29v39H94V68a14 14 0 0 0-28 0v25Z"/>
          <path fill="var(--paper)" d="M24 94V73a8 8 0 0 1 16 0v21m80 0V73a8 8 0 0 1 16 0v21M53 94V69a27 27 0 0 1 54 0v25"/>
          <path stroke-width="3" d="M60 94V69a20 20 0 0 1 40 0v25M12 56h33m70 0h33M42 34h76"/>
          <path fill="var(--paper)" d="M47 38V21h10l6-7h34l6 7h10v17ZM14 58h32v5H18Zm100 0h32l-4 5h-28Z"/>
          <path d="M42 21h14l6-9h36l6 9h14M15 88h7m20 0h11m54 0h11m20 0h7M50 73h13m34 0h13M80 44v5m-16 0 3 5m29-5-3 5"/>
          <text x="80" y="33" text-anchor="middle" stroke="none" fill="currentColor" font-size="12" font-weight="900" letter-spacing="1">河南师大</text>
        ` : `
          <path d="M34 64a47 47 0 1 1 92 0M39 60a42 42 0 1 1 82 0M45 83q35 35 70 0"/>
          <circle cx="95" cy="30" r="11" fill="url(#jr-hatch-jiaxing)"/>
          <path d="M49 32q5-2 9 3 2-6 9-6m-4-7q4-1 7 2 2-4 7-4M42 55l14-11 10 6 11-9 12 6 17-5 13 11"/>
          <path fill="var(--paper)" d="M41 69V54h27v-8h41v8h12v15ZM35 55l7-6h24l5-6h36l11 6 10 6H66v-5H44Z"/>
          <path fill="url(#jr-hatch-jiaxing)" d="M14 63q57 9 132-2l-17 14q-38 7-97 2Z"/>
          <path stroke-width="3" d="M15 63q60 9 131-2M45 58v7m7-7v7m7-7v7m15-15v15m8-15v15m8-15v15m8-15v15m8-15v14m9-7v6"/>
          <path d="M9 78h22m4 4h47m-14 5h29m-7-6h29m7-3h22M15 85h11m84 3h24M40 67 9 89m110-21 30 17"/>
        `}
      </svg>`;
  }

  function buildJourneyHTML() {
    const stops = DATA.journey.map((item) => `
      <article class="jr__stop">
        <div class="jr__stamp">
          <span class="jr__period">${esc(item.period)}</span>
          ${item.emblem ? journeyEmblem(item.emblem) : ""}
        </div>
        <span class="jr__dot" aria-hidden="true"></span>
        <div class="jr__card">
          <h3 class="jr__place">${esc(item.place)}</h3>
          <p class="jr__role">${esc(item.role)}</p>
        </div>
      </article>`).join("");

    return `
      <header class="sec-head sec-head--compact">
        <h2 class="sec-title" id="sheetHeading">履历<span class="sec-sub">iv · education &amp; honors</span></h2>
      </header>
      <div class="jr" id="journeyTimeline">
        <svg class="jr__spine" aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none">
          <path id="journeyPathDraw" d="M1 0V100" />
        </svg>
        ${stops}
      </div>
    `;
  }

  function updateJourneySpine() {
    const pathEl = document.getElementById("journeyPathDraw");
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    const maxScroll = Math.max(sheet.scrollHeight - sheet.clientHeight, 1);
    const ratio = Math.min(1, Math.max(0.2, (sheet.scrollTop + sheet.clientHeight * 0.45) / (maxScroll + sheet.clientHeight * 0.45)));
    pathEl.style.strokeDasharray = `${total}`;
    pathEl.style.strokeDashoffset = `${total * (1 - ratio)}`;
  }

  function buildResumeToolbarActions() {
    if (state.resumeLang === "en") {
      return `
        <a class="pill" href="./resume-en.pdf" target="_blank" rel="noopener noreferrer">Download English PDF ↗</a>
        <a class="resume-alt-link" href="./resume-zh.pdf" target="_blank" rel="noopener noreferrer">中文 PDF ↗</a>
        <button type="button" class="pill pill--ghost" id="printResumeBtn">Print A4</button>
      `;
    }
    return `
      <a class="pill" href="./resume-zh.pdf" target="_blank" rel="noopener noreferrer">下载中文 PDF ↗</a>
      <a class="resume-alt-link" href="./resume-en.pdf" target="_blank" rel="noopener noreferrer">English PDF ↗</a>
      <button type="button" class="pill pill--ghost" id="printResumeBtn">打印 A4</button>
    `;
  }

  function buildResumeHTML() {
    const cv = DATA.resume[state.resumeLang] || DATA.resume.zh;
    return `
      <header class="sec-head">
        <div>
          <h2 class="sec-title" id="sheetHeading">在线简历<span class="sec-sub">v · bilingual curriculum vitae</span></h2>
          <p class="sec-lede">支持中英文一键切换、浏览器直接打印 A4，或下载已精排好的单页中文 / 英文 PDF 简历文件。</p>
        </div>
        <div class="sec-art-wrap">
          <img class="sec-art" src="./art/spot-resume.png" alt="带有回形针和丝带火漆印章的双语简历稿纸钴蓝版画" />
        </div>
      </header>

      <div class="resume-toolbar">
        <div class="lang-switch" role="group" aria-label="切换简历语言">
          <button type="button" class="lang-btn ${state.resumeLang === "zh" ? "is-active" : ""}" data-lang="zh">中文简历</button>
          <button type="button" class="lang-btn ${state.resumeLang === "en" ? "is-active" : ""}" data-lang="en">English CV</button>
        </div>
        <div class="resume-actions" id="resumeActions">
          ${buildResumeToolbarActions()}
        </div>
      </div>

      <article class="resume-paper" id="resumePaper">
        <span class="crop-mark crop-mark--tl" aria-hidden="true"></span>
        <span class="crop-mark crop-mark--tr" aria-hidden="true"></span>
        <span class="crop-mark crop-mark--bl" aria-hidden="true"></span>
        <span class="crop-mark crop-mark--br" aria-hidden="true"></span>
        <div id="resumePaperInner">${renderResumePaperInner(cv)}</div>
      </article>
    `;
  }

  function renderResumePaperInner(cv) {
    const linkLabel = cv.linkLabel || "复盘 →";
    const renderRows = (rows) =>
      rows
        .map(
          (item) => `
            <div class="cv-row">
              <span class="cv-row__title">${esc(item.title)}${
                item.href ? `<a class="cv-row__link" href="${esc(item.href)}">${esc(linkLabel)}</a>` : ""
              }</span>
              <span class="cv-row__meta">${esc(item.meta)}</span>
              <p class="cv-row__desc">${esc(item.desc)}</p>
            </div>
          `
        )
        .join("");

    return `
      <header class="cv-head">
        <div>
          <h3 class="cv-name">${esc(cv.name)}<span class="cv-alt">${esc(cv.alt)}</span></h3>
          <p class="cv-role">${esc(cv.role)}</p>
        </div>
      </header>
      <p class="cv-intro">${esc(cv.intro)}</p>

      <section class="cv-sec">
        <h3>${esc(cv.headings[0])}</h3>
        ${renderRows(cv.schools)}
      </section>

      <section class="cv-sec">
        <h3>${esc(cv.headings[1])}</h3>
        ${renderRows(cv.apps)}
      </section>

      <section class="cv-sec">
        <h3>${esc(cv.headings[2])}</h3>
        ${renderRows(cv.achievements)}
      </section>

      <section class="cv-sec">
        <h3>${esc(cv.headings[3])}</h3>
        <div class="cv-skill-grid">
          ${cv.skills
            .map(
              (s) => `
                <div class="cv-skill-row">
                  <strong>${esc(s.title)}</strong>
                  <span>${esc(s.tools)}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function bindResumeEvents() {
    const paperInner = document.getElementById("resumePaperInner");
    const actionsEl = document.getElementById("resumeActions");

    const bindPrint = () => {
      const printBtn = document.getElementById("printResumeBtn");
      if (printBtn) {
        printBtn.addEventListener("click", () => window.print());
      }
    };

    sheetBody.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.resumeLang = btn.dataset.lang;
        sheetBody.querySelectorAll("[data-lang]").forEach((el) => {
          el.classList.toggle("is-active", el.dataset.lang === state.resumeLang);
        });
        if (paperInner) {
          paperInner.innerHTML = renderResumePaperInner(DATA.resume[state.resumeLang]);
        }
        if (actionsEl) {
          actionsEl.innerHTML = buildResumeToolbarActions();
          bindPrint();
        }
      });
    });

    bindPrint();
  }

  /* ------------------------------------------------------------------------
     站内公开资料问答抽屉
     ------------------------------------------------------------------------ */
  function appendChatMsg(text, role, github = false) {
    const el = document.createElement("div");
    el.className = `msg msg--${role}`;
    el.textContent = text;
    if (github) {
      const link = document.createElement("a");
      link.href = DATA.profile.githubUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "GitHub 主页 ↗";
      el.append(document.createElement("br"), link);
    }
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function replyToQuestion(query) {
    const lower = query.toLowerCase();
    let best = null;
    let bestScore = 0;

    DATA.assistant.qa.forEach((item) => {
      let score = 0;
      item.keywords.forEach((kw) => {
        if (lower.includes(kw.toLowerCase())) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    return best || { answer: DATA.assistant.fallback };
  }

  function handleUserAsk(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    if (chatChips) chatChips.classList.add("is-compact");
    appendChatMsg(trimmed, "user");
    const reply = replyToQuestion(trimmed);
    setTimeout(() => appendChatMsg(reply.answer, "bot", reply.github), prefersReduced ? 0 : 180);
  }

  function toggleChat(forceState) {
    const nextOpen = typeof forceState === "boolean" ? forceState : !state.chatOpen;
    if (nextOpen && !state.chatOpen) {
      state.lastChatTrigger = document.activeElement;
    }
    state.chatOpen = nextOpen;
    chatDrawer.hidden = !state.chatOpen;
    chatLaunch.setAttribute("aria-expanded", String(state.chatOpen));
    if (sheetChatBtn) {
      sheetChatBtn.setAttribute("aria-expanded", String(state.chatOpen));
    }

    if (state.chatOpen && !state.chatSeeded) {
      state.chatSeeded = true;
      appendChatMsg(DATA.assistant.intro, "bot");
      chatChips.innerHTML = DATA.assistant.starters
        .map((q) => `<button type="button" class="chip" data-q="${esc(q)}">${esc(q)}</button>`)
        .join("");
      chatChips.querySelectorAll(".chip").forEach((chip) => {
        chip.addEventListener("click", () => handleUserAsk(chip.dataset.q));
      });
    }

    if (state.chatOpen) {
      setTimeout(() => focusWithoutScroll(chatInput), 60);
    } else if (state.lastChatTrigger && document.contains(state.lastChatTrigger)) {
      focusWithoutScroll(state.lastChatTrigger);
      state.lastChatTrigger = null;
    }
  }

  function initChat() {
    chatLaunch.addEventListener("click", () => toggleChat());
    if (sheetChatBtn) {
      sheetChatBtn.addEventListener("click", () => toggleChat());
    }
    chatClose.addEventListener("click", () => toggleChat(false));
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserAsk(chatInput.value);
      chatInput.value = "";
    });
  }

  /* ------------------------------------------------------------------------
     启动入口
     ------------------------------------------------------------------------ */
  initHeroAndChrome();
  initChat();
  resizeBeam();

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", (e) => {
      prefersReduced = e.matches;
      drawLampAndBeam();
    });
  }

  window.addEventListener("resize", () => {
    resizeBeam();
    syncSheetBarHeight();
    if (prefersReduced) drawLampAndBeam();
  });

  sheet.addEventListener("scroll", () => {
    updateSheetScrollChrome();
    if (state.activeSection === "journey") {
      updateJourneySpine();
    }
  });

  window.addEventListener("hashchange", () => {
    applyRoute(parseRoute());
  });

  window.addEventListener("popstate", () => {
    applyRoute(parseRoute());
  });

  function resetMountedDemos() {
    document.querySelectorAll("[data-second-brain-demo]").forEach((host) => {
      if (window.SecondBrainDemo && typeof window.SecondBrainDemo.mount === "function") {
        const reset = window.SecondBrainDemo.mount(host);
        if (typeof reset === "function") reset();
      }
    });
  }

  window.addEventListener("pagehide", () => {
    resetMountedDemos();
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      resetMountedDemos();
      applyRoute(parseRoute());
    }
  });

  applyRoute(parseRoute());
  drawLampAndBeam();
})();

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const VALID_SECTIONS = new Set(DATA.nav.map((item) => item.id));
  const LEGACY_SECTION_MAP = Object.freeze({
    software: "projects",
    toolbox: "projects",
    experiments: "projects"
  });

  const VALID_GROUPS = new Set((DATA.projectsPage.toc || []).map((t) => t.key));
  const VALID_PROJECT_IDS = new Set([
    DATA.projectsPage.featured.id,
    ...DATA.projectsPage.groups.flatMap((g) => g.items.map((it) => it.id))
  ]);

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReduced = reducedMotionQuery.matches;

  const state = {
    activeSection: null,
    activeBookId: DATA.bookshelf[0].id,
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
      case "journey":
        sheetBody.innerHTML = buildJourneyHTML();
        bindJourneyEvents();
        break;
      case "skills":
        sheetBody.innerHTML = buildSkillsHTML();
        bindSkillsEvents();
        break;
      case "resume":
        sheetBody.innerHTML = buildResumeHTML();
        bindResumeEvents();
        break;
    }
  }

  function buildAboutHTML() {
    const p = DATA.profile;
    return `
      <header class="sec-head">
        <div>
          <h2 class="sec-title" id="sheetHeading">关于与联系<span class="sec-sub">i · about &amp; links</span></h2>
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
          <div class="principles">
            ${p.principles
              .map(
                (item) => `
                  <article class="principle-item">
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.desc)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>

        <aside class="ct-col" aria-label="公开链接与近况">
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

          <section class="now-note" aria-label="近况">
            <h3 class="now-note__head"><span class="now-dot" aria-hidden="true"></span>此刻在做 · Now</h3>
            <ul class="now-list">
              ${p.nowItems.map((it) => `<li>${esc(it)}</li>`).join("")}
            </ul>
          </section>
        </aside>
      </div>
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
    const feat = page.featured;

    const tocHtml = page.toc
      .map((item, idx) => {
        const sep = idx > 0 ? '<span class="cur-toc__sep" aria-hidden="true">/</span>' : "";
        return `${sep}<a class="cur-toc__link" href="${esc(item.hash)}" data-toc="${esc(item.key)}">${esc(item.label)}</a>`;
      })
      .join("");

    const workRow = (item) => `
      <li class="work-list__item" data-project="${esc(item.id)}">
        <a class="work-row" href="${esc(item.demoUrl)}">
          <span class="work-row__art" aria-hidden="true">${renderWorkGlyph(item.id)}</span>
          <span class="work-row__main">
            <span class="work-row__title">${esc(item.name)}</span>
            <span class="work-row__desc">${esc(item.desc)}</span>
            <span class="work-row__boundary">${esc(item.boundary)}</span>
          </span>
          <span class="work-row__go">${esc(item.actionLabel)} <span aria-hidden="true">→</span></span>
        </a>
      </li>
    `;
    const items = page.groups.flatMap(group => group.items);
    const archive = items.find(item => item.id === "archive");
    const voice = items.find(item => item.id === "voice-flow-cn");
    const cases = [
      [{ ...feat, demoUrl: "#projects/second-brain" }, "个人知识管理", "今天的日报，下次做项目时怎么用？",
        "比如做原话库时，我可以让助手查以前收过的视频检索资料，找到原文，再决定搜索结果该怎么展示。",
        "试试飞书私聊和日报筛选 · 模拟数据", "看我怎么用"],
      [archive, "张雪峰公开内容检索项目", "这句话回答的是哪个问题？",
        "摘出一句话，容易丢掉提问的背景。搜「批注」，点 00:24 看前后文，核对语境后再复制引用。",
        archive.boundary, archive.actionLabel]
    ];
    const casesHtml = cases.map(([item, topic, question, detail, note, action], i) => `
      <article class="case-study" ${i ? 'data-project="archive"' : ""}>
        <div class="case-study__mark"><span aria-hidden="true">0${i + 1} / </span>${esc(topic)}</div>
        <h3 tabindex="-1"><span aria-hidden="true">${renderWorkGlyph(item.id)}</span>${esc(item.name)}</h3>
        <strong>${esc(question)}</strong>
        <p>${esc(i ? "我把来源、时间点和核查状态分开保存。本地库的 15,287 条记录中，14,627 条有起始时间。找到片段后，还得回到语境里核对。" : "早上我从飞书早报里挑文章，平时也会把截图发给第二大脑，让它保存原件、提取待办。每周，AI 把选中的内容整理到对应的主题笔记里，保留出处。")}</p>
        <p>${esc(detail)}</p>
        <small>${esc(note)}</small>
        <a class="sb-standalone-link" href="${esc(item.demoUrl)}">${esc(action)} →</a>
      </article>
    `).join("");

    const groupsHtml = page.groups
      .map(
        (group) => `
          <section class="cur-group" data-group="${esc(group.key)}" aria-labelledby="grp-${esc(group.key)}">
            <header class="cur-group__head">
              <h3 class="cur-group__title" id="grp-${esc(group.key)}" tabindex="-1" data-focus-anchor>${esc(group.title)}</h3>
              <p class="cur-group__hint">${esc(group.hint)}</p>
            </header>
            <ul class="work-list">
              ${group.items
                .filter(item => item !== archive && item !== voice)
                .map(workRow)
                .join("")}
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
          <nav class="cur-toc" aria-label="作品页目录">${tocHtml}</nav>
        </header>

        <div class="case-pair">${casesHtml}</div>

        <section class="cur-group cur-group--featured" data-group="${esc(feat.groupKey)}" data-project="${esc(feat.id)}" aria-labelledby="grp-bridge">
          <article class="sb-showcase">
            <div class="sb-showcase__head">
              <div class="sb-showcase__top-row">
                <span class="sb-showcase__mini-art" aria-hidden="true">${renderWorkGlyph("second-brain")}</span>
                <h3 class="sb-showcase__name" id="grp-bridge" tabindex="-1" data-focus-anchor>${esc(feat.name)}</h3>
                <a class="sb-standalone-link" href="${esc(feat.demoUrl)}">${esc(feat.actionLabel)} <span aria-hidden="true">→</span></a>
              </div>
              <p class="sb-showcase__lead">${esc(feat.groupHint)}</p>
            </div>

            <div data-second-brain-demo></div>
          </article>
        </section>

        <h3 class="case-divider">补充作品 · 口述与改稿</h3>
        <ul class="work-list">${workRow(voice)}</ul>
        <h3 class="case-divider">一些小玩意</h3>
        ${groupsHtml}

        <p class="cur-footnote">${esc(page.footnote)}</p>
      </div>
    `;
  }

  function bindProjectsEvents() {
    const demoHost = sheetBody.querySelector("[data-second-brain-demo]");
    if (demoHost && window.SecondBrainDemo && typeof window.SecondBrainDemo.mount === "function") {
      window.SecondBrainDemo.mount(demoHost);
    }

    sheetBody.querySelectorAll("[data-project] a").forEach((link) => {
      link.addEventListener("click", () => {
        const item = link.closest("[data-project]");
        const projectId = item && item.dataset.project;
        if (projectId && VALID_PROJECT_IDS.has(projectId)) {
          const nextState = Object.assign({}, history.state || {}, { lastProjectId: projectId });
          history.replaceState(nextState, document.title);
        }
      });
    });

  }

  function buildJourneyHTML() {
    const stops = DATA.journey
      .map((item, idx) => {
        const sideClass = idx % 2 === 0 ? "jr__stop--right" : "jr__stop--left";
        const bubbleId = `jr-bubble-${idx}`;
        return `
          <article class="jr__stop ${sideClass}">
            <div class="jr__art-col">
              <img class="jr__art" src="${esc(item.art)}" alt="${esc(item.artAlt)}" />
            </div>

            <div class="jr__dot-col" aria-hidden="true">
              <span class="jr__dot"></span>
            </div>

            <div class="jr__card">
              <div>
                <span class="jr__roman">${esc(item.roman)}</span>
                <span class="jr__period">${esc(item.period)}</span>
              </div>
              <h3 class="jr__place">${esc(item.place)}</h3>
              <p class="jr__role">${esc(item.role)}</p>
              <p class="jr__detail">${esc(item.detail)}</p>

              <div class="jr__why-wrap">
                <button
                  class="jr__why-btn"
                  type="button"
                  aria-expanded="false"
                  aria-controls="${bubbleId}"
                >
                  <span class="jr__why-icon" aria-hidden="true">+</span>
                  <span>${esc(item.whyLabel)}</span>
                </button>
                <div class="jr__bubble sketch" id="${bubbleId}" role="note" hidden>
                  ${esc(item.whyAnswer)}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <header class="sec-head sec-head--compact">
        <div>
          <h2 class="sec-title" id="sheetHeading">成长与履历<span class="sec-sub">iii · education &amp; journey</span></h2>
          <p class="sec-lede">从江南的数学本科到北方校园的计算数学研究，再延伸出一条自己的独立造工具之路。点开每一站的蓝色胶囊，可以看到节点背后的真实想法。</p>
        </div>
      </header>

      <div class="jr" id="journeyTimeline">
        <div class="jr__spine-wrap" aria-hidden="true">
          <svg class="jr__spine" viewBox="0 0 64 1100" preserveAspectRatio="none">
            <path class="jr__path-bg" d="M32 10 C18 160 46 310 32 470 C18 640 46 800 32 960 C28 1020 38 1054 26 1084" />
            <path class="jr__path-draw" id="journeyPathDraw" d="M32 10 C18 160 46 310 32 470 C18 640 46 800 32 960 C28 1020 38 1054 26 1084" />
          </svg>
        </div>
        ${stops}
      </div>
    `;
  }

  function bindJourneyEvents() {
    sheetBody.querySelectorAll(".jr__why-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("aria-controls"));
        const nextOpen = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(nextOpen));
        const icon = btn.querySelector(".jr__why-icon");
        if (icon) icon.textContent = nextOpen ? "−" : "+";
        if (target) {
          target.hidden = !nextOpen;
        }
      });
    });

    const firstBtn = sheetBody.querySelector(".jr__why-btn");
    if (firstBtn) {
      firstBtn.click();
    }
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

  function buildSkillsHTML() {
    const books = DATA.bookshelf
      .map((book) => {
        const picked = book.id === state.activeBookId;
        return `
          <button
            type="button"
            class="book book--${esc(book.style)} ${picked ? "is-picked" : ""}"
            style="--h:${book.height}px; --w:${book.width}px;"
            data-book="${esc(book.id)}"
            aria-pressed="${picked ? "true" : "false"}"
          >
            <span class="book__spine">${esc(book.spine)}</span>
            <span class="book__sub">${esc(book.sub)}</span>
          </button>
        `;
      })
      .join("");

    const active = DATA.bookshelf.find((b) => b.id === state.activeBookId) || DATA.bookshelf[0];

    return `
      <header class="sec-head sec-head--compact">
        <div>
          <h2 class="sec-title" id="sheetHeading">技术书架<span class="sec-sub">iv · skills &amp; craft</span></h2>
          <p class="sec-lede">把技术栈、数学研究与产品习惯排成一座书架。点击任意书脊抽出，查看工具链与可体验的落地作品。</p>
        </div>
      </header>

      <div class="shelf-stage">
        <p class="shelf-hint" id="shelfHint">点击任意书脊抽出查看详情（当前已选：${esc(active.spine)}）<span class="shelf-swipe-tip"> · 窄屏可左右滑动书架</span></p>
        <div class="shelf-scene">
          <div class="shelf-row" id="bookshelfRow" role="region" aria-label="技术书架书脊列表">${books}</div>
          <img class="shelf-frame" src="./art/shelf-frame.png" alt="带着垂蔓绿植、雕花支架、打盹小猫与蜡烛的手绘木书架" />
        </div>

        <article class="book-card sketch" id="bookCard" aria-live="polite">
          ${renderBookCardInner(active)}
        </article>
      </div>
    `;
  }

  function renderBookCardInner(book) {
    const links = (book.proofLinks || [])
      .map(
        (lk) => `
          <a class="proof-link" href="${esc(lk.href)}" ${lk.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            ${esc(lk.label)} ${lk.external ? "↗" : "→"}
          </a>
        `
      )
      .join("");

    return `
      <div class="book-card__head">
        <h3 class="book-card__title">${esc(book.title)}</h3>
        <span class="book-card__tools">${esc(book.tools)}</span>
      </div>
      <p class="book-card__note">${esc(book.note)}</p>
      <div class="book-card__proof">
        <span>相关入口：</span>
        ${links}
      </div>
    `;
  }

  function bindSkillsEvents() {
    const row = document.getElementById("bookshelfRow");
    const card = document.getElementById("bookCard");
    const hint = document.getElementById("shelfHint");
    if (!row || !card) return;

    row.querySelectorAll(".book").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.book;
        const found = DATA.bookshelf.find((b) => b.id === id);
        if (!found) return;
        state.activeBookId = id;
        row.querySelectorAll(".book").forEach((el) => {
          const picked = el.dataset.book === id;
          el.classList.toggle("is-picked", picked);
          el.setAttribute("aria-pressed", String(picked));
        });
        card.innerHTML = renderBookCardInner(found);
        if (hint) {
          hint.innerHTML = `点击任意书脊抽出查看详情（当前已选：${esc(found.spine)}）<span class="shelf-swipe-tip"> · 窄屏可左右滑动书架</span>`;
        }
      });
    });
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
      <a class="resume-alt-link" href="./resume-product.pdf" target="_blank" rel="noopener noreferrer">AI 产品实习 PDF ↗</a>
      <a class="resume-alt-link" href="./resume-development.pdf" target="_blank" rel="noopener noreferrer">AI 应用开发实习 PDF ↗</a>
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
        ${cv.schools
          .map(
            ([school, deg, period]) => `
              <div class="cv-row">
                <span class="cv-row__title">${esc(school)}</span>
                <span class="cv-row__meta">${esc(period)}</span>
                <p class="cv-row__desc">${esc(deg)}</p>
              </div>
            `
          )
          .join("")}
      </section>

      <section class="cv-sec">
        <h3>${esc(cv.headings[1])}</h3>
        ${cv.apps
          .map(
            ([name, stack, desc]) => `
              <div class="cv-row">
                <span class="cv-row__title">${esc(name)}</span>
                <span class="cv-row__meta">${esc(stack)}</span>
                <p class="cv-row__desc">${esc(desc)}</p>
              </div>
            `
          )
          .join("")}
      </section>

      <section class="cv-sec">
        <h3>${esc(cv.headings[2])}</h3>
        ${cv.achievements
          .map(
            ([title, role, desc]) => `
              <div class="cv-row">
                <span class="cv-row__title">${esc(title)}</span>
                <span class="cv-row__meta">${esc(role)}</span>
                <p class="cv-row__desc">${esc(desc)}</p>
              </div>
            `
          )
          .join("")}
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
  function appendChatMsg(text, role) {
    const el = document.createElement("div");
    el.className = `msg msg--${role}`;
    el.textContent = text;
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

    return best ? best.answer : DATA.assistant.fallback;
  }

  function handleUserAsk(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    appendChatMsg(trimmed, "user");
    const answer = replyToQuestion(trimmed);
    setTimeout(() => appendChatMsg(answer, "bot"), prefersReduced ? 0 : 180);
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

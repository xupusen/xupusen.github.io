// 只在浏览器里演示分工。档位是任务示例，不代表具体厂商或价格。
(function () {
  "use strict";

  const TIERS = [
    { id: "T1", family: "H", name: "脚本工具", model: "跑检查脚本" },
    { id: "T2", family: "H", name: "批量执行", model: "照样板铺开" },
    { id: "T3", family: "N", name: "常规把关", model: "独立挑错" },
    { id: "T4", family: "N", name: "统筹定调", model: "立样板与终审" },
    { id: "T5", family: "N", name: "疑难会诊", model: "查顽固根因" }
  ];

  const SCENARIOS = {
    S: {
      grade: "S 档", shortMode: "直接干", title: "调一下按钮间距",
      subtitle: "小改动自己测完交差，不另开人手。", gateTone: "auto", gateLabel: "直接开工",
      brief: {
        goal: "手机上两个导航按钮贴得太近，容易误点，拉开一点呼吸感。",
        scope: "只调这两颗按钮的间距，不动原有排版结构。",
        verify: "手机窄屏下能轻松分开点，电脑宽屏仍稳稳排在同一行。",
        ruleNote: "活够小的时候，写派发书交代给别人，比自己顺手改完还费劲。"
      },
      tracks: [
        { kind: "lead", badge: "T3", role: "总管自己动手", task: "改好间距，顺手在手机宽度下试一遍点击。", meta: "自改自验" }
      ],
      test: "把窗口拉到手机宽度，挨个点一遍两个按钮，看会不会换行挤正文。",
      issue: "按钮在窄屏换行后，第二颗按钮往下顶，压住了正文第一行。",
      fix: "只补换行后的下边距，不顺手乱动整条导航栏。", decision: "接受导航折成两行，还是把按钮字数再精简两个字？"
    },
    M: {
      grade: "M 档", shortMode: "换人验收", title: "给一页加上筛选",
      subtitle: "一个助手写功能，换另一个从头试用。", gateTone: "auto", gateLabel: "写清要求就开工",
      brief: {
        goal: "给列表页加一个搜索框，敲中文就能即时筛出条目。",
        scope: "只动这一页的筛选区，不打乱列表原本的排序。",
        verify: "能连贯打中文拼音、键盘选词不断触，点清空能完整恢复列表。",
        ruleNote: "交互步子一多，写代码的人容易自带滤镜，值得换个不知情的助手从头踩一遍。"
      },
      tracks: [
        { kind: "worker", badge: "T2", role: "写筛选功能", task: "照现有页面样式补上搜索框、筛选逻辑和清空按钮。", meta: "执行" },
        { kind: "critic", badge: "T3", role: "换人从头试", task: "不看开发聊天，直接切中文输入法从打拼音测起。", meta: "独立验收" }
      ],
      test: "切到中文输入法，敲拼音、选词，再点清空看列表能不能完整回来。",
      issue: "拼音刚敲一半还没选字，页面一重画，输入框焦点就飞了。",
      fix: "保留输入框节点不动，只局部刷新下面的结果列表。", decision: "继续打磨即时筛选，还是先改成按回车触发搜索？"
    },
    L: {
      grade: "L 档", shortMode: "先定样板", title: "五个页面一起改版",
      subtitle: "先做好第一页样板，确认再铺开。", gateTone: "confirm", gateLabel: "等你点头开工",
      brief: {
        goal: "给五个关联页面换上同一套导航栏和版面节奏。",
        scope: "先做出一页样板请你确认；确认后再按页面分工，每人只改自己的那一页。",
        verify: "逐页拿来和样板比对，手机排版和每一条跳转链接都跑一遍。",
        ruleNote: "最容易扯皮的字号和间距在样板里先拍板，后面四页才不会反复返工。"
      },
      tracks: [
        { kind: "lead", badge: "T4", role: "先做第一页样板", task: "定好导航结构、字号层级和留白，最后统一终审。", meta: "定调与终审" },
        { kind: "worker", badge: "T2", role: "分头铺开其余页面", task: "严格照样板改剩下四页，遇到样板没覆盖的例外先问。", meta: "并行执行" },
        { kind: "worker", badge: "T1", role: "脚本扫一遍链接", task: "跑自动检查脚本，把死链和路径写错的页面挑出来。", meta: "脚本核查" },
        { kind: "critic", badge: "T3", role: "逐页看成品", task: "对照样板，在手机和电脑两种视口下逐页点一遍。", meta: "独立复核" }
      ],
      test: "在手机视口下挨个打开五页导航，核对标题和「返回首页」落点。",
      issue: "其中一页的「返回首页」写串了路径，点完跳去了隔壁站点。",
      fix: "只把出错那一页退回修改，其他四页不动；改完再把五页导航重走一遍。", decision: "先交付已经通过的四页，还是等这一页的导航修稳再一起交？"
    },
    XL: {
      grade: "XL 档", shortMode: "拆段推进", title: "跨天迁移整套系统",
      subtitle: "每段单独验收，写好交接再接力。", gateTone: "stage", gateLabel: "分阶段拍板",
      brief: {
        goal: "把旧系统的数据平稳搬进新系统，确认无误再切换使用入口。",
        scope: "先拿完整副本演练迁移，全程保留原件，每一步都留好退回旧版的退路。",
        verify: "逐条核对记录数和附件打开情况，亲测能退回旧版，才放行下一段。",
        ruleNote: "跨天不靠一条超长对话硬撑，每段结束写清已拍板的决定、改过的文件和未过的检查，开新会话接着干。"
      },
      tracks: [
        { kind: "lead", badge: "T4", role: "拆段定退路", task: "把大工程切成小阶段，写死每段怎么验、出事怎么退。", meta: "分期规划" },
        { kind: "worker", badge: "T2", role: "分批搬数据", task: "照验证通过的样例脚本分批转换，不私自改映射规则。", meta: "分批执行" },
        { kind: "worker", badge: "T1", role: "脚本自动对账", task: "逐条比对新旧库记录，把漏掉或错位的列成清单。", meta: "脚本对账" },
        { kind: "critic", badge: "T3", role: "逐段验收加回滚", task: "核对差异清单，并真的走一遍退回旧版演练。", meta: "独立复核" }
      ],
      test: "在副本上真的切回一次旧版，抽查原来的正文记录和附件能不能打开。",
      issue: "正文记录全都在，但点开旧附件时提示路径失效、打不开。",
      fix: "立刻叫停下一阶段，先修附件路径映射，修完重测一遍回滚恢复。", decision: "先切回旧版保正常使用，还是暂停切换、留在副本上继续查路径？"
    }
  };

  const ORDER = ["S", "M", "L", "XL"];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function computeCustomRecommendation(calc) {
    let grade = "S";
    if (calc.scope === "repo") {
      grade = "XL";
    } else if (calc.scope === "multi" || (calc.scope === "module" && calc.highAmbiguity)) {
      grade = "L";
    } else if (calc.scope === "module" || calc.highAmbiguity || calc.hasBatch) {
      grade = "M";
    }

    const tiers = {
      S: ["T3 自己改完"],
      M: ["T2 动手写", "T3 换人验"],
      L: ["T4 立样板", "T2 分头做", "T3 挑错"],
      XL: ["T4 拆阶段", "T2 分批做", "T3 复核", "T5 兜底"]
    }[grade];
    if (calc.hasBatch) tiers.push("T1 跑脚本");

    const gate = SCENARIOS[grade].gateLabel;
    return { grade, tiers, gate };
  }

  function initConsole() {
    const root = document.getElementById("chiefConsoleRoot");
    if (!root) return;

    const state = {
      grade: "L",
      drillMode: "idle", // idle | p1 | breaker
      calc: {
        scope: "multi", // single | module | multi | repo
        highAmbiguity: false,
        hasBatch: true
      }
    };

    function renderScenarioButtons() {
      return ORDER.map((key) => {
        const sc = SCENARIOS[key];
        const active = state.grade === key;
        return (
          '<button type="button" class="cos-sc-btn" data-cos-grade="' + key + '" aria-pressed="' + active + '">' +
            '<span class="cos-sc-btn__top">' +
              '<span class="cos-grade">' + escapeHtml(sc.grade) + '</span>' +
              '<span class="cos-sc-btn__mode">' + escapeHtml(sc.shortMode) + '</span>' +
            '</span>' +
            '<span class="cos-sc-btn__title">' + escapeHtml(sc.title) + '</span>' +
            '<span class="cos-sc-btn__desc">' + escapeHtml(sc.subtitle) + '</span>' +
          '</button>'
        );
      }).join("");
    }

    function renderCalculator() {
      const rec = computeCustomRecommendation(state.calc);
      return (
        '<div class="cos-calc" aria-label="自定义任务定级试算">' +
          '<div class="cos-calc__head">' +
            '<span>换成你手头的活试算一下</span>' +
            '<span class="cos-sec-hint">调一调条件看推荐档位，点右侧按钮切到对应例子</span>' +
          '</div>' +
          '<div class="cos-calc__controls">' +
            '<label class="cos-calc__field">' +
              '<span>活有多大：</span>' +
              '<select class="cos-calc__select" id="cosCalcScope" data-cos-calc="scope">' +
                '<option value="single"' + (state.calc.scope === "single" ? " selected" : "") + '>改一个文件</option>' +
                '<option value="module"' + (state.calc.scope === "module" ? " selected" : "") + '>做一个页面</option>' +
                '<option value="multi"' + (state.calc.scope === "multi" ? " selected" : "") + '>多个页面一起改</option>' +
                '<option value="repo"' + (state.calc.scope === "repo" ? " selected" : "") + '>跨天动整个系统</option>' +
              '</select>' +
            '</label>' +
            '<label class="cos-calc__check">' +
              '<input type="checkbox" data-cos-calc="highAmbiguity"' + (state.calc.highAmbiguity ? " checked" : "") + ' />' +
              '<span>需求还没想透</span>' +
            '</label>' +
            '<label class="cos-calc__check">' +
              '<input type="checkbox" data-cos-calc="hasBatch"' + (state.calc.hasBatch ? " checked" : "") + ' />' +
              '<span>有重复活或脚本检查</span>' +
            '</label>' +
          '</div>' +
          '<div class="cos-calc__out" aria-live="polite">' +
            '<div class="cos-calc__result-text">' +
              '建议定为 <strong>' + escapeHtml(rec.grade) + ' 档</strong> · ' +
              '开工门槛：<strong>' + escapeHtml(rec.gate) + '</strong> · ' +
              '推荐配人：<strong>' + escapeHtml(rec.tiers.join(" + ")) + '</strong>' +
            '</div>' +
            '<button type="button" class="cos-btn cos-btn--p1" data-cos-apply-calc="' + escapeHtml(rec.grade) + '">看 ' + escapeHtml(rec.grade) + ' 档例子 ↓</button>' +
          '</div>' +
        '</div>'
      );
    }

    function renderLadder(sc) {
      return TIERS.map((t) => {
        const isActive = sc.tracks.some((track) => track.badge === t.id);
        const isStandby = t.id === "T5";
        const isBreakerT5 = state.drillMode === "breaker" && t.id === "T5";
        let cls = "cos-tier";
        if (isActive || isBreakerT5) {
          cls += " cos-tier--active";
        } else if (isStandby) {
          cls += " cos-tier--standby";
        }
        const famCls = t.family === "H" ? "cos-tier__fam--h" : "cos-tier__fam--n";
        const famText = t.family === "H" ? "轻量" : "高阶";
        return (
          '<div class="' + cls + '">' +
            '<div class="cos-tier__code">' +
              '<span>' + escapeHtml(t.id) + '</span>' +
              '<span class="cos-tier__fam ' + famCls + '">' + famText + '</span>' +
            '</div>' +
            '<div class="cos-tier__name">' + escapeHtml(t.name) + '</div>' +
            '<div class="cos-tier__model">' + escapeHtml(t.model) + '</div>' +
          '</div>'
        );
      }).join("");
    }

    function renderTracks(sc) {
      return sc.tracks.map((tr) => {
        return (
          '<div class="cos-track cos-track--' + tr.kind + '">' +
            '<span class="cos-track__badge cos-track__badge--' + tr.kind + '">' + escapeHtml(tr.badge) + '</span>' +
            '<div class="cos-track__body">' +
              '<div class="cos-track__role">' + escapeHtml(tr.role) + '</div>' +
              '<div class="cos-track__task">' + escapeHtml(tr.task) + '</div>' +
            '</div>' +
            '<div class="cos-track__meta">' + escapeHtml(tr.meta) + '</div>' +
          '</div>'
        );
      }).join("");
    }

    function renderChecks(sc) {
      const solo = state.grade === "S";
      const checks = [
        ["谁来挑错", solo ? "自己试" : "独立验收", solo ? "改动很小，总管改完顺手测一遍就交差。" : "新拉一个没看过前面聊天的 AI，不带包袱从头试用。"],
        ["只给它看什么", "最小线索", solo ? "直接对照你提的改动范围。" : "只交原要求、确认过的方案、具体改动和测试结果，不塞过程闲聊。"],
        ["具体怎么测", "照真步骤试", sc.test],
        ["查出错怎么办", "定点返工", "写清怎么复现问题，只退回出错那一块，修好后按原步骤重测。"]
      ];
      return checks.map(([name, label, detail]) => `
        <div class="cos-guard">
          <div class="cos-guard__top">
            <span class="cos-guard__name">${name}</span>
            <span class="cos-guard__state cos-guard__state--on">${label}</span>
          </div>
          <p class="cos-guard__detail">${detail}</p>
        </div>`).join("");
    }

    function renderDrillStage(sc) {
      if (state.drillMode === "idle") {
        return `<p class="cos-drill__stage">点上面两个按钮，看看「${sc.title}」翻车时总管怎么处理——既不放过毛病，也不让 AI 死循环烧额度。</p>`;
      }
      const stopped = state.drillMode === "breaker";
      const steps = [
        ["alert", "挑出毛病", sc.issue],
        ["alert", "定点返工", sc.fix],
        ...(stopped ? [
          ["danger", "触发停机", "同一个问题连修两轮还在，立刻叫停自动重试。单请 T5 查根因，其余没出错的部分原样保留。"],
          ["danger", "交回拍板", sc.decision]
        ] : [["ok", "复测通过", sc.test + "——这次顺畅通过，可以交差。"]])
      ];
      return `
        <div class="cos-drill__stage" aria-live="polite">
          <div class="cos-drill__summary">
            <span class="cos-drill__verdict">${sc.title}</span>
            <span class="cos-drill__pill cos-drill__pill--${stopped ? "breaker" : "pass"}">
              ${stopped ? "已叫停，等你拍板" : "定点修好通过"}
            </span>
          </div>
          <ol class="cos-timeline">
            ${steps.map(([tone, tag, detail]) => `
              <li class="cos-timeline__item cos-timeline__item--${tone}">
                <span class="cos-timeline__tag">${tag}</span>
                <span class="cos-timeline__text">${detail}</span>
              </li>`).join("")}
          </ol>
        </div>`;
    }

    function render() {
      const sc = SCENARIOS[state.grade];
      root.innerHTML = `
        <div class="cos-app">
          <section id="scope" tabindex="-1">
            <div class="cos-sec-label">
              <h2><span class="cos-step-tag">01</span>选一件要派出去的活</h2>
              <span class="cos-sec-hint">点不同档位，看看下面的分工怎么变</span>
            </div>
            <div class="cos-scenarios" role="group" aria-label="四档任务定级">
              ${renderScenarioButtons()}
            </div>
            ${renderCalculator()}
          </section>
          <section class="cos-grid-main" id="assign" tabindex="-1">
            <div class="cos-card cos-card--tinted">
              <div class="cos-brief-head">
                <div class="cos-sec-label">
                  <h2><span class="cos-step-tag">02</span>${sc.title}</h2>
                </div>
                <span class="cos-gate-pill cos-gate-pill--${sc.gateTone}">${sc.gateLabel}</span>
              </div>
              <dl class="cos-brief-dl">
                <div class="cos-brief-row"><dt>目标</dt><dd>${sc.brief.goal}</dd></div>
                <div class="cos-brief-row"><dt>怎么做</dt><dd>${sc.brief.scope}</dd></div>
                <div class="cos-brief-row"><dt>验收</dt><dd>${sc.brief.verify}</dd></div>
              </dl>
              <div class="cos-brief-note">${sc.brief.ruleNote}</div>
            </div>
            <div class="cos-card">
              <div class="cos-sec-label">
                <h2>五级模型怎么搭着干？</h2>
                <span class="cos-sec-hint">蓝框是这次上场的档位，虚线框留作疑难备用</span>
              </div>
              <div class="cos-ladder">${renderLadder(sc)}</div>
              <div class="cos-tracks">${renderTracks(sc)}</div>
            </div>
          </section>
          <section id="check" tabindex="-1">
            <div class="cos-sec-label">
              <h2><span class="cos-step-tag">03</span>${state.grade === "S" ? "小改动，总管自己验" : "换一个不知情的 AI 来挑错"}</h2>
              <span class="cos-sec-hint">${sc.grade} · ${sc.title}</span>
            </div>
            <div class="cos-guardrails">${renderChecks(sc)}</div>
          </section>
          <section class="cos-drill" id="fix" tabindex="-1">
            <div class="cos-drill__head">
              <div class="cos-sec-label"><h2><span class="cos-step-tag">04</span>验收没过，接下来怎么兜底？</h2></div>
              <div class="cos-drill__actions" role="group" aria-label="模拟返工">
                <button type="button" class="cos-btn cos-btn--p1" data-cos-drill="p1" aria-pressed="${state.drillMode === "p1"}">模拟挑出一处错</button>
                <button type="button" class="cos-btn cos-btn--breaker" data-cos-drill="breaker" aria-pressed="${state.drillMode === "breaker"}">模拟连修两次还没好</button>
                <button type="button" class="cos-btn cos-btn--reset" data-cos-drill="idle">重置演练</button>
              </div>
            </div>
            ${renderDrillStage(sc)}
          </section>
        </div>`;
    }

    function showStep(key) {
      const section = root.querySelector("#" + key);
      section.focus({ preventScroll: true });
      (key === "scope" ? root.closest(".sc-window") : section).scrollIntoView();
    }

    const app = document.querySelector('[data-sc-mode="app"]');
    const review = document.querySelector('[data-sc-mode="review"]');
    [app, review].forEach((button) => {
      button.addEventListener("click", () => window.scrollTo(0, 0));
    });
    document.querySelector("[data-read]").addEventListener("click", () => {
      review.click();
      review.focus({ preventScroll: true });
    });
    document.querySelector("[data-return]").addEventListener("click", () => {
      app.click();
      showStep("scope");
    });
    document.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const step = button.dataset.step;
        if (step === "fix" || step === "check") {
          state.drillMode = step === "fix" ? "breaker" : "idle";
          render();
        }
        showStep(step);
      });
    });

    root.addEventListener("change", (evt) => {
      const target = evt.target;
      if (!target || typeof target.getAttribute !== "function") return;
      const calcKey = target.getAttribute("data-cos-calc");
      if (!calcKey) return;
      if (calcKey === "scope") {
        state.calc.scope = target.value;
      } else if (calcKey === "highAmbiguity" || calcKey === "hasBatch") {
        state.calc[calcKey] = !!target.checked;
      } else {
        return;
      }
      // 只刷新建议，保留键盘焦点和当前演练。
      const fresh = document.createElement("div");
      fresh.innerHTML = renderCalculator();
      root.querySelector(".cos-calc__out").innerHTML = fresh.querySelector(".cos-calc__out").innerHTML;
    });

    root.addEventListener("click", (evt) => {
      const target = evt.target;
      if (!target || typeof target.closest !== "function") return;

      const gradeBtn = target.closest("[data-cos-grade]");
      if (gradeBtn) {
        const nextGrade = gradeBtn.getAttribute("data-cos-grade");
        if (nextGrade && SCENARIOS[nextGrade]) {
          state.grade = nextGrade;
          state.drillMode = "idle";
          state.calc = {
            scope: { S: "single", M: "module", L: "multi", XL: "repo" }[nextGrade],
            hasBatch: nextGrade === "L" || nextGrade === "XL",
            highAmbiguity: false
          };
          render();
          root.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
        }
        return;
      }

      const applyCalcBtn = target.closest("[data-cos-apply-calc]");
      if (applyCalcBtn) {
        const nextGrade = applyCalcBtn.getAttribute("data-cos-apply-calc");
        if (nextGrade && SCENARIOS[nextGrade]) {
          state.grade = nextGrade;
          state.drillMode = "idle";
          render();
          showStep("assign");
        }
        return;
      }

      const drillBtn = target.closest("[data-cos-drill]");
      if (drillBtn) {
        const nextDrill = drillBtn.getAttribute("data-cos-drill");
        if (nextDrill === "idle" || nextDrill === "p1" || nextDrill === "breaker") {
          state.drillMode = nextDrill;
          render();
          root.querySelector('[data-cos-drill="' + nextDrill + '"]').focus({ preventScroll: true });
          root.querySelector("#fix").scrollIntoView({ block: "nearest" });
        }
      }
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConsole);
  } else {
    initConsole();
  }
})();

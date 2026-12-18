/**
 * 自有发布台（own-publisher）简历展示版交互逻辑
 * 纯前端本地沙箱模拟：不连接真实账号、不触发任何外部发布请求。
 */
(function () {
  "use strict";

  var PLAN_ID = "PLAN-2026-A1";

  var MCP_PAYLOADS = {
    studio_brief: {
      label: "MCP 返回摘要 · studio_brief(days=7)",
      body: JSON.stringify({
        verified_accounts: [
          { alias: "studio-alpha", label: "工程架构号", quota_left: 2 },
          { alias: "studio-beta", label: "AI 实践号", quota_left: 3 }
        ],
        next_peak_slots_bjt: ["今日 12:15", "今日 18:30", "今日 20:45", "明日 08:40"],
        comment_focus: ["无头渲染稳定性", "人工终审门禁", "防重复设计"]
      }, null, 2)
    },
    ingest_html: {
      label: "MCP 返回摘要 · ingest_html(work_bundle)",
      body: JSON.stringify({
        deck_id: "DECK-RISO-03",
        pages_rendered: 6,
        is_dark_cover: false,
        recommended_cover_pages: [1, 3],
        palette: ["#231ccb", "#171574", "#f6f6f3", "#c44536"],
        warnings: []
      }, null, 2)
    },
    compose_cards: {
      label: "MCP 返回摘要 · compose_cards(style)",
      body: JSON.stringify({
        renderer: "headless-edge-single-launch",
        aspect_ratio: "3:4",
        cards_generated: 3,
        adaptive_contrast: "high-cobalt-paper",
        style_presets: ["deck_3d", "mockup_mac", "editorial_bold"]
      }, null, 2)
    },
    submit_matrix_draft: {
      label: "MCP 返回摘要 · submit_matrix_draft(smart_peak)",
      body: JSON.stringify({
        plan_id: PLAN_ID,
        status: "pending_human_confirmation",
        posts_queued: 2,
        schedule_strategy: "smart_peak",
        auto_publish_blocked: true,
        required_confirmation: PLAN_ID
      }, null, 2)
    }
  };

  var PIPELINE_SLIDES = [
    {
      kicker: "COVER · 01/03",
      title: "我为什么不敢让 AI 全自动发帖？",
      boxTitle: "核心设计原则",
      bullets: [
        "生产准备交给 MCP + 无头 Edge",
        "自动提取作品主色与高对比点缀色",
        "最终发布保留不可绕过的人工确认闸口"
      ],
      footLeft: "own-publisher · 3:4",
      footRight: "01 / 03"
    },
    {
      kicker: "PIPELINE · 02/03",
      title: "4 个高内聚 MCP 工具串起产线",
      boxTitle: "减少模型试探轮次",
      bullets: [
        "studio_brief：一次拉齐额度与峰值空位",
        "ingest_html：离线解析视觉摘要与主色",
        "compose_cards：单次无头渲染全组竖图"
      ],
      footLeft: "smart_peak 错峰排期",
      footRight: "02 / 03"
    },
    {
      kicker: "SAFETY GATE · 03/03",
      title: "三大工程护栏守住线上底线",
      boxTitle: "宁可慢半拍，绝不误发",
      bullets: [
        "核对计划编号一致才解锁发布按钮",
        "独立防重复库 + 异常转「待核对」",
        "砍掉私信自动回复，只留只读评论线索"
      ],
      footLeft: "14 模块 165 项离线单测护航",
      footRight: "03 / 03"
    }
  ];

  var PEAK_ROUNDS = [
    {
      label: "第 1 轮北京峰值",
      slots: ["今日 18:30 (BJT)", "今日 20:45 (BJT)"]
    },
    {
      label: "第 2 轮跨日峰值",
      slots: ["明日 08:40 (BJT)", "明日 12:15 (BJT)"]
    },
    {
      label: "第 3 轮午晚错峰",
      slots: ["明日 12:30 (BJT)", "明日 21:00 (BJT)"]
    }
  ];

  var INITIAL_PLANS = [
    {
      id: "item-1",
      account: "studio-alpha（工程架构号）",
      quota: "今日剩余额度 2/3",
      style: "deck_3d",
      title: "自研 MCP 图文工作台：人机终审怎么做",
      body: "把配色提取、无头 Edge 批量渲染 3:4 组图和错峰排期交给 MCP 工具链，人在本地三栏工作台逐页看图，核对计划编号后才放行队列。",
      tags: ["#MCP工作流", "#AI工程实践", "#内容工作台"],
      slides: [
        {
          kicker: "POST A · 封面",
          title: "自研 MCP 图文工作台",
          boxTitle: "为什么做人机终审？",
          bullets: ["自动准备素材与差异化文案", "本地逐页核图与字数校验", "输入计划编号后才解锁发布"],
          footLeft: "studio-alpha",
          footRight: "1 / 3"
        },
        {
          kicker: "POST A · 架构",
          title: "单次无头 Edge 渲染",
          boxTitle: "离线稳定出图",
          bullets: ["自动提取 HTML 作品主色", "3 套风格模板一键切换", "不依赖外部图床与网络"],
          footLeft: "studio-alpha",
          footRight: "2 / 3"
        },
        {
          kicker: "POST A · 护栏",
          title: "异常中断绝不盲目重发",
          boxTitle: "上传证据与待核对",
          bullets: ["独立防重复库物理隔离", "遇验证码自动转待核对", "14 模块 165 项离线单测验证"],
          footLeft: "studio-alpha",
          footRight: "3 / 3"
        }
      ],
      page: 0
    },
    {
      id: "item-2",
      account: "studio-beta（AI 实践号）",
      quota: "今日剩余额度 3/3",
      style: "editorial_bold",
      title: "多账号排期踩坑记：防重复与恢复守卫",
      body: "自动化工具最怕半途遇验证把同一条内容发两遍。分享独立防重复库、恢复前自动安全快照以及主动砍掉私信自动回复的克制取舍。",
      tags: ["#防重复设计", "#Agent工程", "#研发复盘"],
      slides: [
        {
          kicker: "POST B · 封面",
          title: "自动化发帖的 3 道安全阀",
          boxTitle: "工程护栏清单",
          bullets: ["草稿与执行物理拆分", "独立防重复内容指纹库", "恢复备份后强制逐号核对"],
          footLeft: "studio-beta",
          footRight: "1 / 3"
        },
        {
          kicker: "POST B · 守卫",
          title: "恢复保护守卫怎么做？",
          boxTitle: "Restore Guard",
          bullets: ["恢复旧备份前先建快照", "自动锁定全部发布通道", "人工核对线上状态再解锁"],
          footLeft: "studio-beta",
          footRight: "2 / 3"
        },
        {
          kicker: "POST B · 克制",
          title: "为什么砍掉私信自动回复",
          boxTitle: "范围收敛即风控",
          bullets: ["只读拉取本人笔记评论", "单号每日频控与冷却", "实际回复交回本人完成"],
          footLeft: "studio-beta",
          footRight: "3 / 3"
        }
      ],
      page: 0
    }
  ];

  var COMMENTS = [
    {
      id: "c1",
      user: "访客 · 架构观察",
      account: "studio-alpha",
      note: "自研 MCP 图文工作台复盘",
      time: "18 分钟前",
      lead: true,
      handled: false,
      text: "单次启动无头 Edge 批量渲染 3:4 卡片这个思路很稳，请问异常超时后状态机怎么避免重复入队？"
    },
    {
      id: "c2",
      user: "访客 · 前端开发者",
      account: "studio-beta",
      note: "自动化发帖的 3 道安全阀",
      time: "1 小时前",
      lead: true,
      handled: false,
      text: "强制输入计划编号解锁发布非常戳痛点！你们离线测试是怎么做到不碰真实账号也能验完主链路的？"
    },
    {
      id: "c3",
      user: "访客 · 内容创作者",
      account: "studio-alpha",
      note: "自研 MCP 图文工作台复盘",
      time: "3 小时前",
      lead: false,
      handled: true,
      text: "收藏了，杂志大字报风格在手机竖屏上阅读很清晰。"
    }
  ];

  var state = {
    activeTab: "pipeline",
    activeMcpStep: "studio_brief",
    pipeStyle: "deck_3d",
    pipePage: 0,
    peakRound: 0,
    planSubmitted: false,
    leadOnly: false,
    guardDrills: { dedup: false, evidence: false, restore: false },
    plans: clonePlans(),
    comments: COMMENTS.map(function (item) {
      return Object.assign({}, item);
    })
  };

  function clonePlans() {
    return INITIAL_PLANS.map(function (p) {
      return Object.assign({}, p, {
        tags: p.tags.slice(),
        slides: p.slides.map(function (s) {
          return Object.assign({}, s, { bullets: s.bullets.slice() });
        })
      });
    });
  }

  function showToast(message) {
    var toast = document.getElementById("pub-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () {
      toast.hidden = true;
    }, 3600);
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll("[data-pub-tab]").forEach(function (btn) {
      btn.setAttribute("aria-selected", String(btn.dataset.pubTab === tabName));
    });
    document.querySelectorAll("[data-pub-view]").forEach(function (view) {
      view.hidden = view.dataset.pubView !== tabName;
    });
  }

  function renderMcpPayload() {
    var payload = MCP_PAYLOADS[state.activeMcpStep] || MCP_PAYLOADS.studio_brief;
    var labelEl = document.getElementById("pub-payload-label");
    var codeEl = document.getElementById("pub-payload-code");
    var paletteBar = document.getElementById("pub-palette-bar");
    if (labelEl) labelEl.textContent = payload.label;
    if (codeEl) codeEl.textContent = payload.body;
    if (paletteBar) {
      paletteBar.hidden = !(state.activeMcpStep === "ingest_html" || state.activeMcpStep === "compose_cards");
    }

    document.querySelectorAll("[data-mcp-step]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.mcpStep === state.activeMcpStep));
    });
  }

  function renderPipelinePreview() {
    var slide = PIPELINE_SLIDES[state.pipePage] || PIPELINE_SLIDES[0];
    var stage = document.getElementById("pub-pipe-stage");
    if (!stage) return;

    stage.setAttribute("data-style", state.pipeStyle);
    var styleTag = document.getElementById("pub-style-tag");
    if (styleTag) styleTag.textContent = state.pipeStyle;

    document.querySelectorAll("[data-card-style]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.cardStyle === state.pipeStyle));
    });

    document.getElementById("pub-pipe-kicker").textContent = slide.kicker;
    document.getElementById("pub-pipe-title").textContent = slide.title;
    document.getElementById("pub-pipe-box-title").textContent = slide.boxTitle;
    document.getElementById("pub-pipe-foot-left").textContent = slide.footLeft;
    document.getElementById("pub-pipe-foot-right").textContent = slide.footRight;
    document.getElementById("pub-pipe-page").textContent = "第 " + (state.pipePage + 1) + " / " + PIPELINE_SLIDES.length + " 页";

    var list = document.getElementById("pub-pipe-bullets");
    list.innerHTML = "";
    slide.bullets.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
  }

  function buildSlideStage(plan) {
    var slide = plan.slides[plan.page] || plan.slides[0];
    var wrap = document.createElement("div");
    wrap.style.display = "grid";
    wrap.style.gap = "8px";

    var stage = document.createElement("div");
    stage.className = "pub-card-stage";
    stage.setAttribute("data-style", plan.style);

    var top = document.createElement("div");
    var kicker = document.createElement("div");
    kicker.className = "pub-card-kicker";
    kicker.textContent = slide.kicker;
    var title = document.createElement("div");
    title.className = "pub-card-h";
    title.textContent = slide.title;
    top.appendChild(kicker);
    top.appendChild(title);

    var mock = document.createElement("div");
    mock.className = "pub-card-mock";
    var boxTitle = document.createElement("h4");
    boxTitle.textContent = slide.boxTitle;
    var ul = document.createElement("ul");
    slide.bullets.forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      ul.appendChild(li);
    });
    mock.appendChild(boxTitle);
    mock.appendChild(ul);

    var foot = document.createElement("div");
    foot.className = "pub-card-foot";
    var fLeft = document.createElement("span");
    fLeft.textContent = slide.footLeft;
    var fRight = document.createElement("span");
    fRight.textContent = slide.footRight;
    foot.appendChild(fLeft);
    foot.appendChild(fRight);

    stage.appendChild(top);
    stage.appendChild(mock);
    stage.appendChild(foot);

    var pager = document.createElement("div");
    pager.className = "pub-pager";

    var prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "pub-btn pub-btn--sm";
    prevBtn.textContent = "←";
    prevBtn.setAttribute("aria-label", "上一张卡片");
    prevBtn.addEventListener("click", function () {
      plan.page = (plan.page - 1 + plan.slides.length) % plan.slides.length;
      renderPlans();
    });

    var pageLabel = document.createElement("span");
    pageLabel.textContent = (plan.page + 1) + " / " + plan.slides.length;

    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "pub-btn pub-btn--sm";
    nextBtn.textContent = "→";
    nextBtn.setAttribute("aria-label", "下一张卡片");
    nextBtn.addEventListener("click", function () {
      plan.page = (plan.page + 1) % plan.slides.length;
      renderPlans();
    });

    pager.appendChild(prevBtn);
    pager.appendChild(pageLabel);
    pager.appendChild(nextBtn);

    wrap.appendChild(stage);
    wrap.appendChild(pager);
    return wrap;
  }

  function renderPlans() {
    var container = document.getElementById("pub-plan-list");
    if (!container) return;
    container.innerHTML = "";

    var round = PEAK_ROUNDS[state.peakRound] || PEAK_ROUNDS[0];
    var roundChip = document.getElementById("pub-slot-round-chip");
    if (roundChip) roundChip.textContent = "排期方案：" + round.label;

    var stateChip = document.getElementById("pub-plan-state-chip");
    if (stateChip) {
      if (state.planSubmitted) {
        stateChip.className = "pub-chip pub-chip--ok";
        stateChip.textContent = "已通过人工终审 · 沙箱入队";
      } else {
        stateChip.className = "pub-chip pub-chip--warn";
        stateChip.textContent = "待人工终审 · 未提交";
      }
    }

    var badge = document.getElementById("pub-pending-badge");
    if (badge) {
      badge.textContent = state.planSubmitted ? "已入队" : state.plans.length + " 篇";
    }

    state.plans.forEach(function (plan, idx) {
      var card = document.createElement("article");
      card.className = "pub-plan-card";

      var previewCol = buildSlideStage(plan);

      var fields = document.createElement("div");
      fields.className = "pub-plan-fields";

      var meta = document.createElement("div");
      meta.className = "pub-meta-row";

      var accChip = document.createElement("span");
      accChip.className = "pub-chip";
      accChip.textContent = plan.account;

      var slotChip = document.createElement("span");
      slotChip.className = "pub-chip pub-chip--mono";
      slotChip.textContent = round.slots[idx] || round.slots[0];

      var styleChip = document.createElement("span");
      styleChip.className = "pub-chip pub-chip--mono";
      styleChip.textContent = plan.style;

      var quotaChip = document.createElement("span");
      quotaChip.className = "pub-chip pub-chip--ok";
      quotaChip.textContent = plan.quota;

      meta.appendChild(accChip);
      meta.appendChild(slotChip);
      meta.appendChild(styleChip);
      meta.appendChild(quotaChip);

      var titleField = document.createElement("div");
      titleField.className = "pub-field";
      var label = document.createElement("label");
      var labelText = document.createElement("span");
      labelText.textContent = "笔记标题（审校可微调）";
      var counter = document.createElement("span");
      counter.textContent = plan.title.length + " / 20 字";
      counter.style.color = plan.title.length > 20 ? "#a3241c" : "var(--sc-muted)";
      label.appendChild(labelText);
      label.appendChild(counter);

      var input = document.createElement("input");
      input.type = "text";
      input.className = "pub-input";
      input.maxLength = 28;
      input.value = plan.title;
      input.disabled = state.planSubmitted;
      input.setAttribute("aria-label", "修改第 " + (idx + 1) + " 篇标题");
      input.addEventListener("input", function () {
        plan.title = input.value;
        counter.textContent = plan.title.length + " / 20 字";
        counter.style.color = plan.title.length > 20 || plan.title.trim().length === 0 ? "#a3241c" : "var(--sc-muted)";
        if (plan.slides[0]) {
          plan.slides[0].title = plan.title.trim() || "（未命名封面标题）";
        }
        if (plan.page === 0) {
          var coverHeading = previewCol.querySelector(".pub-card-h");
          if (coverHeading) coverHeading.textContent = plan.slides[0].title;
        }
        updateGateState();
      });

      titleField.appendChild(label);
      titleField.appendChild(input);

      var copy = document.createElement("p");
      copy.className = "pub-copy-box";
      copy.textContent = plan.body;

      var tags = document.createElement("div");
      tags.className = "pub-tags";
      plan.tags.forEach(function (t) {
        var chip = document.createElement("span");
        chip.className = "pub-chip";
        chip.textContent = t;
        tags.appendChild(chip);
      });

      var checkChip = document.createElement("span");
      checkChip.className = "pub-chip pub-chip--ok";
      checkChip.textContent = "词表与防重复校验通过";
      tags.appendChild(checkChip);

      fields.appendChild(meta);
      fields.appendChild(titleField);
      fields.appendChild(copy);
      fields.appendChild(tags);

      card.appendChild(previewCol);
      card.appendChild(fields);
      container.appendChild(card);
    });
  }

  function findTitleViolation() {
    for (var i = 0; i < state.plans.length; i++) {
      var len = state.plans[i].title.trim().length;
      if (len === 0) {
        return "第 " + (i + 1) + " 篇标题为空，请补充后再确认发布。";
      }
      if (state.plans[i].title.length > 20) {
        return "第 " + (i + 1) + " 篇标题超出 20 字平台上限（当前 " + state.plans[i].title.length + " 字），请精简后再确认。";
      }
    }
    return "";
  }

  function updateGateState() {
    var input = document.getElementById("pub-confirm-input");
    var publishBtn = document.getElementById("pub-confirm-publish");
    var statusChip = document.getElementById("pub-gate-status");
    var warnEl = document.getElementById("pub-gate-warn");
    if (!input || !publishBtn || !statusChip) return;

    var violation = findTitleViolation();
    if (warnEl) {
      if (violation && !state.planSubmitted) {
        warnEl.textContent = "门禁阻断：" + violation;
        warnEl.hidden = false;
      } else {
        warnEl.hidden = true;
      }
    }

    var matched = input.value.trim() === PLAN_ID;
    if (state.planSubmitted) {
      publishBtn.disabled = true;
      input.disabled = true;
      statusChip.className = "pub-chip pub-chip--ok pub-chip--mono";
      statusChip.textContent = "已放行（沙箱）";
      return;
    }

    input.disabled = false;
    if (violation) {
      publishBtn.disabled = true;
      statusChip.className = "pub-chip pub-chip--danger pub-chip--mono";
      statusChip.textContent = "标题超限 · 门禁阻断";
      return;
    }

    publishBtn.disabled = !matched;
    if (matched) {
      statusChip.className = "pub-chip pub-chip--ok pub-chip--mono";
      statusChip.textContent = "编号核对一致 · 已解锁";
    } else {
      statusChip.className = "pub-chip pub-chip--warn pub-chip--mono";
      statusChip.textContent = "等待人工核对编号";
    }
  }

  function renderGuardDrills() {
    var specs = {
      dedup: {
        activeBadge: "已拦截撞稿",
        idleBadge: "物理隔离",
        activeClass: "pub-chip pub-chip--danger",
        idleClass: "pub-chip pub-chip--ok",
        btnActive: "重置撞稿演练",
        btnIdle: "模拟撞稿入队 →",
        msg: "BLOCKED | content_key 命中既有指纹 sha256:9f2a…7e1c（同标题 + 同封面图哈希），拒绝重复入队；即使恢复旧数据库备份，独立防重复记录仍生效。"
      },
      evidence: {
        activeBadge: "uncertain · 锁重发",
        idleBadge: "遇异常转「待核对」",
        activeClass: "pub-chip pub-chip--danger",
        idleClass: "pub-chip pub-chip--warn",
        btnActive: "模拟人工核对解锁",
        btnIdle: "模拟上传遇验证码 →",
        msg: "STATE=uncertain | 创作者页框架中断（未收到 CompleteMultipartUploadResult 确认），已自动锁定重发按钮，须前往平台后台核对后再放行。"
      },
      restore: {
        activeBadge: "通道锁定 · 待核对",
        idleBadge: "恢复先验再放行",
        activeClass: "pub-chip pub-chip--warn",
        idleClass: "pub-chip pub-chip--ok",
        btnActive: "模拟逐号核对解锁",
        btnIdle: "模拟恢复旧备份 →",
        msg: "LOCKED | restore-guard.sqlite3 已保留历史指纹并写入代际标记 gen=4f8c…12a9；全部账号发布通道已锁定，须逐账号核对平台线上作品后解除。"
      }
    };

    Object.keys(specs).forEach(function (key) {
      var on = !!state.guardDrills[key];
      var sp = specs[key];
      var badge = document.getElementById("pub-guard-badge-" + key);
      var out = document.getElementById("pub-guard-out-" + key);
      var btn = document.querySelector('[data-guard-drill="' + key + '"]');
      if (badge) {
        badge.textContent = on ? sp.activeBadge : sp.idleBadge;
        badge.className = on ? sp.activeClass : sp.idleClass;
      }
      if (btn) {
        btn.textContent = on ? sp.btnActive : sp.btnIdle;
        btn.setAttribute("aria-pressed", String(on));
      }
      if (out) {
        out.textContent = sp.msg;
        out.hidden = !on;
      }
    });
  }

  function renderComments() {
    var list = document.getElementById("pub-comment-list");
    if (!list) return;
    list.innerHTML = "";

    var allBtn = document.getElementById("pub-filter-all");
    var leadBtn = document.getElementById("pub-filter-lead");
    if (allBtn) allBtn.setAttribute("aria-pressed", String(!state.leadOnly));
    if (leadBtn) leadBtn.setAttribute("aria-pressed", String(state.leadOnly));

    var visible = state.comments.filter(function (item) {
      return !state.leadOnly || item.lead;
    });

    visible.forEach(function (item) {
      var row = document.createElement("article");
      row.className = "pub-comment-item" + (item.lead ? " pub-comment-item--lead" : "");

      var top = document.createElement("div");
      top.className = "pub-comment-top";

      var left = document.createElement("div");
      left.style.display = "flex";
      left.style.gap = "6px";
      left.style.flexWrap = "wrap";
      left.style.alignItems = "center";

      var user = document.createElement("strong");
      user.textContent = item.user;
      var acc = document.createElement("span");
      acc.className = "pub-chip pub-chip--mono";
      acc.textContent = item.account;
      left.appendChild(user);
      left.appendChild(acc);

      if (item.lead) {
        var leadChip = document.createElement("span");
        leadChip.className = "pub-chip pub-chip--warn";
        leadChip.textContent = "高意向线索";
        left.appendChild(leadChip);
      }

      var time = document.createElement("span");
      time.style.color = "var(--sc-muted)";
      time.textContent = item.time;

      top.appendChild(left);
      top.appendChild(time);

      var body = document.createElement("p");
      body.className = "pub-comment-body";
      body.textContent = item.text;

      var foot = document.createElement("div");
      foot.className = "pub-comment-top";

      var note = document.createElement("span");
      note.style.color = "var(--sc-muted)";
      note.textContent = "来源笔记：" + item.note;

      var actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "pub-btn pub-btn--sm";
      actionBtn.textContent = item.handled ? "已标记跟进 ✓" : "标记已在原笔记回复";
      actionBtn.addEventListener("click", function () {
        item.handled = !item.handled;
        renderComments();
        showToast(item.handled
          ? "已本地标记为已跟进（实际回复请由本人在原笔记完成）。"
          : "已恢复为待处理状态。");
      });

      foot.appendChild(note);
      foot.appendChild(actionBtn);

      row.appendChild(top);
      row.appendChild(body);
      row.appendChild(foot);
      list.appendChild(row);
    });
  }

  function bindEvents() {
    document.querySelectorAll("[data-pub-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.dataset.pubTab);
      });
    });

    document.querySelectorAll("[data-mcp-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeMcpStep = btn.dataset.mcpStep;
        renderMcpPayload();
      });
    });

    document.querySelectorAll("[data-card-style]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.pipeStyle = btn.dataset.cardStyle;
        if (state.plans[0]) {
          state.plans[0].style = state.pipeStyle;
        }
        renderPipelinePreview();
        renderPlans();
      });
    });

    var prevBtn = document.getElementById("pub-pipe-prev");
    var nextBtn = document.getElementById("pub-pipe-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        state.pipePage = (state.pipePage - 1 + PIPELINE_SLIDES.length) % PIPELINE_SLIDES.length;
        renderPipelinePreview();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        state.pipePage = (state.pipePage + 1) % PIPELINE_SLIDES.length;
        renderPipelinePreview();
      });
    }

    var genBtn = document.getElementById("pub-generate-plan");
    if (genBtn) {
      genBtn.addEventListener("click", function () {
        state.planSubmitted = false;
        state.plans = clonePlans();
        state.plans[0].style = state.pipeStyle;
        var input = document.getElementById("pub-confirm-input");
        if (input) input.value = "";
        var result = document.getElementById("pub-queue-result");
        if (result) result.hidden = true;
        renderPlans();
        updateGateState();
        switchTab("review");
        showToast("MCP 产线已生成待确认计划 " + PLAN_ID + "（使用 " + state.pipeStyle + " 版式），请逐页核对并输入编号解锁发布。");
      });
    }

    var rescheduleBtn = document.getElementById("pub-reschedule-btn");
    if (rescheduleBtn) {
      rescheduleBtn.addEventListener("click", function () {
        if (state.planSubmitted) {
          showToast("当前计划已模拟入队，点击「重置演示状态」可重新演练排期与门禁。");
          return;
        }
        state.peakRound = (state.peakRound + 1) % PEAK_ROUNDS.length;
        renderPlans();
        showToast("已按未来北京峰值空位重算错峰时间：" + PEAK_ROUNDS[state.peakRound].slots.join(" / "));
      });
    }

    var resetBtn = document.getElementById("pub-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.planSubmitted = false;
        state.peakRound = 0;
        state.plans = clonePlans();
        state.plans[0].style = state.pipeStyle;
        var input = document.getElementById("pub-confirm-input");
        if (input) input.value = "";
        var result = document.getElementById("pub-queue-result");
        if (result) result.hidden = true;
        renderPlans();
        updateGateState();
        showToast("已重置待确认终审沙箱状态。");
      });
    }

    var confirmInput = document.getElementById("pub-confirm-input");
    if (confirmInput) {
      confirmInput.addEventListener("input", updateGateState);
    }

    var publishBtn = document.getElementById("pub-confirm-publish");
    if (publishBtn) {
      publishBtn.addEventListener("click", function () {
        if (state.planSubmitted) return;
        state.planSubmitted = true;
        var round = PEAK_ROUNDS[state.peakRound] || PEAK_ROUNDS[0];
        var result = document.getElementById("pub-queue-result");
        if (result) {
          result.innerHTML =
            "<strong>✓ 人工终审校验通过（沙箱模拟）</strong>" +
            "<span>已调用 publish_plan(" + PLAN_ID + ", confirmation=" + PLAN_ID + ")，2 篇草稿已进入独立浏览器队列：" +
            "studio-alpha（" + round.slots[0] + "）、studio-beta（" + round.slots[1] + "）。</span>" +
            "<span>说明：简历展示版仅在浏览器内演示门禁流转，不会向任何外部平台提交数据。</span>";
          result.hidden = false;
        }
        renderPlans();
        updateGateState();
        showToast("编号核对通过，已模拟加入独立浏览器队列。");
      });
    }

    var filterAll = document.getElementById("pub-filter-all");
    var filterLead = document.getElementById("pub-filter-lead");
    if (filterAll) {
      filterAll.addEventListener("click", function () {
        state.leadOnly = false;
        renderComments();
      });
    }
    if (filterLead) {
      filterLead.addEventListener("click", function () {
        state.leadOnly = true;
        renderComments();
      });
    }

    document.querySelectorAll("[data-guard-drill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-guard-drill");
        if (Object.prototype.hasOwnProperty.call(state.guardDrills, key)) {
          state.guardDrills[key] = !state.guardDrills[key];
          renderGuardDrills();
        }
      });
    });
  }

  function init() {
    renderMcpPayload();
    renderPipelinePreview();
    renderPlans();
    updateGateState();
    renderComments();
    renderGuardDrills();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

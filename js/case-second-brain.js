/**
 * 第二大脑 · 简历展示版高保真工作台脚本
 * 提供三标签页切换：
 * 1) 飞书互动与自动化流（挂载 SecondBrainDemo）
 * 2) 知识库与索引视图（仿真 Obsidian 双栏目录树 + 双链跳转预览）
 * 3) 每日反向撞火花（脱敏新旧知识比对 + 交互决策状态）
 * 全程纯前端脱敏模拟，不连接任何个人笔记库、飞书账号或外部接口。
 */
(function () {
  "use strict";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ========================
   * 模块二：知识库与索引视图数据（全脱敏虚构示例）
   * ======================== */
  const VAULT_GROUPS = [
    {
      id: "knowledge",
      label: "主题知识库",
      badge: "按主题沉淀",
      notes: [
        {
          id: "topic-index",
          title: "主题索引.md",
          kind: "索引页",
          updated: "周日 21:05 · 自动更新",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "跨模型统一入口：所有接入同一知识库目录的 AI 助手先查本索引，命中关键词后再按需读取单篇笔记，避免整库灌入上下文。",
          callout: "设计约定：索引页只保留 1 行定位摘要与双链，在每日 BM25 比对脚本中显式排除，防止“吸铁石效应”挤占正文笔记。",
          table: [
            { topic: "视频检索与引文溯源", keywords: "上下文窗口、时间戳、字幕切片、防断章取义", targetId: "video-retrieval", targetLabel: "视频检索与上下文核查" },
            { topic: "多端资产同步与版本留痕", keywords: "Markdown、Git 自动提交、跨客户端复用", targetId: "open-markdown", targetLabel: "开放 Markdown 底座规范" }
          ],
          links: ["video-retrieval", "open-markdown", "arsenal-index"]
        },
        {
          id: "video-retrieval",
          title: "视频检索与上下文核查.md",
          kind: "主题笔记",
          updated: "本周整理 · 含 3 条出处",
          clients: ["Claude Code", "Antigravity"],
          summary: "针对口播视频原话检索的工程笔记：记录如何在“精准命中原话”与“保留提问语境”之间取得平衡。",
          sections: [
            {
              heading: "核心结论",
              bullets: [
                "仅展示单句命中结果极易丢失提问前提与限定条件，结果卡片应默认支持展开前后 2 句上下文。",
                "每条引文必须绑定原视频时间点与发布日期，避免把过期政策或反讽片段当成现行结论。"
              ]
            },
            {
              heading: "出处与关联",
              bullets: [
                "来源 01：飞书日报精选《长视频字幕检索的上下文窗口设计》（已入库）。",
                "关联规范：参见 [[开放 Markdown 底座规范]] 与 [[武器索引]] 中的检索误召回排查法。"
              ]
            }
          ],
          links: ["topic-index", "open-markdown", "arsenal-index"]
        },
        {
          id: "open-markdown",
          title: "开放 Markdown 底座规范.md",
          kind: "主题笔记",
          updated: "本月复核 · 稳定版",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "定义不绑定单一 AI 厂商的本地知识组织方式：收件箱只增不改、主题笔记附出处、经验沉淀须经本人确认。",
          sections: [
            {
              heading: "分层目录职责",
              bullets: [
                "收件箱：保存飞书转发原件、早报精选卡片与视频字幕摘要，只增不改，保证溯源不失真。",
                "主题知识库：每周按来源去重合并，保留结论、适用边界与原文引用。",
                "经验武器库：仅收录经过真实项目验证的排障与工程方法，供所有助手按需复用。"
              ]
            },
            {
              heading: "版本与边界",
              bullets: [
                "每晚 23:30 自动检查本地变更并执行 Git 提交，保留完整修改历史以便回滚。",
                "普通闲聊不会自动写入长期资产；群聊机器人身份在规则层被硬性禁止读写私人经验。"
              ]
            }
          ],
          links: ["topic-index", "arsenal-index", "inbox-card-01"]
        }
      ]
    },
    {
      id: "arsenal",
      label: "经验武器库",
      badge: "先查索引再读单篇",
      notes: [
        {
          id: "arsenal-index",
          title: "武器索引.md",
          kind: "索引页",
          updated: "经确认沉淀 · 3 篇示例",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "复盘排障与跨工具工程经验总表。换到新模型或新项目时，助手先扫描本表定位症状，再精准打开对应单篇，不靠翻旧聊天记录。",
          callout: "沉淀门禁：必须由本人明确要求或确认后才写入单篇并更新索引；体检脚本会检查索引行数上限与断链。",
          table: [
            { topic: "移动端画布动效缺失", keywords: "窄屏、390px、Canvas 条件判断、光束消失", targetId: "weapon-canvas", targetLabel: "移动端画布光束渲染排查" },
            { topic: "BM25 索引页霸榜误召回", keywords: "关键词密度、候选挤占、排除清单", targetId: "weapon-bm25", targetLabel: "BM25 索引页误召回排除法" },
            { topic: "飞书桥接重启失败", keywords: "Windows 计划任务、日志排他锁、旧进程残留", targetId: "weapon-lock", targetLabel: "飞书桥接日志排他锁排障" }
          ],
          links: ["weapon-canvas", "weapon-bm25", "weapon-lock", "topic-index"]
        },
        {
          id: "weapon-canvas",
          title: "移动端画布光束渲染排查.md",
          kind: "经验武器",
          updated: "已验证 · 复用 2 次",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "记录某次前端页面在桌面正常、手机窄屏下装饰光束完全消失的定位步骤与回归清单。",
          sections: [
            {
              heading: "现象与根因",
              bullets: [
                "桌面端正常渲染，但 390px 移动端视口下画布光束不显示。",
                "排查绘制入口发现存在硬编码的宽度阈值（仅宽度 > 420px 时执行绘制），导致窄屏直接跳过。"
              ]
            },
            {
              heading: "验证步骤",
              bullets: [
                "改为按容器实际宽度自适应缩放绘制参数，移除硬截断条件。",
                "在 360px / 390px / 430px 三档视口逐项核对点击热区与横向溢出，确认无裁切后再提交。"
              ]
            }
          ],
          links: ["arsenal-index", "open-markdown"]
        },
        {
          id: "weapon-bm25",
          title: "BM25 索引页误召回排除法.md",
          kind: "经验武器",
          updated: "已验证 · 含单元测试",
          clients: ["Claude Code", "Codex"],
          summary: "解决每日“反向撞火花”脚本把汇总索引页反复排在 Top-1、挤占真正知识正文的问题。",
          sections: [
            {
              heading: "根因拆解",
              bullets: [
                "索引页天然汇集了全库高频关键词，词频统计下极易成为“高召回吸铁石”。",
                "结果导致真正写有排障细节和条件约束的单篇笔记被挤出候选列表。"
              ]
            },
            {
              heading: "修复方案",
              bullets: [
                "在候选加载阶段显式排除索引页与模板页，仅对正文笔记与单篇武器建立检索语料。",
                "补充自动化单测覆盖排除规则，并在每周体检脚本中加入索引页行数上限告警。"
              ]
            }
          ],
          links: ["arsenal-index", "topic-index"]
        },
        {
          id: "weapon-lock",
          title: "飞书桥接日志排他锁排障.md",
          kind: "经验武器",
          updated: "已验证 · 待吸收新补充",
          clients: ["Codex", "Antigravity"],
          summary: "Windows 计划任务重启飞书私聊收件桥接进程时，因旧进程未退出持有日志排他锁导致的启动失败排障手册。",
          sections: [
            {
              heading: "排障清单",
              bullets: [
                "先检查上游 CLI 升级后配置文件是否仍指向已失效的旧版执行入口。",
                "查看桥接日志时间戳是否停滞，确认是否存在残留进程占用同一日志文件句柄。"
              ]
            },
            {
              heading: "标准恢复步骤",
              bullets: [
                "停止残留桥接进程释放排他锁，再手动触发一次健康检查并发送测试私聊核验回执。",
                "更多改进见「每日反向撞火花」页签中的最新补充建议。"
              ]
            }
          ],
          links: ["arsenal-index", "open-markdown"]
        }
      ]
    },
    {
      id: "inbox",
      label: "收件箱（只增不改）",
      badge: "原始溯源",
      notes: [
        {
          id: "inbox-card-01",
          title: "早报精选 · 上下文窗口与引文锚点.md",
          kind: "收件资料卡",
          updated: "今日 08:42 · 人工点选入库",
          clients: ["飞书机器人"],
          summary: "由每日 08:30 早报推送，经飞书卡片点击「入库」后自动生成的只读资料卡，等待 21:30 撞火花与周日主题合并。",
          sections: [
            {
              heading: "卡片摘录",
              bullets: [
                "来源类型：技术博客早报精选 Top 3（已去重）。",
                "关键要点：口播类内容检索在命中句前 15 秒往往包含提问限定条件，建议返回滑窗片段并附时间锚点。"
              ]
            },
            {
              heading: "后续流向",
              bullets: [
                "21:30 由反向撞火花脚本自动与 [[视频检索与上下文核查]] 比对，生成冲突/补充建议卡片。",
                "本卡片保持只读存档，作为主题笔记的原始引用依据。"
              ]
            }
          ],
          links: ["video-retrieval", "topic-index"]
        }
      ]
    }
  ];

  /* ========================
   * 模块三：每日反向撞火花数据（2 条脱敏比对卡片）
   * ======================== */
  const SPARK_ITEMS = [
    {
      id: "spark-conflict",
      kind: "冲突证据",
      kindTone: "conflict",
      time: "今日 21:30 · BM25 命中分 0.87",
      title: "口播检索单句返回策略与新实测证据冲突",
      sourceCard: "今日视频精选字幕摘录 · 检索评测样本 #04",
      targetNoteId: "video-retrieval",
      targetNoteTitle: "视频检索与上下文核查.md",
      reason: "新入库评测指出：纯单句 Top-3 召回在 38% 的样本中遗漏了前置提问条件，直接导致回答断章取义。",
      oldLabel: "原有笔记片段",
      oldText: "检索结果默认仅返回得分最高的 3 条单句文本，以减少卡片高度、提升首屏信息密度。",
      newLabel: "建议修订片段",
      newText: "检索结果默认返回命中句 + 前后各 2 句滑窗上下文，并附原视频时间锚点与发布年份；首屏可通过折叠按钮收起全文。",
      commitNote: "已将修订写入《视频检索与上下文核查.md》并记录来源；将在今晚 23:30 Git 自动提交中留痕。",
      deferNote: "已标记「暂不修改」：保留原笔记不变，新证据继续停留在收件箱资料卡中备查。"
    },
    {
      id: "spark-supplement",
      kind: "补充方法",
      kindTone: "supplement",
      time: "今日 21:30 · BM25 命中分 0.81",
      title: "飞书桥接重启排障可补充“优雅退出等待”防锁步骤",
      sourceCard: "今日飞书私聊归档 · 排障复盘备忘 #12",
      targetNoteId: "weapon-lock",
      targetNoteTitle: "飞书桥接日志排他锁排障.md",
      reason: "今天复现的重启记录显示，在强制拉起新实例前增加 3 秒句柄释放检测，可避免绝大部分日志排他锁冲突。",
      oldLabel: "现有武器步骤",
      oldText: "遇到启动报错后，人工检查残留进程并手动结束，再重新触发计划任务与私聊回执测试。",
      newLabel: "拟补充防呆步骤",
      newText: "在重启脚本前置“按进程特征检查残留实例 → 发送退出信号并等待句柄释放（最多 3 秒）→ 确认解锁后再启动”，并保留原有手动排障兜底。",
      commitNote: "已补充至《飞书桥接日志排他锁排障.md》并同步更新《武器索引.md》摘要；跨端助手下次可直接命中。",
      deferNote: "已标记「暂不修改」：原武器库条目保持只读不变，待下次实测后再决定是否合并。"
    }
  ];

  /* ========================
   * 工具函数：快速查笔记
   * ======================== */
  const NOTE_MAP = new Map();
  const NOTE_GROUP_MAP = new Map();
  VAULT_GROUPS.forEach((group) => {
    group.notes.forEach((note) => {
      NOTE_MAP.set(note.id, note);
      NOTE_GROUP_MAP.set(note.id, group.label);
    });
  });

  function renderRichText(text) {
    // 将 [[标题]] 转为可点击的双链按钮
    return esc(text).replace(/\[\[([^\]]+)\]\]/g, (_, label) => {
      let matchedId = "";
      NOTE_MAP.forEach((note, id) => {
        const cleanTitle = note.title.replace(/\.md$/i, "");
        if (cleanTitle === label || note.title === label) {
          matchedId = id;
        }
      });
      if (!matchedId) {
        return '<span class="sb-wikilink sb-wikilink--static">[[' + label + "]]</span>";
      }
      return (
        '<button type="button" class="sb-wikilink" data-vault-jump="' +
        esc(matchedId) +
        '">[[' +
        label +
        "]]</button>"
      );
    });
  }

  /* ========================
   * 渲染：知识库与索引视图（与每日反向撞火花共享状态）
   * ======================== */
  function createVaultView(container, sparkDecisions) {
    let activeNoteId = "arsenal-index";
    let filterText = "";

    function getAppliedSparksForNote(noteId) {
      return SPARK_ITEMS.filter(
        (item) => item.targetNoteId === noteId && sparkDecisions[item.id] === "applied"
      );
    }

    function getMatchInfo(note) {
      if (!filterText) return { matched: true, viaBody: false };
      const q = filterText.toLowerCase();
      if (note.title.toLowerCase().includes(q) || note.summary.toLowerCase().includes(q)) {
        return { matched: true, viaBody: false };
      }
      if (note.callout && note.callout.toLowerCase().includes(q)) {
        return { matched: true, viaBody: true };
      }
      if (note.table) {
        const hitTable = note.table.some(
          (row) =>
            row.topic.toLowerCase().includes(q) ||
            row.keywords.toLowerCase().includes(q) ||
            row.targetLabel.toLowerCase().includes(q)
        );
        if (hitTable) return { matched: true, viaBody: false };
      }
      if (note.sections) {
        const hitSec = note.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(q) ||
            sec.bullets.some((b) => b.toLowerCase().includes(q))
        );
        if (hitSec) return { matched: true, viaBody: true };
      }
      const appliedSparks = getAppliedSparksForNote(note.id);
      if (
        appliedSparks.some(
          (sp) => sp.title.toLowerCase().includes(q) || sp.newText.toLowerCase().includes(q)
        )
      ) {
        return { matched: true, viaBody: true };
      }
      return { matched: false, viaBody: false };
    }

    function renderTree() {
      let html = "";
      let visibleCount = 0;

      VAULT_GROUPS.forEach((group) => {
        const filtered = group.notes
          .map((note) => ({ note, info: getMatchInfo(note) }))
          .filter((x) => x.info.matched);
        if (!filtered.length) return;
        visibleCount += filtered.length;

        html += '<div class="sb-tree-group">';
        html +=
          '<div class="sb-tree-group__head"><span>' +
          esc(group.label) +
          '</span><small>' +
          esc(group.badge) +
          "</small></div>";
        html += '<ul class="sb-tree-list">';
        filtered.forEach(({ note, info }) => {
          const isCurrent = note.id === activeNoteId;
          const hasMerged = getAppliedSparksForNote(note.id).length > 0;
          const badges =
            (hasMerged ? '<span class="sb-tree-item__badge">已更新</span>' : "") +
            (info.viaBody ? '<span class="sb-tree-item__badge">正文命中</span>' : "");
          html +=
            '<li><button type="button" class="sb-tree-item" data-vault-select="' +
            esc(note.id) +
            '" aria-current="' +
            (isCurrent ? "true" : "false") +
            '"><span class="sb-tree-item__name">' +
            esc(note.title) +
            badges +
            '</span><span class="sb-tree-item__kind">' +
            esc(note.kind) +
            "</span></button></li>";
        });
        html += "</ul></div>";
      });

      if (!visibleCount) {
        html = '<p class="sb-empty">未匹配到示例笔记，清空筛选词可查看全部目录与正文。</p>';
      }
      return html;
    }

    function renderPreview() {
      const note = NOTE_MAP.get(activeNoteId) || NOTE_MAP.get("arsenal-index");
      const groupLabel = NOTE_GROUP_MAP.get(note.id) || "知识库";
      const appliedSparks = getAppliedSparksForNote(note.id);
      const effectiveUpdated = appliedSparks.length
        ? "刚刚 · 经反向撞火花确认更新"
        : note.updated;

      let bodyHtml = '<p class="sb-note__summary">' + renderRichText(note.summary) + "</p>";

      if (appliedSparks.length) {
        appliedSparks.forEach((sp) => {
          bodyHtml +=
            '<div class="sb-spark-merged" role="status">' +
              '<div class="sb-spark-merged__head">' +
                '<span class="sb-spark-merged__tag">NEW · 撞火花已合并</span>' +
                '<span class="sb-spark-merged__src">来源：' + esc(sp.sourceCard) + "</span>" +
              "</div>" +
              "<p>" + esc(sp.newText) + "</p>" +
            "</div>";
        });
      }

      if (note.callout) {
        bodyHtml += '<div class="sb-note__callout">' + esc(note.callout) + "</div>";
      }

      if (note.table && note.table.length) {
        bodyHtml +=
          '<div class="sb-index-wrap"><table class="sb-index-table"><thead><tr><th>场景 / 主题</th><th>检索关键词</th><th>按需读取单篇</th></tr></thead><tbody>';
        note.table.forEach((row) => {
          bodyHtml +=
            "<tr><td><strong>" +
            esc(row.topic) +
            "</strong></td><td>" +
            esc(row.keywords) +
            '</td><td><button type="button" class="sb-wikilink" data-vault-jump="' +
            esc(row.targetId) +
            '">[[' +
            esc(row.targetLabel) +
            "]]</button></td></tr>";
        });
        bodyHtml += "</tbody></table></div>";
      }

      if (note.sections && note.sections.length) {
        note.sections.forEach((sec) => {
          bodyHtml += '<section class="sb-note__sec"><h4>' + esc(sec.heading) + "</h4><ul>";
          sec.bullets.forEach((item) => {
            bodyHtml += "<li>" + renderRichText(item) + "</li>";
          });
          bodyHtml += "</ul></section>";
        });
      }

      if (note.links && note.links.length) {
        bodyHtml += '<div class="sb-backlinks"><span class="sb-backlinks__label">双向链接跳转：</span>';
        note.links.forEach((targetId) => {
          const target = NOTE_MAP.get(targetId);
          if (!target) return;
          const shortName = target.title.replace(/\.md$/i, "");
          bodyHtml +=
            '<button type="button" class="sb-wikilink" data-vault-jump="' +
            esc(targetId) +
            '">[[' +
            esc(shortName) +
            "]]</button>";
        });
        bodyHtml += "</div>";
      }

      const clientsHtml = (note.clients || [])
        .map((c) => '<span class="sb-chip">' + esc(c) + "</span>")
        .join("");

      return (
        '<div class="sb-note__crumb">知识库 <span>›</span> ' +
        esc(groupLabel) +
        " <span>›</span> <strong>" +
        esc(note.title) +
        "</strong></div>" +
        '<header class="sb-note__head">' +
        '<div><h3>' +
        esc(note.title.replace(/\.md$/i, "")) +
        (appliedSparks.length ? '<span class="sb-note__updated-badge">撞火花已同步</span>' : "") +
        '</h3><p class="sb-note__meta"><span>' +
        esc(note.kind) +
        "</span> · <span>" +
        esc(effectiveUpdated) +
        "</span> · <span>脱敏联动示例</span></p></div>" +
        '<div class="sb-note__clients" aria-label="可读取客户端">' +
        clientsHtml +
        "</div></header>" +
        bodyHtml
      );
    }

    function update() {
      const treeEl = container.querySelector("[data-vault-tree]");
      const previewEl = container.querySelector("[data-vault-preview]");
      if (treeEl) treeEl.innerHTML = renderTree();
      if (previewEl) previewEl.innerHTML = renderPreview();
    }

    container.innerHTML =
      '<div class="sb-pane-head">' +
      '<div><h2 class="sb-pane-title">开放 Markdown 知识库与经验武器库索引</h2>' +
      '<p class="sb-pane-desc">仿真 Obsidian 双栏视图（支持标题、索引关键词与正文要点全文检索）：点击任意目录项或 <code>[[双链]]</code> 即可跳转预览，且实时同步「每日反向撞火花」的确认修订。</p></div>' +
      '<span class="sb-pane-pill">纯 Markdown + Git</span></div>' +
      '<div class="sb-vault">' +
      '<aside class="sb-vault__side" aria-label="脱敏知识库目录树">' +
      '<label class="sb-search-label" for="sbVaultFilter">按关键词筛选目录与正文</label>' +
      '<input id="sbVaultFilter" class="sb-search-input" type="search" placeholder="如：BM25、420、排他锁、上下文…" autocomplete="off" />' +
      '<div class="sb-tree-scroll" data-vault-tree></div>' +
      "</aside>" +
      '<article class="sb-vault__doc" data-vault-preview aria-live="polite"></article>' +
      "</div>";

    const filterInput = container.querySelector("#sbVaultFilter");
    if (filterInput) {
      filterInput.addEventListener("input", (e) => {
        filterText = e.target.value.trim();
        update();
      });
    }

    container.addEventListener("click", (e) => {
      const selectBtn = e.target.closest("[data-vault-select]");
      if (selectBtn) {
        activeNoteId = selectBtn.dataset.vaultSelect;
        update();
        return;
      }
      const jumpBtn = e.target.closest("[data-vault-jump]");
      if (jumpBtn) {
        const targetId = jumpBtn.dataset.vaultJump;
        if (NOTE_MAP.has(targetId)) {
          activeNoteId = targetId;
          update();
          const previewEl = container.querySelector("[data-vault-preview]");
          if (previewEl && window.innerWidth <= 820) {
            previewEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      }
    });

    update();
    return {
      openNote(noteId) {
        if (NOTE_MAP.has(noteId)) {
          activeNoteId = noteId;
          filterText = "";
          if (filterInput) filterInput.value = "";
          update();
        }
      },
      refresh() {
        update();
      }
    };
  }

  /* ========================
   * 渲染：每日反向撞火花视图
   * ======================== */
  function createSparkView(container, decisions, onJumpToNote, onDecisionChange) {
    function render() {
      let pending = 0;
      let applied = 0;
      let deferred = 0;
      SPARK_ITEMS.forEach((item) => {
        const st = decisions[item.id];
        if (st === "applied") applied += 1;
        else if (st === "deferred") deferred += 1;
        else pending += 1;
      });

      const cardsHtml = SPARK_ITEMS.map((item) => {
        const st = decisions[item.id];
        const statusText =
          st === "applied"
            ? "已确认更新（已同步至知识库）"
            : st === "deferred"
              ? "已标记暂不修改"
              : "待人工拍板";
        const statusClass =
          st === "applied"
            ? "sb-spark-status--applied"
            : st === "deferred"
              ? "sb-spark-status--deferred"
              : "sb-spark-status--pending";

        const feedbackHtml =
          st === "applied"
            ? '<div class="sb-spark-result sb-spark-result--applied"><strong>已同步写入知识库视图：</strong>' +
              esc(item.commitNote) +
              ' <button type="button" class="sb-wikilink" data-spark-open-note="' +
              esc(item.targetNoteId) +
              '">立即查看修订结果 →</button></div>'
            : st === "deferred"
              ? '<div class="sb-spark-result sb-spark-result--deferred"><strong>保持原状：</strong>' +
                esc(item.deferNote) +
                "</div>"
              : "";

        return (
          '<article class="sb-spark-card" data-spark-state="' +
          esc(st) +
          '">' +
          '<header class="sb-spark-card__head">' +
          '<div class="sb-spark-card__tags">' +
          '<span class="sb-spark-tag sb-spark-tag--' +
          esc(item.kindTone) +
          '">' +
          esc(item.kind) +
          '</span><span class="sb-spark-time">' +
          esc(item.time) +
          "</span></div>" +
          '<span class="sb-spark-status ' +
          statusClass +
          '">' +
          esc(statusText) +
          "</span></header>" +
          '<h3 class="sb-spark-card__title">' +
          esc(item.title) +
          "</h3>" +
          '<p class="sb-spark-card__meta"><span>新资料来源：' +
          esc(item.sourceCard) +
          '</span><span>关联笔记：<button type="button" class="sb-wikilink" data-spark-open-note="' +
          esc(item.targetNoteId) +
          '">[[' +
          esc(item.targetNoteTitle.replace(/\.md$/i, "")) +
          "]]</button></span></p>" +
          '<p class="sb-spark-card__reason">' +
          esc(item.reason) +
          "</p>" +
          '<div class="sb-diff">' +
          '<div class="sb-diff__col sb-diff__col--old"><span>' +
          esc(item.oldLabel) +
          "</span><p>" +
          esc(item.oldText) +
          "</p></div>" +
          '<div class="sb-diff__col sb-diff__col--new"><span>' +
          esc(item.newLabel) +
          "</span><p>" +
          esc(item.newText) +
          "</p></div></div>" +
          '<div class="sb-spark-actions">' +
          '<button type="button" class="sb-act-btn sb-act-btn--primary" data-spark-choice="applied" data-spark-id="' +
          esc(item.id) +
          '" aria-pressed="' +
          (st === "applied" ? "true" : "false") +
          '">确认更新笔记</button>' +
          '<button type="button" class="sb-act-btn" data-spark-choice="deferred" data-spark-id="' +
          esc(item.id) +
          '" aria-pressed="' +
          (st === "deferred" ? "true" : "false") +
          '">暂不修改</button>' +
          (st !== "pending"
            ? '<button type="button" class="sb-act-btn sb-act-btn--ghost" data-spark-choice="pending" data-spark-id="' +
              esc(item.id) +
              '">重置</button>'
            : "") +
          "</div>" +
          feedbackHtml +
          "</article>"
        );
      }).join("");

      container.innerHTML =
        '<div class="sb-pane-head">' +
        '<div><h2 class="sb-pane-title">每日 21:30 反向撞火花（新旧知识比对）</h2>' +
        '<p class="sb-pane-desc">系统自动用 BM25 检索当天新收资料与已有笔记，专门挑出「冲突证据」与「补充方法」；点击「确认更新笔记」后将实时同步至「知识库与索引视图」，重置即回滚。</p></div>' +
        '<div class="sb-spark-summary" aria-live="polite">' +
        "<span>待决策 <b>" +
        pending +
        "</b></span>" +
        "<span>已更新 <b>" +
        applied +
        "</b></span>" +
        "<span>暂不修改 <b>" +
        deferred +
        "</b></span></div></div>" +
        '<div class="sb-spark-list">' +
        cardsHtml +
        "</div>" +
        '<p class="sb-spark-foot">纯前端脱敏状态演示，刷新或离开页面即自动重置，不会写入任何本地或远端知识库。</p>';
    }

    container.addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-spark-choice]");
      if (actBtn) {
        const id = actBtn.dataset.sparkId;
        const choice = actBtn.dataset.sparkChoice;
        if (Object.prototype.hasOwnProperty.call(decisions, id)) {
          decisions[id] = choice;
          render();
          if (typeof onDecisionChange === "function") {
            onDecisionChange();
          }
        }
        return;
      }
      const openBtn = e.target.closest("[data-spark-open-note]");
      if (openBtn && typeof onJumpToNote === "function") {
        onJumpToNote(openBtn.dataset.sparkOpenNote);
      }
    });

    render();
  }

  /* ========================
   * 工作台主入口
   * ======================== */
  function initSecondBrainWorkbench() {
    const root = document.getElementById("secondBrainWorkbench");
    if (!root) return;

    const demoHost = root.querySelector("[data-second-brain-demo]");
    if (demoHost && window.SecondBrainDemo && typeof window.SecondBrainDemo.mount === "function") {
      window.SecondBrainDemo.mount(demoHost);
    }

    const tabs = Array.from(root.querySelectorAll("[data-wb-tab]"));
    const panels = Array.from(root.querySelectorAll("[data-wb-panel]"));

    function selectTab(tabKey) {
      tabs.forEach((btn) => {
        const active = btn.dataset.wbTab === tabKey;
        btn.setAttribute("aria-selected", String(active));
        btn.setAttribute("tabindex", active ? "0" : "-1");
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.wbPanel !== tabKey;
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTab(btn.dataset.wbTab);
      });
    });

    /* 提升为工作台共享状态：Tab 3 确认/重置实时联动 Tab 2 */
    const sparkDecisions = {};
    SPARK_ITEMS.forEach((item) => {
      sparkDecisions[item.id] = "pending";
    });

    const vaultHost = root.querySelector("[data-sb-vault]");
    const vaultApi = vaultHost ? createVaultView(vaultHost, sparkDecisions) : null;

    const sparkHost = root.querySelector("[data-sb-spark]");
    if (sparkHost) {
      createSparkView(
        sparkHost,
        sparkDecisions,
        (noteId) => {
          if (vaultApi) {
            vaultApi.openNote(noteId);
          }
          selectTab("vault");
        },
        () => {
          if (vaultApi) {
            vaultApi.refresh();
          }
        }
      );
    }

    selectTab("feishu");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSecondBrainWorkbench);
  } else {
    initSecondBrainWorkbench();
  }
})();

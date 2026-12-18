// 飞书收件、每日早报、撞火花和笔记搜索共用本地示例，不连接个人账号。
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
      badge: "按主题归拢",
      notes: [
        {
          id: "topic-index",
          title: "主题索引.md",
          kind: "索引页",
          updated: "周日 21:05 · 自动刷新",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "每次查资料先扫这张目录里的关键词，再点进对应笔记。哪怕换个 AI 助手来干活，照着目录也能一秒找到地方。",
          callout: "晚上自动比对时会刻意跳过这张目录，只拿正文笔记去碰，避免目录把正文挤掉。",
          table: [
            { topic: "视频检索与出处核对", keywords: "上下文窗口、时间戳、字幕切片、防断章取义", targetId: "video-retrieval", targetLabel: "视频检索与上下文核查" },
            { topic: "纯文本存档与版本记录", keywords: "Markdown、Git 自动提交、换助手接着用", targetId: "open-markdown", targetLabel: "本地 Markdown 笔记规范" }
          ],
          links: ["video-retrieval", "open-markdown", "arsenal-index"]
        },
        {
          id: "video-retrieval",
          title: "视频检索与上下文核查.md",
          kind: "主题笔记",
          updated: "本周整理",
          clients: ["Claude Code", "Antigravity"],
          summary: "搜视频里的原话时，结果卡片到底该露多少字，才不至于把前提看丢？",
          sections: [
            {
              heading: "最初的做法",
              bullets: [
                "为了版面紧凑，搜索结果只截最贴近关键词的那两三句回答。",
                "卡片底部只附一行视频标题。"
              ]
            },
            {
              heading: "出处与关联",
              bullets: [
                "来源 01：飞书早报精选《长视频字幕检索的上下文窗口设计》（已入库）。",
                "延伸阅读：参见 [[本地 Markdown 笔记规范]]，以及 [[武器索引]] 里的索引页误召回排查法。"
              ]
            }
          ],
          links: ["topic-index", "open-markdown", "arsenal-index"]
        },
        {
          id: "open-markdown",
          title: "本地 Markdown 笔记规范.md",
          kind: "主题笔记",
          updated: "本月复核 · 稳定版",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "不把笔记锁死在任何一家 AI 平台里：收件箱只留原件、主题页附出处、踩坑经验经我确认才收录。",
          sections: [
            {
              heading: "三层目录各管各的",
              bullets: [
                "收件箱：存飞书转来的原件、早报精选卡和视频字幕摘要，只增不改，随时能回查原话。",
                "主题知识库：每周按来源去重归拢，写清结论、适用条件和原文出处。",
                "经验武器库：只收真在项目里验证过的排障和工程做法，换哪个助手来都能直接翻。"
              ]
            },
            {
              heading: "版本与权限边界",
              bullets: [
                "每晚 23:30 自动检查本地改动并做一次 Git 提交，改坏了随时能回滚。",
                "平时随口闲聊不会自动写进长期笔记；群聊机器人也在规则层被拦在外面，不能碰私人经验。"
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
      badge: "先查目录再看单篇",
      notes: [
        {
          id: "arsenal-index",
          title: "武器索引.md",
          kind: "索引页",
          updated: "经本人确认 · 3 篇示例",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "这是我攒下来的排障目录。再遇到眼熟的毛病，先在这儿对症状，再点进对应笔记照着查。",
          callout: "只有我自己点过头的做法才会放进来。点最右边的笔记名，直接看排查步骤。",
          table: [
            { topic: "手机上画布光束不见了", keywords: "窄屏、390px、Canvas 宽度判断、光束消失", targetId: "weapon-canvas", targetLabel: "移动端画布光束渲染排查" },
            { topic: "搜什么都排第一的目录页", keywords: "BM25、关键词密度、候选挤占、排除清单", targetId: "weapon-bm25", targetLabel: "BM25 索引页误召回排除法" },
            { topic: "飞书收件重启报错", keywords: "Windows 计划任务、日志排他锁、旧进程没退出", targetId: "weapon-lock", targetLabel: "飞书桥接日志排他锁排障" }
          ],
          links: ["weapon-canvas", "weapon-bm25", "weapon-lock", "topic-index"]
        },
        {
          id: "weapon-canvas",
          title: "移动端画布光束渲染排查.md",
          kind: "经验武器",
          updated: "已验证 · 复用 2 次",
          clients: ["Claude Code", "Codex", "Antigravity"],
          summary: "记录一次前端页面在电脑上台灯亮得好好的、切到手机窄屏光束却凭空消失的排查经过和回归清单。",
          sections: [
            {
              heading: "现象与根因",
              bullets: [
                "电脑端光束正常，一缩到 390px 手机视口，画布里的光束就彻底不画了。",
                "翻到绘制入口才发现，代码里写死了一道宽度门槛（仅宽度 > 420px 才绘制），窄屏直接跳过了。"
              ]
            },
            {
              heading: "怎么修、怎么验",
              bullets: [
                "拿掉硬截断，改成按容器实际宽度自适应缩放绘制参数。",
                "在 360px / 390px / 430px 三档手机宽度下挨个测点击热区和横向溢出，确认没裁切再提交。"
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
          summary: "解决每晚「撞火花」脚本老把目录汇总页排在第一、把真正写着做法的单篇笔记挤下去的问题。",
          sections: [
            {
              heading: "为什么会这样",
              bullets: [
                "目录页天生把全库高频关键词攒在了一起，按词频算分（BM25）时太容易抢到最高分。",
                "结果真正写着排障细节和前提条件的单篇笔记，反倒被挤出了候选列表。"
              ]
            },
            {
              heading: "怎么修、怎么防",
              bullets: [
                "加载候选文档时明确跳过目录页和模板页，只让正文笔记和单篇武器参与比对。",
                "补上单元测试锁住排除规则，再在每周体检里给目录页加上行数上限提醒。"
              ]
            }
          ],
          links: ["arsenal-index", "topic-index"]
        },
        {
          id: "weapon-lock",
          title: "飞书桥接日志排他锁排障.md",
          kind: "经验武器",
          updated: "已验证 · 有新补充待看",
          clients: ["Codex", "Antigravity"],
          summary: "Windows 计划任务重启飞书私聊收件程序时，旧进程还死死拽着日志文件不放，导致新进程一启动就报错的排查笔记。",
          sections: [
            {
              heading: "先查这两处",
              bullets: [
                "上游命令行工具升级后，启动配置是不是还指着已经失效的旧入口。",
                "翻一眼日志最后更新时间是不是停住了，顺手查查有没有旧进程还占着同一个日志句柄。"
              ]
            },
            {
              heading: "怎么恢复",
              bullets: [
                "先停掉残留进程把文件锁放开，再跑一遍健康检查，最后给机器人发条测试私聊看能不能秒回。",
                "更顺手的重启前检查，已经放到「撞火花」里等你确认补充。"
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
      badge: "保留原件",
      notes: [
        {
          id: "inbox-card-01",
          title: "早报精选 · 上下文窗口与引文锚点.md",
          kind: "收件资料卡",
          updated: "今日 08:42 · 手动点选入库",
          clients: ["飞书机器人"],
          summary: "今天 08:30 早报推来后，我在飞书卡片上点了一下「入库」自动存下的只读资料卡，等着 21:30 撞火花和周日归拢。",
          sections: [
            {
              heading: "卡片摘录",
              bullets: [
                "来源：技术博客早报精选 Top 3（已去重）。",
                "核心发现：口播视频里，命中句往前 15 秒往往藏着提问的限定条件；检索结果最好带上前后文，并附时间锚点。"
              ]
            },
            {
              heading: "接下来流去哪儿",
              bullets: [
                "21:30 撞火花脚本会拿它去碰 [[视频检索与上下文核查]]，把说法冲突或可补充的地方做成比对卡。",
                "这张资料卡本身只读留底，以后主题笔记的每条结论都能顺藤摸瓜回到这里。"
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
      kind: "说法冲突",
      kindTone: "conflict",
      time: "今晚 21:30 · 示例",
      title: "只截一句回答，会漏掉什么前提？",
      sourceCard: "视频精选 · 字幕片段",
      targetNoteId: "video-retrieval",
      targetNoteTitle: "视频检索与上下文核查.md",
      reason: "原视频里，提问的人一开头就限定了报考地区。要是结果卡片只摘那一句回答，很容易让人误以为这条建议放哪儿都通用。",
      oldLabel: "旧笔记怎么写",
      oldText: "为了版面紧凑，搜索结果只截最贴近关键词的那两三句回答。",
      newLabel: "建议改成",
      newText: "保留提问背景并支持展开前后文；卡片上标明发布年份和原片时间点，方便一键跳回去核对。",
      commitNote: "已把提问背景与原片出处要求写进笔记。",
      deferNote: "原资料先留在收件箱里，什么时候想改都来得及。"
    },
    {
      id: "spark-supplement",
      kind: "方法补充",
      kindTone: "supplement",
      time: "今晚 21:30 · 示例",
      title: "飞书突然失联，重启前先多查哪一步？",
      sourceCard: "飞书私聊 · 重启记录",
      targetNoteId: "weapon-lock",
      targetNoteTitle: "飞书桥接日志排他锁排障.md",
      reason: "旧进程还没退干净，日志文件就被它一直锁着，新进程硬起也写不进去。先确认旧进程退场，能少绕一圈弯路。",
      oldLabel: "旧笔记怎么写",
      oldText: "启动报错后，再手动排查旧进程、关掉重来。",
      newLabel: "建议补充",
      newText: "重启前先停旧进程、确认日志文件已经解锁再拉起；最后顺手发一条私聊，验一下回执通不通。",
      commitNote: "已把重启前释放文件锁和私聊验活补进排障清单。",
      deferNote: "先维持原来的排障步骤，这条建议留着备用。"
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
        html = '<p class="sb-empty">没翻到匹配的示例笔记，清空搜索词就能回到全部目录。</p>';
      }
      return html;
    }

    function renderPreview() {
      const note = NOTE_MAP.get(activeNoteId) || NOTE_MAP.get("arsenal-index");
      const groupLabel = NOTE_GROUP_MAP.get(note.id) || "知识库";
      const appliedSparks = getAppliedSparksForNote(note.id);
      const effectiveUpdated = appliedSparks.length
        ? "刚刚确认更新"
        : note.updated;

      let bodyHtml = '<p class="sb-note__summary">' + renderRichText(note.summary) + "</p>";

      if (appliedSparks.length) {
        appliedSparks.forEach((sp) => {
          bodyHtml +=
            '<div class="sb-spark-merged" role="status">' +
              '<div class="sb-spark-merged__head">' +
                '<span class="sb-spark-merged__tag">刚合并进笔记</span>' +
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
          '<div class="sb-index-wrap"><table class="sb-index-table"><thead><tr><th>场景 / 主题</th><th>检索关键词</th><th>打开笔记</th></tr></thead><tbody>';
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
        bodyHtml += '<div class="sb-backlinks"><span class="sb-backlinks__label">相关笔记：</span>';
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
        "</span> · <span>示例笔记</span></p></div>" +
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
      '<div><h2 class="sb-pane-title">翻一翻示例知识库</h2>' +
      '<p class="sb-pane-desc">试着搜「420」，把手机上台灯不亮的原因一把找出来；点笔记名看正文，刚在「撞火花」确认的修改也能立刻搜到。</p></div>' +
      '<span class="sb-pane-pill">示例库</span></div>' +
      '<div class="sb-vault">' +
      '<aside class="sb-vault__side" aria-label="脱敏知识库目录树">' +
      '<label class="sb-search-label" for="sbVaultFilter">搜标题或正文关键词</label>' +
      '<input id="sbVaultFilter" class="sb-search-input" type="search" placeholder="试试：420、BM25、排他锁、上下文…" autocomplete="off" />' +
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
        if (window.innerWidth <= 820) container.querySelector("[data-vault-preview]").scrollIntoView();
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
            previewEl.scrollIntoView();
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
            ? "已更新"
            : st === "deferred"
              ? "暂不修改"
              : "等你拍板";
        const statusClass =
          st === "applied"
            ? "sb-spark-status--applied"
            : st === "deferred"
              ? "sb-spark-status--deferred"
              : "sb-spark-status--pending";

        const feedbackHtml =
          st === "applied"
            ? '<div class="sb-spark-result sb-spark-result--applied"><strong>示例笔记已更新：</strong>' +
              esc(item.commitNote) +
              ' <button type="button" class="sb-wikilink" data-spark-open-note="' +
              esc(item.targetNoteId) +
              '">去笔记里看变化 →</button></div>'
            : st === "deferred"
              ? '<div class="sb-spark-result sb-spark-result--deferred"><strong>先不动旧笔记：</strong>' +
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
              '">撤回重置</button>'
            : "") +
          "</div>" +
          feedbackHtml +
          "</article>"
        );
      }).join("");

      container.innerHTML =
        '<div class="sb-pane-head">' +
        '<div><h2 class="sb-pane-title">撞火花 · 哪些旧笔记该更新了？</h2>' +
        '<p class="sb-pane-desc">把今天新收的资料和旧笔记并排摆开。点「确认更新笔记」，再切去「搜笔记」就能看见改动落进去了；点撤回随时还原。</p></div>' +
        '<div class="sb-spark-summary" aria-live="polite">' +
        "<span>待拍板 <b>" +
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
        '<p class="sb-spark-foot">纯浏览器本地状态演示，刷新页面即恢复原样，不会改动任何真实笔记。</p>';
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
      // 移动已绑定的节点，保留共享演示的选择和对话状态。
      root.querySelector("#panel-daily").append(demoHost.querySelector(".brain-try"));
      document.querySelector("[data-schedule]").append(demoHost.querySelector(".brain-map"));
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

    function showStep(key) {
      selectTab(key);
      root.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
      root.closest(".sc-window").scrollIntoView();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("keydown", (event) => {
        const keys = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        showStep(tabs[(index + keys[event.key] + tabs.length) % tabs.length].dataset.wbTab);
      });
    });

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
      showStep("feishu");
    });
    document.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => showStep(button.dataset.step));
    });

    /* 确认与重置共用同一份示例笔记状态。 */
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
          vaultHost.querySelector("[data-vault-preview]").scrollIntoView();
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

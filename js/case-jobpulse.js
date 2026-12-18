(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const stages = ["收藏", "已投递", "面试中", "结果"];
  const colors = ["#1765c4", "#ac560d", "#7452b3", "#127665"];
  const dimensions = [["技能", 40], ["方向", 25], ["城市", 15], ["学历与阶段", 10], ["来源可信度", 10]];
  // Fictional fixtures. The five maxima follow the desktop app.
  const jobs = [
    ["AI Agent 产品实习生", "澄空智能", "北京", "300–400 元/天", ["Agent", "原型设计", "SQL"], [37,25,15,10,9],
      "日常主要是复盘客服 Agent 的答非所问案例，拆解失败原因，设计多轮追问和兜底策略。",
      "用 SQL 拆过一批客服对话里的失败样本，也画过多轮追问和转人工的交互原型"],
    ["大模型应用研发实习生", "松果计算", "上海", "350–450 元/天", ["AI", "Python", "RAG"], [36,24,15,10,8],
      "负责文档问答系统的检索链路搭建，对比不同分段与召回策略，并把效果量化出来。",
      "用 Python 搭过本地文档问答工具，做过多种文本切分和 BM25/向量召回的对比实验"],
    ["搜索产品实习生", "蒲公英科技", "杭州", "220–300 元/天", ["用户访谈", "SQL", "A/B 测试"], [35,25,12,10,9],
      "分析站内搜索无结果的高频查询，跟进联想词和纠错功能上线后的点击变化。",
      "做过搜索体验访谈，也用 SQL 拉过无结果查询日志来定位词库缺口"],
    ["AI 评测实习生", "青湾实验室", "深圳", "250–350 元/天", ["Python", "模型评测", "数据分析"], [34,23,12,10,10],
      "维护问答评测集，按事实错误、幻觉和拒答类型做归因标注，输出版本对比报告。",
      "整理过问答评测集，还写过自动汇总错误类型和生成对比表的 Python 脚本"],
    ["Agent 平台研发实习生", "星舟网络", "北京", "320–420 元/天", ["AI", "FastAPI", "Python"], [31,23,15,10,9],
      "开发并维护工具调用接口，跟踪长任务超时、报错后的自动重试与日志回放。",
      "用 FastAPI 写过工具调用服务，专门处理过失败重试、超时保护和调用日志落盘"],
    ["AI 产品经理（校招）", "橙屿科技", "上海", "18–24K/月", ["需求分析", "原型设计"], [33,25,15,4,9],
      "跟进 AI 写作助手的核心用户反馈，梳理高频卡点并验证新版编辑器的改稿流程。",
      "收集并归类过写作工具的真实吐槽，围绕卡点画过一版改稿对比的编辑器原型"],
    ["数据产品实习生", "云帆数据", "深圳", "200–280 元/天", ["SQL", "指标设计"], [31,24,12,10,8],
      "理顺核心业务指标口径，减少各团队对数扯皮，搭建可自动刷新的周报看板。",
      "用 SQL 核对过留存与转化指标口径，也从零搭过团队每周复盘用的数据看板"],
    ["前端研发实习生", "禾木软件", "杭州", "260–330 元/天", ["React", "TypeScript"], [32,19,12,10,9],
      "维护内部运营后台的通用组件，重点优化复杂表单在窄屏和手机上的填写体验。",
      "用 React 和 TypeScript 写过后台表单页，专门改过移动端窄屏下的折行和键盘遮挡"],
    ["AI 助手客户端开发实习生", "北辰互动", "北京", "280–350 元/天", ["Python", "桌面开发"], [29,18,15,10,8],
      "参与桌面端语音输入功能开发，拆分录音、识别到上屏各环节耗时并压低延迟。",
      "独立写过 Windows 桌面端语音输入工具，用耗时打点定位并压低过跨窗口识别延迟"],
    ["后端开发工程师（校招）", "远山云", "上海", "20–26K/月", ["Go", "Redis"], [25,18,15,4,9],
      "维护高并发消息推送服务，排查慢查询，持续观察 Redis 缓存命中率与内存水位。",
      "给消息服务加过缓存层，习惯结合慢日志和命中率曲线来定位接口瓶颈"]
  ].map(([title, company, city, pay, skills, parts, task, experience], id) => ({
    id, title, company, city, pay, skills, parts, task, experience,
    score: parts.reduce((sum, part) => sum + part, 0),
    intern: title.includes("实习"),
    keywords: [title, company, city, ...skills].join(" ").toLowerCase()
  }));
  const board = new Map([[4, 0], [2, 1], [6, 2], [7, 3]]);
  const drafts = new Map();
  const search = $("input");
  const city = $("#city");
  const chips = [...document.querySelectorAll(".filters [aria-pressed]")];
  const dialog = $("dialog");
  const message = $("textarea");
  let current;

  function activate(tab) {
    for (const button of document.querySelectorAll("[data-tab]")) {
      const active = button.dataset.tab === tab;
      button.setAttribute("aria-pressed", active);
      $("#" + button.dataset.tab).hidden = !active;
    }
    $(".intro").hidden = tab === "board";
  }

  function explain(show) {
    $("#app").hidden = show;
    $("article").hidden = !show;
    $("#demo").setAttribute("aria-pressed", !show);
    $("#about").setAttribute("aria-pressed", show);
    window.scrollTo(0, 0);
  }

  function tags(job) {
    const stage = board.has(job.id) ? '<span class="stage">' + stages[board.get(job.id)] + '</span>' : "";
    return `<span class="pay">${job.pay}</span>${job.skills.map(skill => `<span>${skill}</span>`).join("")}${stage}`;
  }

  function card(job) {
    return `<button class="job" data-job="${job.id}">
      <span class="row">
        <span class="logo" style="--tone:${colors[job.id % 4]}">${job.company[0]}</span>
        <span class="info"><strong>${job.title}</strong><small>${job.company} · ${job.city}</small></span>
        <span class="score">${job.score}<small>匹配分</small></span>
      </span>
      <span class="tags">${tags(job)}</span>
    </button>`;
  }

  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    const selected = chips.filter(button => button.getAttribute("aria-pressed") === "true");
    const results = jobs.filter(job =>
      (!city.value || city.value === job.city) &&
      words.every(word => job.keywords.includes(word)) &&
      selected.every(chip => chip === chips[0] ? job.intern : job.keywords.includes(chip.textContent.toLowerCase()))
    );
    $("#count").textContent = results.length + " 个岗位 · 按匹配分排序";
    $("#results").innerHTML = results.map(card).join("") || "<p>当前条件没筛到岗位，点一下「重置」就能看全部示例。</p>";
  }

  function reset() {
    search.value = city.value = "";
    chips.forEach(button => button.setAttribute("aria-pressed", false));
    filter();
  }

  function refresh() {
    filter();
    $("#total").textContent = jobs.length;
    $("#tracked").textContent = board.size;
    const metrics = [
      ["全部示例岗", jobs.length], ["其中实习岗", jobs.filter(job => job.intern).length],
      ["已在看板", board.size], ["正在面试", [...board.values()].filter(stage => stage === 2).length]
    ];
    $(".metrics").innerHTML = metrics.map(([name, count], i) =>
      `<button class="metric" data-metric="${i}">${name} ↗<b>${count}</b></button>`).join("");
    $("#top").innerHTML = jobs.slice(0, 2).map(card).join("");
    $("#columns").innerHTML = stages.map((label, index) => {
      const list = jobs.filter(job => board.get(job.id) === index);
      return `<div class="column" style="--tone:${colors[index]}">
        <h3>${label} · ${list.length}</h3>
        ${list.map(job => `<div class="card">
          <button data-job="${job.id}">${job.title}</button>
          <p>${job.company} · ${job.city}</p>
          <select aria-label="${job.title}的投递状态" data-id="${job.id}">
            ${stages.map((name, i) => `<option ${i === index ? "selected" : ""}>${name}</option>`).join("")}
          </select>
        </div>`).join("") || "<p>这一列暂时空着</p>"}
      </div>`;
    }).join("");
  }

  function explainScore(job) {
    if (!job.intern) {
      return `匹配拆解：经历里我${job.experience}，核心方向能对上；但这是校招正职，和目前找实习的阶段不符，所以「学历与阶段」只拿到 ${job.parts[3]}/10 分。`;
    }
    if (job.parts[2] < 15) {
      return `匹配拆解：经历里我${job.experience}，技能和方向贴得紧；只是示例简历首选北京或上海，工作地点在${job.city}，所以「城市」扣了 ${15 - job.parts[2]} 分。`;
    }
    return `匹配拆解：经历里我${job.experience}，正好贴合岗位日常；再加上地点在首选城市${job.city}、且为官方实习岗，五项分都很稳。`;
  }

  function open(job) {
    current = job;
    $("#detail").innerHTML = `<h2 id="title">${job.title}</h2>
      <p>${job.company} · ${job.city}</p>
      <div class="tags">${tags(job)}</div><p>${job.task}</p>
      <section><div class="row"><h3>五维匹配 · 示例简历</h3><b>${job.score} / 100</b></div>
        ${dimensions.map(([name, max], i) => `<div class="dimension">${name}
          <progress aria-label="${name}" value="${job.parts[i]}" max="${max}"></progress>
          <b>${job.parts[i]}/${max}</b></div>`).join("")}
        <p>${explainScore(job)}</p>
      </section>`;
    $("#save").textContent = board.has(job.id) ? "去投递看板改状态 →" : "加入投递看板";
    $("#draft").hidden = !drafts.has(job.id);
    message.value = drafts.get(job.id) || "";
    $("#notice").textContent = "";
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  $("#generate").onclick = () => {
    const gap = /^[A-Za-z]/.test(current.title) ? " " : "";
    message.value = current.intern
      ? `您好，看到贵司在招${gap}${current.title}，我是计算数学研二在读，平时一直在做 AI 应用和工具开发，想申请这个实习。对照岗位日常，我之前${current.experience}，上手会比较快。近期可到岗、能稳定实习 3 个月以上，简历和可在线试玩的项目样例都备好了，方便发您看看吗？`
      : `您好，看到贵司在招${gap}${current.title}，我是计算数学研二在读，想请教这个岗位是否接收提前实习或转正考察。对照岗位日常，我之前${current.experience}，上手落地会比较快。如团队近期有合适切入点，我可以发简历和在线项目样例供您参考，感谢！`;
    drafts.set(current.id, message.value);
    $("#draft").hidden = false;
    $("#notice").textContent = "已在本地起草，可直接改词";
    $("#save").scrollIntoView({ block: "nearest" });
  };
  message.oninput = () => {
    drafts.set(current.id, message.value);
    $("#notice").textContent = "";
  };
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      $("#notice").textContent = "已复制到剪贴板";
    } catch {
      message.select();
      $("#notice").textContent = "已全选，按 Ctrl+C 复制即可";
    }
  };
  $("#close").onclick = () => dialog.close();
  $("#save").onclick = () => {
    dialog.close();
    if (!board.has(current.id)) board.set(current.id, 0);
    refresh();
    activate("board");
    window.scrollTo(0, 0);
    $('#columns select[data-id="' + current.id + '"]').focus();
  };
  $("#columns").onchange = ({ target }) => {
    const id = Number(target.dataset.id);
    board.set(id, target.selectedIndex);
    refresh();
    $('#columns select[data-id="' + id + '"]').focus();
  };

  $("main").onclick = event => {
    const button = event.target.closest("[data-job]");
    if (button) open(jobs[button.dataset.job]);
    const metric = event.target.closest("[data-metric]");
    if (!metric) return;
    const index = Number(metric.dataset.metric);
    if (index < 2) {
      reset();
      if (index === 1) chips[0].click();
      activate("jobs");
    } else activate("board");
  };
  $("#demo").onclick = () => explain(false);
  $("#about").onclick = () => explain(true);
  $("#try").onclick = () => {
    explain(false);
    activate("jobs");
    reset();
    chips[0].click();
  };
  document.querySelectorAll("[data-tab]").forEach(button => {
    button.onclick = () => activate(button.dataset.tab);
  });
  chips.forEach(button => {
    button.onclick = () => {
      button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
      filter();
    };
  });
  for (const name of new Set(jobs.map(job => job.city))) city.add(new Option(name, name));
  city.onchange = filter;
  search.oninput = () => {
    activate("jobs");
    filter();
  };
  $("#reset").onclick = reset;
  refresh();
})();

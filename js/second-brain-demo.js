(() => {
  const examples = [
    [
      ["我发一张截图", "在飞书里，我把一张讲座通知转发给机器人，不用先起文件名、分文件夹。", "通知原文　6 月 12 日 18:00 前报名，讲座地点另行通知。"],
      ["AI 存好原件", "机器人把原图存到我的电脑，另写一张资料卡，记下来源、摘要和原图位置。处理完，飞书里会回我存在哪儿、提取到了什么。", "资料卡　讲座报名通知 · 附原始截图"],
      ["有截止时间，就加待办", "通知里写了报名截止时间，AI 就把这件事列进待办。地点还没公布，资料卡里保留“另行通知”。", "待办　6 月 12 日 18:00 前报名 → 来源：讲座报名通知"],
      ["回头从待办找原图", "过几天我忘了讲座在哪儿，点待办的来源，打开资料卡，再看原图。原来这张通知只写了报名时间，我还得找后续通知。", "我只发了一次截图。之后看时间查待办，核对细节看原件。"]
    ],
    [
      ["我和 AI 解决一个问题", "比如这个网站，电脑上台灯能亮，手机上却没有光束。检查代码后发现，原来只有屏幕宽度超过 420 像素才绘制光束。", "修复后，用几种手机宽度逐项检查灯光和点击。"],
      ["我决定要不要记住", "如果觉得以后还会用到，我就告诉助手，哪些做法值得保存。普通聊天不会自动变成长期规则。", "我说　把这次排查手机灯光的方法记进武器库。"],
      ["AI 写方法，补索引", "我把存放可复用方法的文件夹叫“武器库”。AI 把现象、原因、检查步骤和验证方法写成一篇笔记，再往索引里加一行关键词和链接。", "索引　手机、画布、光束消失 → 检查绘制条件"],
      ["下次换个助手也能用", "假如下次另一页动画在手机上消失，接入这个目录的助手先查索引，再读命中的笔记。它会检查新页面有没有类似限制，再决定怎么改。", "这次可以直接从检查屏幕宽度条件开始，不用翻旧对话。"]
    ]
  ];
  function flowMap() {
    const step = (when, title, text) =>
      '<details><summary><span>'+when+'</span>'+title+'</summary><p>'+text+'</p></details>';
    return '<section class="brain-map" aria-label="第二大脑自动化流程图"><h3>一条资料怎么变成下一次的经验</h3><small>点开任意节点看操作。时间为北京时间，展示流程设计，不代表实时运行状态。</small>'+
      '<div class="bm-input">'+
      step("08:30 · 自动", "AI 早报", "系统汇总当天资讯，精选 10 条，前 3 条标星置顶。打开飞书早报，点标题读原文。")+
      step("09:00 · 自动", "视频精选", "检查订阅更新、去重，优先读字幕。没字幕时按标题和简介生成观看卡并注明限制。每天最多汇总 5 条。")+
      '</div><div class="bm-arrow">↓　飞书卡片</div>'+
      '<div class="bm-own">'+step("我来选", "入库、待看或跳过", "早报可直接点「Top 3 入库」，视频可点「按推荐处理」。也可以回复「入库 1 3 / 待看 2 / 跳过 4」。入库进待整理清单，待看留到以后，跳过只影响这次。")+'</div>'+
      '<div class="bm-arrow">入库 → 待整理清单</div>'+
      '<div class="bm-side">'+step("＋ 独立入口 · 我主动发", "飞书私聊 → 回复或归档", "只需答复时，助手在原会话回复。需要保存时，发来截图或文件并说明用途，等它回传归档位置和摘要。明确的截止时间会生成带来源的待办。每 10 分钟扫描一次，默认提前 30 分钟提醒。")+'</div>'+
      '<div class="bm-arrow">↓　按来源分别整理</div><div class="bm-input">'+
      step("每天 21:30 · 收件箱", "新旧知识对照", "把当天飞书和视频素材与已有笔记、经验比对。发现补充、冲突或能解决当前问题的证据时，发来修改建议。我可以点「确认修改」或「不修改」。")+
      step("周日 21:00 · 飞书与清单", "知识沉淀与周报", "检查飞书素材和待入库清单，按来源去重。把新结论补进对应主题页，标注出处，更新索引。周报列出更新、待办和体检结果。")+
      '</div><div class="bm-arrow">↓　主题笔记与索引</div>'+
      step("下次做项目", "查知识 → 看原文 → 做决定", "例如问助手「以前收藏过哪些视频检索方法？」让它先查主题索引，再读相关笔记和出处，说明哪些做法适合当前项目。")+
      '<div class="bm-arrow">↓　实际验证后</div><div class="bm-own">'+
      step("我确认后保存", "记下有效方法 ↺ 下次复用", "说「把这次验证过的方法记进武器库」。助手记录适用条件、操作和验证方法，更新经验索引。换成接入同一目录的助手也能查。")+
      '</div><footer>日常维护 · 每晚 23:30 自动检查并提交本地笔记变更，保留版本记录。</footer></section>';
  }
  const daily = [
    ["自动筛选", "每天，先看与我有关的内容", "打开飞书早报，我先扫一眼标星的 3 条，再从整份精选里挑值得保留的文章。下面只演示其中一条。"],
    ["我来选", "这条值得留下吗？", "假设我正在做原话库，今天收到下面这条推荐。试着替我选一次，看看后续会发生什么。"],
    ["自动整理", "每周，把新材料补进旧笔记", "系统检查飞书素材和待入库清单，按原文链接或来源记录去重。AI 把同一问题的材料合到一张主题页，给结论标上出处，更新索引。周报列出新增和更新的主题、未完成待办与知识库体检结果。"],
    ["下次复用", "换个 AI 助手，接着做原话库", "我问：“搜索结果只显示命中的一句话，够吗？”接入同一知识库的助手先查主题索引，再读相关笔记，沿引用找到原文，核对后给出设计建议。"]
  ];
  function dailyHTML(choice) {
    const decisions = ["入库", "待看", "跳过"];
    const responses = [
      "已放进待入库清单，保留标题与原文链接。等周整理时再合并。",
      "先放进待看清单。等我读完、决定入库后，才用它更新主题页。",
      "这次不收录，也不会因此改变长期偏好。"
    ];
    const card = '<div class="brain-card"><b>飞书日报 · 示例 01</b><br>如何让视频检索结果保留上下文？<br>推荐理由：你正在做原话库，单句检索容易漏掉提问背景。<span class="brain-vote">' +
      decisions.map((t,i) => '<button type="button" data-choice="'+i+'" aria-pressed="'+(choice===i)+'">'+t+'</button>').join("")+
      '</span><span role="status">'+responses[choice]+'</span></div>';
    const details = [
      "我的近期关注　视频检索、引用核查",
      card,
      choice === 0 ? "主题页《视频检索》新增一条：引用片段时，保留前后文和原视频时间点。来源：本周日报第 1 条原文。" : "本周的其他材料照常整理。这条推荐没有写入《视频检索》。",
      choice === 0 ? "我据此调整搜索结果：先显示命中句，允许展开前后文，再点时间回到原视频核对。" : "助手仍能查已有笔记，但不能把这条推荐当成知识库里的依据。选“入库”可查看另一种结果。"
    ];
    return '<ol class="brain-steps">'+daily.map(([who,title,body],i) =>
      '<li><em>'+who+'</em><strong>'+title+'</strong><p>'+body+'</p>'+(i===1 ? card : '<div>'+details[i]+'</div>')+'</li>').join("")+'</ol>';
  }
  function intakeDemo() {
    return `<section class="brain-inbox" aria-label="飞书主动收件示例">
      <h4>我给第二大脑发一条消息</h4>
      <p>早报由系统定时推送。平时我也能打开飞书私聊，直接把问题或资料发给它。</p>
      <div class="bi-switch" role="group" aria-label="消息类型">
        <button type="button" aria-pressed="true">只要回复</button>
        <button type="button" aria-pressed="false">保存通知</button>
      </div>
      <div aria-live="polite" class="bi-conversation"></div>
      <small>模拟对话，不会向飞书发送消息。文字收件和回复已实测，附件归档仅在本地测试过。</small>
    </section>`;
  }
  function bindIntake(panel) {
    const states = [
      ["通知上写着「6 月 12 日 18:00 前报名，讲座时间另行通知」。这是开讲时间吗？只回复，不用保存。", "飞书收到私聊 → 本地助手处理 → 回复原会话", "这是报名截止时间。讲座什么时候开始，还要等下一条通知。", "这条消息到回复就结束，没有生成资料卡或待办。"],
      ["帮我保存这张讲座通知截图，6 月 12 日 18:00 前报名。", "保存原图 → 提取截止时间 → 关联来源", "已保存讲座通知，并把报名截止时间加入待办。", "从待办点进资料卡，就能找到原图。没有明确截止时间的材料只做归档。"]
    ];
    const buttons = panel.querySelectorAll("button");
    function select(index) {
      const [message, path, reply, result] = states[index];
      buttons.forEach((b,i) => b.setAttribute("aria-pressed",String(i===index)));
      panel.querySelector(".bi-conversation").innerHTML =
        '<div class="bi-me"><b>我</b>'+message+'</div><div class="bi-path">'+path+'</div>'+
        '<div class="bi-reply"><b>第二大脑</b>'+reply+'</div><p>'+result+'</p>';
    }
    buttons.forEach((btn,i) => btn.onclick = () => select(i));
    select(0);
  }
  function mount(host) {
    function show(index, choice = 0) {
      host.innerHTML = '<div class="brain-choices" role="group" aria-label="选择使用场景">' +
        ["日报与知识复用", "截图与待办", "经验与方法"].map((t,i) =>
          '<button type="button" aria-pressed="'+(i===index)+'">'+t+'</button>').join("") +
        '</div>'+(index === 0 ? dailyHTML(choice) : '<ol class="brain-steps">'+examples[index-1].map(([title,body,result]) =>
          '<li><strong>'+title+'</strong><p>'+body+'</p><div>'+result+'</div></li>').join("")+
        '</ol>')+'<small>网页只演示流程，不会发送消息、访问私人文件或写入经验库。</small>';
      host.querySelectorAll(".brain-choices button").forEach((btn,i) => {
        btn.onclick = () => {
          show(i);
          host.querySelectorAll("button")[i].focus({preventScroll:true});
        };
      });
      host.querySelectorAll("[data-choice]").forEach(btn => {
        btn.onclick = () => {
          const n = Number(btn.dataset.choice);
          show(0,n);
          host.querySelectorAll("[data-choice]")[n].focus({preventScroll:true});
        };
      });
    }
    host.innerHTML = intakeDemo() + flowMap() + '<div class="brain-try"></div>';
    bindIntake(host.querySelector(".brain-inbox"));
    host = host.querySelector(".brain-try");
    show(0);
    return () => show(0);
  }
  window.SecondBrainDemo = {mount};
})();
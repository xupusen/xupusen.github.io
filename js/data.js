/**
 * 许璞森 · 孔版墨水个人简历与作品目录数据配置
 * 所有经历、作品、研究与简历文本均来自公开资料，不含私人敏感信息。
 */

window.SITE_DATA = {
  profile: {
    greeting: "你好，我是",
    name: "许璞森",
    latin: "Xu Pusen",
    role: "计算数学硕士在读 · AI 应用开发与产品实践",
    tagline: "做工具时，我在意人能不能看见原文，改掉机器的建议。",
    siteUrl: "https://xupusen.github.io/",
    githubUrl: "https://github.com/xuy031045-maker",
    githubHandle: "@xuy031045-maker",
    aboutParagraphs: [
      "我用飞书收资料，用电脑上的 AI 整理和查找。比如一张报名通知，平时我看待办里的截止时间，要核对要求时就顺着来源找回原图。",
      "做张雪峰公开内容检索项目「原话库」时，我关心的是另一种遗漏。单看一句话，容易漏掉前面的问题。于是我把时间点和前后文放在检索结果旁边。网页用自编教程演示，不含真人引语或音频。",
      "换成用嘴「说」出文章初稿后，又遇到新的麻烦——有些句子被 AI 润色后读起来很顺，意思却悄悄变了。所以我做了 Voice Flow CN，把本地和云端识别接进同一个桌面应用，让口述原文和整理稿并排放着，哪一句留下来，由我自己选。",
      "写文章配图、做数学数值实验、整理信息流也是如此。只要一件事反复打断我的思路，我就顺手把它做成一个小工具。"
    ],
    principles: [
      {
        title: "自己是第一位用户",
        desc: "不从假想需求出发，先解决每天读论文、写稿与做数值实验时真实卡手的小环节。"
      },
      {
        title: "人保留最终决定权",
        desc: "无论是语音改稿还是图文发布，AI 负责提速，原稿对照与终审拍板始终留给自己。"
      },
      {
        title: "克制而可溯源",
        desc: "重视原文依据、耗时透明与清晰分层，少做装饰，把注意力还给内容本身。"
      }
    ],
    nowItems: [
      "河南师范大学计算数学研二在读，推进 DeepONet 神经算子与 LoRA 低秩微调课题。",
      "围绕第二大脑、原话库与 Voice Flow CN，探索怎样让人更方便地复核 AI 整理的内容。",
      "写文章，也把工具交互做成打开即用的网页体验。"
    ],
    links: [
      {
        label: "GitHub",
        handle: "github.com/xuy031045-maker",
        desc: "开源项目与日常工具代码仓库",
        href: "https://github.com/xuy031045-maker",
        external: true
      },
      {
        label: "在线主页",
        handle: "xupusen.github.io",
        desc: "已部署的个人主页与作品体验合集",
        href: "https://xupusen.github.io/",
        external: true,
        copyValue: "https://xupusen.github.io/"
      },
      {
        label: "中文简历 PDF",
        handle: "resume-zh.pdf",
        desc: "A4 单页精排中文版，支持直接浏览与保存",
        href: "./resume-zh.pdf",
        external: true
      },
      {
        label: "英文简历 PDF",
        handle: "resume-en.pdf",
        desc: "A4 single-page English CV",
        href: "./resume-en.pdf",
        external: true
      }
    ]
  },

  nav: [
    { id: "about", roman: "i", label: "关于与联系", shortLabel: "关于", en: "about" },
    { id: "projects", roman: "ii", label: "软件作品", shortLabel: "作品", en: "projects" },
    { id: "journey", roman: "iii", label: "成长与履历", shortLabel: "履历", en: "journey" },
    { id: "skills", roman: "iv", label: "技术书架", shortLabel: "书架", en: "skills" },
    { id: "resume", roman: "v", label: "在线简历", shortLabel: "简历", en: "resume" }
  ],

  projectsPage: {
    folio: "软件作品　02 / 05",
    headline: "找回做法，找回原话",
    toc: [
      { key: "bridge", label: "第二大脑", hash: "#projects/bridge" },
      { key: "archive", label: "原话库", hash: "#projects/archive" },
      { key: "voice-flow-cn", label: "Voice Flow CN", hash: "#projects/voice-flow-cn" },
      { key: "writing", label: "阅读", hash: "#projects/writing" },
      { key: "evidence", label: "依据", hash: "#projects/evidence" },
      { key: "career", label: "求职", hash: "#projects/career" },
      { key: "play", label: "玩一会儿", hash: "#projects/play" }
    ],
    footnote: "以上每项都可以直接在浏览器里打开试用；桌面版与完整本地环境不在网页内运行。",
    featured: {
      groupKey: "bridge",
      groupTitle: "上次记下的做法，这次能接着用吗？",
      groupHint: "先试试飞书里两种不同的消息，再看资料怎样进入知识库、被下次任务用上。",
      id: "second-brain",
      name: "第二大脑",
      desc: "日报筛选、周整理与知识复用，也支持归档截图和积累排障经验。",
      boundary: "示例数据，离开页面后重置，不连接笔记库或模型",
      demoUrl: "./apps/second-brain.html",
      actionLabel: "打开独立页"
    },
    groups: [
      {
        key: "writing",
        title: "阅读与排版",
        hint: "对照论文段落，或预览手机上的分页。",
        items: [
          {
            id: "voice-flow-cn",
            name: "Voice Flow CN",
            desc: "切到「会议待办」，开关「去口头语」，对照两栏再复制。",
            boundary: "不用开麦；浏览器听写依赖浏览器支持",
            demoUrl: "./apps/voice-flow-cn.html",
            actionLabel: "打开对照"
          },
          {
            id: "freepaper",
            name: "FreePaper",
            desc: "点一段原文，对照译文，写条批注再导出笔记。",
            boundary: "译文来自示例或自己提供；可读带文字层的 PDF，无扫描件识别",
            demoUrl: "./apps/freepaper.html",
            actionLabel: "打开精读"
          },
          {
            id: "publisher",
            name: "自有发布台",
            desc: "换个标题，翻看 3∶4 组图的断行，再导出 PNG。",
            boundary: "草稿和排期保存在浏览器，不连接账号或发帖",
            demoUrl: "./apps/publisher.html",
            actionLabel: "打开排版"
          }
        ]
      },
      {
        key: "evidence",
        title: "这条结论从哪儿来？",
        hint: "顺着条款原文或参数轨迹，回到做出判断的那一行。",
        items: [
          {
            id: "archive",
            name: "原话库",
            desc: "搜「批注」，点时间点，展开上下文再复制引用。",
            boundary: "自编教程与示例时间戳，不含真人引语或音频",
            demoUrl: "./apps/archive.html",
            actionLabel: "打开检索"
          },
          {
            id: "policy",
            name: "政经罗盘",
            desc: "按地区对照条件，点一条回到示例原文。",
            boundary: "机构、项目和条款均为虚构示例",
            demoUrl: "./apps/policy.html",
            actionLabel: "打开对照"
          },
          {
            id: "zhixu",
            name: "知序",
            desc: "初值不变，把参数从 2.60 调到 3.20，在蛛网图里看最后几个点。",
            boundary: "浏览器数值实验，仅作现象观察",
            demoUrl: "./apps/zhixu.html",
            actionLabel: "打开实验"
          },
          {
            id: "gold",
            name: "金枢",
            desc: "回放一段走势，切换均线和时间窗口，查看区间回撤。",
            boundary: "使用模拟序列，无实时行情",
            demoUrl: "./apps/gold.html",
            actionLabel: "打开回放"
          }
        ]
      },
      {
        key: "career",
        title: "选好岗位后，下一步做什么？",
        hint: "先看权重怎么影响排序，再改简历条目、排下一次跟进日期。",
        items: [
          {
            id: "recruitops",
            name: "RecruitOps（AI 求职助手）",
            desc: "换一座目标城市，展开分数，看看哪一项改变了排名。",
            boundary: "虚构岗位，六项偏好在本页本地计分",
            demoUrl: "./apps/recruitops.html",
            actionLabel: "打开计分"
          },
          {
            id: "resume-editor",
            name: "简历编辑器",
            desc: "改一条项目经历，切到分栏预览，再看打印效果。",
            boundary: "虚构简历，本页编辑，用浏览器打印为 PDF",
            demoUrl: "./apps/resume-editor.html",
            actionLabel: "打开编辑"
          },
          {
            id: "jobpulse",
            name: "职脉 JobPulse",
            desc: "筛选城市，调整投递阶段，在日历里找下次跟进日。",
            boundary: "示例岗位与手动记录，无实时招聘或自动投递",
            demoUrl: "./apps/jobpulse.html",
            actionLabel: "打开看板"
          }
        ]
      },
      {
        key: "play",
        title: "玩一会儿",
        hint: "两件浏览器里的画面小实验，点开就能试试。",
        items: [
          {
            id: "ripple",
            name: "水波纹 AR",
            desc: "轻点水面，再试试落雨。",
            boundary: "镜头可选，默认用触控",
            demoUrl: "./apps/ripple.html",
            actionLabel: "轻点试试"
          },
          {
            id: "playground",
            name: "粒子游乐场",
            desc: "拖出一条光带，再按「爆散」。",
            boundary: "浏览器画面交互",
            demoUrl: "./apps/playground.html",
            actionLabel: "动手试试"
          }
        ]
      }
    ]
  },

  journey: [
    {
      roman: "i",
      period: "2021.09 — 2025.06",
      place: "嘉兴大学",
      role: "数学与应用数学 · 本科",
      detail: "在江南度过四年数学本科训练，打下分析、代数与统计建模的基本功，也开始养成用代码验证想法的习惯。",
      art: "./art/jr-jiaxing.png",
      artAlt: "江南石拱桥、乌篷小舟与垂柳水波的单色钴蓝版画",
      whyLabel: "为什么开始自己写工具？",
      whyAnswer: "平时写文章、做数模和读材料时，总会被重复的机械切换打断节奏。哪怕只是一个把参考图钉在文稿旁边的悬浮小工具，亲手做出来并立刻用上的感觉，比单纯刷题更让人上瘾。"
    },
    {
      roman: "ii",
      period: "2023 — 2024",
      place: "竞赛与首篇论文",
      role: "省一等奖 · 《数学的实践与认识》第三作者",
      detail: "2023 年获浙江省第十二届大学生统计调查方案设计大赛“民生民意杯”本科组省级一等奖；2024 年 4 月作为第三作者在《数学的实践与认识》（第 54 卷第 4 期）发表论文《两个非单调点 PM 函数的非单调高度》。",
      art: "./art/jr-paper.png",
      artAlt: "翻开的数学期刊、PM 函数非单调曲线与奖章的单色钴蓝版画",
      whyLabel: "学术训练带给我什么？",
      whyAnswer: "最直接的影响是对“依据”和“边界”的敏感：结论不能凭感觉拍脑袋，每个步骤都要可回查、可复现。后来做 FreePaper 的原文溯源和语音工具的耗时拆解，骨子里都是这套习惯。"
    },
    {
      roman: "iii",
      period: "2025.09 — 至今",
      place: "河南师范大学",
      role: "计算数学 · 硕士研究生（研二在读）",
      detail: "主攻计算数学与科学机器学习方向，围绕 DeepONet 神经算子与 LoRA 低秩微调展开课题研究，探索让神经算子更高效地适配新任务。",
      art: "./art/jr-henan.png",
      artAlt: "北方校园拱窗图书馆、银杏飘叶与明月的单色钴蓝版画",
      whyLabel: "为什么一边做算子研究一边做产品？",
      whyAnswer: "读研每天都要啃大量英文论文、写实验记录与整理思路。研究本身就是最好的软件试验田——我把科研里真实的痛点拆成小产品，反过来又让研究和写作效率高出一截。"
    },
    {
      roman: "iv",
      period: "持续进行中",
      place: "独立开发与内容创作",
      role: "Voice Flow CN · FreePaper · 自有发布台 · 知序",
      detail: "围绕语音写作、论文精读、图文排版与数学工作台持续打磨软件，保持写作输出，探索更轻、更诚实的个人工具工作流。",
      art: "./art/jr-maker.png",
      artAlt: "夜灯下放着代码屏、声波与热咖啡的书桌单色钴蓝版画",
      whyLabel: "现在最看重一件作品的什么？",
      whyAnswer: "真实可用、细节克制。让访客点开就能动手试，用完觉得“这个小地方确实替我想到了”。"
    }
  ],

  bookshelf: [
    {
      id: "desktop",
      spine: "桌面工程",
      sub: "C# / Qt",
      style: "ink",
      height: 204,
      width: 64,
      title: "Windows 与跨平台桌面开发",
      tools: "Python · PySide6 · C# · Windows Forms · Electron",
      note: "熟悉 Windows 原生贴图、全局热键、透明悬浮窗与桌面打包分发；兼顾 Python/PySide6 与 Electron/TypeScript 两套桌面工程栈。",
      proofLinks: [
        { label: "Voice Flow CN", href: "./apps/voice-flow-cn.html", external: false },
        { label: "FreePaper", href: "./apps/freepaper.html", external: false },
        { label: "Voice Flow CN 源码", href: "https://github.com/xuy031045-maker/voice-flow-cn", external: true }
      ]
    },
    {
      id: "speech-ai",
      spine: "语音与 AI",
      sub: "ASR / MCP",
      style: "paper",
      height: 220,
      width: 66,
      title: "本地语音识别、大模型与 MCP 生态",
      tools: "语音识别 · sherpa-onnx · 大模型 API · MCP",
      note: "将离线语音模型（sherpa-onnx）与云端大模型协作接入同一流水线，关注端到端延迟拆解、原稿保真以及用 MCP 串联本地工具与外部发布工作流。",
      proofLinks: [
        { label: "看第二大脑怎么用", href: "#projects/second-brain", external: false },
        { label: "试用 Voice Flow CN", href: "./apps/voice-flow-cn.html", external: false },
        { label: "试用自有发布台", href: "./apps/publisher.html", external: false }
      ]
    },
    {
      id: "math",
      spine: "计算数学",
      sub: "PDE / LoRA",
      style: "stipple",
      height: 196,
      width: 64,
      title: "计算数学与神经算子研究",
      tools: "DeepONet · LoRA 低秩微调 · 数值实验 · KaTeX",
      note: "计算数学硕士在读，具备扎实的数学分析、统计调查与偏微分方程数值背景；正在研究基于 LoRA 低秩微调的 DeepONet 神经算子迁移适配，并发表数学期刊论文。",
      proofLinks: [
        { label: "试用知序工作台", href: "./apps/zhixu.html", external: false },
        { label: "查看研究与论文履历", href: "#journey", external: false }
      ]
    },
    {
      id: "web",
      spine: "网页与服务",
      sub: "Web / API",
      style: "ink",
      height: 210,
      width: 64,
      title: "现代前端、排版与后端服务",
      tools: "HTML · CSS · TypeScript · FastAPI · SQLAlchemy",
      note: "偏好语义化 HTML、轻量原生交互与高可读性排版系统；后端使用 FastAPI 与 SQLAlchemy 构建清晰的数据接口与本地工作台服务。",
      proofLinks: [
        { label: "职脉 JobPulse", href: "./apps/jobpulse.html", external: false },
        { label: "水波纹 AR", href: "./apps/ripple.html", external: false },
        { label: "粒子游乐场", href: "./apps/playground.html", external: false }
      ]
    },
    {
      id: "publishing",
      spine: "排版与内容",
      sub: "Layout",
      style: "paper",
      height: 188,
      width: 62,
      title: "内容创作、自动化分页与审稿流",
      tools: "HTML 切图 · PDF 生成 · 字体子集化 · 人工审校流",
      note: "把写作习惯工程化：自动将长文按手机阅读节奏切成 3∶4 组图，构建双语 A4 简历自动排版与字体验证脚本，让每次发布前都可逐页核对。",
      proofLinks: [
        { label: "试用自有发布台", href: "./apps/publisher.html", external: false },
        { label: "查看双语在线简历", href: "#resume", external: false }
      ]
    },
    {
      id: "craft",
      spine: "产品品味",
      sub: "Craft",
      style: "stipple",
      height: 200,
      width: 60,
      title: "页面检查与克制的表达",
      tools: "桌面/手机双视口检查 · 信息架构 · 原生交互",
      note: "习惯从“访客能亲手做什么”反推页面结构，用多尺寸视口与真实操作链路检查细节，减少多余装饰。",
      proofLinks: [
        { label: "第二大脑独立页", href: "./apps/second-brain.html", external: false },
        { label: "在线简历编辑器", href: "./apps/resume-editor.html", external: false },
        { label: "关于与联系", href: "#about", external: false }
      ]
    }
  ],

  resume: {
    zh: {
      name: "许璞森",
      alt: "Xu Pusen",
      role: "计算数学硕士在读 · AI 应用开发与产品实践",
      intro: "关注如何复用经验、核对引文，以及保留口述稿的原意。",
      headings: ["教育经历", "软件作品", "研究与荣誉", "专业技能"],
      schools: [
        ["河南师范大学", "计算数学 · 硕士研究生，研二在读", "2025.09 — 至今"],
        ["嘉兴大学", "数学与应用数学 · 本科", "2021.09 — 2025.06"]
      ],
      apps: [
        ["第二大脑", "经验复用", "按近期任务筛选日报，飞书确认后按周合并到主题笔记，保留原文链接。不同 AI 助手可按索引复用知识和已验证的方法。"],
        ["原话库", "张雪峰公开内容检索项目", "本地库中 14,627 条记录带起始时间，可按来源回查上下文。网页使用自编教程和示例时间戳，不含真人引语或音频。"],
        [
          "Voice Flow CN",
          "Python · PySide6 · sherpa-onnx",
          "为 Windows 开发中文语音输入工具，支持切换本地和云端识别、对照口述原文与排版结果、查看各阶段耗时。"
        ]
      ],
      achievements: [
        ["DeepONet 神经算子与 LoRA 低秩微调", "研究课题", "探索用低秩微调让神经算子模型适配新任务。"],
        ["《两个非单调点 PM 函数的非单调高度》", "第三作者", "发表于《数学的实践与认识》，2024 年 4 月，第 54 卷第 4 期。"],
        ["浙江省第十二届大学生统计调查方案设计大赛", "省级一等奖", "2023 年浙江省“民生民意杯”本科组，团队成员。"]
      ],
      skills: [
        { title: "桌面开发", tools: "Python、PySide6、C#、Windows Forms、Electron" },
        { title: "语音与 AI", tools: "语音识别、sherpa-onnx、大模型 API、MCP" },
        { title: "网页与服务", tools: "HTML、CSS、TypeScript、FastAPI、SQLAlchemy" }
      ]
    },
    en: {
      name: "Xu Pusen",
      alt: "许璞森",
      role: "M.S. Student in Computational Mathematics · AI Application Development & Product Design",
      intro: "I build tools to reuse past work, check quotes in context and review edits to dictated text.",
      headings: ["Education", "Selected Software", "Research & Awards", "Technical Skills"],
      schools: [
        ["Henan Normal University", "M.S. Student in Computational Mathematics", "Sep 2025 – Present"],
        ["Jiaxing University", "B.S. in Mathematics and Applied Mathematics", "Sep 2021 – Jun 2025"]
      ],
      apps: [
        ["Second Brain", "Knowledge reuse", "Filter daily reading by current goals. Weekly reviews merge selected items into topic notes with source links that AI assistants can retrieve for later tasks."],
        ["Quote Archive", "Search across Zhang Xuefeng’s public content", "The local archive includes 14,627 records with start times for context checks. The demo uses fictional examples with no real quotes or audio."],
        [
          "Voice Flow CN",
          "Python · PySide6 · sherpa-onnx",
          "Built a Windows dictation tool with local and cloud speech recognition, side-by-side transcript editing and timing breakdown for each step."
        ]
      ],
      achievements: [
        ["DeepONet and Low-Rank Adaptation (LoRA)", "Research", "Exploring low-rank fine-tuning to adapt neural operators to new tasks."],
        ["Nonmonotonicity Height of PM Functions with Two Non-Monotone Points", "Third Author", "Mathematics in Practice and Theory, Vol. 54, No. 4, April 2024."],
        ["12th Zhejiang Provincial Statistical Survey Design Competition", "First Prize", "Provincial team award in the undergraduate division, 2023."]
      ],
      skills: [
        { title: "Desktop", tools: "Python, PySide6, C#, Windows Forms, Electron" },
        { title: "Speech & AI", tools: "Speech recognition, sherpa-onnx, LLM APIs, MCP" },
        { title: "Web & Services", tools: "HTML, CSS, TypeScript, FastAPI, SQLAlchemy" }
      ]
    }
  },

  assistant: {
    intro: "这里是纯前端站内问答，只根据本页公开的简历与作品目录在本地匹配作答，不调用模型，也不保存输入。点下方问题或输入关键词即可。",
    starters: [
      "第二大脑演示在展示什么？",
      "原话库怎么查上下文？",
      "作品页里有哪些可以试用的内容？",
      "Voice Flow CN 和 FreePaper 做什么？",
      "介绍一下他的数学研究与论文",
      "他常用哪些技术栈？",
      "怎么查看或下载中英文简历？"
    ],
    qa: [
      {
        keywords: ["原话", "张雪峰", "上下文", "时间戳"],
        answer: "原话库是张雪峰公开内容检索项目。网页用自编教程和示例时间戳演示，不含真人引语或音频。打开软件作品里的原话库，搜「批注」，点 00:24 查看前后文。"
      },
      {
        keywords: ["主动收件", "飞书私聊", "飞书收件", "截图归档", "只要回复"],
        answer: "我在飞书私聊第二大脑。只问问题时，它在原会话回复。想留资料时，我会发截图并说明要保存，之后从资料卡回查原件。网页里的对话是示例，不会写入我的知识库。"
      },
      {
        keywords: ["第二大脑", "日报", "知识沉淀", "知识复用", "周报", "飞书", "归档", "待办", "经验", "演示", "脑"],
        answer: "飞书早报精选 10 条，前 3 条标星，我选入库、待看或跳过。每周把入库资料按主题整理，保留出处。下次做项目，助手查索引、读笔记、回看原文，再给建议。解决难题后，我也可以让 AI 把验证过的方法记进本地经验库。下次换一个接入同一目录的助手，它也能先查索引，再按需读那篇记录。"
      },
      {
        keywords: ["作品", "软件", "项目", "目录", "推荐", "体验", "多少", "几个"],
        answer: "先看第二大脑如何筛选日报、按周整理和复用知识，再到原话库检索自编教程。Voice Flow CN 可对照口述稿和整理稿，其余工具和互动实验在「一些小玩意」里。"
      },
      {
        keywords: ["现在", "目前", "做什么", "介绍", "是谁", "背景", "简介"],
        answer: "许璞森目前在河南师范大学攻读计算数学硕士（研二在读），研究 DeepONet 神经算子与 LoRA 低秩微调；同时开展 AI 应用开发与产品实践，代表作有第二大脑、原话库和 Voice Flow CN。"
      },
      {
        keywords: ["voice", "语音", "口述", "sherpa", "输入", "freepaper", "论文", "pdf", "阅读", "双语", "发布台"],
        answer: "写作与阅读相关的作品有三个可直接打开试用的界面：\n• Voice Flow CN：Windows 桌面端用 Python + PySide6 + sherpa-onnx；网页版不用开麦就能切到「会议待办」、开关「去口头语」并对照两栏。\n• FreePaper：支持点选原文对照译文、写批注并导出笔记，可读本地带文字层的 PDF。\n• 自有发布台：可换标题、翻看 3∶4 组图断行并导出 PNG（草稿仅保存在浏览器）。"
      },
      {
        keywords: ["政经", "知序", "金枢", "求职", "recruitops", "职脉", "jobpulse", "水波", "粒子"],
        answer: "其余体验页均可从「软件作品」直接点开：政经罗盘（虚构条款对照）、知序（Logistic 蛛网图数值实验）、金枢（模拟走势回放）、RecruitOps（六项偏好本地计分）、简历编辑器（分栏预览与打印）、职脉 JobPulse（投递阶段与日历），以及水波纹 AR 和粒子游乐场。"
      },
      {
        keywords: ["数学", "研究", "deeponet", "lora", "学历", "学校", "获奖", "竞赛", "嘉兴", "河南"],
        answer: "教育与研究方面：他本科毕业于嘉兴大学（数学与应用数学，2021–2025），现为河南师范大学计算数学硕士在读（2025–至今），研究课题为 DeepONet 神经算子与 LoRA 低秩微调。已作为第三作者在《数学的实践与认识》（2024 年第 54 卷第 4 期）发表 PM 函数相关论文，并获 2023 年浙江省统计调查方案设计大赛省级一等奖。"
      },
      {
        keywords: ["技术", "技能", "栈", "python", "c#", "electron", "fastapi", "mcp"],
        answer: "他的核心技术栈分三块：\n• 桌面开发：Python、PySide6、C#、Windows Forms、Electron\n• 语音与 AI：语音识别、sherpa-onnx、大模型 API、MCP\n• 网页与服务：HTML、CSS、TypeScript、FastAPI、SQLAlchemy\n打开「技术书架」可以逐本抽看对应的项目入口。"
      },
      {
        keywords: ["简历", "pdf", "下载", "打印", "联系", "github"],
        answer: "切到「在线简历」可以在中文与 English CV 之间切换、直接打印 A4，或打开单页中文 / 英文 PDF 简历；「关于与联系」里提供 GitHub（@xuy031045-maker）与主页链接。"
      }
    ],
    fallback: "本页公开资料里没有写到这个问题。你可以试试问「第二大脑演示」「作品页目录」「Voice Flow CN / FreePaper」「计算数学研究」「技术栈」或「简历 PDF」，也可以直接翻看对应纸页。"
  }
};

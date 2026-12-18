/**
 * 许璞森 · 孔版墨水个人作品与简历数据配置（RISO-05 基线）
 * 所有经历、项目展示、科研与简历文本均来自公开/授权资料，不含私人敏感信息。
 */

window.SITE_DATA = {
  profile: {
    greeting: "你好，我是",
    name: "许璞森",
    latin: "Xu Pusen",
    role: "计算数学硕士在读 · AI 应用工程与产品实践",
    tagline: "把真实痛点做成可验证、可溯源、人机边界清晰的 AI 系统与工具。",
    siteUrl: "https://xupusen.github.io/",
    githubUrl: "https://github.com/xuy031045-maker",
    githubHandle: "@xuy031045-maker",
    aboutParagraphs: [
      "我是河南师范大学计算数学硕士在读（2025 级），习惯用数学实证的严谨度做 AI 应用工程与产品落地。相比停留在概念原型，我更在意一件事能不能真跑起来、踩过的坑能不能沉淀成下次复用的方法。",
      "在「核心项目」里，你可以点进五个独立交互网页，分别从个人系统架构、多模型调度编排、数据溯源合规、MCP 自动化工作台和桌面声学工程五个侧面认识我；在「科研」里，可以看到我在物理约束神经算子低秩微调上的受控实证。"
    ],
    principles: [
      {
        title: "真实痛点驱动，端到端做成",
        desc: "从每天真实卡手的环节出发，一路做到长期自动化运行、桌面打包或离线测试闭环。"
      },
      {
        title: "人机边界清晰，人保留终审权",
        desc: "AI 负责提速、整理与准备，原文核对、知识改写与发布拍板始终留给人。"
      },
      {
        title: "实证与可溯源，用结果说话",
        desc: "重视原文出处、信度分层、统计口径与失效边界，每项主张都能点进对应网页核查。"
      }
    ],
    capabilities: [
      { title: "个人 AI 系统", tools: "Markdown/Git · 飞书桥接 · 定时调度 · BM25 反向撞火花", href: "./cases/second-brain.html" },
      { title: "多模型编排", tools: "四档定级 · 分档省额 · Prompt Cache 保护 · 独立质检", href: "./cases/chief-of-staff.html" },
      { title: "数据与溯源", tools: "Python · SQLite · 双库隔离 · 五级信度 · Agent CLI", href: "./cases/archive.html" },
      { title: "MCP 工作台", tools: "FastAPI · MCP Server · 无头 Edge · 人工终审门禁", href: "./cases/publisher.html" },
      { title: "桌面声学", tools: "PySide6 · sherpa-onnx · Silero VAD · KV-Cache 前缀保护", href: "./cases/voice-flow-cn.html" },
      { title: "计算数学", tools: "PyTorch · DeepONet · LoRA · 拟谱法 PDE 受控实证", href: "./cases/deeponet-lora.html" }
    ],
    nowItems: [
      "2026 年 12 月 · 计算数学硕士在读，完成 PI-DeepONet 跨物性等预算低秩微调课题全稿修订（20 个目标工况，待投稿）。",
      "持续迭代第二大脑（6 篇主题知识 + 16 篇验证武器）、总管技能与 23,858 条证据的张雪峰原话库，并整理高保真在线展示版。"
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
        desc: "个人核心项目体验、科研与在线简历",
        href: "https://xupusen.github.io/",
        external: true,
        copyValue: "https://xupusen.github.io/"
      },
      {
        label: "中文简历 PDF",
        handle: "resume-zh.pdf",
        desc: "A4 单页精排中文版，项目直连专属网页",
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
    { id: "about", roman: "i", label: "认识我", shortLabel: "认识", en: "about" },
    { id: "projects", roman: "ii", label: "核心项目", shortLabel: "项目", en: "projects" },
    { id: "research", roman: "iii", label: "科研", shortLabel: "科研", en: "research" },
    { id: "journey", roman: "iv", label: "履历", shortLabel: "履历", en: "journey" },
    { id: "resume", roman: "v", label: "在线简历", shortLabel: "简历", en: "resume" }
  ],

  projectsPage: {
    folio: "核心项目　02 / 05",
    headline: "五个侧面，点进去亲手试",
    lede: "保持外层极简：每个项目都有独立的交互展示页，贴近本机真实软件或技能工作流形态，页内可随时切换「界面体验 / 设计复盘」。",
    footnote: "所有在线页面均使用脱敏或自编样本在浏览器内运行，不连接私人账号、笔记库或外部大模型；并预留后期独立主机域名接入。",
    coreCases: [
      {
        id: "second-brain",
        groupKey: "bridge",
        mark: "01 · 个人 AI 系统",
        name: "第二大脑",
        summary: "用纯 Markdown + Git 建不绑定厂商的个人知识与经验底座（6 篇常青主题知识 + 16 篇验证武器 + 71 条留痕），串联飞书收发、每日早报筛选、BM25 反向撞火花与零 AI 六项体检。",
        tags: ["跨客户端资产", "BM25 撞火花", "六项确定性体检"],
        caseUrl: "./cases/second-brain.html",
        actionLabel: "进入工作台与交互演示"
      },
      {
        id: "chief-of-staff",
        groupKey: "chief-of-staff",
        mark: "02 · Multi-Agent 编排技能",
        name: "总管技能",
        summary: "单人指挥多 AI 助手的成本–质量调度系统：四档定级与五级能力路由（旗舰模型定样板、轻量主力批量执行），并用缓存保护、零-fork 独立质检与两轮熔断守住底线。",
        tags: ["五级能力路由", "缓存保护", "零-fork 质检"],
        caseUrl: "./cases/chief-of-staff.html",
        actionLabel: "进入交互调度控制台"
      },
      {
        id: "archive",
        groupKey: "archive",
        mark: "03 · 数据治理与可溯源检索",
        name: "张雪峰原话库",
        summary: "将多源公开内容整理为 23,858 条归档证据、287 篇条件决策框架与 858 个实体词典的 SQLite FTS5 研究档案，双库隔离、五级信度分层并严守第三人称反拟人边界。",
        tags: ["23,858 条证据", "五级信度", "桌面版 + Skill"],
        caseUrl: "./cases/archive.html",
        actionLabel: "进入研究台界面"
      },
      {
        id: "publisher",
        groupKey: "publisher",
        mark: "04 · MCP 自动化工作台",
        name: "自有发布台",
        summary: "自研多账号图文工作台与 26 工具 MCP Server：离线提取主色并单次无头 Edge 批出 3:4 组图、错峰排期，并设不可绕过的人工确认门禁与防重复/恢复守卫。",
        tags: ["26 个 MCP 工具", "人工确认门禁", "165 项离线单测"],
        caseUrl: "./cases/publisher.html",
        actionLabel: "进入审校工作台"
      },
      {
        id: "voice-flow-cn",
        groupKey: "voice-flow-cn",
        mark: "05 · Windows 桌面声学工程",
        name: "Voice Flow CN",
        summary: "开源 Windows 中文语音输入与排版工作台：本地离线与云端识别超时自动回退，KV-Cache 前缀保护与 ≤4 字直出旁路，原稿与润色稿并排透明对照。",
        tags: ["sherpa-onnx", "延迟拆解", "66 项开源单测"],
        caseUrl: "./cases/voice-flow-cn.html",
        actionLabel: "进入声学试说台"
      }
    ]
  },

  researchPage: {
    highlight: {
      kicker: "硕士课题研究 · 2026 年 12 月成稿（待投稿）",
      title: "PI-DeepONet 跨物性等预算低秩微调中的 Branch–Trunk 参数分配规律",
      summary: "偏微分方程黏度或扩散系数改变后，预训练神经算子直接外推会严重失准。我在严格相等的低秩（LoRA）参数预算下（约占两子网络线性层权重的 5%），跨 1D/2D 四类周期演化 PDE 共 20 个偏离源目标工况与 3 个独立源模型展开无标签物理约束实证，系统回答有限预算在 Branch 与 Trunk 间的分配规律。",
      finding: "主实验 20 个偏离源工况显示单侧失效方向跨维反转：12 个一维工况中 11 个以仅更新 Trunk（α=0）误差最高，8 个二维工况全部以仅更新 Branch（α=1）误差最高。均衡分配（α=0.5）在 9/20 个工况获最低平均误差且从未最差，跨全部 20 工况最大相对误差增幅仅 16.64%（其余四档高达 28.67%–168.88%；二维双种子合并为 15.83%），四类方程平均误差较直接外推降低 64.2%–90.3%，并将低扩散二维 Allen–Cahn 自由能上升区间由 2,610 降至 1.0。",
      figureSrc: "./art/deeponet-hero.png",
      figureAlt: "二维 Allen-Cahn 场重构对比及一维、二维单侧失效方向反转误差曲线",
      figureCaption: "代表性精细场与误差演化可视化（待投稿硕士课题手稿）：均衡分配 α=0.5 在一维与二维截然相反的单侧失真方向上均贴近误差下沿；图中 1D 图例 α=1* 为整数秩对齐约束下实际占比 94.0% 的右端方案。",
      detailUrl: "./cases/deeponet-lora.html",
      detailLabel: "查看完整实验矩阵、架构图与统计边界"
    },
    publications: [
      {
        year: "2024.04",
        role: "第三作者 · 中文期刊论文",
        title: "《两个非单调点 PM 函数的非单调高度》",
        venue: "《数学的实践与认识》，第 54 卷第 4 期",
        note: "围绕分段单调（PM）函数迭代动力学中的非单调高度展开严格分析，奠定了对数学证明与边界条件的敏感度。"
      }
    ]
  },

  journey: [
    {
      roman: "i",
      period: "2025.09 — 至今",
      place: "河南师范大学",
      role: "计算数学 · 硕士研究生（在读）",
      detail: "主攻计算数学与科学机器学习，完成物理约束 DeepONet 等预算低秩微调受控实证课题；同步开展多模型 AI 系统、MCP 工具链与桌面软件工程实践。",
      art: "./art/jr-henan.png",
      artAlt: "北方校园拱窗图书馆、银杏飘叶与明月的单色钴蓝版画",
      whyLabel: "数学背景如何帮助做 AI 工程？",
      whyAnswer: "习惯先明确假设、统计口径和失效边界，再做对照实验验证——无论调神经算子还是设计多模型调度与信度分层，用的都是同一套实证方法。"
    },
    {
      roman: "ii",
      period: "2023",
      place: "浙江省第十二届大学生统计调查方案设计大赛",
      role: "“民生民意杯”本科组 · 省级一等奖（团队成员）",
      detail: "围绕真实社会议题完成抽样设计、数据清洗、统计建模与报告撰写，锻炼了从原始数据到可解释结论的完整闭环能力。",
      art: "./art/jr-paper.png",
      artAlt: "翻开的数学期刊、曲线与奖章的单色钴蓝版画",
      whyLabel: "这次竞赛留下了什么习惯？",
      whyAnswer: "任何结论都要回到原始样本口径核对，宁可标注未决状态也不拍脑袋下结论。"
    },
    {
      roman: "iii",
      period: "2021.09 — 2025.06",
      place: "嘉兴大学",
      role: "数学与应用数学 · 本科",
      detail: "系统完成数学分析、高等代数、概率统计与数值计算训练，并开始亲手把日常读论文、写稿与建模中的重复痛点做成实用工具。",
      art: "./art/jr-jiaxing.png",
      artAlt: "江南石拱桥、乌篷小舟与垂柳水波的单色钴蓝版画",
      whyLabel: "为什么开始自己动手造工具？",
      whyAnswer: "把真实打断思路的小麻烦亲手做成能立刻用上的软件，正反馈远大于纯纸面练习。"
    }
  ],

  resume: {
    zh: {
      name: "许璞森",
      alt: "Xu Pusen",
      role: "计算数学硕士在读 · AI 应用工程与产品实践",
      intro: "具备计算数学功底与端到端 AI 工程能力，聚焦个人知识系统、多模型调度编排、MCP 工具链、可溯源检索与人机协同。",
      headings: ["教育经历", "核心项目（含专属网页链接）", "科研与荣誉", "技术与工程栈"],
      linkLabel: "进入体验 →",
      schools: [
        { title: "河南师范大学", desc: "计算数学 · 硕士研究生（在读）", meta: "2025.09 — 至今" },
        { title: "嘉兴大学", desc: "数学与应用数学 · 本科", meta: "2021.09 — 2025.06" }
      ],
      apps: [
        {
          title: "第二大脑（个人知识复利系统）",
          meta: "Markdown/Git · 飞书自动化 · BM25",
          desc: "用纯 Markdown + Git 构建跨客户端资产底座（沉淀 6 篇常青主题知识、16 篇验证武器与 71 条留痕），落地早报筛选、30 天断点回溯、BM25 反向撞火花（显式排除索引页）与零 AI 六项确定性体检。",
          href: "./cases/second-brain.html"
        },
        {
          title: "总管技能（Chief-of-Staff）",
          meta: "Multi-Agent · 分档省额 · 独立质检",
          desc: "面向单人多 Agent 协作设计四档任务定级与五级能力梯度（旗舰定样板、轻量主力批量执行），落地 5 分钟缓存保护、步数预算上限、Straggler Cancel、阶段交接与零-fork 独立验收及两轮熔断。",
          href: "./cases/chief-of-staff.html"
        },
        {
          title: "张雪峰原话库（ZXF Knowledge Archive）",
          meta: "Python · SQLite FTS5 · WebView2 · Skill",
          desc: "构建可溯源档案（2026-12-18 公开库 23,858 条证据、1,463 份来源、287 篇条件框架与 858 个实体），实现双库隔离、五级信度、公开只读 fail-closed、反拟人四段式 Agent Skill 与 64 项单测。",
          href: "./cases/archive.html"
        },
        {
          title: "自有发布台（own-publisher）",
          meta: "Python · FastAPI · 26 MCP · 无头 Edge",
          desc: "自研多账号图文工作台与 26 工具 MCP Server，支持主色提取、无头 Edge 批出 3:4 组图与错峰排期，强核验计划编号、配备独立防重复库、上传证据探针与恢复守卫，通过 14 模块 165 项离线单测。",
          href: "./cases/publisher.html"
        },
        {
          title: "Voice Flow CN（开源）",
          meta: "Python · PySide6 · sherpa-onnx · VAD",
          desc: "开发 Windows 中文桌面声学工作台，打通本地离线与云端高精度识别自动回退、≤4 字直出旁路与底层防误切热键钩子，落地 KV-Cache 前缀保护（跨窗口延迟由 2.5–2.8s 回归 0.8–1.2s），配套 66 项 pytest 用例。",
          href: "./cases/voice-flow-cn.html"
        }
      ],
      achievements: [
        {
          title: "PI-DeepONet 跨物性等预算低秩微调参数分配研究",
          meta: "硕士课题（待投稿）",
          desc: "跨 1D/2D 四类周期 PDE 共 20 个偏离源工况与 3 独立源模型受控实证：5% 主预算下均衡分配 α=0.5 在 9/20 工况最优且从不最差，跨工况最大相对误差增幅仅 16.64%（其余 28.67%–168.88%），四类方程误差降 64.2%–90.3%，低扩散 2D Allen–Cahn 自由能上升区间由 2,610 降至 1.0。",
          href: "./cases/deeponet-lora.html"
        },
        {
          title: "《两个非单调点 PM 函数的非单调高度》",
          meta: "第三作者 · 期刊论文",
          desc: "发表于《数学的实践与认识》，2024 年 4 月，第 54 卷第 4 期。"
        },
        {
          title: "浙江省第十二届大学生统计调查方案设计大赛",
          meta: "省级一等奖",
          desc: "2023 年浙江省“民生民意杯”本科组，团队成员。"
        }
      ],
      skills: [
        { title: "AI 与 Agent 工程", tools: "Multi-Agent 调度、MCP Server、KV-Cache 保护、SQLite FTS5/BM25、sherpa-onnx" },
        { title: "全栈与桌面开发", tools: "Python、FastAPI、SQLite、PySide6、WebView2、React/TypeScript、无头浏览器自动化" },
        { title: "科学计算与方法", tools: "PyTorch、DeepONet、LoRA 低秩微调、拟谱法 PDE 数值实验、受控基准评估" }
      ]
    },
    en: {
      name: "Xu Pusen",
      alt: "许璞森",
      role: "M.S. Student in Computational Mathematics · AI Application Engineering & Product Practice",
      intro: "Combining computational mathematics rigor with end-to-end AI engineering across personal knowledge systems, multi-agent routing, MCP toolchains, traceable retrieval, and human-in-the-loop product design.",
      headings: ["Education", "Selected Projects & Interactive Showcases", "Research & Honors", "Technical Stack"],
      linkLabel: "Open →",
      schools: [
        { title: "Henan Normal University", desc: "M.S. Student in Computational Mathematics", meta: "Sep 2025 – Present" },
        { title: "Jiaxing University", desc: "B.S. in Mathematics and Applied Mathematics", meta: "Sep 2021 – Jun 2025" }
      ],
      apps: [
        {
          title: "Second Brain (Personal Knowledge System)",
          meta: "Markdown/Git · Feishu · BM25",
          desc: "Built a vendor-neutral Markdown + Git asset base (6 evergreen topic notes, 16 verified playbooks, 71 audit logs) with daily curation, 30-day video backfill, index-excluded BM25 cross-checks, and 6-rule deterministic linting.",
          href: "./cases/second-brain.html"
        },
        {
          title: "Chief-of-Staff Skill (Multi-Agent Routing)",
          meta: "Multi-Agent · Cost Control · QA",
          desc: "Designed 4-tier task sizing and 5-tier capability routing (frontier models for templates, lightweight workers for batched delivery) with 5-minute cache protection, circuit breakers, handoffs, and zero-fork independent QA.",
          href: "./cases/chief-of-staff.html"
        },
        {
          title: "ZXF Knowledge Archive",
          meta: "Python · SQLite FTS5 · WebView2 · Skill",
          desc: "Built a traceable archive (23,858 public evidence records, 1,463 sources, 287 decision frameworks, 858 entities) with dual-vault isolation, fail-closed read-only mode, 5-tier grading, desktop app, and 64 tests.",
          href: "./cases/archive.html"
        },
        {
          title: "Own Publisher (own-publisher)",
          meta: "Python · FastAPI · 26 MCP · Edge",
          desc: "Built a multi-account workbench and 26-tool MCP server with palette extraction, headless Edge 3:4 rendering, peak scheduling, ID-confirmed publishing gates, dedup/upload/restore guards, and 165 offline tests.",
          href: "./cases/publisher.html"
        },
        {
          title: "Voice Flow CN (Open Source)",
          meta: "Python · PySide6 · sherpa-onnx",
          desc: "Built an open-source Windows dictation studio combining offline sherpa-onnx and cloud ASR fallback, KV-cache prefix protection (cutting cross-window latency from 2.5–2.8s to 0.8–1.2s), <=4-char bypass, and 66 pytest cases.",
          href: "./cases/voice-flow-cn.html"
        }
      ],
      achievements: [
        {
          title: "Allocating Low-Rank Parameters for Fine-Tuning PI-DeepONets",
          meta: "M.S. Manuscript (Pre-Submission)",
          desc: "Benchmarked five equal-budget LoRA splits across four 1D/2D periodic PDEs (20 target cases, 3 source models): balanced split (α=0.5) achieves lowest mean error in 9/20 cases with 16.64% max excess error (vs. 28.67%–168.88%), cuts mean errors by 64.2%–90.3%, and reduces 2D Allen–Cahn energy rises from 2,610 to 1.0.",
          href: "./cases/deeponet-lora.html"
        },
        {
          title: "Nonmonotonicity Height of PM Functions with Two Non-Monotone Points",
          meta: "Third Author",
          desc: "Published in Mathematics in Practice and Theory, Vol. 54, No. 4, April 2024."
        },
        {
          title: "12th Zhejiang Provincial Statistical Survey Design Competition",
          meta: "First Prize",
          desc: "Provincial undergraduate team award, 2023."
        }
      ],
      skills: [
        { title: "AI & Agent Systems", tools: "Multi-Agent Routing, MCP Servers, KV-Cache Protection, SQLite FTS5/BM25, sherpa-onnx" },
        { title: "Full-Stack & Desktop", tools: "Python, FastAPI, SQLite, PySide6, WebView2, React/TypeScript, Headless Browser Testing" },
        { title: "Scientific ML", tools: "PyTorch, DeepONet, LoRA Fine-Tuning, Spectral PDE Benchmarks, Controlled Empirical Evaluation" }
      ]
    }
  },

  assistant: {
    intro: "这里是纯前端站内问答，只根据本页公开资料本地匹配作答，不调用外部模型，也不保存输入。",
    starters: [
      "核心项目里哪五个最值得先看？",
      "总管技能是怎么省额和质检的？",
      "第二大脑有哪些自动化链路？",
      "自有发布台和原话库有什么亮点？",
      "介绍一下 DeepONet 科研成果",
      "怎么下载中英文单页简历？"
    ],
    qa: [
      {
        keywords: ["推荐", "核心", "项目", "作品", "五个", "目录"],
        answer: "「核心项目」收口为五个独立交互网页：① 第二大脑（跨模型个人知识与飞书自动化）；② 总管技能（Multi-Agent 五级能力路由与独立质检控制台）；③ 张雪峰原话库（23,858 条证据、双库隔离与五级信度研究台）；④ 自有发布台（26 个 MCP 工具与人工终审工作台）；⑤ Voice Flow CN（开源桌面声学试说台）。底部折叠栏还保留 7 项轻量工具（含自研职脉 JobPulse 底座演示）。"
      },
      {
        keywords: ["总管", "aaa", "调度", "省额", "缓存", "质检"],
        answer: "总管技能面向单人多 Agent 协作：按任务定级（S/M/L/XL）与五级通用能力梯度（T1–T5），坚持旗舰模型定样板、轻量主力按样板量产，配套 5 分钟 Prompt Cache 保护、步数预算上限、Straggler Cancel 与零-fork 独立质检及两轮熔断。点进「总管技能」可交互模拟并自定义任务定级试算。"
      },
      {
        keywords: ["第二大脑", "飞书", "撞火花", "武器库", "早报"],
        answer: "第二大脑以纯 Markdown + Git 建不绑定厂商的个人知识与经验底座（已沉淀 6 篇常青主题知识、16 篇验证武器与 71 条审计日志），串联每日早报筛选、YouTube 30 天回溯、飞书私聊收发、每日 BM25 反向撞火花与零 AI 六项体检。点进「第二大脑」即可体验撞火花与知识库实时联动。"
      },
      {
        keywords: ["发布台", "own-publisher", "mcp", "排期", "终审"],
        answer: "自有发布台（own-publisher）是自研本地多账号图文工作台与 26 工具 MCP Server：AI 负责配色提取、无头 Edge 批出 3:4 组图和峰值排期，但发布前强制人工逐页看图与确认编号门禁，并配套独立防重复库、上传证据探针、恢复守卫与 14 模块 165 项离线单测。"
      },
      {
        keywords: ["原话", "张雪峰", "反拟人", "信度", "时间戳"],
        answer: "原话库 2026-12-18 本地公开库含 23,858 条归档证据、1,463 份来源、287 篇条件框架与 858 个实体，采用双库隔离、SQLite FTS5 毫秒级检索、公开只读 fail-closed 与五级信度分层，坚持第三人称反拟人研究视角。网页版使用自编合规示例，不含真人原话或音频。"
      },
      {
        keywords: ["voice", "语音", "口述", "sherpa", "桌面"],
        answer: "Voice Flow CN 是开源 Windows 桌面声学工作台（PySide6 + sherpa-onnx + Silero VAD，66 项 pytest 用例），支持本地离线与云端识别自动回退、KV-Cache 固定前缀保护（原机跨窗口延迟由 2.5–2.8s 回归 0.8–1.2s）、≤4 字直出旁路、毫秒级耗时拆解与原稿并排对照。"
      },
      {
        keywords: ["deeponet", "lora", "科研", "论文", "数学", "pde", "学历", "获奖"],
        answer: "切到「科研」可看 PI-DeepONet + LoRA 硕士课题（4 类 PDE 共 20 个偏离源工况，5% 主预算下均衡分配 α=0.5 跨工况最大相对误差增幅仅 16.64%，四类方程平均误差降 64.2%–90.3%，低扩散二维 Allen–Cahn 自由能上升区间由 2,610 降至 1.0，待投稿）以及《数学的实践与认识》第三作者论文；切到「履历」可看硕士在读/本科与省级一等奖时间线。"
      },
      {
        keywords: ["简历", "pdf", "下载", "打印", "联系", "github"],
        answer: "切到最后一栏「在线简历」可切换中英文、打印 A4 或下载单页精排中文/英文 PDF（项目直连专属展示页）；「认识我」里提供 GitHub 与主页链接。"
      }
    ],
    fallback: "本页公开资料未涵盖该问题，可以试试问「五个核心项目」「总管技能」「第二大脑」「自有发布台」「原话库」「DeepONet 科研」或「简历 PDF」。"
  }
};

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
    tagline: "你好，我是许璞森。",
    siteUrl: "https://xupusen.github.io/",
    githubUrl: "https://github.com/xuy031045-maker",
    githubHandle: "@xuy031045-maker",
    aboutParagraphs: [
      "我本科在嘉兴大学读数学与应用数学，现在在河南师范大学读计算数学，研二。平时除了写论文，我还喜欢给自己做点小工具。",
      "写论文的时候，我常常记得在哪儿看过一句话，可真要用的时候，翻半天也找不到。后来我给自己搭了个知识库，叫「第二大脑」。现在随手往飞书里一发，过些日子还能顺着笔记找回原文。",
      "还有些想法，说出来挺顺，一敲键盘就卡住了。我就做了个中文语音输入工具 Voice Flow CN。它把我说的原话和润色后的版本并排放着，哪句改得不像我了，一眼就能看出来。"
    ],
    capabilities: [
      { title: "个人 AI 系统", tools: "Markdown/Git · 飞书桥接 · 定时调度 · BM25 反向撞火花", href: "./cases/second-brain.html" },
      { title: "多模型编排", tools: "四档定级 · 分档省额 · Prompt Cache 保护 · 独立质检", href: "./cases/chief-of-staff.html" },
      { title: "数据与溯源", tools: "Python · SQLite · 双库隔离 · 五级信度 · Agent CLI", href: "./cases/archive.html" },
      { title: "MCP 工作台", tools: "FastAPI · MCP Server · 无头 Edge · 人工终审门禁", href: "./cases/publisher.html" },
      { title: "桌面声学", tools: "PySide6 · sherpa-onnx · Silero VAD · KV-Cache 前缀保护", href: "./cases/voice-flow-cn.html" },
      { title: "计算数学", tools: "PyTorch · DeepONet · LoRA · 拟谱法 PDE 受控实证", href: "./cases/deeponet-lora.html" }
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
        label: "中文简历 PDF",
        handle: "resume-zh.pdf",
        desc: "一页中文简历，点项目名可以看详情",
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
    headline: "我真在用的五件工具",
    lede: "读论文、管多 Agent、找实习时，同一件麻烦撞上两三次，我就干脆自己写个顺手的工具。下面五张卡都连着可直接试玩的界面，点进去亲手按两下，比看十页 PPT 直观。",
    footnote: "所有演示均使用脱敏或虚构样本，在浏览器本地运行，不连接我的私人账号、笔记库或外部模型。",
    coreCases: [
      {
        id: "second-brain",
        groupKey: "bridge",
        mark: "01 · 跨模型个人笔记",
        name: "第二大脑",
        summary: "昨天踩平的坑，换个 AI 助手又得从头交代一遍。我用 Markdown 和 Git 搭了套不绑平台的笔记库，接上飞书收发和每日「撞火花」，让旧经验主动冒出来。",
        tags: ["Markdown + Git", "飞书收发", "每日撞火花"],
        caseUrl: "./cases/second-brain.html",
        actionLabel: "看一条笔记怎么撞出火花"
      },
      {
        id: "chief-of-staff",
        groupKey: "chief-of-staff",
        mark: "02 · 多 Agent 调度",
        name: "总管技能",
        summary: "同时使唤几个 AI 干活，最怕贵的模型打杂、便宜的模型乱写。我先让强模型立好样板，再派轻量助手按样板铺量，最后换个不带上下文的助手独立把关。",
        tags: ["旗舰定样板", "分档省额度", "独立把关"],
        caseUrl: "./cases/chief-of-staff.html",
        actionLabel: "试着给 AI 拆一次活"
      },
      {
        id: "archive",
        groupKey: "archive",
        mark: "03 · 可溯源原话检索",
        name: "张雪峰原话库",
        summary: "刷到一句「千万别报某专业」，光看切片很容易被带偏。搜学校或专业，能顺着时间戳翻回当时他在回答什么分数、什么家境的考生，把建议放回前提里看。",
        tags: ["按前提回溯", "五级信度", "反拟人检索"],
        caseUrl: "./cases/archive.html",
        actionLabel: "顺着原话查回上下文"
      },
      {
        id: "publisher",
        groupKey: "publisher",
        mark: "04 · 多账号图文工作台",
        name: "自有发布台",
        summary: "自己手动配图、排期太耗神，交给全自动脚本又怕静默发错图。我把出图和错峰排期交给本地工具，但在点下「发布」前设了道绕不过去的人工看图确认。",
        tags: ["批量出图", "错峰排期", "人工终审门禁"],
        caseUrl: "./cases/publisher.html",
        actionLabel: "进工作台审一篇待发稿"
      },
      {
        id: "jobpulse",
        groupKey: "jobpulse",
        mark: "05 · 本地求职情报中心",
        name: "职脉 JobPulse",
        summary: "找实习那阵，每天在几十个官网和表格间切到眼花，还总撞见混进来的「假实习」。我写了这套本地筛岗台：按简历算五维匹配分、起草招呼语，再把投递进展收进看板。",
        tags: ["过滤假实习", "五维匹配分", "四列投递看板"],
        caseUrl: "./cases/jobpulse.html",
        actionLabel: "挑个岗位算算匹配分"
      }
    ]
  },

  researchPage: {
    highlight: {
      kicker: "硕士课题 · 2026.12.18 修订 · 待投稿",
      title: "PI-DeepONet 跨工况低秩微调的参数分配",
      summary: "当偏微分方程的黏度或扩散系数改变，预训练神经算子往往难以直接外推。若把低秩微调（LoRA）限定在约 5% 的等参数预算内，该如何权衡初值编码（Branch）与时空基函数（Trunk）的参数占比？我在 4 类周期方程、共 20 个新工况下，对照了五档分配方案。",
      finding: "按物理验证损失早停时，近似均分（α = 0.5）在 9/20 个工况下取得最低平均误差且从未垫底；相对各工况最优方案，其最坏情况的相对误差增幅仅为 16.64%，远低于其余四档的 28.67%–168.88%。相较源模型直接外推，四类方程的平均预测误差降低 64.2%–90.3%。",
      figureSrc: "./art/deeponet-hero.png",
      figureAlt: "低扩散二维 Allen–Cahn 相场末态对比与水平截线界面交点演化图",
      figureCaption: "低扩散二维 Allen–Cahn 相场（ν = 0.005）代表性算例：直接外推在 t = 0.20 即丢失水平截线上的小相区双交点，近似均分（α = 0.5）将这一失守时刻推迟至 t = 0.96（参考解全程保留），全时空相对误差由 51.1% 降至 17.0%。",
      detailUrl: "./cases/deeponet-lora.html",
      detailLabel: "查看完整实验图表与适用边界"
    },
    publications: [
      {
        year: "2024.04",
        role: "期刊论文",
        title: "两个非单调点 PM 函数的非单调高度",
        venue: "《数学的实践与认识》",
        citation: "2024 年第 54 卷第 4 期，第 215–220 页",
        url: "https://kns.cnki.net/kns8s/search?kw=%E4%B8%A4%E4%B8%AA%E9%9D%9E%E5%8D%95%E8%B0%83%E7%82%B9PM%E5%87%BD%E6%95%B0%E7%9A%84%E9%9D%9E%E5%8D%95%E8%B0%83%E9%AB%98%E5%BA%A6",
        note: "将函数的输出反复代回自身（迭代）时，图像上由升转降或由降转升的转折点可能不断增多；「非单调高度」刻画的正是转折点数量不再增加所需的迭代步数。本文针对初始含两个转折点的分段单调（PM）函数，考察其在反复迭代下转折点数量从哪一步起趋于稳定。"
      }
    ]
  },

  journey: [
    {
      period: "2026.12",
      place: "“华为杯”第二十三届中国研究生数学建模竞赛",
      role: "全国二等奖 · 团队成员"
    },
    {
      period: "2025.09 — 至今",
      place: "河南师范大学",
      role: "计算数学 · 硕士研究生在读",
      emblem: "henan"
    },
    {
      period: "2024.04",
      place: "《两个非单调点 PM 函数的非单调高度》",
      role: "期刊论文 · 《数学的实践与认识》，2024 年第 54 卷第 4 期，第 215–220 页"
    },
    {
      period: "2023",
      place: "浙江省第十二届大学生统计调查方案设计大赛",
      role: "省级一等奖 · “民生民意杯”本科组 · 团队成员"
    },
    {
      period: "2021.09 — 2025.06",
      place: "嘉兴大学",
      role: "数学与应用数学 · 本科",
      emblem: "jiaxing"
    }
  ],

  resume: {
    zh: {
      name: "许璞森",
      alt: "Xu Pusen",
      role: "计算数学硕士在读 · AI 应用工程与产品实践",
      intro: "习惯把科研、学习与求职中的高频卡点，用 Python 和 AI 做成顺手可靠、结果有据可查的工具。",
      headings: ["教育经历", "核心项目", "科研与荣誉", "专业技能"],
      linkLabel: "查看 →",
      schools: [
        { title: "河南师范大学", desc: "计算数学 · 硕士研究生（在读）", meta: "2025.09 — 至今" },
        { title: "嘉兴大学", desc: "数学与应用数学 · 本科", meta: "2021.09 — 2025.06" }
      ],
      apps: [
        {
          title: "第二大脑",
          meta: "个人知识管理",
          desc: "收藏的文章和解题心得常散落在聊天记录里，过后难找。接入飞书后，随手发去的资料会自动归类并提醒更新相关旧笔记，检索时还能从每条笔记直达原文出处。",
          href: "./cases/second-brain.html"
        },
        {
          title: "总管技能",
          meta: "多 AI 协作",
          desc: "为避免大批量 AI 任务跑偏返工，设计了一套自动分工机制：先由高能力模型定好标准样例，再交轻量模型批量执行，最后由独立模型复查验收，兼顾产出质量与调用成本。",
          href: "./cases/chief-of-staff.html"
        },
        {
          title: "张雪峰原话库",
          meta: "升学与就业信息查询",
          desc: "短视频切片常漏掉建议的适用前提。整理 23,858 条公开归档记录，支持按院校或专业检索，直接回看原话出处与前后对话，帮考生和家长判断建议是否适合自己。",
          href: "./cases/archive.html"
        },
        {
          title: "自有发布台",
          meta: "多账号图文发布",
          desc: "面向多账号图文发布，把繁琐的逐张做图与排期收拢为一套流程：整理一次文稿即可批量出图并自动排期，发布前仍由本人核对账号与内容，确认后再发出。",
          href: "./cases/publisher.html"
        },
        {
          title: "职脉 JobPulse",
          meta: "本地求职工具 · 在线演示",
          desc: "免去校招逐家翻官网的繁琐，直连近 200 家企业官网与常用招聘渠道，稳定汇总 2,500+ 在招岗位（含 600+ 实习岗），支持按简历筛选、一键生成招呼语并导出投递记录。",
          href: "./cases/jobpulse.html"
        }
      ],
      achievements: [
        {
          title: "物理参数变化下的 PI-DeepONet 低成本微调研究",
          meta: "硕士课题",
          desc: "通过 LoRA 仅微调约 5% 参数，在 4 类偏微分方程、20 个新工况下系统对比不同模块的参数分配策略。结果显示均衡分配在 9 个工况下误差最低且从未垫底；相较直接外推，各类方程平均误差降低 64%–90%，二维相场模拟的能量演化更稳定。",
          href: "./cases/deeponet-lora.html"
        },
        {
          title: "《两个非单调点 PM 函数的非单调高度》",
          meta: "期刊论文",
          desc: "《数学的实践与认识》，2024 年第 54 卷第 4 期，第 215–220 页。"
        },
        {
          title: "2026 年“华为杯”第二十三届中国研究生数学建模竞赛",
          meta: "全国二等奖",
          desc: "2026 年 12 月 · 团队成员"
        },
        {
          title: "浙江省第十二届大学生统计调查方案设计大赛",
          meta: "省级一等奖",
          desc: "2023 年 · 本科组 · 团队成员"
        }
      ],
      skills: [
        { title: "AI 应用开发", tools: "大模型接口接入与提示词设计、多 AI 协同调度、文档检索与溯源、日常工作流自动化" },
        { title: "软件与网页开发", tools: "Python、HTML / CSS / JavaScript、前后端网页开发、桌面实用工具开发、网页数据采集" },
        { title: "建模与科学计算", tools: "PyTorch、深度学习模型轻量化微调、偏微分方程数值计算、数据分析与数学建模" }
      ]
    },
    en: {
      name: "Xu Pusen",
      alt: "许璞森",
      role: "M.S. Student in Computational Mathematics · Applied AI & Product Development",
      intro: "I turn everyday friction in research, study, and job search into practical, source-traceable Python and AI tools.",
      headings: ["Education", "Selected Projects", "Research & Awards", "Technical Skills"],
      linkLabel: "View →",
      schools: [
        { title: "Henan Normal University", desc: "M.S. Student in Computational Mathematics", meta: "Sep 2025 – Present" },
        { title: "Jiaxing University", desc: "B.S. in Mathematics and Applied Mathematics", meta: "Sep 2021 – Jun 2025" }
      ],
      apps: [
        {
          title: "Second Brain",
          meta: "Personal Knowledge Management",
          desc: "Built a Feishu-connected knowledge workflow that captures articles and study notes from chat, auto-sorts topics, flags older notes to update, and links every entry back to its source.",
          href: "./cases/second-brain.html"
        },
        {
          title: "Chief of Staff",
          meta: "Multi-AI Workflow",
          desc: "Designed a staged multi-AI workflow to cut rework and API costs: a stronger model sets the standard, lighter models run the batch, and an independent model verifies the results.",
          href: "./cases/chief-of-staff.html"
        },
        {
          title: "Zhang Xuefeng Archive",
          meta: "Education & Career Archive",
          desc: "Indexed 23,858 archived public records so students and parents can search by school or major, trace full surrounding exchanges, and check whether advice from short clips truly fits them.",
          href: "./cases/archive.html"
        },
        {
          title: "Own Publisher",
          meta: "Multi-Account Publishing",
          desc: "Created a multi-account publishing tool that turns one draft into formatted image sets and staggered schedules, with a mandatory manual check on account and visuals before anything goes live.",
          href: "./cases/publisher.html"
        },
        {
          title: "JobPulse",
          meta: "Local Job Search · Live Demo",
          desc: "Developed a local job tracker aggregating 2,500+ openings (600+ internships) from nearly 200 company career sites and major boards, with resume-based filtering, one-click outreach drafts, and application exports.",
          href: "./cases/jobpulse.html"
        }
      ],
      achievements: [
        {
          title: "Adapting PI-DeepONet to New Physical Parameters with LoRA",
          meta: "Master's Research",
          desc: "Compared ways to allocate a ~5% LoRA parameter budget across model components over 20 new cases spanning four PDE types. A balanced split ranked first in 9 of 20 cases and never last, cutting mean error by 64%–90% over direct extrapolation and stabilizing energy evolution in 2D phase-field simulations.",
          href: "./cases/deeponet-lora.html"
        },
        {
          title: "Nonmonotonicity Height of PM Functions with Two Non-Monotone Points",
          meta: "Journal Paper",
          desc: "Mathematics in Practice and Theory, 54(4), 215–220 (2024)."
        },
        {
          title: "23rd Huawei Cup China Graduate Mathematical Contest in Modeling",
          meta: "National Second Prize",
          desc: "December 2026 · Team member"
        },
        {
          title: "12th Zhejiang Provincial Statistical Survey Design Competition",
          meta: "Provincial First Prize",
          desc: "2023 · Undergraduate division · Team member"
        }
      ],
      skills: [
        { title: "Applied AI", tools: "LLM API integration, prompt design, multi-AI workflows, traceable search, and automation" },
        { title: "Software & Web", tools: "Python, HTML/CSS/JS, full-stack web development, desktop tools, and web scraping" },
        { title: "Scientific Computing", tools: "PyTorch, LoRA fine-tuning, PDE solvers, data analysis, and mathematical modeling" }
      ]
    }
  },

  assistant: {
    intro: "你好，想先了解什么？可以点下面的问题，也可以直接输入项目名。",
    starters: ["如何联系我", "简历在哪儿？", "先看哪个项目？", "第二大脑怎么用？", "你研究什么？"],
    qa: [
      {
        keywords: ["联系", "邮箱", "邮件", "微信", "怎么找你", "电话", "手机号", "email", "e-mail", "wechat"],
        answer: "谢谢你来找我！也欢迎先去我的 GitHub 看看。\n邮箱：待补充\n微信：待补充",
        github: true
      },
      {
        keywords: ["简历", "pdf", "下载", "打印", "cv"],
        answer: "在「认识我」里点中文或英文简历就能打开 PDF。想直接打印，可以去「在线简历」。"
      },
      {
        keywords: ["第二大脑", "知识库", "笔记", "飞书"],
        answer: "我把想留的资料发到飞书，再整理成能搜到的笔记。下次碰到类似的问题，可以翻出上次的做法和原文。"
      },
      {
        keywords: ["原话", "张雪峰", "出处"],
        answer: "想知道张雪峰当时怎么说的，可以在原话库里搜学校或专业，再看出处和上下文。"
      },
      {
        keywords: ["总管", "多模型", "协作", "多AI"],
        answer: "我用「总管技能」给几个 AI 分工。比如先让一个做出样例，另一个照着做，最后再换一个独立检查。"
      },
      {
        keywords: ["发布", "图文", "排期"],
        answer: "我用自有发布台给图文配色、排版，安排不同账号的发布时间。发出去之前，还得我点头。"
      },
      {
        keywords: ["语音", "voice", "输入法"],
        answer: "Voice Flow CN 是我做的 Windows 中文语音输入工具。说完一句话，可以对照原稿和润色稿，自己选用哪一版。在「核心项目」下方展开「其他 7 项实践工具」就能试试。"
      },
      {
        keywords: ["职脉", "找岗", "jobpulse", "05"],
        answer: "职脉是我做的找岗工具。在「核心项目」里点第 05 项，就能看演示。"
      },
      {
        keywords: ["研究生", "学校", "本科", "学历", "毕业", "你是谁"],
        answer: "我是许璞森，本科在嘉兴大学学数学与应用数学，现在在河南师范大学读计算数学，研二。"
      },
      {
        keywords: ["研究", "科研", "论文", "deeponet", "lora", "微调"],
        answer: "我研究物理信息神经算子的低秩微调。比如流体黏度变了，只能调整少量参数时，把它们分给模型的哪一部分，预测会更准？"
      },
      {
        keywords: ["github", "代码", "开源"],
        answer: "可以去我的 GitHub 看看公开的代码。",
        github: true
      },
      {
        keywords: ["项目", "作品", "先看", "推荐"],
        answer: "建议先看「第二大脑」，里面有我平时整理资料的办法。想试试从一句话查回出处，可以看「张雪峰原话库」。"
      }
    ],
    fallback: "这题我还没写过答案。可以换个关键词试试，比如「语音」「科研」或「联系」。"
  }
};

/**
 * 张雪峰原话库（ZXF Knowledge Archive）简历展示版前端交互模块
 * 还原桌面 WebView2 研究台风格：
 * 1) 极简检索（工具栏仅挂载一次，确保中文 IME 组合输入不被打断）+ 领域过滤胶囊 + 五级信度开关
 * 2) 左侧命中列表（6 条自编合规升学方法论示例，虚构出处与时间戳，零真人语料/零音频）
 * 3) 右侧上下文核查面板：支持切换「上下文时间轴」与「Agent Skill 四段式输出预览」
 */
(function () {
  "use strict";

  const TIER_META = {
    TIER_0: {
      code: "TIER_0",
      label: "TIER_0 · 一级发布",
      badgeClass: "arc-tier--t0",
      weight: "权重 1.0",
      definition: "公开专栏或正式出版物级别的方法论文本，附有明确版本与日期，可作为基础框架直接溯源引用。",
      rule: "可直接溯源引用，仍需附带前提条件与出版年份。",
      isPool: false
    },
    TIER_1: {
      code: "TIER_1",
      label: "TIER_1 · 带时间点示例",
      badgeClass: "arc-tier--t1",
      weight: "权重 0.9",
      definition: "带起始时间戳字段的结构化片段，支持一键展开前后文语境复核。",
      rule: "区分“含起始时间戳字段”与“已完成人工逐条复核”，不可将有时间定位等同于绝对结论。",
      isPool: false
    },
    TIER_2: {
      code: "TIER_2",
      label: "TIER_2 · 二手整理",
      badgeClass: "arc-tier--t2",
      weight: "权重 0.65",
      definition: "公开访谈提炼或研究笔记转述整理，保留推理链条但非逐字记录。",
      rule: "展示时强制标明“转述/整理”属性，禁止冒充第一手原话。",
      isPool: false
    },
    REF_UNVERIFIED: {
      code: "REF_UNVERIFIED",
      label: "REF_UNVERIFIED · 低权重线索池",
      badgeClass: "arc-tier--ref",
      weight: "权重 0.2",
      definition: "尚未核验原始出处的低权重候选线索池，默认检索不召回。",
      rule: "仅作线索对照参考，严禁当作已核实依据或正面建议背书。",
      isPool: true
    },
    QUARANTINE_SUSPECT: {
      code: "QUARANTINE_SUSPECT",
      label: "QUARANTINE_SUSPECT · 伪造/断章隔离区",
      badgeClass: "arc-tier--q",
      weight: "隔离拦截（权重 0）",
      definition: "疑似营销号拼凑、掐头去尾或偷换前提的高风险片段隔离区。",
      rule: "默认被研究台拦截，不进入正面建议输出；仅在开启隔离区对比时用于反向辟谣核查。",
      isPool: true
    }
  };

  const DOMAINS = ["全部", "专业选择", "考研策略", "就业现实", "辟谣核查"];
  const QUICK_TERMS = ["专业选择", "可迁移", "跨考", "04:18", "辟谣", "绝对化"];

  /**
   * 6 条自编合规升学方法论与资料核查示例（完全虚构文本与时间戳，不含任何真人语料）
   */
  const RECORDS = [
    {
      id: "ex-major-matrix",
      domain: "专业选择",
      tier: "TIER_0",
      source: "自编升学方法论指南（示例卷）",
      year: "2026 示例版",
      verifyStatus: "已标注结构化出处 · 演示样本",
      stamp: "02:15",
      title: "专业选择的“行业周期 × 地域产业”二维评估框架",
      premise: "分数段在中上游、暂未明确深造去向的理科考生家庭。",
      hitIndex: 2,
      timeliness: "产业景气度与教育部本科专业目录每年调整，2026 年后志愿填报前须核对最新招生章程与当地招聘需求。",
      skillPreview: {
        cmd: "zxf query-for-agent --query \"专业选择 行业周期 地域产业\" --domain majors",
        s1: "根据自编研究档案记录（TIER_0 · 权重 1.0 · 02:15），该框架建议中上游理科考生先锁定未来 3–5 年的落脚城市产业结构，再交叉筛选目标院校在当地的校友与实习承载力。",
        s2: "反例与演变边界：若考生已有明确读博或跨区域全国联考规划（如顶尖基础科研院所），本地产业约束权重显著下降，该框架不应机械套用。",
        s3: "当下时效提醒：产业景气度与高校招生目录逐年变动，请交叉核对目标高校最新《毕业生就业质量报告》与当季招聘公告。",
        s4: "多元视角平衡：实用主义框架侧重降低就业下限风险，仍需结合考生真实学科兴趣、长期成长意愿与家庭承受度综合权衡。"
      },
      cues: [
        { time: "01:42", text: "很多家长看专业只看名称热不热，甚至把十年前的榜单直接拿来用，这是最容易踩坑的地方。" },
        { time: "01:58", text: "评价一个工科或交叉学科，至少要先拆开两个前提：毕业后去什么行业、打算留在哪座城市发展。" },
        { time: "02:15", text: "真正稳妥的做法是用“行业周期 × 地域产业”两张表交叉筛选：先看岗位是否依赖本地实体配套，再看该校在这个城市的校友与实习承载力。" },
        { time: "02:34", text: "比如同样的自动化或电气类方向，在制造业基地城市和纯消费服务型城市，实习机会和起薪中位数差异非常明显。" },
        { time: "02:51", text: "所以不要脱离城市产业结构空谈专业好坏，先定未来三到五年的落脚区域，专业排序自然就清晰了。" }
      ]
    },
    {
      id: "ex-employment-skills",
      domain: "就业现实",
      tier: "TIER_1",
      source: "自编志愿与就业分析教程（示例片段 A）",
      year: "2025 示例录屏",
      verifyStatus: "含起始时间戳 · 待复核演示状态",
      stamp: "04:18",
      title: "普通家庭容错率有限时，优先考察“可迁移硬技能”",
      premise: "无特定行业人脉托底、需要本科毕业后直接具备就业竞争力的家庭。",
      hitIndex: 2,
      timeliness: "不同省份制造、能源与数字基础设施招聘门槛会随年度校招指标浮动，请以目标用人单位当季公告为准。",
      skillPreview: {
        cmd: "zxf query-for-agent --query \"普通家庭 容错率 可迁移硬技能\" --domain employment_jobs",
        s1: "据自编研究档案录屏定位片段（TIER_1 · 权重 0.9 · 04:18，标注为含时间戳示例），针对无行业人脉托底家庭，建议优先考察工程制图、代码开发、数据分析等跨行业可迁移硬技能。",
        s2: "反例与演变边界：片段后文（04:55）明确补充，这属于降低下限风险的保守策略，并非否定基础学科对有明确科研志趣学生的价值。",
        s3: "当下时效提醒：AI 工具普及正重塑部分初阶技能的门槛与供需结构，需结合 2026+ 校招技术栈要求动态核验。",
        s4: "多元视角平衡：档案视角偏向普通家庭稳健保下限，不构成唯一人生标准；决策前请核实个人学习优势与职业内驱力。"
      },
      cues: [
        { time: "03:50", text: "家庭资源不同，选专业时的试错空间完全不一样，讨论路线之前必须先把容错率摆在桌面上。" },
        { time: "04:04", text: "如果家里没有现成的行业渠道可以对接，尽量少选高度依赖单一赛道或非标准化人脉积累的方向。" },
        { time: "04:18", text: "优先看那些自带“可迁移硬技能”的专业：即便第一份工作不理想，工程制图、代码开发、数据分析或规范写作能力也能平滑切换到相邻行业。" },
        { time: "04:36", text: "反过来，如果一个专业四年学完只剩泛泛的通识概念，又没有考公或深造的明确把握，毕业季就会非常被动。" },
        { time: "04:55", text: "注意这只是降低下限风险的保守策略，并非否定基础学科对有科研志趣学生的价值。" }
      ]
    },
    {
      id: "ex-postgrad-cross",
      domain: "考研策略",
      tier: "TIER_1",
      source: "自编升学方法论教程（示例片段 B）",
      year: "2026 示例录屏",
      verifyStatus: "含起始时间戳 · 已核对示例逻辑",
      stamp: "07:42",
      title: "双非跨考热门方向前，先把报录比与复试专业课成本算清",
      premise: "本科非目标学科、距离初试不足 10 个月且计划冲击一志愿上岸。",
      hitIndex: 1,
      timeliness: "近年来多所高校调整自命题科目与推免比例，跨考门槛以目标学院最新招生简章及复试细则为准。",
      skillPreview: {
        cmd: "zxf query-for-agent --query \"双非 跨考 报录比 复试成本\" --domain kaoyan_strategy",
        s1: "根据自编档案记录（TIER_1 · 权重 0.9 · 07:42），在备考周期不足 10 个月时，建议先核查目标院系近三年报录比与推免占比，再测算补齐复试实验与专业课的真实时间成本。",
        s2: "反例与演变边界：若考生已具备跨学科竞赛/项目实证或预留了 18 个月以上系统补课周期，跨考失败风险显著降低，可不受该短周期结论限制。",
        s3: "当下时效提醒：多所高校近年推行统考科目调整与推免名额扩容，请以目标学院当年最新招生目录与复试方案为准。",
        s4: "多元视角平衡：投入产出比测算有助于规避盲目跟风，但若原专业确无发展意愿，可在做好调剂与就业双兜底的前提下审慎规划。"
      },
      cues: [
        { time: "07:24", text: "不少同学一拍脑袋就决定跨考热门工科或经管，只看了学长报喜的经验贴，却没看分母里有多少人陪跑。" },
        { time: "07:42", text: "决定跨考前必须做两件事：第一，拉出目标院系近三年的真实报录比和推免占比；第二，评估自己补齐核心专业课和复试实验项目的时间成本。" },
        { time: "08:01", text: "如果专业课跨度大到连复试基本实操都很难短时间补上，哪怕初试侥幸过线，在调剂和复试阶段也极容易吃亏。" },
        { time: "08:20", text: "有时候在本专业关联度最高的细分方向深造，反而比盲目追逐全网最热的跨考赛道更容易兑现结果。" }
      ]
    },
    {
      id: "ex-basic-science",
      domain: "专业选择",
      tier: "TIER_2",
      source: "自编公开访谈研究笔记（二手转述示例）",
      year: "2025 转述整理",
      verifyStatus: "二手转述 · 需对照一手前提",
      stamp: "11:05",
      title: "转述整理：基础学科的回报周期普遍长于应用工科",
      premise: "衡量“本科四年直出就业”还是“准备六到八年学术/研发培养周期”。",
      hitIndex: 1,
      timeliness: "二手整理稿可能省略现场追问细节，引用时须保留“转述”标注并补查原片或原始文本。",
      skillPreview: {
        cmd: "zxf query-for-agent --query \"基础学科 培养周期 应用工科\" --domain majors",
        s1: "【强制标注二手转述 · TIER_2 · 权重 0.65】据公开访谈研究笔记整理（11:05，非逐字原音），基础学科本科偏重理论奠基，通常需至硕博阶段才更顺畅对接高阶算法或研发岗。",
        s2: "反例与演变边界：整理笔记同时记录（11:26），对有抽象推导兴趣且家庭支持长期深造的学生，数理基础学科反而具备强跨界迁徙能力。",
        s3: "当下时效提醒：AI4Science、量化与大模型研发对数理底座需求呈结构分化，须结合目标院校培养方案与升学率核验。",
        s4: "多元视角平衡：本条目为二级转述记录，不可冒充本人逐字原话；决策时建议回查一手来源并评估个人深造规划。"
      },
      cues: [
        { time: "10:48", text: "（整理笔记）访谈中谈到数学、物理等基础学科时，并未笼统否定学科本身的重要性。" },
        { time: "11:05", text: "（转述核心）基础学科真正的门槛在于“长周期培养”：本科阶段偏重理论奠基，往往要读到硕士甚至博士后才能对接高阶研发或算法岗位。" },
        { time: "11:26", text: "（边界补充）如果学生本身对抽象推导有浓厚兴趣、家庭也支持继续深造，基础学科反而是极强的跨界跳板。" }
      ]
    },
    {
      id: "ex-unverified-rumor",
      domain: "就业现实",
      tier: "REF_UNVERIFIED",
      source: "匿名讨论区未核验帖（低权重线索池示例）",
      year: "2025 待核验线索",
      verifyStatus: "未核验 · 默认检索权重 0.2（不召回）",
      stamp: "00:00",
      title: "未核实转述：“某细分方向今年毕业起薪全部翻倍”",
      premise: "风险提示：缺少样本量、学校层次、城市分布与统计口径，无一手记录佐证。",
      hitIndex: 0,
      timeliness: "此类低权重线索仅保留在线索池用于比对排查，在默认研究模式中自动降权隐藏，避免误导决策。",
      skillPreview: {
        blocked: true,
        cmd: "zxf query-for-agent --query \"毕业起薪全部翻倍\"  # has_verified_hits=false",
        s1: "【自动拒答 · has_verified_hits = false】本地已核验档案（TIER_0 / TIER_1 / TIER_2）未命中可靠出处，仅在低权重线索池（REF_UNVERIFIED，权重 0.2）发现匿名传言，严禁当作已核实原话或正面依据引用。",
        s2: "缺失要素核查：该说法未给出样本量、院校档次、城市分布与统计中位数，存在明显幸存者偏差风险。",
        s3: "规范处理动作：Agent Skill 按硬性规则终止背书输出，提示用户查阅高校就业质量报告与企业官方校招薪酬区间，绝不脑补编造。"
      },
      cues: [
        { time: "00:00", text: "（未核验线索）网上匿名帖子称某专业今年秋招起步薪资普遍翻倍，只要选了就稳进头部大厂，但未提供任何校招报告或样本出处。" },
        { time: "00:00", text: "（研究台核查批注）缺失学校档次与前 10% 幸存者偏差说明，按规则归入 REF_UNVERIFIED，禁止作为正面建议引用。" }
      ]
    },
    {
      id: "ex-quarantine-clip",
      domain: "辟谣核查",
      tier: "QUARANTINE_SUSPECT",
      source: "营销号掐头去尾拼接示例（隔离区拦截）",
      year: "2026 辟谣样本",
      verifyStatus: "已隔离 · 仅用于反向辟谣核查",
      stamp: "09:14",
      title: "断章拼接核查：“某类专业绝对不能报”的完整前提还原",
      premise: "核查结果：网传 12 秒切片剪掉了前置定语，把“特定高学费且无本地产业承接时的避坑建议”篡改成了“所有考生一律禁报”。",
      hitIndex: 1,
      timeliness: "QUARANTINE_SUSPECT 严禁进入正面推荐流；仅当用户主动输入网传绝对化切片做真伪核验时，展示还原后的完整前提对比。",
      skillPreview: {
        blocked: true,
        cmd: "zxf query-for-agent --query \"某类专业绝对不能报\"  # verdict=quarantine_intercepted",
        s1: "【隔离拦截 · QUARANTINE_SUSPECT（权重 0）】该网传绝对化说法已命中伪造/断章隔离区，严禁进入正面建议流，仅以第三人称输出真伪对比核查。",
        s2: "被删前提还原：原上下文（08:52 / 09:33）严格限定于“刚过二本线、无法承担高额合作学费且无深造预算”条件；公办强校高分考生评估逻辑截然不同。",
        s3: "反拟人与合规声明：系统坚持第三人称档案核查视角，不模仿口头禅、不扩写未记录观点，提醒警惕 10 秒短视频切片制造的绝对化结论。"
      },
      cues: [
        { time: "08:52", text: "（被剪掉的前半句）前提说清楚：如果考生分数刚过二本线、家里又承担不起高额中外合作学费，也没有出国深造预算……" },
        { time: "09:14", text: "（被单独截取传播的片段）“那这个专业就千万别硬冲，纯属花钱买焦虑。”——网传切片把这半句单独拎出来，改写成“该专业一律不能报”。" },
        { time: "09:33", text: "（被剪掉的后半句）但如果是公办强校、分数够高且打算结合法务/行业背景深造，评估逻辑就完全是另一回事了。" }
      ]
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const q = (query || "").trim();
    if (!q) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      const re = new RegExp("(" + escapedQ + ")", "gi");
      return safe.replace(re, "<mark>$1</mark>");
    } catch (_) {
      return safe;
    }
  }

  function initArchiveWorkbench() {
    const root = document.getElementById("archiveWorkbenchRoot");
    if (!root) return;

    const state = {
      query: "",
      domain: "全部",
      includeUnverified: false,
      includeQuarantine: false,
      selectedId: RECORDS[1].id,
      expandedContext: false,
      focusedCueIndex: RECORDS[1].hitIndex,
      inspectorTab: "timeline", // timeline | skill
      copyFeedback: "",
      fallbackCopyText: ""
    };

    function isTierEnabled(tier) {
      if (tier === "REF_UNVERIFIED") return state.includeUnverified;
      if (tier === "QUARANTINE_SUSPECT") return state.includeQuarantine;
      return true;
    }

    function getFilteredRecords() {
      const q = state.query.trim().toLowerCase();
      let hiddenLowTierCount = 0;

      const visible = RECORDS.filter((rec) => {
        const domainOk = state.domain === "全部" || rec.domain === state.domain;
        const textBlob = [
          rec.title,
          rec.domain,
          rec.tier,
          rec.source,
          rec.stamp,
          rec.premise,
          rec.cues.map((c) => c.time + " " + c.text).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        const queryOk = !q || textBlob.indexOf(q) !== -1;

        if (!domainOk || !queryOk) return false;
        if (!isTierEnabled(rec.tier)) {
          hiddenLowTierCount += 1;
          return false;
        }
        return true;
      });

      return { visible, hiddenLowTierCount };
    }

    function ensureSelectedVisible(visible) {
      if (!visible.length) return null;
      const found = visible.find((r) => r.id === state.selectedId);
      if (found) return found;
      state.selectedId = visible[0].id;
      state.focusedCueIndex = visible[0].hitIndex;
      state.expandedContext = false;
      state.fallbackCopyText = "";
      return visible[0];
    }

    function buildCitation(rec) {
      const tier = TIER_META[rec.tier];
      const cue = rec.cues[state.focusedCueIndex] || rec.cues[rec.hitIndex] || rec.cues[0];
      return [
        "【第三人称档案研究引用 · 自编演示样本】",
        "主题：" + rec.title + "（领域：" + rec.domain + "）",
        "信度等级：" + rec.tier + "（" + tier.weight + "｜" + rec.verifyStatus + "）",
        "定位片段（" + cue.time + "）：" + cue.text,
        "前提边界：" + rec.premise,
        "来源索引：" + rec.source + "（" + rec.year + "）",
        "时效提醒：" + rec.timeliness
      ].join("\n");
    }

    /* 仅首次挂载固定外壳与输入框，避免输入法组合态重建 DOM（P0-1） */
    root.innerHTML =
      '<div class="arc-app">' +
        '<div class="arc-toolbar">' +
          '<form class="arc-search-row" id="arcSearchForm" role="search">' +
            '<label class="arc-sr-only" for="arcSearchInput">搜索自编升学方法论示例、信度码或时间戳</label>' +
            '<input id="arcSearchInput" class="arc-search-input" type="search" maxlength="80" placeholder="搜索关键词、信度层级或时间戳（如：可迁移、跨考、04:18、辟谣）" value="" autocomplete="off" />' +
            '<button type="button" class="arc-btn arc-btn--ghost" id="arcClearBtn" data-arc-clear-q="true" hidden>清空</button>' +
            '<button type="submit" class="arc-btn arc-btn--primary">检索</button>' +
          "</form>" +

          '<div class="arc-filter-row">' +
            '<div class="arc-pills" id="arcDomainPills" role="group" aria-label="按领域过滤">' +
              DOMAINS.map((d) =>
                '<button type="button" class="arc-pill" data-arc-domain="' + escapeHtml(d) + '" aria-pressed="' + (state.domain === d) + '">' +
                  escapeHtml(d) +
                "</button>"
              ).join("") +
            "</div>" +
            '<div class="arc-tier-toggles" role="group" aria-label="信度层级与隔离区开关">' +
              '<span class="arc-tier-fixed" title="默认检索包含 TIER_0、TIER_1、TIER_2">默认召回：TIER_0 / 1 / 2</span>' +
              '<label class="arc-toggle">' +
                '<input type="checkbox" id="arcToggleUnverified" data-arc-toggle="unverified" />' +
                "<span>显示低权重池 (REF_UNVERIFIED)</span>" +
              "</label>" +
              '<label class="arc-toggle arc-toggle--warn">' +
                '<input type="checkbox" id="arcToggleQuarantine" data-arc-toggle="quarantine" />' +
                "<span>对照隔离区 (QUARANTINE_SUSPECT)</span>" +
              "</label>" +
            "</div>" +
          "</div>" +

          '<div class="arc-quick-row">' +
            '<span class="arc-quick-label">快捷试查：</span>' +
            QUICK_TERMS.map((term) =>
              '<button type="button" class="arc-quick-btn" data-arc-quick="' + escapeHtml(term) + '" aria-pressed="false">' +
                escapeHtml(term) +
              "</button>"
            ).join("") +
            '<span class="arc-stat" id="arcStat" role="status"></span>' +
          "</div>" +
        "</div>" +

        '<div class="arc-split">' +
          '<section class="arc-list-pane" aria-label="命中结果列表">' +
            '<div class="arc-pane-head">' +
              "<span>命中结果（自编合规示例）</span>" +
              "<small>点击条目查看上下文与信度</small>" +
            "</div>" +
            '<div class="arc-hits" id="arcHits"></div>' +
          "</section>" +

          '<aside class="arc-detail-pane" id="arcDetailPane" aria-label="上下文与溯源核查面板"></aside>' +
        "</div>" +
      "</div>";

    const searchInput = root.querySelector("#arcSearchInput");
    const clearBtn = root.querySelector("#arcClearBtn");
    const unverifiedCb = root.querySelector("#arcToggleUnverified");
    const quarantineCb = root.querySelector("#arcToggleQuarantine");
    const statEl = root.querySelector("#arcStat");
    const hitsEl = root.querySelector("#arcHits");
    const detailEl = root.querySelector("#arcDetailPane");

    function renderHitsList(visible, selected, hiddenLowTierCount) {
      if (!visible.length) {
        return (
          '<div class="arc-empty">' +
            "<p>当前筛选条件下没有命中结果。</p>" +
            (hiddenLowTierCount > 0
              ? '<p class="arc-empty__sub">提示：有 ' + hiddenLowTierCount + " 条匹配线索位于低权重池或隔离区，可勾选上方对应开关对比查看。</p>"
              : "") +
            '<button type="button" class="arc-btn arc-btn--ghost" data-arc-reset="true">重置搜索与筛选</button>' +
          "</div>"
        );
      }

      return visible
        .map((rec) => {
          const isSelected = selected && rec.id === selected.id;
          const tier = TIER_META[rec.tier];
          const hitCue = rec.cues[rec.hitIndex] || rec.cues[0];
          return (
            '<button type="button" class="arc-hit" data-arc-select="' + escapeHtml(rec.id) + '" aria-pressed="' + isSelected + '">' +
              '<div class="arc-hit__top">' +
                '<span class="arc-tier ' + tier.badgeClass + '">' + escapeHtml(rec.tier) + "</span>" +
                '<span class="arc-domain-tag">' + escapeHtml(rec.domain) + "</span>" +
                '<span class="arc-stamp">' + escapeHtml(rec.stamp) + "</span>" +
              "</div>" +
              '<div class="arc-hit__title">' + highlightText(rec.title, state.query) + "</div>" +
              '<div class="arc-hit__excerpt">' + highlightText(hitCue.text, state.query) + "</div>" +
              '<div class="arc-hit__source">' + escapeHtml(rec.source) + "</div>" +
            "</button>"
          );
        })
        .join("");
    }

    function renderCueRows(rec) {
      const cues = rec.cues;
      const focusIdx = Math.max(0, Math.min(state.focusedCueIndex, cues.length - 1));
      const canCollapse = cues.length > 3;
      const start = (!canCollapse || state.expandedContext) ? 0 : Math.max(0, focusIdx - 1);
      const end = (!canCollapse || state.expandedContext) ? cues.length - 1 : Math.min(cues.length - 1, focusIdx + 1);

      let html = "";
      if (canCollapse && !state.expandedContext && start > 0) {
        html += '<div class="arc-cue-ellipsis">上方还有 ' + start + " 段前情背景（点击“展开前后文语境”查看）</div>";
      }

      for (let i = start; i <= end; i++) {
        const cue = cues[i];
        const isCurrent = i === focusIdx;
        const isOriginalHit = i === rec.hitIndex;
        html +=
          '<button type="button" class="arc-cue" data-arc-cue="' + i + '" aria-current="' + (isCurrent ? "true" : "false") + '">' +
            '<span class="arc-cue__time">' + escapeHtml(cue.time) + "</span>" +
            '<span class="arc-cue__body">' +
              (isOriginalHit ? '<span class="arc-cue__hitflag">命中句</span>' : "") +
              highlightText(cue.text, state.query) +
            "</span>" +
          "</button>";
      }

      if (canCollapse && !state.expandedContext && end < cues.length - 1) {
        html += '<div class="arc-cue-ellipsis">下方还有 ' + (cues.length - 1 - end) + " 段补充与边界说明</div>";
      }
      return html;
    }

    function renderSkillPreview(rec) {
      const sp = rec.skillPreview;
      if (!sp) return "";
      const isBlocked = !!sp.blocked;
      const steps = isBlocked
        ? [
            { title: "① 检索信度门禁与拒答结论", body: sp.s1 },
            { title: "② 断章前提 / 缺失要素核查", body: sp.s2 },
            { title: "③ 合规边界与后续查证建议", body: sp.s3 }
          ]
        : [
            { title: "① 条件匹配与既往决策逻辑（第三人称 + 出处信度）", body: sp.s1 },
            { title: "② 观点演变与反例失效边界", body: sp.s2 },
            { title: "③ 当下政策与时代现实校验", body: sp.s3 },
            { title: "④ 多元视角平衡提醒", body: sp.s4 }
          ];

      return (
        '<div class="arc-skill-card' + (isBlocked ? " arc-skill-card--blocked" : "") + '">' +
          '<div class="arc-skill-cmd">$ ' + escapeHtml(sp.cmd) + "</div>" +
          '<ol class="arc-skill-list">' +
            steps.map((st) =>
              '<li class="arc-skill-step"><strong>' + escapeHtml(st.title) + "</strong>" + escapeHtml(st.body) + "</li>"
            ).join("") +
          "</ol>" +
        "</div>"
      );
    }

    function renderInspector(rec) {
      if (!rec) {
        return (
          '<div class="arc-inspector-empty">' +
            "<h3>未选中条目</h3>" +
            "<p>请在左侧选择或调整筛选条件，查看上下文片段与信度核查说明。</p>" +
          "</div>"
        );
      }

      const tier = TIER_META[rec.tier];
      const focusIdx = Math.max(0, Math.min(state.focusedCueIndex, rec.cues.length - 1));
      const prevDisabled = focusIdx <= 0 ? " disabled" : "";
      const nextDisabled = focusIdx >= rec.cues.length - 1 ? " disabled" : "";
      const canExpand = rec.cues.length > 3;
      const expandLabel = state.expandedContext ? "收起仅看邻近 3 句" : "展开前后文语境（全部 " + rec.cues.length + " 段）";
      const isQuarantine = rec.tier === "QUARANTINE_SUSPECT" || rec.tier === "REF_UNVERIFIED";

      const timelineBody =
        '<div class="arc-ctx-bar">' +
          '<h3>上下文时间轴与命中高亮 <small>（第 ' + (focusIdx + 1) + " / " + rec.cues.length + " 段）</small></h3>" +
          '<div class="arc-ctx-controls">' +
            '<button type="button" class="arc-step-btn" data-arc-step="-1" aria-label="上一句"' + prevDisabled + ">‹</button>" +
            '<button type="button" class="arc-step-btn" data-arc-step="1" aria-label="下一句"' + nextDisabled + ">›</button>" +
            (canExpand
              ? '<button type="button" class="arc-expand-btn" data-arc-expand="true" aria-expanded="' + state.expandedContext + '">' +
                  escapeHtml(expandLabel) +
                "</button>"
              : '<span class="arc-ctx-static">已展示全部 ' + rec.cues.length + " 段完整语境</span>") +
          "</div>" +
        "</div>" +
        '<div class="arc-timeline" role="region" aria-label="片段上下文时间轴">' +
          renderCueRows(rec) +
        "</div>";

      return (
        '<div class="arc-inspector">' +
          '<div class="arc-inspector__meta">' +
            '<span class="arc-tier ' + tier.badgeClass + '">' + escapeHtml(tier.label) + "</span>" +
            '<span class="arc-verify-pill">' + escapeHtml(rec.verifyStatus) + "</span>" +
            '<span class="arc-meta-sub">' + escapeHtml(rec.source + " · " + rec.year) + "</span>" +
          "</div>" +

          '<h2 class="arc-inspector__title">' + escapeHtml(rec.title) + "</h2>" +
          '<p class="arc-inspector__premise"><strong>前提边界：</strong>' + escapeHtml(rec.premise) + "</p>" +

          '<div class="arc-subtabs" role="tablist" aria-label="核查视图切换">' +
            '<button type="button" class="arc-subtab" role="tab" data-arc-itab="timeline" aria-selected="' + (state.inspectorTab === "timeline") + '">上下文时间轴</button>' +
            '<button type="button" class="arc-subtab" role="tab" data-arc-itab="skill" aria-selected="' + (state.inspectorTab === "skill") + '">Agent Skill 四段式输出预览</button>' +
          "</div>" +

          (state.inspectorTab === "skill" ? renderSkillPreview(rec) : timelineBody) +

          '<div class="arc-guard-grid">' +
            '<div class="arc-guard-box' + (isQuarantine ? " arc-guard-box--warn" : "") + '">' +
              "<strong>信度与引用约束（" + escapeHtml(tier.weight) + "）</strong>" +
              "<p>" + escapeHtml(tier.definition) + " " + escapeHtml(tier.rule) + "</p>" +
            "</div>" +
            '<div class="arc-guard-box">' +
              "<strong>时效提醒 &amp; 第三人称研究声明</strong>" +
              "<p>" + escapeHtml(rec.timeliness) + " 本研究台主动采用第三人称档案分析框架，不以第一人称替任何人发言。</p>" +
            "</div>" +
          "</div>" +

          '<div class="arc-actions" data-arc-actions="true">' +
            '<button type="button" class="arc-btn arc-btn--primary" data-arc-copy="true">复制带来源引用</button>' +
            (state.copyFeedback
              ? '<span class="arc-copy-toast" role="status" aria-live="polite">' + escapeHtml(state.copyFeedback) + "</span>"
              : "") +
          "</div>" +

          (state.fallbackCopyText
            ? '<div class="arc-fallback-copy">' +
                "<label>当前环境剪贴板受限，可全选下方结构化引文手动复制：</label>" +
                '<textarea readonly rows="6">' + escapeHtml(state.fallbackCopyText) + "</textarea>" +
              "</div>"
            : "") +
        "</div>"
      );
    }

    function updateView(options) {
      const opts = options || {};
      const { visible, hiddenLowTierCount } = getFilteredRecords();
      const selected = ensureSelectedVisible(visible);

      if (opts.syncInput && searchInput && searchInput.value !== state.query) {
        searchInput.value = state.query;
      }
      if (clearBtn) {
        clearBtn.hidden = !state.query;
      }
      if (unverifiedCb) unverifiedCb.checked = state.includeUnverified;
      if (quarantineCb) quarantineCb.checked = state.includeQuarantine;

      root.querySelectorAll("[data-arc-domain]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-arc-domain") === state.domain));
      });
      root.querySelectorAll("[data-arc-quick]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-arc-quick") === state.query.trim()));
      });

      if (statEl) {
        statEl.innerHTML =
          "当前命中 <strong>" + visible.length + "</strong> 条" +
          (hiddenLowTierCount > 0 ? " · 已默认拦截低信度/隔离区 " + hiddenLowTierCount + " 条" : "");
      }

      if (hitsEl) {
        hitsEl.innerHTML = renderHitsList(visible, selected, hiddenLowTierCount);
        if (opts.scrollSelectedHit) {
          const activeHit = hitsEl.querySelector('.arc-hit[aria-pressed="true"]');
          if (activeHit && typeof activeHit.scrollIntoView === "function") {
            activeHit.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        }
      }

      if (detailEl) {
        detailEl.innerHTML = renderInspector(selected);
        const actionsEl = detailEl.querySelector("[data-arc-actions]");
        const linkTpl = document.getElementById("arcAppLinkTpl");
        if (actionsEl && linkTpl && linkTpl.content) {
          actionsEl.appendChild(linkTpl.content.cloneNode(true));
        }
        if (opts.scrollDetailOnMobile && window.innerWidth <= 900) {
          detailEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        state.copyFeedback = "";
        state.fallbackCopyText = "";
        updateView({ syncInput: false });
      });
    }

    const searchForm = root.querySelector("#arcSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", (evt) => {
        evt.preventDefault();
        if (searchInput) {
          state.query = searchInput.value;
          updateView({ syncInput: false });
        }
      });
    }

    root.addEventListener("change", (evt) => {
      const target = evt.target;
      if (!target || typeof target.getAttribute !== "function") return;
      const toggleKind = target.getAttribute("data-arc-toggle");
      if (toggleKind === "unverified") {
        state.includeUnverified = !!target.checked;
        state.copyFeedback = "";
        updateView({ scrollSelectedHit: true });
      } else if (toggleKind === "quarantine") {
        state.includeQuarantine = !!target.checked;
        state.copyFeedback = "";
        updateView({ scrollSelectedHit: true });
      }
    });

    root.addEventListener("click", (evt) => {
      const target = evt.target;
      if (!target || typeof target.closest !== "function") return;

      const domainBtn = target.closest("[data-arc-domain]");
      if (domainBtn) {
        const nextDomain = domainBtn.getAttribute("data-arc-domain");
        if (nextDomain) {
          state.domain = nextDomain;
          if (nextDomain === "辟谣核查") {
            state.includeQuarantine = true;
          }
          state.copyFeedback = "";
          state.fallbackCopyText = "";
          updateView({ scrollSelectedHit: true });
        }
        return;
      }

      const quickBtn = target.closest("[data-arc-quick]");
      if (quickBtn) {
        const term = quickBtn.getAttribute("data-arc-quick") || "";
        state.query = state.query.trim() === term ? "" : term;
        if (term === "辟谣" || term === "绝对化") {
          state.includeQuarantine = true;
        }
        state.copyFeedback = "";
        updateView({ syncInput: true, scrollSelectedHit: true });
        return;
      }

      if (target.closest("[data-arc-clear-q]")) {
        state.query = "";
        state.copyFeedback = "";
        updateView({ syncInput: true });
        if (searchInput) searchInput.focus();
        return;
      }

      if (target.closest("[data-arc-reset]")) {
        state.query = "";
        state.domain = "全部";
        state.includeUnverified = false;
        state.includeQuarantine = false;
        state.copyFeedback = "";
        state.fallbackCopyText = "";
        updateView({ syncInput: true });
        return;
      }

      const selectBtn = target.closest("[data-arc-select]");
      if (selectBtn) {
        const id = selectBtn.getAttribute("data-arc-select");
        const rec = RECORDS.find((r) => r.id === id);
        if (rec) {
          state.selectedId = rec.id;
          state.focusedCueIndex = rec.hitIndex;
          state.expandedContext = false;
          state.copyFeedback = "";
          state.fallbackCopyText = "";
          updateView({ scrollDetailOnMobile: true });
        }
        return;
      }

      const itabBtn = target.closest("[data-arc-itab]");
      if (itabBtn) {
        const tab = itabBtn.getAttribute("data-arc-itab");
        if (tab === "timeline" || tab === "skill") {
          state.inspectorTab = tab;
          updateView();
        }
        return;
      }

      const cueBtn = target.closest("[data-arc-cue]");
      if (cueBtn) {
        const idx = parseInt(cueBtn.getAttribute("data-arc-cue"), 10);
        if (!Number.isNaN(idx)) {
          state.focusedCueIndex = idx;
          state.copyFeedback = "";
          updateView();
        }
        return;
      }

      const stepBtn = target.closest("[data-arc-step]");
      if (stepBtn) {
        const delta = parseInt(stepBtn.getAttribute("data-arc-step"), 10);
        const rec = RECORDS.find((r) => r.id === state.selectedId);
        if (rec && !Number.isNaN(delta)) {
          const nextIdx = Math.max(0, Math.min(rec.cues.length - 1, state.focusedCueIndex + delta));
          state.focusedCueIndex = nextIdx;
          state.copyFeedback = "";
          updateView();
        }
        return;
      }

      if (target.closest("[data-arc-expand]")) {
        state.expandedContext = !state.expandedContext;
        updateView();
        return;
      }

      if (target.closest("[data-arc-copy]")) {
        const rec = RECORDS.find((r) => r.id === state.selectedId);
        if (!rec) return;
        const citation = buildCitation(rec);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard
            .writeText(citation)
            .then(() => {
              state.copyFeedback = "已复制带来源与信度标注的规范引用";
              state.fallbackCopyText = "";
              updateView();
            })
            .catch(() => {
              state.copyFeedback = "请从下方文本框手动复制引用";
              state.fallbackCopyText = citation;
              updateView();
            });
        } else {
          state.copyFeedback = "请从下方文本框手动复制引用";
          state.fallbackCopyText = citation;
          updateView();
        }
      }
    });

    updateView({ syncInput: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initArchiveWorkbench);
  } else {
    initArchiveWorkbench();
  }
})();

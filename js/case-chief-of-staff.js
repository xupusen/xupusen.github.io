/**
 * 总管技能（Chief-of-Staff）交互式多模型调度模拟控制台
 * 纯前端状态机，面向技术/产品面试官演示：
 * 1) 四档任务定级（S / M / L / XL）+ 自定义任务定级试算器
 * 2) T1–T5 通用能力梯度路由图（旗舰主控定样板 + 轻量主力批量执行 + 极速工具脚本校验）
 * 3) 资源策略对比与防返工红线（如实呈现官方价差逻辑与机制，不编造账单百分比）
 * 4) 四项工程护栏实时状态条
 * 5) 零-fork 独立质检（最小证据包）、定向返工、降档复验与 2 轮熔断演练
 */
(function () {
  "use strict";

  const TIERS = [
    {
      id: "T1",
      name: "极速工具",
      family: "H",
      model: "极速轻量档（Flash / 4H Low）",
      role: "批处理 / 固定脚本校验"
    },
    {
      id: "T2",
      name: "轻量主力",
      family: "H",
      model: "高性价比档（4H High 等）",
      role: "边界清晰主力执行"
    },
    {
      id: "T3",
      name: "轻智核验",
      family: "N",
      model: "中阶推理档（4N Med 等）",
      role: "调度收口 / 常规质检"
    },
    {
      id: "T4",
      name: "旗舰主控",
      family: "N",
      model: "强推理档（4N High / Opus）",
      role: "定样板 / 规划 / 终审"
    },
    {
      id: "T5",
      name: "严控单点诊断",
      family: "N",
      model: "深度推理档（4N XHigh）",
      role: "连败根因 / 极难拍板"
    }
  ];

  const SCENARIOS = {
    S: {
      grade: "S 档",
      shortMode: "直做自验",
      title: "单文件样式微调",
      subtitle: "直接执行并自跑验证，不开子 Agent",
      gateLabel: "免任务书 · 立即执行",
      gateTone: "auto",
      brief: {
        goal: "修复移动端导航栏换行间距与按钮对比度，保持现有布局结构不变。",
        scope: "仅修改单个样式文件，不触碰脚本、数据结构及其他页面。",
        verify: "桌面端与 390px 视口人工核验无横向溢出，静态检查 0 报错。",
        ruleNote: "S 档原则：小改动严禁为了形式感派生子 Agent 或启动多节点编排；避免调度开销超过任务本身。"
      },
      activeTiers: ["T3"],
      standbyTiers: [],
      tracks: [
        {
          kind: "lead",
          badge: "主控直做 · T3",
          role: "单线程直接修改 + 自验交付",
          task: "读取目标样式区块，完成微调后直接运行静态校验与视觉检查，一步交付。",
          meta: "0 子 Agent · 零调度损耗"
        }
      ],
      compare: {
        baselineTitle: "全员旗舰模型（无定级）",
        baselineTag: "过度配档",
        baselinePoints: [
          "小样式改动也拉满最高推理深度（High / XHigh），等待时间长、单次成本高。",
          "若机械套用多 Agent 流程，派单与回收开销远超实际修改工作量。"
        ],
        tieredTitle: "总管梯度路由（S 档直通）",
        tieredTag: "最小过线档位",
        tieredPoints: [
          "识别为单文件低风险改动，直接跳过派单与独立质检仪式。",
          "中阶推理单线完成修改并自验，响应最快、上下文零膨胀。"
        ],
        redline: "防返工红线：若排查中发现牵涉多个共享组件或公共状态，立即升级为 M 档补任务书，不硬撑 S 档。"
      },
      guardrails: [
        { name: "5 分钟缓存保护", state: "on", stateLabel: "单线保活", detail: "单会话快速闭环，无需跨线程等待。" },
        { name: "8–12 步预算上限", state: "idle", stateLabel: "待命", detail: "无外部探索任务，无需触发限步。" },
        { name: "Straggler Cancel", state: "idle", stateLabel: "单轨免触发", detail: "未开并行子轨，无掉队风险。" },
        { name: "子 Agent 禁再派人", state: "on", stateLabel: "默认生效", detail: "本档不派生任何子 Agent。" }
      ],
      drill: {
        sModeNotice: true,
        baselineVerdict: "S 档默认自验通过（无需独立质检）；下方按钮可演练升级 M/L 后的质检与熔断流程。",
        p1Steps: [
          { tag: "升级判定", tone: "alert", text: "<strong>自验发现越界回归：</strong>微调影响了共享顶栏高度，触发从 S 档升级至 M 档独立验收流程。" },
          { tag: "零-fork 质检", tone: "alert", text: "<strong>新开 T3（中阶推理档）独立质检：</strong>仅传入用户原话、改动 diff 与约束，定位 P1 缺陷（390px 下顶栏按钮换行裁切）。" },
          { tag: "定向修复", tone: "normal", text: "<strong>发回原执行轨定向修复：</strong>只修顶栏响应式断点，严禁顺手改无关样式。" },
          { tag: "降档复验", tone: "ok", text: "<strong>增量复验通过：</strong>仅核验上一轮 P1 项与直接回归，纯样式/静态断言通过后交付。" }
        ],
        breakerSteps: [
          { tag: "第 1 轮失败", tone: "alert", text: "<strong>P1 缺陷首次返工未过：</strong>修复断点后出现滚动吸顶层级遮挡。" },
          { tag: "第 2 轮失败", tone: "danger", text: "<strong>同一根因连续 2 轮失败，触发熔断：</strong>立即停止机械重试，禁止继续盲改消耗额度。" },
          { tag: "T5 根因诊断", tone: "danger", text: "<strong>单点触发 T5（深度推理档）诊断：</strong>定位为宿主层叠上下文与粘性定位冲突，给出 2 套收敛方案交用户拍板。" }
        ]
      }
    },

    M: {
      grade: "M 档",
      shortMode: "1 执行 + 1 质检",
      title: "单页交互模块开发",
      subtitle: "亮任务书即开工 → 1 执行者 → 1 独立质检",
      gateLabel: "亮 ≤12 行任务书 · 直接开工",
      gateTone: "auto",
      brief: {
        goal: "交付一个可交互的前端筛选与状态模拟模块，支持键盘操作与移动端适配。",
        scope: "限定在当前案例页与专属脚本内实现；禁止改动公共壳层与首页入口。",
        verify: "脚本语法检查通过、发布前静态隐私与锚点审计 0 findings、390px 无溢出。",
        ruleNote: "M 档原则：任务边界明确时亮书即动工，不打断用户；但必须过新开、零-fork 的独立质检才可交付。"
      },
      activeTiers: ["T2", "T3"],
      standbyTiers: ["T5"],
      tracks: [
        {
          kind: "lead",
          badge: "总管规划 · T3",
          role: "主控亮任务书并锁定接口约束",
          task: "明确文件白名单、数据结构与验收命令，不把臃肿对话历史塞给执行者。",
          meta: "主线程 · 单一接口"
        },
        {
          kind: "worker",
          badge: "执行轨 · T2",
          role: "1 名轻量主力编码实现（高性价比档）",
          task: "在明确边界与验收命令下编写交互模块与响应式样式，自跑基础语法校验。",
          meta: "边界清晰 · 降本主力"
        },
        {
          kind: "critic",
          badge: "独立质检 · T3",
          role: "零-fork 独立验收（中阶推理档）",
          task: "新开会话对照最小证据包（用户原话 + 任务书 + diff + 校验输出）逐项核验，只查证据不改代码。",
          meta: "零-fork · 防确认偏误"
        }
      ],
      compare: {
        baselineTitle: "全员旗舰模型（inherit 继承）",
        baselineTag: "高额消耗",
        baselinePoints: [
          "执行者与质检全部继承旗舰主控档，单模块编码和常规核验都按高单价计费。",
          "若质检直接 fork 主线程，还会重复加载整段历史上下文并带入“自己写的代码没问题”偏见。"
        ],
        tieredTitle: "总管梯度路由（T3 + T2 + 零-fork T3）",
        tieredTag: "高性价比配档",
        tieredPoints: [
          "边界明确的单模块编码交给 T2（轻量档单价约为旗舰档一半），吃满性价比。",
          "独立质检用精简最小证据包新开 T3，既省上下文又守住判断力。"
        ],
        redline: "防返工红线：任务书必须先写清白名单、验收命令与边界条件，再交给 T2；否则模糊需求会让轻量模型反复返工。"
      },
      guardrails: [
        { name: "5 分钟缓存保护", state: "on", stateLabel: "已启用", detail: "短命派发快去快回，主线程不动态切模型保缓存。" },
        { name: "8–12 步预算上限", state: "watch", stateLabel: "限步约束", detail: "若含资料核查步骤，限 8–12 步带着已核实发现交差。" },
        { name: "Straggler Cancel", state: "idle", stateLabel: "单轨待命", detail: "单执行轨超时可中断回收，不阻塞主线。" },
        { name: "子 Agent 禁再派人", state: "on", stateLabel: "硬性写入", detail: "派发书显式禁止执行者与质检再次派发。" }
      ],
      drill: {
        sModeNotice: false,
        baselineVerdict: "首轮独立质检就绪：T3 零-fork 核验中，可点击右侧按钮演练 P1 定向返工或 2 轮熔断。",
        p1Steps: [
          { tag: "零-fork 首审", tone: "alert", text: "<strong>T3（中阶推理档）发现 P1 缺陷：</strong>移动端 390px 下状态卡片触发轻微横向滚动，且一处按钮缺少 aria-pressed 同步。" },
          { tag: "定向返工", tone: "normal", text: "<strong>仅发回原 T2 执行轨修复：</strong>附上精确复现条件与两项缺陷条目，保留已通过逻辑，不重做整页。" },
          { tag: "降档复验", tone: "ok", text: "<strong>降档增量复验通过：</strong>复验只查上一轮 2 个 P1 项与直接回归（静态检查 + 语法校验通过），总管汇总交付。" }
        ],
        breakerSteps: [
          { tag: "第 1 轮返工", tone: "alert", text: "<strong>P1 缺陷修复失败：</strong>修复横向溢出后，窄屏下网格卡片文字截断，复验打回。" },
          { tag: "第 2 轮返工", tone: "danger", text: "<strong>同一根因连续 2 轮失败 → 触发熔断：</strong>锁死机械返工循环，禁止第 3 次让轻量模型盲试。" },
          { tag: "T5 根因诊断", tone: "danger", text: "<strong>单点触发 T5（深度推理档）：</strong>精准定位为外层容器最小宽度约束缺失；给出根因修补或简化布局 2 个选项交人拍板。" }
        ]
      }
    },

    L: {
      grade: "L 档",
      shortMode: "定样板 + 批量并行",
      title: "5 站点并行重构",
      subtitle: "确认任务书 → 旗舰定样板 + 轻量批量并行 + 工具脚本核验",
      gateLabel: "必须等用户确认任务书后再开工",
      gateTone: "confirm",
      brief: {
        goal: "统一重构 5 个独立子站的信息架构、视觉样式与静态发布质检脚本。",
        scope: "分两阶段推进：先由旗舰主控完成 1 号样板站与公共规范，再并行推进其余 4 站；严禁未确认先批量改文件。",
        verify: "5 站均通过批量静态隐私/链接校验（T1 脚本轨）、构建命令与分层独立终审（T4）。",
        ruleNote: "L 档核心铁律：先定样板再降档量产；同类超过 4 项按 3~4 项/人打包，机械脚本校验交给 T1，不 1 项开 1 个高阶子 Agent。"
      },
      activeTiers: ["T1", "T2", "T3", "T4"],
      standbyTiers: ["T5"],
      tracks: [
        {
          kind: "lead",
          badge: "阶段一 · T4 定样板",
          role: "旗舰主控锁定设计系统与 1 号样板（强推理档）",
          task: "定死变量体系、组件规范、校验脚本与 1 号样板站并过检，消除下游所有模糊度。",
          meta: "旗舰定调 · 消除歧义"
        },
        {
          kind: "worker",
          badge: "阶段二 · T2 打包 + T1 批检",
          role: "2 名轻量主力按样板并行迁移 + T1 跑批量静态核验",
          task: "其余 4 站按 2 站/人打包交 T2 并行迁移；固定链接、编码与格式批量检查交 T1 极速工具轨。",
          meta: "高低协同 · 批量量产"
        },
        {
          kind: "critic",
          badge: "分层质检 · T3 → T4",
          role: "中间关口 T3 预审 + 合并后 T4 终审（零-fork）",
          task: "各轨先过 T3 增量核验，全部汇合后再由新开 T4 终审员凭最小证据包做跨站一致性终检。",
          meta: "分层把关 · 防偏见"
        }
      ],
      compare: {
        baselineTitle: "全员旗舰模型（5 轨全强推理）",
        baselineTag: "高并发烧额",
        baselinePoints: [
          "5 条并行轨全部继承旗舰主控档，连重复的样板迁移和固定脚本校验也在消耗高单价推理额度。",
          "若 5 轨同时各做各的样式，无统一样板约束，后期合并冲突与返工成本极高。"
        ],
        tieredTitle: "总管梯度路由（T4 定调 + T2 打包 + T1 批检）",
        tieredTag: "先定样板再降档",
        tieredPoints: [
          "只在架构与 1 号样板定调、最终跨站终审使用 T4；批量迁移交 T2（单价约减半），固定脚本检查交 T1。",
          "剩余 4 站按批次打包而非盲目开满线程，兼顾并行速度与主控 5 分钟缓存窗口。"
        ],
        redline: "防返工红线：严禁让轻量模型跳过样板直接规划 5 站全局架构；样板未过检前禁止启动批量量产轨。"
      },
      guardrails: [
        { name: "5 分钟缓存保护", state: "on", stateLabel: "禁动态切模型路由", detail: "多 Agent 并行时主控锁死固定档位，严禁动态路由切换清空 Prompt Cache。" },
        { name: "8–12 步预算上限", state: "on", stateLabel: "严格生效", detail: "各站调研与依赖排查限 8–12 步交差，防单轨死循环。" },
        { name: "Straggler Cancel", state: "on", stateLabel: "防掉队开启", detail: "若 4 站已完而 1 轨卡死，果断取消掉队轨推进主线，避免主缓存过期。" },
        { name: "子 Agent 禁再派人", state: "on", stateLabel: "硬性写入", detail: "每份派发书禁止执行轨再调子 Agent 或多节点编排。" }
      ],
      drill: {
        sModeNotice: false,
        baselineVerdict: "L 档分层质检就绪：T4 终审员正核查 5 站跨站一致性，可点击演练定向返工与熔断。",
        p1Steps: [
          { tag: "T4 终审发现", tone: "alert", text: "<strong>零-fork T4 终审定位 P1：</strong>仅 4 号子站在深色代码块与返回锚点上偏离 1 号样板规范，其余 4 站全部通过。" },
          { tag: "定向发回原轨", tone: "normal", text: "<strong>只发回负责 4 号站的 T2 轨道修复：</strong>已通过的 1/2/3/5 号站完全冻结不动，杜绝牵连回归。" },
          { tag: "降档增量复验", tone: "ok", text: "<strong>降一档交 T3（中阶推理档）增量复验：</strong>只复核 4 号站的两项缺陷与发布脚本输出，通过后总管统一收口。" }
        ],
        breakerSteps: [
          { tag: "第 1 轮返工", tone: "alert", text: "<strong>4 号站首次返工未过：</strong>修复锚点后引入历史路由回归，T3 增量复验打回。" },
          { tag: "第 2 轮返工", tone: "danger", text: "<strong>同一根因连败 2 轮 → 触发熔断：</strong>立即中止 T2 重试，防止并行主线被拖超 5 分钟缓存窗口。" },
          { tag: "T5 根因诊断", tone: "danger", text: "<strong>单点触发 T5（深度推理档）：</strong>查明为 4 号站遗留路由表与主站哈希规则冲突；输出“保留兼容别名”或“统一迁移”2 个方案交用户拍板。" }
        ]
      }
    },

    XL: {
      grade: "XL 档",
      shortMode: "分阶段 + 交接单",
      title: "跨天核心架构攻坚",
      subtitle: "拆可独立交付阶段 + 阶段交接单开新会话保缓存",
      gateLabel: "拆 L 档阶段 · 逐段确认与交接",
      gateTone: "stage",
      brief: {
        goal: "跨多天完成核心引擎重构、数据迁移与全链路回归，保持每阶段可独立验证与回滚。",
        scope: "严禁单一长会话硬拖到底；先拆成 2~3 个可独立交付的 L 档里程碑，每段结束写 ≤25 行交接单。",
        verify: "每阶段独立通过端到端验证与终审，交接单明确记录已拍板决策与精确产物边界。",
        ruleNote: "XL 档原则：用阶段交接单开新会话替代中途压缩（避免清空 Prompt Cache 与丢失代码细节）；需多模型关卡审核时提示用户按需启用，不擅自切换。"
      },
      activeTiers: ["T1", "T2", "T3", "T4", "T5"],
      standbyTiers: [],
      tracks: [
        {
          kind: "lead",
          badge: "架构拆段 · T4",
          role: "旗舰主控拆分可交付阶段与契约（强推理档）",
          task: "把跨天工程切为“底座契约 → 核心迁移 → 联调验收”独立阶段，锁定回滚基线。",
          meta: "分治降噪 · 禁止巨型会话"
        },
        {
          kind: "worker",
          badge: "段内执行 · T4 / T2 / T1",
          role: "核心算法 T4 攻坚 + 周边适配 T2 推进 + T1 批量回归脚本",
          task: "高模糊核心模块由 T4 亲手定型，确定性适配与文档同步交 T2，批量回归校验交 T1。",
          meta: "全梯度协同 · 守红线"
        },
        {
          kind: "critic",
          badge: "关卡验收 · T4 / T5",
          role: "阶段终审 + 交接单固化（≤25 行）",
          task: "阶段验收通过后生成精简交接单（目标 + 已拍板决定 + 精确文件范围），提醒开新会话进入下一阶段。",
          meta: "新会话接力 · 保缓存"
        }
      ],
      compare: {
        baselineTitle: "单会话硬扛 + 中途压缩 + 全员深度推理",
        baselineTag: "缓存失效与失忆",
        baselinePoints: [
          "单一会话拖到超长后中途压缩，直接清空 Prompt Cache 并丢失关键代码细节，越到后期越容易反复出错。",
          "把 T5（深度推理档）当常驻默认档，思考耗时暴涨且在常规适配任务上无额外收益。"
        ],
        tieredTitle: "分阶段交接 + T5 严控单点触发",
        tieredTag: "长程稳态工程",
        tieredPoints: [
          "每阶段独立交付并通过终审，用 ≤25 行结构化交接单开新会话接力，新会话前缀稳定、缓存命中高。",
          "T5 仅用于极难架构拍板或连败 2 轮根因诊断，绝不常驻或批量派发。"
        ],
        redline: "防返工红线：绝不跳过阶段确认直接把跨天重构混在一个会话里；进入下一阶段前必须先完成当前阶段的端到端核验。"
      },
      guardrails: [
        { name: "5 分钟缓存保护", state: "on", stateLabel: "阶段新会话", detail: "用 ≤25 行交接单开新会话替代中途压缩，护住缓存与代码精度。" },
        { name: "8–12 步预算上限", state: "on", stateLabel: "防探索失控", detail: "架构调研与旧代码盘点按子课题限 8–12 步输出核实清单。" },
        { name: "Straggler Cancel", state: "on", stateLabel: "防掉队开启", detail: "段内并行轨出现长尾卡死即刻熔断，仅对核心缺口精准补查。" },
        { name: "子 Agent 禁再派人", state: "on", stateLabel: "扁平可控", detail: "所有阶段执行者与质检均禁止递归派生，主控唯一收口。" }
      ],
      drill: {
        sModeNotice: false,
        baselineVerdict: "XL 档阶段关卡就绪：阶段一终审与交接单核验待命，可点击演练缺陷返工或 2 轮熔断。",
        p1Steps: [
          { tag: "关卡终审", tone: "alert", text: "<strong>零-fork T4 终审发现 P1：</strong>数据迁移脚本缺少幂等重跑保护，重复执行会写入重复索引。" },
          { tag: "定向返工", tone: "normal", text: "<strong>仅发回迁移轨补齐幂等锁与回滚测试：</strong>核心协议层已过审保持冻结，不扩散改动面。" },
          { tag: "降档增量复验", tone: "ok", text: "<strong>降档交 T3（中阶推理档）增量复验：</strong>实跑两次重复迁移脚本确认幂等无回归，随后固化 ≤25 行交接单开启阶段二。" }
        ],
        breakerSteps: [
          { tag: "第 1 轮返工", tone: "alert", text: "<strong>并发竞态首轮修复未过：</strong>加锁后单元测试通过，但高并发回放仍偶现脏读。" },
          { tag: "第 2 轮返工", tone: "danger", text: "<strong>同一根因连败 2 轮 → 触发熔断：</strong>立即冻结常规返工，禁止继续在长上下文里碰运气。" },
          { tag: "T5 根因诊断", tone: "danger", text: "<strong>单点触发 T5（深度推理档）：</strong>定位为跨进程事务隔离级别与缓存失效时序竞态；产出 2 套架构折中方案交用户拍板，决定后再开新会话执行。" }
        ]
      }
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

    const tiers = [];
    if (calc.hasBatch) tiers.push("T1 极速工具");
    if (grade === "S") {
      tiers.push("T3 轻智单线直做");
    } else if (grade === "M") {
      tiers.push("T2 轻量主力执行", "T3 零-fork 独立质检");
    } else if (grade === "L") {
      tiers.push("T4 旗舰定样板与终审", "T2 打包并行", "T3 中间预审");
    } else {
      tiers.push("T4 拆段攻坚", "T2 批量适配", "T3 增量复验", "T5 仅连败触发");
    }

    const gate =
      grade === "S"
        ? "免任务书 · 直接修改并自验"
        : grade === "M"
          ? "亮 ≤12 行任务书后直接开工"
          : grade === "L"
            ? "亮任务书并强制等用户确认后再动工"
            : "拆为独立 L 档阶段 + ≤25 行交接单开新会话";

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
            '<span>自定义任务定级试算器（现场出题即时路由）</span>' +
            '<span class="cos-sec-hint">按规模、模糊度与批处理特征实时推算档位与门禁</span>' +
          '</div>' +
          '<div class="cos-calc__controls">' +
            '<label class="cos-calc__field">' +
              '<span>任务规模：</span>' +
              '<select class="cos-calc__select" id="cosCalcScope" data-cos-calc="scope">' +
                '<option value="single"' + (state.calc.scope === "single" ? " selected" : "") + '>单文件小改（1 个文件）</option>' +
                '<option value="module"' + (state.calc.scope === "module" ? " selected" : "") + '>单模块交付（2–5 文件）</option>' +
                '<option value="multi"' + (state.calc.scope === "multi" ? " selected" : "") + '>多轨并行（≥6 文件 / 多页面）</option>' +
                '<option value="repo"' + (state.calc.scope === "repo" ? " selected" : "") + '>跨天仓库级重构</option>' +
              '</select>' +
            '</label>' +
            '<label class="cos-calc__check">' +
              '<input type="checkbox" data-cos-calc="highAmbiguity"' + (state.calc.highAmbiguity ? " checked" : "") + ' />' +
              '<span>高模糊度 / 跨模块强耦合</span>' +
            '</label>' +
            '<label class="cos-calc__check">' +
              '<input type="checkbox" data-cos-calc="hasBatch"' + (state.calc.hasBatch ? " checked" : "") + ' />' +
              '<span>含重复批量 / 固定脚本校验子项</span>' +
            '</label>' +
          '</div>' +
          '<div class="cos-calc__out" aria-live="polite">' +
            '<div class="cos-calc__result-text">' +
              '推荐定级：<strong>' + escapeHtml(rec.grade) + ' 档</strong> · ' +
              '门禁：<strong>' + escapeHtml(rec.gate) + '</strong> · ' +
              '建议路由：<strong>' + escapeHtml(rec.tiers.join(" + ")) + '</strong>' +
            '</div>' +
            '<button type="button" class="cos-btn cos-btn--p1" data-cos-apply-calc="' + escapeHtml(rec.grade) + '">载入 ' + escapeHtml(rec.grade) + ' 档完整推演</button>' +
          '</div>' +
        '</div>'
      );
    }

    function renderLadder(sc) {
      return TIERS.map((t) => {
        const isActive = sc.activeTiers.indexOf(t.id) !== -1;
        const isStandby = !isActive && sc.standbyTiers.indexOf(t.id) !== -1;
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

    function renderGuardrails(sc) {
      return sc.guardrails.map((g) => {
        return (
          '<div class="cos-guard">' +
            '<div class="cos-guard__top">' +
              '<span class="cos-guard__name">' + escapeHtml(g.name) + '</span>' +
              '<span class="cos-guard__state cos-guard__state--' + g.state + '">' + escapeHtml(g.stateLabel) + '</span>' +
            '</div>' +
            '<p class="cos-guard__detail">' + escapeHtml(g.detail) + '</p>' +
          '</div>'
        );
      }).join("");
    }

    function renderDrillStage(sc) {
      if (state.drillMode === "idle") {
        return (
          '<div class="cos-drill__stage">' +
            '<div class="cos-drill__summary">' +
              '<span class="cos-drill__verdict">' + escapeHtml(sc.drill.baselineVerdict) + '</span>' +
              '<span class="cos-drill__pill cos-drill__pill--pass">状态：首轮待命</span>' +
            '</div>' +
            '<ol class="cos-timeline">' +
              '<li class="cos-timeline__item cos-timeline__item--ok">' +
                '<span class="cos-timeline__tag">验收原则</span>' +
                '<span class="cos-timeline__text"><strong>零-fork 独立验收（最小证据包）：</strong>新开质检会话只读“用户原话 + 任务书 + diff + 校验输出”，不继承主线程偏见，也不因背景缺失误报。</span>' +
              '</li>' +
            '</ol>' +
          '</div>'
        );
      }

      const isP1 = state.drillMode === "p1";
      const steps = isP1 ? sc.drill.p1Steps : sc.drill.breakerSteps;
      const verdict = isP1
        ? "演练结果：P1 定向发回原轨修复 → 降档增量复验通过"
        : "演练结果：连败 2 轮触发熔断 → 单点触发 T5 根因诊断 / 交人拍板";
      const pillCls = isP1 ? "cos-drill__pill--rework" : "cos-drill__pill--breaker";
      const pillText = isP1 ? "定向返工 · 降档复验" : "熔断触发 · T5 诊断";

      const items = steps.map((s) => {
        const toneCls = s.tone === "alert"
          ? " cos-timeline__item--alert"
          : s.tone === "danger"
            ? " cos-timeline__item--danger"
            : s.tone === "ok"
              ? " cos-timeline__item--ok"
              : "";
        return (
          '<li class="cos-timeline__item' + toneCls + '">' +
            '<span class="cos-timeline__tag">' + escapeHtml(s.tag) + '</span>' +
            '<span class="cos-timeline__text">' + s.text + '</span>' +
          '</li>'
        );
      }).join("");

      return (
        '<div class="cos-drill__stage" aria-live="polite">' +
          '<div class="cos-drill__summary">' +
            '<span class="cos-drill__verdict">' + escapeHtml(verdict) + '</span>' +
            '<span class="cos-drill__pill ' + pillCls + '">' + escapeHtml(pillText) + '</span>' +
          '</div>' +
          '<ol class="cos-timeline">' + items + '</ol>' +
        '</div>'
      );
    }

    function render() {
      const sc = SCENARIOS[state.grade];
      const gateCls = "cos-gate-pill cos-gate-pill--" + sc.gateTone;
      const baselineItems = sc.compare.baselinePoints
        .map((p) => "<li>" + escapeHtml(p) + "</li>")
        .join("");
      const tieredItems = sc.compare.tieredPoints
        .map((p) => "<li>" + escapeHtml(p) + "</li>")
        .join("");

      root.innerHTML =
        '<div class="cos-app">' +
          '<section aria-label="任务场景选择">' +
            '<div class="cos-sec-label">' +
              '<h2><span class="cos-step-tag">01</span>选择任务场景（4 个真实定级档位）</h2>' +
              '<span class="cos-sec-hint">切换档位或使用下方试算器，实时观察路由、成本策略与护栏变化</span>' +
            '</div>' +
            '<div class="cos-scenarios" role="group" aria-label="四档任务定级">' +
              renderScenarioButtons() +
            '</div>' +
            renderCalculator() +
          '</section>' +

          '<section class="cos-grid-main" aria-label="任务书与模型梯度路由">' +
            '<div class="cos-card cos-card--tinted">' +
              '<div class="cos-brief-head">' +
                '<h2 style="margin:0;font:700 0.92rem/1.3 var(--sc-sans);color:var(--sc-ink);display:inline-flex;align-items:center;gap:8px;">' +
                  '<span class="cos-step-tag">02</span>任务书摘要（' + escapeHtml(sc.grade) + '）' +
                '</h2>' +
                '<span class="' + gateCls + '">' + escapeHtml(sc.gateLabel) + '</span>' +
              '</div>' +
              '<dl class="cos-brief-dl">' +
                '<div class="cos-brief-row"><dt>目标</dt><dd>' + escapeHtml(sc.brief.goal) + '</dd></div>' +
                '<div class="cos-brief-row"><dt>约束</dt><dd>' + escapeHtml(sc.brief.scope) + '</dd></div>' +
                '<div class="cos-brief-row"><dt>验收</dt><dd>' + escapeHtml(sc.brief.verify) + '</dd></div>' +
              '</dl>' +
              '<div class="cos-brief-note">' + escapeHtml(sc.brief.ruleNote) + '</div>' +
            '</div>' +

            '<div class="cos-card">' +
              '<div class="cos-sec-label">' +
                '<h2><span class="cos-step-tag">03</span>通用能力梯度路由图（T1–T5）</h2>' +
                '<span class="cos-sec-hint">旗舰主控定样板与拍板 · 轻量主力批量执行 · 极速工具跑脚本</span>' +
              '</div>' +
              '<div class="cos-ladder" aria-label="T1 到 T5 模型梯度">' + renderLadder(sc) + '</div>' +
              '<div class="cos-tracks">' + renderTracks(sc) + '</div>' +
            '</div>' +
          '</section>' +

          '<section aria-label="资源策略对比">' +
            '<div class="cos-sec-label">' +
              '<h2><span class="cos-step-tag">04</span>资源策略对比与防返工红线</h2>' +
              '<span class="cos-sec-hint">如实呈现官方价差逻辑与机制，不编造虚假百分比账单</span>' +
            '</div>' +
            '<div class="cos-compare">' +
              '<article class="cos-cmp-card cos-cmp-card--baseline">' +
                '<div class="cos-cmp-card__head">' +
                  '<h3 class="cos-cmp-card__title">' + escapeHtml(sc.compare.baselineTitle) + '</h3>' +
                  '<span class="cos-cmp-tag cos-cmp-tag--warn">' + escapeHtml(sc.compare.baselineTag) + '</span>' +
                '</div>' +
                '<ul class="cos-cmp-list">' + baselineItems + '</ul>' +
              '</article>' +
              '<article class="cos-cmp-card cos-cmp-card--tiered">' +
                '<div class="cos-cmp-card__head">' +
                  '<h3 class="cos-cmp-card__title">' + escapeHtml(sc.compare.tieredTitle) + '</h3>' +
                  '<span class="cos-cmp-tag cos-cmp-tag--good">' + escapeHtml(sc.compare.tieredTag) + '</span>' +
                '</div>' +
                '<ul class="cos-cmp-list">' + tieredItems + '</ul>' +
                '<div class="cos-redline">' + escapeHtml(sc.compare.redline) + '</div>' +
              '</article>' +
            '</div>' +
          '</section>' +

          '<section aria-label="工程护栏状态">' +
            '<div class="cos-sec-label">' +
              '<h2><span class="cos-step-tag">05</span>工程护栏状态条</h2>' +
              '<span class="cos-sec-hint">防缓存失效 · 防死循环 · 防掉队 · 防递归派单</span>' +
            '</div>' +
            '<div class="cos-guardrails">' + renderGuardrails(sc) + '</div>' +
          '</section>' +

          '<section class="cos-drill" aria-label="零-fork 独立质检与熔断演练">' +
            '<div class="cos-drill__head">' +
              '<h2 style="margin:0;font:700 0.92rem/1.3 var(--sc-sans);color:var(--sc-ink);display:inline-flex;align-items:center;gap:8px;">' +
                '<span class="cos-step-tag">06</span>零-fork 独立质检与熔断演练' +
              '</h2>' +
              '<div class="cos-drill__actions" role="group" aria-label="质检演练控制">' +
                '<button type="button" class="cos-btn cos-btn--p1" data-cos-drill="p1" aria-pressed="' + (state.drillMode === "p1") + '">模拟质检发现 P1 缺陷</button>' +
                '<button type="button" class="cos-btn cos-btn--breaker" data-cos-drill="breaker" aria-pressed="' + (state.drillMode === "breaker") + '">模拟连续 2 轮失败</button>' +
                '<button type="button" class="cos-btn cos-btn--reset" data-cos-drill="idle">重置演练</button>' +
              '</div>' +
            '</div>' +
            renderDrillStage(sc) +
          '</section>' +
        '</div>';
    }

    root.addEventListener("change", (evt) => {
      const target = evt.target;
      if (!target || typeof target.getAttribute !== "function") return;
      const calcKey = target.getAttribute("data-cos-calc");
      if (!calcKey) return;
      if (calcKey === "scope") {
        state.calc.scope = target.value;
        render();
      } else if (calcKey === "highAmbiguity" || calcKey === "hasBatch") {
        state.calc[calcKey] = !!target.checked;
        render();
      }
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
          render();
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
        }
        return;
      }

      const drillBtn = target.closest("[data-cos-drill]");
      if (drillBtn) {
        const nextDrill = drillBtn.getAttribute("data-cos-drill");
        if (nextDrill === "idle" || nextDrill === "p1" || nextDrill === "breaker") {
          state.drillMode = nextDrill;
          render();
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

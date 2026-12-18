/**
 * 7 项非核心辅助实践工具数据（由独立分支维护与精修）
 * 已按用户要求移除水波纹 AR 与粒子游乐场。
 */
window.TOOLS_ARCHIVE = [
  {
    key: "writing",
    title: "文本精读与条款溯源",
    items: [
      {
        id: "freepaper",
        name: "FreePaper",
        tag: "离线 PDF · 段落重构",
        desc: "解决英文文献跨行断词与批注割裂：浏览器内按需解压 PDF.js 重建自然段，提供段落级双语对照与 Markdown 笔记导出。",
        boundary: "纯前端解析（≤20 MB / 50 页文字版 PDF），不含 OCR 与机翻",
        demoUrl: "./apps/freepaper.html",
        actionLabel: "打开体验"
      },
      {
        id: "policy",
        name: "政经罗盘",
        tag: "交叉矩阵 · 原文锚定",
        desc: "解决多区政策拆解后脱离语境的核验难题：支持地区/主题双轴切换、实时检索高亮，并从任一条件直达示例原文对应条款。",
        boundary: "虚构政策条款样本 · 收藏存于本地浏览器，导出当前视图摘要",
        demoUrl: "./apps/policy.html",
        actionLabel: "打开体验"
      }
    ]
  },
  {
    key: "evidence",
    title: "数值实验与序列回放",
    items: [
      {
        id: "zhixu",
        name: "知序",
        tag: "Logistic 映射 · 蛛网图",
        desc: "将离散动力系统的不动点、倍周期与混沌可视化：实时绘制轨迹与蛛网图，支持单步追踪、实验快照复现及 Markdown 导出。",
        boundary: "纯前端确定性迭代（n≤80）· 实验记录仅存当前页面，待导出留存",
        demoUrl: "./apps/zhixu.html",
        actionLabel: "打开体验"
      },
      {
        id: "gold",
        name: "金枢",
        tag: "均线与回撤 · 标尺回放",
        desc: "用零依赖 SVG 图表观测窗口期指标演变：集成 MA5/MA20 切换、峰谷最大回撤定位、区间分位标尺与 1×–4× 时序回放。",
        boundary: "180 日确定性合成序列 · 不接实时行情，不构成投资参考",
        demoUrl: "./apps/gold.html",
        actionLabel: "打开体验"
      }
    ]
  },
  {
    key: "career",
    title: "求职效率与决策工具",
    items: [
      {
        id: "recruitops",
        name: "岗位偏好六维计分器（前端原型）",
        tag: "六维计分 · 开源调研伴生原型",
        desc: "调研开源求职工具（RecruitOps 等）后独立编写的纯前端六维百分配比规则计分原型，用于验证可解释打分交互与扣分原因展开，非第三方开源仓库本体。",
        boundary: "纯前端交互原型（10 条虚构岗位）· 仅验证可解释打分界面，非第三方开源项目本体",
        demoUrl: "./apps/recruitops.html",
        actionLabel: "打开体验"
      },
      {
        id: "resume-editor",
        name: "简历编辑器",
        tag: "三套版式 · A4 打印防断页",
        desc: "解决通用文档工具排版易串页的痛点：双栏实时编辑与三套 CSS 版式秒切，内置 A4 打印分页保护与纯文本节点安全渲染。",
        boundary: "内置虚构示例 · 不存云端草稿，依赖浏览器打印另存为 A4 PDF",
        demoUrl: "./apps/resume-editor.html",
        actionLabel: "打开体验"
      },
      {
        id: "jobpulse",
        name: "职脉 JobPulse",
        tag: "自研全栈情报底座 · 11 类采集能力",
        desc: "自研单机求职情报平台（React 19 + FastAPI + SQLite FTS5，19 个官方 ATS/大厂/社区/RSS 连接器 + 内置网页变更监控器，本机实测入库 190 家企业、2,043 条真实岗位）；在线演示页体验 7 日跟进日历、四列阶段看板联动及防公式注入 CSV 导出。",
        boundary: "在线演示内置 10 条虚构投递（刷新不保留）· 完整采集与监控运行于本机",
        demoUrl: "./apps/jobpulse.html",
        actionLabel: "打开体验"
      }
    ]
  }
];

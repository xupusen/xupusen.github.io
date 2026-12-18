window.TOOLS_ARCHIVE = [
  {
    key: "writing",
    title: "读论文，啃条款",
    items: [
      {
        id: "freepaper",
        name: "FreePaper 论文精读",
        tag: "双语对照",
        desc: "读英文论文老在翻译和笔记间来回切窗口，干脆铺在同一屏里：哪句卡壳就划出来记两笔，读完连原文、译文带批注一起导出。",
        boundary: "内置两篇自编数值方法短文，笔记可导出为 Markdown",
        demoUrl: "./tools/freepaper.html",
        actionLabel: "读两段",
      },
      {
        id: "policy",
        name: "政经罗盘",
        tag: "条款矩阵",
        desc: "各地补贴文件散在好几个网页里，有的按天算、有的卡社保月数。摊成一张对照表，点格子就能翻原文核口径，顺手标星跟进。",
        boundary: "地名、文号与条款均为虚构示例，收藏仅存本机浏览器",
        demoUrl: "./tools/policy.html",
        actionLabel: "翻条款",
      },
    ],
  },
  {
    key: "evidence",
    title: "调参数，看回放",
    items: [
      {
        id: "zhixu",
        name: "知序数学研究台",
        tag: "离散映射",
        desc: "学动力系统光看公式太抽象：亲手把增长率从 2.6 拉过 3.0，眼看着曲线劈成两支来回跳，再把推导和数值记进同一份笔记。",
        boundary: "纯浏览器实时迭代，最多算 80 步，笔记可导出",
        demoUrl: "./tools/zhixu.html",
        actionLabel: "试算一次",
      },
      {
        id: "gold",
        name: "金枢黄金收盘复盘",
        tag: "逐日回放",
        desc: "事后看走势谁都觉得好猜，所以做了个“遮住明天”的回放器：把日期拨回去，盯着当天的均线走一步看一步，老实核对猜中了几回。",
        boundary: "内置 90 日合成历史样本，仅供工程演示，不构成投资建议",
        demoUrl: "./tools/gold.html",
        actionLabel: "逐日回放",
      },
    ],
  },
  {
    key: "career",
    title: "挑岗位，排简历，录文字",
    items: [
      {
        id: "recruitops",
        name: "岗位偏好六维计分器",
        tag: "求职原型",
        desc: "手头攒了几个各有长短的岗位，光凭感觉老拿不准。拉拉薪资、通勤和作息的权重，谁排第一立刻见分晓，点开还能看每一分加在哪、扣在哪。",
        boundary: "调研 RecruitOps 等开源工具后独立编写的纯前端原型，岗位均为虚构",
        demoUrl: "./tools/scorer.html",
        actionLabel: "调权重",
      },
      {
        id: "resume-editor",
        name: "简历编辑器",
        tag: "A4 排版",
        desc: "改简历最怕 Word 动一行全页乱跳。左边填经历、右边实时出 A4 版面，同一份底稿切三种风格比比看，顺眼了直接打成 PDF。",
        boundary: "内置虚构示例简历，改完不落库，刷新即恢复原稿",
        demoUrl: "./tools/resume-editor.html",
        actionLabel: "试试排版",
      },
      {
        id: "voice-flow-cn",
        name: "Voice Flow CN 中文语音输入",
        tag: "开源桌面工具",
        desc: "想法来时打字总嫌慢，张嘴说又满屏口癖和碎句。点进来试试看，一段日常口语怎么经过识别、顺掉“嗯啊那个”并补齐标点。",
        boundary: "网页端为处理过程演示，完整客户端运行在 Windows 桌面",
        demoUrl: "./cases/voice-flow-cn.html",
        actionLabel: "看语音示例",
      },
    ],
  },
];

// 老版本保留完整的独立功能（例如 PDF 导入），单独收起，不计入七项主入口。
document.addEventListener(
  "toggle",
  (event) => {
    const drawer = event.target;
    if (
      !drawer.matches(".more-drawer[open]") ||
      drawer.querySelector(".original-tools")
    )
      return;
    const list = document.createElement("details");
    list.className = "original-tools";
    list.innerHTML = `<summary style="cursor:pointer">翻看早期原型（保留原始独立页）</summary>
<a href="./apps/freepaper.html">FreePaper</a>
<a href="./apps/policy.html">政经罗盘</a>
<a href="./apps/zhixu.html">知序</a>
<a href="./apps/gold.html">金枢</a>
<a href="./apps/recruitops.html">岗位计分器</a>
<a href="./apps/resume-editor.html">简历编辑器</a>
<a href="./apps/jobpulse.html">职脉旧版</a>`;
    for (const a of list.querySelectorAll("a"))
      a.style.cssText =
        "display:inline-block;margin:10px 16px 0 0;color:inherit;text-decoration:underline";
    drawer.querySelector(".more-archive").append(list);
  },
  true,
);

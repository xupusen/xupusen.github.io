/**
 * 后期自托管真服务接入配置（预留接口）
 * 将核心项目部署至常驻主机并绑定独立域名后，在此填入 liveUrl；
 * 主站保持静态托管永不掉线，若真服务离线则自动回退到高保真简历展示版。
 */
window.LIVE_ENDPOINTS = {
  "second-brain": { liveUrl: "", label: "第二大脑在线节点" },
  "chief-of-staff": { liveUrl: "", label: "总管技能在线控制台" },
  "archive": { liveUrl: "", label: "原话库在线检索服务" },
  "publisher": { liveUrl: "", label: "自有发布台在线沙箱" },
  "voice-flow-cn": { liveUrl: "", label: "Voice Flow CN 在线服务" }
};

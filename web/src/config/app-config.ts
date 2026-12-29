import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "ARTEX",
  tagline: "自主渗透测试智能体平台",
  version: packageJson.version,
  copyright: `© ${currentYear} ARTEX · Autonomous Security Research.`,
  meta: {
    title: "ARTEX — 智能自主渗透测试平台",
    description: "基于大语言模型的多智能体自主渗透测试与安全验证系统",
  },
};

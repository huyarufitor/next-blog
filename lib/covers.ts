export type CoverTheme =
  | "ruoyi-series"
  | "warm-architecture"
  | "signal-systems"
  | "dependency-flow"
  | "knowledge-map"
  | "interview-evidence"
  | "ai-full-stack"
  | "event-throttle"
  | "local-gateway"
  | "score-modes"
  | "tropical-journey"
  | "world-timeline"
  | "spec-lifecycle"
  | "roller-coaster"
  | "developer-workbench";

export type CoverDefinition = {
  name: string;
  title: string;
  theme: CoverTheme;
};

const coverDefinitions = new Map<string, CoverDefinition>([
  [
    "gpt-6-3-astra-project-maintenance.png",
    {
      name: "gpt-6-3-astra-project-maintenance.png",
      title: "GPT-6.3 Astra 更会写代码了，它也更会维护项目了吗？",
      theme: "roller-coaster",
    },
  ],
  [
    "2026-thailand-honeymoon.png",
    {
      name: "2026-thailand-honeymoon.png",
      title: "中秋与国庆之间，我们去了泰兰德",
      theme: "tropical-journey",
    },
  ],
  [
    "liberlive-score-modes.png",
    {
      name: "liberlive-score-modes.png",
      title: "和弦谱还是多维曲谱？无弦吉他弹唱前，先选对一首歌的打开方式",
      theme: "score-modes",
    },
  ],
  [
    "guitar-chord-fingering.png",
    {
      name: "guitar-chord-fingering.png",
      title: "音乐基础乐理：吉他和弦指法入门",
      theme: "score-modes",
    },
  ],
  [
    "female-developer-self-positioning.png",
    {
      name: "female-developer-self-positioning.png",
      title: "女性开发者的自我定位",
      theme: "developer-workbench",
    },
  ],
  [
    "sub2api-local-gateway.png",
    {
      name: "sub2api-local-gateway.png",
      title: "在 Mac 本地搭建 Sub2API：从 ChatGPT 授权到 API 转发",
      theme: "local-gateway",
    },
  ],
  [
    "blog-foundation.png",
    {
      name: "blog-foundation.png",
      title: "从零搭建这个技术博客",
      theme: "warm-architecture",
    },
  ],
  [
    "static-first.png",
    {
      name: "static-first.png",
      title: "静态优先的博客，不必过度设计",
      theme: "signal-systems",
    },
  ],
  [
    "nginx-web-project.png",
    {
      name: "nginx-web-project.png",
      title: "从前端静态资源到后端 API：一份可维护的 Nginx 配置",
      theme: "signal-systems",
    },
  ],
  [
    "dont-memorize-dependencies.png",
    {
      name: "dont-memorize-dependencies.png",
      title: "别再死记硬背 dependencies 和 devDependencies 了",
      theme: "dependency-flow",
    },
  ],
  [
    "complete-frontend-question-bank.png",
    {
      name: "complete-frontend-question-bank.png",
      title:
        "2026 前端面试题大全：从基础到全栈、AI 与运维，240 道题一次讲透",
      theme: "knowledge-map",
    },
  ],
  [
    "interviewer-evidence-chain.png",
    {
      name: "interviewer-evidence-chain.png",
      title:
        "看了 40+份中高级前端简历后，我整理了这套能问出真实水平的面试题",
      theme: "interview-evidence",
    },
  ],
  [
    "2026-ai-full-stack-frontend-interview-questions.png",
    {
      name: "2026-ai-full-stack-frontend-interview-questions.png",
      title: "2026 年，AI 全栈时代到了，前端面试题你该会的还是要会",
      theme: "ai-full-stack",
    },
  ],
  [
    "javascript-throttle.png",
    {
      name: "javascript-throttle.png",
      title: "节流",
      theme: "event-throttle",
    },
  ],
  [
    "ai-frontend-requirement-workflow.png",
    {
      name: "ai-frontend-requirement-workflow.png",
      title: "我现在是怎么用 AI 完成一个前端需求的",
      theme: "ai-full-stack",
    },
  ],
  [
    "three-year-technical-direction.png",
    {
      name: "three-year-technical-direction.png",
      title: "我如何判断一个技术方向值不值得投入三年",
      theme: "developer-workbench",
    },
  ],
  [
    "when-to-use-openspec.png",
    {
      name: "when-to-use-openspec.png",
      title: "我怎么判断一个需求要不要上 OpenSpec",
      theme: "spec-lifecycle",
    },
  ],
  [
    "history-atlas-timeline.png",
    {
      name: "history-atlas-timeline.png",
      title: "给世界地图加一条时间轴：从历史地图聊技术与 AI 制作万物",
      theme: "world-timeline",
    },
  ],
  [
    "feedback-systems-in-sports-and-code.png",
    {
      name: "feedback-systems-in-sports-and-code.png",
      title: "游泳、健身、羽毛球和写代码，原来都是反馈系统",
      theme: "signal-systems",
    },
  ],
]);

const ruoyiCovers = [
  ["ruoyi-00-overview.png", "ruoyi 大型管理后台的前后端源码解析系列"],
  ["ruoyi-01-architecture.png", "从零理解企业级后台管理系统的整体架构"],
  ["ruoyi-02-dynamic-routes.png", "从登录到首页，Vue3 动态路由是如何生成的"],
  ["ruoyi-03-token-refresh.png", "Axios 如何解决多个请求同时触发 Token 刷新的问题"],
  ["ruoyi-04-rbac.png", "从数据库表设计理解 RBAC 权限模型"],
  ["ruoyi-05-button-authorization.png", "前端按钮权限与后端接口鉴权如何配合"],
  ["ruoyi-06-tenant.png", "SaaS 多租户系统如何实现数据隔离"],
  ["ruoyi-07-data-permission.png", "MyBatis Plus 如何实现部门级数据权限"],
  ["ruoyi-08-create-user.png", "从一次用户新增请求理解 Spring Boot 分层架构"],
  ["ruoyi-09-codegen.png", "从数据库表到 Vue3 页面，代码生成器的实现原理"],
  ["ruoyi-10-workflow.png", "深入理解工作流引擎与动态表单的设计"],
] as const;

for (const [name, title] of ruoyiCovers) {
  coverDefinitions.set(name, { name, title, theme: "ruoyi-series" });
}

export function getCoverDefinition(name: string) {
  return coverDefinitions.get(name) ?? null;
}

export function getAllCoverDefinitions() {
  return [...coverDefinitions.values()];
}

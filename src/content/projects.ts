import type { Project } from "./types";

export const projects: readonly Project[] = [
  {
    id: "melbourne-marketplace",
    title: { zh: "墨尔本集市", en: "Melbourne Marketplace" },
    teaser: {
      zh: "给墨尔本同学做的二手集市。按邮编找附近的闲置，谈好价再约线下交接。",
      en: "Find second-hand items near campus, make an offer and arrange a local pickup.",
    },
    summary: {
      zh: "给墨尔本同学做的二手集市。按区名或邮编找附近的闲置，能还价，也能筛出免费自取的物品。卖家接受报价后，系统先留住这件商品，等买家确认预约才交换联系方式。要是两台设备同时接了不同的报价，数据库也只允许一笔预约生效。",
      en: "A second-hand market for students in Melbourne. Search by suburb or postcode, make an offer or filter for free pickups. Once the seller accepts, the item goes on hold. The two sides get each other’s contact details when the buyer confirms. Even if the seller accepts two offers on different devices, PostgreSQL allows only one active reservation per item.",
    },
    technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "RocketMQ"],
    liveUrl: "https://market.mortyyjt.site/",
    repositoryUrl: "https://github.com/MortyYJT/melbourne-marketplace",
    status: "in-progress",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/melbourne-marketplace/blob/main/marketplace-app/src/main/resources/db/migration/V3__offers_and_trades.sql",
      "https://github.com/MortyYJT/melbourne-marketplace/blob/main/marketplace-app/src/main/java/com/melbournemarketplace/app/ReservationConfirmation.java",
      "https://github.com/MortyYJT/melbourne-marketplace/blob/main/marketplace-app/src/main/java/com/melbournemarketplace/app/ReservationExpiry.java",
    ],
  },
  {
    id: "leapashore",
    title: { zh: "鱼跃彼岸", en: "LeapAshore" },
    summary: {
      zh: "把硕士申请画成了一张地铁图。每个申请项目是一条线，要交的材料是沿途的站，几所学校都要的材料就是换乘站。点开要求能看到学校官网原文。你可以在 287 所大学里选项目、跟踪截止日期，也可以让 AI 顾问帮忙改申请记录，确认后才会保存。",
      en: "I drew a metro map for master’s applications. Each program is a line, each required document a stop, and a document shared across programs an interchange. Follow a requirement back to the university’s own words, browse programs at 287 universities and track deadlines. The AI advisor shows you proposed edits to your applications and waits for approval before saving them.",
    },
    technologies: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL", "pgvector"],
    liveUrl: "https://leapashore.mortyyjt.site/",
    repositoryUrl: "https://github.com/MortyYJT/LeapAshore",
    status: "in-progress",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/LeapAshore/blob/main/web/components/materials/MaterialsMap.tsx",
      "https://github.com/MortyYJT/LeapAshore/blob/main/api/app/agent/evidence.py",
      "https://github.com/MortyYJT/LeapAshore/blob/main/api/app/agent/application_tools.py",
    ],
  },
  {
    id: "studyorbit",
    title: { zh: "StudyOrbit", en: "StudyOrbit" },
    summary: {
      zh: "本地优先的墨大课业助手：从你已登录的 Canvas、Ed 和 Handbook 读取课程信息，交给你选的模型整理成课程 JSON，经代码校验后在网页里显示成绩和权重、排每周学习计划，还能就课程回答问题（只讲解和规划，不代写作业）。数据留在本机。仍是原型，采集目前以 macOS + Edge 为主。",
      en: "A local-first coursework assistant for the University of Melbourne. It reads Canvas, Ed, and the Handbook from your signed-in session, has a model you choose turn them into course JSON that code then validates, and shows grades and weights, plans your week, and answers questions about your courses (explaining and planning only, never doing the work). Data stays on your machine. Still a prototype; collection currently targets macOS and Edge.",
    },
    technologies: ["TypeScript", "React", "Vite", "Zod", "Vitest"],
    repositoryUrl: "https://github.com/MortyYJT/studyorbit",
    status: "in-progress",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/studyorbit/blob/main/scripts/lib/course-analysis.mjs",
      "https://github.com/MortyYJT/studyorbit/blob/main/shared/course-calculations.ts",
      "https://github.com/MortyYJT/studyorbit/blob/main/web/src/Agent.tsx",
    ],
  },
  {
    id: "edstem-grades",
    title: { zh: "edstem-cli · 开源贡献", en: "edstem-cli · Open source" },
    summary: {
      zh: "想在终端里查 Ed 作业成绩，就给 edstem-cli 加了个 edstem grades 命令。可以按课程列出自己的成绩，也能按作业名筛选，输出 JSON 给脚本用。只查询作业类课时，沿用原来的登录和重试逻辑。这个改动已经合并到上游。",
      en: "I wanted to check my Ed marks from the terminal, so I added edstem grades to edstem-cli. It lists my grades for a course, filters by assignment name and can return JSON for scripts. It only requests grades for assignments and reuses the existing sign-in and retry logic. The maintainers merged the change in PR #18.",
    },
    technologies: ["TypeScript", "CLI"],
    repositoryUrl: "https://github.com/bunizao/edstem-cli",
    status: "implemented",
    year: "2026",
    evidence: ["https://github.com/bunizao/edstem-cli/pull/18"],
  },
  {
    id: "personal-website",
    title: { zh: "这个网站", en: "This website" },
    summary: {
      zh: "你正在看的个人网站：Next.js 静态导出后由 GitHub Actions 同步到自己的服务器，毛玻璃卡片首页、跨页面不中断的音乐播放器、视图过渡的主题切换。",
      en: "The site you are reading: a Next.js static export that GitHub Actions syncs to my own server, with a glass-card home, a music player that keeps playing across pages, and View Transition theme switching.",
    },
    technologies: ["Next.js", "TypeScript", "React", "GitHub Actions"],
    repositoryUrl: "https://github.com/MortyYJT/personal-website-guyuy",
    status: "in-progress",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/personal-website-guyuy/blob/main/src/components/persistent-player.tsx",
      "https://github.com/MortyYJT/personal-website-guyuy/blob/main/.github/workflows/deploy.yml",
    ],
  },
  {
    id: "sagesense",
    title: { zh: "SageSense", en: "SageSense" },
    summary: {
      zh: "面向老年人的 Android 防诈骗助手，黑客松原型。在用户授权下检查通知和来电号码，在本地给出可解释的风险提示，并由 FastAPI 后端提供带官方出处的中英双语问答。团队项目，我担任总负责人，编写了几乎全部代码。",
      en: "An Android anti-scam companion for older adults, built as a hackathon prototype. With permission it checks notifications and caller numbers, raises explainable risk warnings on-device, and offers a bilingual, citation-backed advisor through a FastAPI backend. A team project that I led and wrote almost all of the code for.",
    },
    technologies: ["Kotlin", "Jetpack Compose", "Python", "FastAPI"],
    repositoryUrl: "https://github.com/MortyYJT/sagesense",
    status: "implemented",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/sagesense/blob/main/android/app/src/main/java/com/mortyyjt/sagesense/risk/RiskAnalyzer.kt",
      "https://github.com/MortyYJT/sagesense/blob/main/backend/app/agent.py",
    ],
  },
  {
    id: "garbage-collection-inc",
    title: { zh: "Garbage Collection Inc", en: "Garbage Collection Inc" },
    summary: {
      zh: "以废弃月球设施为背景的 Java 控制台生存游戏：回收废料、完成公司配额，应对生物、感染和天气异常。控制台引擎由课程提供，玩法系统在 src/game 下，天气系统有回归测试。",
      en: "A Java console survival game set in derelict lunar facilities: recover scrap, meet company quotas, and survive creatures, infection, and weather anomalies. The console engine was provided by the course; the gameplay systems live under src/game, with regression tests for weather.",
    },
    technologies: ["Java", "Maven"],
    repositoryUrl: "https://github.com/MortyYJT/Garbage-Collection-Inc",
    status: "implemented",
    year: "2026",
    evidence: [
      "https://github.com/MortyYJT/Garbage-Collection-Inc/tree/main/src/game/weather",
      "https://github.com/MortyYJT/Garbage-Collection-Inc/tree/main/src/game/spawning",
    ],
  },
  {
    id: "bullet-bloom",
    title: { zh: "Bullet Bloom", en: "Bullet Bloom" },
    summary: {
      zh: "2D 像素风俯视角射击游戏。把课程里的 C++/SplashKit 射击游戏作业改写成纯 JDK 的 Java2D/Swing 版本：120 FPS 固定步长循环、冲刺和格挡、四种武器、多类敌人与波次。",
      en: "A 2D pixel-art top-down shooter: a JDK-only Java2D/Swing rewrite of a C++/SplashKit course assignment, with a fixed-step 120 FPS loop, dash and block, four weapons, and several enemy types in waves.",
    },
    technologies: ["Java", "Java2D", "Swing"],
    repositoryUrl: "https://github.com/MortyYJT/Bullet-Bloom",
    status: "implemented",
    year: "2025",
    evidence: [
      "https://github.com/MortyYJT/Bullet-Bloom/blob/main/src/main/java/bulletbloom/app/GameLoop.java",
      "https://github.com/MortyYJT/Bullet-Bloom/blob/main/src/main/java/bulletbloom/enemy/WaveController.java",
    ],
  },
];

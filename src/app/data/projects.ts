import type { Lang } from "../i18n";

type Text = Record<Lang, string>;

type Source = {
  title: Text;
  kind: Text;
  description: Text;
  /** What it does for people, shown on the home page only. */
  outcome?: Text;
  technologies: string[];
  image: string;
  imageAlt: Text;
  /** Width over height, when the picture is not 16:10. */
  imageRatio?: number;
  link?: string;
  github?: string;
  featured?: boolean;
};

const sources: Source[] = [
  {
    title: {
      zh: "ViewDrop",
      en: "ViewDrop",
    },
    kind: {
      zh: "品牌與影片創作者的媒合平台",
      en: "Marketplace for brands and video creators",
    },
    description: {
      zh: "品牌依影片觀看數付費，不再是一口價。整個平台由我獨立設計與開發：用 Meta 官方 Instagram API 追蹤觀看數，還有計費引擎、預算上限、防刷機制和創作者儀表板。",
      en: "Brands pay creators by the view instead of a flat fee. I designed and built the whole platform: view tracking through Meta's official Instagram API, the billing engine, hard budget caps, fraud checks and creator dashboards.",
    },
    outcome: {
      zh: "上線營運中，從發想到營運都由我一手完成。",
      en: "Live. I run it myself, from the first idea to operations.",
    },
    technologies: ["Next.js", "NestJS", "GraphQL", "Nx", "Instagram API"],
    image: "/images/project-preview/viewdrop.webp",
    imageAlt: {
      zh: "ViewDrop 首頁",
      en: "ViewDrop home page",
    },
    imageRatio: 1600 / 670,
    link: "https://viewdrop.org",
    featured: true,
  },
  {
    title: {
      zh: "天德中藥房",
      en: "Tiande Pharmacy",
    },
    kind: {
      zh: "百年中藥房的電商與訂單後台",
      en: "Online store and order desk for a century-old herbal shop",
    },
    description: {
      zh: "宜蘭的百年中藥房原本靠手工整理訂單、填寄件單。我做了官網、購物車結帳和店家後台，寄件表單一鍵就能匯出。",
      en: "A traditional Chinese medicine shop in Yilan was sorting orders and writing shipping labels by hand. I built the store, the checkout and a back office that exports shipping forms in one click.",
    },
    outcome: {
      zh: "上線營運中，從接單到出貨不用再手動整理資料。",
      en: "Live. Orders go from checkout to courier with no manual sorting.",
    },
    technologies: ["Next.js", "Flask"],
    image: "/images/project-preview/tiande.webp",
    imageAlt: {
      zh: "天德中藥房的商品頁，有購物車與結帳功能",
      en: "Tiande Pharmacy product page with cart and checkout",
    },
    link: "https://tiande2160.com",
    featured: true,
  },
  {
    title: {
      zh: "舌診 AI Agent",
      en: "Tongue AI Agent",
    },
    kind: {
      zh: "中醫舌診的桌面助理",
      en: "Desktop assistant for tongue diagnosis",
    },
    description: {
      zh: "視覺模型先判讀舌頭照片，再由本地語言模型依中醫理論說明。Agent 會自己決定何時看圖，也會記住過去的結果，追蹤健康變化。",
      en: "A vision model reads a photo of the tongue, then a local language model explains it through traditional Chinese medicine theory. The agent decides when to look at the image and remembers earlier results to follow trends.",
    },
    outcome: {
      zh: "開源，使用本地模型。",
      en: "Open source. Runs on local models.",
    },
    technologies: ["Electron", "React", "FastAPI", "LangGraph", "PostgreSQL"],
    image: "/images/project-preview/tongue-ai.webp",
    imageAlt: {
      zh: "舌診 AI Agent 的畫面，顯示上傳的照片與分析結果",
      en: "Tongue AI Agent showing an uploaded photo and its analysis",
    },
    github: "https://github.com/Peter-To-Better/Tongue-Ai-Agent",
    featured: true,
  },
  {
    title: {
      zh: "Carbon ESG",
      en: "Carbon ESG",
    },
    kind: {
      zh: "給中小企業的碳權交易平台",
      en: "Carbon credit trading for small businesses",
    },
    description: {
      zh: "台灣的碳權市場對中小企業來說門檻偏高。這個平台想讓參與變簡單，碳權的發行、轉移和註銷都由智慧合約記錄，任何人都能查證。",
      en: "Taiwan's carbon market is hard for small companies to enter. This platform proposes a simpler way in, with issuing, transfer and retirement of credits recorded by smart contracts so anyone can check them.",
    },
    outcome: {
      zh: "開源，2023 年在南投的黑客松得獎。",
      en: "Open source. Won a prize at a 2023 hackathon in Nantou.",
    },
    technologies: ["Bootstrap", "PHP", "MySQL", "Web3.js"],
    image: "/images/project-preview/esg-carbon.png",
    imageAlt: {
      zh: "Carbon ESG 團隊在 2023 年南投的黑客松領取五萬元獎金",
      en: "The Carbon ESG team holding an NT$50,000 prize at a 2023 hackathon in Nantou",
    },
    github: "https://github.com/hongyui/Carbon-ESG",
    featured: true,
  },
  {
    title: {
      zh: "Peter to better",
      en: "Peter to better",
    },
    kind: {
      zh: "部落格",
      en: "Blog",
    },
    description: {
      zh: "前端、後端、容器化到 AI 的學習筆記。首頁把每一篇文章畫成一張會分支的成長地圖。",
      en: "My notes on front end, back end, containers and AI, written in Traditional Chinese. The home page maps every article onto a branching timeline.",
    },
    technologies: ["Astro", "TypeScript", "Tailwind CSS"],
    image: "/images/project-preview/blog.png",
    imageAlt: {
      zh: "Peter to better 部落格首頁",
      en: "Peter to better blog home page",
    },
    link: "https://peter-to-better.com/",
    github: "https://github.com/Peter-To-Better/blog",
  },
  {
    title: {
      zh: "咖啡廳形象頁",
      en: "Coffee shop",
    },
    kind: {
      zh: "形象網頁",
      en: "Landing page",
    },
    description: {
      zh: "咖啡廳的形象網頁，從版面到完成品都支援手機瀏覽。",
      en: "A responsive landing page for a coffee shop, from layout to finished build.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/images/project-preview/coffee-shop.png",
    imageAlt: {
      zh: "咖啡廳形象頁",
      en: "Coffee shop landing page",
    },
    link: "https://peter-to-better.github.io/coffee/",
    github: "https://github.com/Peter-To-Better/coffee",
  },
  {
    title: {
      zh: "ChatTalker",
      en: "ChatTalker",
    },
    kind: {
      zh: "形象網頁",
      en: "Landing page",
    },
    description: {
      zh: "聊天機器人產品的形象網頁，把插畫風的設計實作成支援手機的頁面。",
      en: "A responsive landing page for a chatbot product, built from an illustrated design.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/images/project-preview/chat-talker.png",
    imageAlt: {
      zh: "ChatTalker 形象頁",
      en: "ChatTalker landing page",
    },
    link: "https://peter-to-better.github.io/boot/",
    github: "https://github.com/Peter-To-Better/boot",
  },
];

/** Projects with their text already in one language. */
export const getProjects = (lang: Lang) =>
  sources.map((p) => ({
    ...p,
    title: p.title[lang],
    kind: p.kind[lang],
    description: p.description[lang],
    outcome: p.outcome?.[lang],
    imageAlt: p.imageAlt[lang],
  }));

export type Project = ReturnType<typeof getProjects>[number];

export const getFeatured = (lang: Lang) => getProjects(lang).filter((p) => p.featured);

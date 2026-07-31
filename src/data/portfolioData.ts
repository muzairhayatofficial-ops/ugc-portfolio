export interface Project {
  id: number;
  folder: string;
  title: string;
  category: string;
  platform: string;
  goal: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  badge?: string;
  stats?: string;
}

export interface Service {
  id: string;
  title: string;
  badge?: string;
  popular?: boolean;
  timeline: string;
  description: string;
  tags: string[];
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export const USER_PROFILE = {
  name: "Muhammad Uzair Hayat",
  role: "AI-Powered UGC Ad Creator for E‑commerce Brands",
  city: "Rawalpindi",
  country: "Pakistan",
  email: "m.uzairhayatofficial@gmail.com",
  instagram: "ch_uzair_hayat",
  whatsapp: "+923225182879",
  whatsappRaw: "923225182879",
  headline: "AI-Powered UGC Ads That Feel Real. Convert Better.",
  subheadline: "I help Shopify, Daraz, and Instagram brands sell more with short, native-style UGC ads for TikTok, Reels, and Meta.",
  about: "I am a performance-focused AI UGC Ad Creator based in Rawalpindi, Pakistan. Leveraging cutting-edge AI video synthesis, realistic voiceovers, and high-converting direct-response frameworks, I help Pakistani and international e-commerce brands create fast, authentic, native-style ads for TikTok, Instagram Reels, and Meta (Facebook/Instagram). Whether you run a Shopify store, a Daraz brand, or an Instagram shop, my ads are crafted to stop the scroll, build immediate trust, and drive profitable sales.",
  skills: ["AI UGC Ads", "TikTok / Reels / Meta Ads", "AI Ad Creatives", "Shopify Store Setup", "Direct Response Scripting"],
};

export const projects = [
  { id: 1, folder: "project1", title: "Project 1", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
  { id: 2, folder: "project2", title: "Project 2", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
  { id: 3, folder: "project3", title: "Project 3", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
  { id: 4, folder: "project4", title: "Project 4", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
  { id: 5, folder: "project5", title: "Project 5", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
  { id: 6, folder: "project6", title: "Project 6", description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)", platform: "TikTok / Reels / Meta" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    folder: "project1",
    title: "Project 1",
    category: "Gadgets & Accessories",
    platform: "TikTok / Reels / Meta",
    goal: "Hook + Product Demo + CTA",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project1/thumb.jpg",
    videoUrl: "/assets/project1/video.mp4",
    badge: "High ROAS",
    stats: "3.8x ROAS"
  },
  {
    id: 2,
    folder: "project2",
    title: "Project 2",
    category: "Home & Kitchen",
    platform: "TikTok / Reels / Meta",
    goal: "Problem-Solution & Fast Demo",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project2/thumb.jpg",
    videoUrl: "/assets/project2/video.mp4",
    badge: "Best Seller",
    stats: "4.2x Conversions"
  },
  {
    id: 3,
    folder: "project3",
    title: "Project 3",
    category: "Home & Living",
    platform: "TikTok / Reels / Meta",
    goal: "Before/After Transformation",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project3/thumb.jpg",
    videoUrl: "/assets/project3/video.mp4",
    badge: "Viral Format",
    stats: "120K+ Views"
  },
  {
    id: 4,
    folder: "project4",
    title: "Project 4",
    category: "Beauty & Personal Care",
    platform: "TikTok / Reels / Meta",
    goal: "Radiant Skin & Review Hook",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project4/thumb.jpg",
    videoUrl: "/assets/project4/video.mp4",
    badge: "Top CTR",
    stats: "5.1% CTR"
  },
  {
    id: 5,
    folder: "project5",
    title: "Project 5",
    category: "Haircare & Wellness",
    platform: "TikTok / Reels / Meta",
    goal: "Native Testimonial & Results",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project5/thumb.jpg",
    videoUrl: "/assets/project5/video.mp4",
    badge: "E-Com Winner",
    stats: "4.0x ROAS"
  },
  {
    id: 6,
    folder: "project6",
    title: "Project 6",
    category: "Fashion & Lifestyle",
    platform: "TikTok / Reels / Meta",
    goal: "Quick Style Hack & Shop Now",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    thumbnailUrl: "/assets/project6/thumb.jpg",
    videoUrl: "/assets/project6/video.mp4",
    badge: "High Engagement",
    stats: "4.8% CTR"
  }
];

export const SERVICES: Service[] = [
  {
    id: "service-1",
    title: "UGC Ad Pack (3–5 videos)",
    popular: true,
    badge: "Most Popular",
    timeline: "Delivery in 3–5 days",
    description: "Complete testing bundle with 3-5 distinct hooks and angles to discover your winning ad creative.",
    tags: ["TikTok", "Reels", "Meta"],
    deliverables: [
      "3–5 Unique High-Hook Openers (0-3s)",
      "Native-style AI Avatars & Natural Audio",
      "Dynamic Captions & On-Screen Callouts",
      "Formatted for TikTok, Reels & Meta (9:16)",
      "1 Free Revision Round Included"
    ]
  },
  {
    id: "service-2",
    title: "Single Hero Ad (15–30s)",
    timeline: "Delivery in 2–3 days",
    description: "One high-production direct-response ad optimized to maximize CTR and conversions immediately.",
    tags: ["Direct Response", "High CTR"],
    deliverables: [
      "Custom Direct-Response Script & Strategy",
      "Problem-Solution or Social Proof Angle",
      "HD AI Video Generation & Sound Design",
      "Ready to Launch on Meta / TikTok Ads",
      "Fast 48-Hour Delivery"
    ]
  },
  {
    id: "service-3",
    title: "AI Ad Creatives (scripts + static ads)",
    timeline: "Delivery in 2 days",
    description: "Multi-angle static image creatives paired with ready-to-record conversion scripts for scaling.",
    tags: ["Static Ads", "Canva / Figma"],
    deliverables: [
      "5 High-Click Static Graphic Creatives",
      "3 Winning Direct-Response Scripts",
      "Hook, Problem, Solution & CTA Breakdown",
      "Canva/Figma Editable Source Files",
      "Ideal for Testing Angles Rapidly"
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Brief & product details",
    description: "You share your product link, key selling points, and target audience goals.",
    iconName: "FileText"
  },
  {
    number: "02",
    title: "Script + concept",
    description: "I draft high-hook direct-response scripts and visual concepts tailored to your brand.",
    iconName: "Wand2"
  },
  {
    number: "03",
    title: "AI UGC creation & editing",
    description: "I generate realistic AI UGC avatars, natural voiceovers, dynamic captions, and edit the final video.",
    iconName: "Video"
  },
  {
    number: "04",
    title: "Review & final delivery",
    description: "You review the draft videos, request any quick tweaks, and receive HD ad files ready for launch.",
    iconName: "CheckCircle2"
  }
];

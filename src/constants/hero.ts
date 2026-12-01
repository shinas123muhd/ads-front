export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
  hasAccent?: boolean;
}

export interface AdCreativeCard {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  imageSrc: string;
  rotation: number;
  offsetY: number;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Case Studies", href: "#case-studies", isActive: true },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

export const AD_CREATIVE_CARDS: AdCreativeCard[] = [
  {
    id: "service-paid-ads",
    title: "Paid Ads",
    subtitle: "Meta & Google Scale",
    tag: "AD CREATIVE",
    imageSrc: "/services/paid-ads.jpg",
    rotation: -7,
    offsetY: 16,
  },
  {
    id: "service-websites",
    title: "Websites",
    subtitle: "High-CVR Builds",
    tag: "WEB DESIGN",
    imageSrc: "/services/web-design.jpg",
    rotation: 4,
    offsetY: -12,
  },
  {
    id: "service-apps",
    title: "Mobile Apps",
    subtitle: "iOS & Android",
    tag: "APP DEV",
    imageSrc: "/services/mobile-app.jpg",
    rotation: -5,
    offsetY: 22,
  },
  {
    id: "service-branding",
    title: "Brand Studio",
    subtitle: "Gen-Z Identity",
    tag: "BRANDING",
    imageSrc: "/services/brand-identity.jpg",
    rotation: 6,
    offsetY: 14,
  },
  {
    id: "service-seo",
    title: "SEO & Search",
    subtitle: "Organic Growth",
    tag: "SEARCH",
    imageSrc: "/services/seo-growth.jpg",
    rotation: -8,
    offsetY: -10,
  },
  {
    id: "service-ugc",
    title: "UGC & Motion",
    subtitle: "Viral Content",
    tag: "VIDEO ADS",
    imageSrc: "/services/ugc-motion.jpg",
    rotation: 7,
    offsetY: 18,
  },
];

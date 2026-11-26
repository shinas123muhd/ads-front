export interface NavItem {
  label: string;
  href: string;
  isActive?: boolean;
  hasAccent?: boolean;
}

export interface AdCreativeCard {
  id: string;
  title: string;
  subtitle?: string;
  tag: string;
  bgClass: string;
  textClass: string;
  rotation: number;
  offsetY: number;
  variant: "editorial" | "sport" | "minimal" | "bold-type" | "illustration" | "gradient";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Case Studies", href: "#case-studies", isActive: true },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

export const AD_CREATIVE_CARDS: AdCreativeCard[] = [
  {
    id: "card-renaissance",
    title: "RAW ATTENTION",
    subtitle: "3.8x ROAS",
    tag: "META ADS",
    bgClass: "bg-[#F4B918]",
    textClass: "text-[#141414]",
    rotation: -7,
    offsetY: 16,
    variant: "editorial",
  },
  {
    id: "card-drip",
    title: "DRIP.",
    subtitle: "Dunk Contest",
    tag: "PAID SOCIAL",
    bgClass: "bg-[#E63917]",
    textClass: "text-white",
    rotation: 4,
    offsetY: -12,
    variant: "sport",
  },
  {
    id: "card-july",
    title: "JULY",
    subtitle: "Summer Drop",
    tag: "CREATIVE",
    bgClass: "bg-[#EFE6D5]",
    textClass: "text-[#1C1917]",
    rotation: -5,
    offsetY: 22,
    variant: "minimal",
  },
  {
    id: "card-stop-waiting",
    title: "STOP\nWAITING",
    subtitle: "Scale Today",
    tag: "GOOGLE ADS",
    bgClass: "bg-[#F7C600]",
    textClass: "text-[#111111]",
    rotation: 6,
    offsetY: 14,
    variant: "bold-type",
  },
  {
    id: "card-studio",
    title: "NO FLUFF",
    subtitle: "Pure Revenue",
    tag: "UGC + MOTION",
    bgClass: "bg-[#121212]",
    textClass: "text-[#F7C600]",
    rotation: -8,
    offsetY: -10,
    variant: "illustration",
  },
  {
    id: "card-bloom",
    title: "BLOOM",
    subtitle: "+240% CVR",
    tag: "PERFORMANCE",
    bgClass: "bg-gradient-to-br from-[#F97316] via-[#F59E0B] to-[#DC2626]",
    textClass: "text-white",
    rotation: 7,
    offsetY: 18,
    variant: "gradient",
  },
];

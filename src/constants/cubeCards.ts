export interface CubeCardItem {
  id: string;
  indexLabel: string;
  eyebrow: string;
  metric: string;
  imageSrc: string;
  bgClass: string;
  textClass: string;
  isBlackCard?: boolean;
  topLeftLabel?: string;
  topRightLabel?: string;
  bottomHeading?: string;
}

// Order: Yellow (center at 0), Orange (right), Black (behind at 0, center at 2), Red (left)
export const CUBE_CARDS: CubeCardItem[] = [
  {
    id: "card-cac",
    indexLabel: "01",
    eyebrow: "Averaging for our clients",
    metric: "₹450 CAC",
    imageSrc: "/HeroImage.png",
    bgClass:
      "bg-[radial-gradient(circle_at_50%_38%,#FDE047_0%,#F7C600_55%,#EAB308_100%)]",
    textClass: "text-[#111111]",
  },
  {
    id: "card-signups",
    indexLabel: "02",
    eyebrow: "Average signups rate",
    metric: "290+/m",
    imageSrc: "/orangeman.png",
    bgClass:
      "bg-[radial-gradient(circle_at_50%_38%,#FB923C_0%,#FF5500_55%,#EA580C_100%)]",
    textClass: "text-white",
  },
  {
    id: "card-roas",
    indexLabel: "03",
    eyebrow: "",
    metric: "",
    imageSrc: "/yellowlogo.png",
    bgClass: "bg-[#171300]",
    textClass: "text-[#F5F2EA]",
    isBlackCard: true,
    topLeftLabel: "Wikala®",
    topRightLabel: "Problem Solving",
    bottomHeading: "Optimization,\nbeyond limits",
  },
  {
    id: "card-impression",
    indexLabel: "04",
    eyebrow: "Search impression share",
    metric: "65%+",
    imageSrc: "/redman.png",
    bgClass:
      "bg-[radial-gradient(circle_at_50%_38%,#F87171_0%,#EF1D1D_55%,#B91C1C_100%)]",
    textClass: "text-white",
  },
];

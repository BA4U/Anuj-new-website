export interface EditingPlan {
  id: "system" | "setup" | "custom";
  name: string;
  price: string;
  originalPrice?: string;
  discountBadge?: string;
  amountCents: number;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
  includesCall: boolean;
  isCustom?: boolean;
}

export const EDITING_PLANS: EditingPlan[] = [
  {
    id: "system",
    name: "The System",
    price: "$27",
    originalPrice: "$108",
    discountBadge: "75% OFF",
    amountCents: 2700,
    tagline: "Set it up yourself in minutes.",
    features: [
      "The full AI editing skill set",
      "Step-by-step setup guide",
      "Email help with installing",
    ],
    cta: "Get the system ($27)",
    featured: false,
    includesCall: false,
  },
  {
    id: "setup",
    name: "Set up with me",
    price: "$279",
    originalPrice: "$399",
    discountBadge: "30% OFF",
    amountCents: 27900,
    tagline: "Working by the end of one call.",
    features: [
      "Everything in The System",
      "90-minute private setup call",
      "A custom skill in your branding",
      "Your first video edited together",
      "7 days of direct support",
    ],
    cta: "Book my setup ($279)",
    featured: true,
    includesCall: true,
  },
  {
    id: "custom",
    name: "Custom Setup",
    price: "Custom",
    amountCents: 0,
    tagline: "Tailored to your long-form, Shorts & team.",
    features: [
      "Custom workflow for long-form & Shorts",
      "Multi-style brand & caption rules",
      "Team / editor onboarding & training",
      "Pricing decided together on our call",
    ],
    cta: "Book a call",
    featured: false,
    includesCall: true,
    isCustom: true,
  },
];

export function getEditingPlan(id: string): EditingPlan | undefined {
  return EDITING_PLANS.find((p) => p.id === id);
}

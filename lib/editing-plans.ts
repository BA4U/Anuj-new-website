export interface EditingPlan {
  id: "system" | "setup" | "month";
  name: string;
  price: string;
  amountCents: number;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
  includesCall: boolean;
}

export const EDITING_PLANS: EditingPlan[] = [
  {
    id: "system",
    name: "The System",
    price: "$199",
    amountCents: 19900,
    tagline: "Set it up yourself.",
    features: [
      "The full skill set",
      "Step-by-step setup video",
      "Email help with installing",
    ],
    cta: "Get the system",
    featured: false,
    includesCall: false,
  },
  {
    id: "setup",
    name: "Set up with me",
    price: "$499",
    amountCents: 49900,
    tagline: "Working by the end of one call.",
    features: [
      "Everything in The System",
      "90-minute private call",
      "A custom skill in your branding",
      "Your first video edited together",
      "7 days of help",
    ],
    cta: "Book my setup",
    featured: true,
    includesCall: true,
  },
  {
    id: "month",
    name: "Setup + 1 month",
    price: "$1,000",
    amountCents: 100000,
    tagline: "I stay with you while you learn it.",
    features: [
      "Everything in Set up with me",
      "A private call every week for 4 weeks",
      "30 days of message support",
      "A second custom style",
    ],
    cta: "Get a month with me",
    featured: false,
    includesCall: true,
  },
];

export function getEditingPlan(id: string): EditingPlan | undefined {
  return EDITING_PLANS.find((p) => p.id === id);
}

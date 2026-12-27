export interface ResourcePlaybook {
  id: string;
  badge: string;
  icon: string;
  title: string;
  description: string;
  highlights: string[];
  pdfPath: string;
  pdfFileName: string;
  emailSubject: string;
  bookingService: string;
}

export const RESOURCE_PLAYBOOKS: ResourcePlaybook[] = [
  {
    id: "youtube-growth-playbook",
    badge: "YouTube Growth · PDF",
    icon: "play_circle",
    title: "The YouTube Growth & Packaging Playbook",
    description:
      "Real before/after title rewrites, thumbnail contrast rules, a word-for-word first-30-second hook script, and the 2.0x outlier system.",
    highlights: [
      "Real before/after title rewrites + 6 high-CTR formulas",
      "Thumbnail 3-element rule & 10% mobile zoom test",
      "Second-by-second 0 to 30s intro hook framework",
      "2.0x outlier replication & description SEO checklist",
    ],
    pdfPath: "/resources/anuj-youtube-growth-playbook.pdf",
    pdfFileName: "Anuj-Mishra-YouTube-Growth-Playbook.pdf",
    emailSubject: "Your Free Copy: The YouTube Growth & Packaging Playbook (PDF)",
    bookingService: "content-engine",
  },
  {
    id: "motion-graphics-playbook",
    badge: "Motion Design · PDF",
    icon: "animation",
    title: "How to Copy & Recreate Any Motion Graphic Design",
    description:
      "A step-by-step reverse-engineering guide to break down any Apple-style or SaaS motion shot, extract easing curves, and rebuild it fast.",
    highlights: [
      "The 4-layer frame-by-frame breakdown method",
      "Exact cubic-bezier easing curves & 60 to 90ms stagger math",
      "Copy-paste AI prompt to rebuild any reference shot",
      "4-point brand-swap checklist so your design feels original",
    ],
    pdfPath: "/resources/motion-graphics-reverse-engineering-guide.pdf",
    pdfFileName: "Anuj-Mishra-Motion-Graphics-Playbook.pdf",
    emailSubject: "Your Free Copy: How to Copy Any Motion Graphic Design (PDF)",
    bookingService: "demo",
  },
];

export function getResourceById(id: string): ResourcePlaybook | undefined {
  return RESOURCE_PLAYBOOKS.find((r) => r.id === id);
}

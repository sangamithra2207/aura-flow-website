export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarInitials: string;
  avatarBg: string; // Tailwind gradient color class
  content: string;
  rating: number;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    name: "Sarah Jenkins",
    role: "VP of Operations",
    company: "Linear",
    avatarInitials: "SJ",
    avatarBg: "from-blue-400 to-indigo-500",
    content: "This platform saved our operations team over 25 hours a week. We automated our vendor onboarding documentation pipeline in a single afternoon. The exception routing features are a game-changer.",
    rating: 5,
  },
  {
    id: "review-2",
    name: "David Park",
    role: "Head of Engineering",
    company: "Retool",
    avatarInitials: "DP",
    avatarBg: "from-violet-400 to-purple-500",
    content: "The API-first design and native webhook triggers let us connect our custom internal databases directly to modern LLM classification. Extremely robust. Zero downtime or unexpected API failures.",
    rating: 5,
  },
  {
    id: "review-3",
    name: "Elena Rostova",
    role: "Director of Systems Integration",
    company: "Attentive",
    avatarInitials: "ER",
    avatarBg: "from-emerald-400 to-teal-500",
    content: "Security was our biggest concern. Finding a SaaS platform that supports VPC relays and custom SOC2 compliance controls out of the box was incredible. The visual canvas makes auditing run logs trivial.",
    rating: 5,
  },
];

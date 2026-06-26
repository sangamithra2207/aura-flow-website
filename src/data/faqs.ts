export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: "security",
    question: "How does the platform ensure enterprise data security?",
    answer: "We employ SOC2 Type II compliance and AES-256 encryption at rest. In transit, all data is protected using TLS 1.3. For Enterprise plans, we offer self-hosted VPC deployments so your customer data never leaves your secure cloud environment.",
  },
  {
    id: "expertise",
    question: "Do I need machine learning expertise to write AI workflows?",
    answer: "No. Our visual builder provides pre-configured AI nodes for tasks like classification, sentiment analysis, entity extraction, and formatting. Advanced developers can write custom Python/TypeScript logic, but core flows require zero ML background.",
  },
  {
    id: "legacy",
    question: "Can I connect this platform to legacy or on-premise databases?",
    answer: "Yes. Enterprise customers can deploy our secure database relay agent inside their local networks. This relays encrypted data requests through a single outbound port, eliminating the need to expose your database to the public internet.",
  },
  {
    id: "fallback",
    question: "What happens if a model classification falls below confidence thresholds?",
    answer: "You can define an Exception Route node. If the model's confidence rating is lower than your set threshold (e.g., 85%), the workflow suspends and publishes the item to a custom Human-in-the-Loop review queue. Once resolved, the flow resumes.",
  },
  {
    id: "pricing",
    question: "Can I change my plan or currency mid-billing cycle?",
    answer: "Yes, you can upgrade, downgrade, or switch billing schedules at any point. Adjustments are automatically prorated on your next statement. Prices will reflect your selected local currency (USD, INR, or EUR) with regional pricing tariffs applied.",
  },
];

export interface StatItem {
  id: string;
  targetValue: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
  iconName: string;
}

export const STATS: StatItem[] = [
  {
    id: "teams",
    targetValue: 12450,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Active Teams",
    description: "Orchestrating data workflows daily",
    iconName: "users",
  },
  {
    id: "workflows",
    targetValue: 48.7,
    decimals: 1,
    prefix: "",
    suffix: "M+",
    label: "Runs Automated",
    description: "Executed with 99.9% success rate",
    iconName: "activity",
  },
  {
    id: "uptime",
    targetValue: 99.99,
    decimals: 2,
    prefix: "",
    suffix: "%",
    label: "API Uptime",
    description: "Backed by enterprise SLAs",
    iconName: "cpu",
  },
  {
    id: "hours",
    targetValue: 142000,
    decimals: 0,
    prefix: "",
    suffix: " hrs",
    label: "Manual Hours Saved",
    description: "Reallocated to high-value tasks",
    iconName: "clock",
  },
];

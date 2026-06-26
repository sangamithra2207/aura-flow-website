import { ReactNode } from "react";

export interface Feature {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string;
  desktopGridSpan: string; // Tailwind grid layout positioning (col-span / row-span)
}

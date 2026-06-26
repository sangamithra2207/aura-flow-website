import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraFlow | Premium AI Data Workflow Automation Platform",
  description: "Create visual AI data pipelines to extract schemas, structure records, and sync invoices or files directly to Notion, Airtable, and databases. Enterprise-grade compliance.",
  keywords: "workflow automation, AI data parser, schema extraction, LLM pipelines, Notion automation, Airtable database sync",
  authors: [{ name: "AuraFlow Team" }],
  openGraph: {
    title: "AuraFlow | AI-Powered Data Automation Platform",
    description: "Visual canvas for orchestrating semantic data pipelines.",
    type: "website",
    locale: "en_US",
    siteName: "AuraFlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "AuraFlow | AI-Powered Data Automation Platform",
    description: "Visual canvas for orchestrating semantic data pipelines.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 font-sans">
        {children}
      </body>
    </html>
  );
}

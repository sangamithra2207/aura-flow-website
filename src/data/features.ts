import { Feature } from "../types/feature";

export const FEATURES: Feature[] = [
  {
    id: "schema-ingestion",
    title: "Smart Schema Ingestion",
    description: "Auto-detect and structure semantic fields from raw files instantly.",
    longDescription: "Eliminate manual data wrangling. Our AI inspects your incoming files (PDFs, CSVs, JSON, or emails) and builds strict, type-safe schemas automatically, ready for your databases or APIs.",
    iconName: "database",
    desktopGridSpan: "md:col-span-2 md:row-span-1",
  },
  {
    id: "workflow-builder",
    title: "Visual Workflow Canvas",
    description: "Drag, drop, and automate using intelligent decision nodes.",
    longDescription: "Orchestrate complex operations on a visual grid. Embed LLM-powered nodes that classify content, make routing choices, and process data streams, all visual and developer-friendly.",
    iconName: "git-branch",
    desktopGridSpan: "md:col-span-1 md:row-span-2",
  },
  {
    id: "semantic-mapping",
    title: "Deep Semantic Mapping",
    description: "Link fragmented records to a unified business knowledge graph.",
    longDescription: "We use vector embedding alignment to reconcile customer logs, vendor lists, and product codes without requiring hardcoded regex or strict primary keys.",
    iconName: "cpu",
    desktopGridSpan: "md:col-span-1 md:row-span-1",
  },
  {
    id: "exception-routing",
    title: "Automated Exception Routing",
    description: "Human-in-the-loop fallbacks for low-confidence models.",
    longDescription: "Never let a low-confidence classification stall operations. Set safety thresholds; when confidence drops, flows route to human review queues automatically.",
    iconName: "users",
    desktopGridSpan: "md:col-span-2 md:row-span-1",
  },
  {
    id: "sync-integrations",
    title: "Instant Sync Connectors",
    description: "Plug directly into Airtable, Notion, Slack, and Salesforce.",
    longDescription: "Connect your enterprise stack in minutes. Read records from Slack, trigger AI transformations, write structural entries directly back into Notion or Airtable sheets.",
    iconName: "refresh-cw",
    desktopGridSpan: "md:col-span-1 md:row-span-1",
  },
  {
    id: "audit-trails",
    title: "Enterprise Audit Trails",
    description: "Verify model decisions with cryptographically secure logging.",
    longDescription: "Meet SOC2 and HIPAA standards with zero configuration. Inspect prompts, model responses, and execution runtimes with cryptographic receipts verifying data lineage.",
    iconName: "shield",
    desktopGridSpan: "md:col-span-1 md:row-span-1",
  },
];

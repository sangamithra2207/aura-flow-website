"use client";

import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

interface PipelineNode {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  animationClass: string;
}

export function Showcase() {
  const nodes: PipelineNode[] = [
    {
      step: "01",
      title: "Raw Data Ingestion",
      description: "Monitors webhooks, folders, or emails for raw invoices, logs, or reports.",
      animationClass: "animate-[node-pulse-1_8s_infinite_ease-in-out]",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      ),
    },
    {
      step: "02",
      title: "AI Semantic Extraction",
      description: "Runs LLM structural extraction to build type-safe semantic schemas.",
      animationClass: "animate-[node-pulse-2_8s_infinite_ease-in-out]",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      step: "03",
      title: "Confidence Gate",
      description: "Applies validation rules and routes failures to human operators automatically.",
      animationClass: "animate-[node-pulse-3_8s_infinite_ease-in-out]",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      step: "04",
      title: "Real-time Sync Out",
      description: "Pushes parsed data rows directly to Airtable, Notion, or internal REST APIs.",
      animationClass: "animate-[node-pulse-4_8s_infinite_ease-in-out]",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
        </svg>
      ),
    },
  ];

  return (
    <section id="showcase" className="py-24 bg-zinc-50 border-b border-zinc-200/50 relative overflow-hidden">
      {/* Scope CSS animation keyframes directly in style tag */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes node-pulse-1 {
          0%, 100% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
          2%, 22% { border-color: #6366f1; background-color: rgba(99, 102, 241, 0.02); box-shadow: 0 0 20px rgba(99, 102, 241, 0.08); }
          24% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
        }
        @keyframes node-pulse-2 {
          0%, 24%, 100% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
          26%, 47% { border-color: #6366f1; background-color: rgba(99, 102, 241, 0.02); box-shadow: 0 0 20px rgba(99, 102, 241, 0.08); }
          49% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
        }
        @keyframes node-pulse-3 {
          0%, 49%, 100% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
          51%, 72% { border-color: #6366f1; background-color: rgba(99, 102, 241, 0.02); box-shadow: 0 0 20px rgba(99, 102, 241, 0.08); }
          74% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
        }
        @keyframes node-pulse-4 {
          0%, 74%, 100% { border-color: rgba(228, 228, 231, 0.8); background-color: #ffffff; box-shadow: none; }
          76%, 98% { border-color: #6366f1; background-color: rgba(99, 102, 241, 0.02); box-shadow: 0 0 20px rgba(99, 102, 241, 0.08); }
        }
        @keyframes line-pulse-1 {
          0%, 100% { stroke: #e4e4e7; stroke-width: 2; }
          22%, 27% { stroke: #6366f1; stroke-width: 3; }
          32% { stroke: #e4e4e7; stroke-width: 2; }
        }
        @keyframes line-pulse-2 {
          0%, 100% { stroke: #e4e4e7; stroke-width: 2; }
          47%, 52% { stroke: #6366f1; stroke-width: 3; }
          57% { stroke: #e4e4e7; stroke-width: 2; }
        }
        @keyframes line-pulse-3 {
          0%, 100% { stroke: #e4e4e7; stroke-width: 2; }
          72%, 77% { stroke: #6366f1; stroke-width: 3; }
          82% { stroke: #e4e4e7; stroke-width: 2; }
        }
      `}} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Badge className="mb-4 bg-indigo-50 border-indigo-100 text-indigo-700">Visual Flow</Badge>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            AI Automation Pipeline.
          </h2>
          <p className="mt-4 text-zinc-500 font-sans text-sm md:text-base leading-relaxed">
            Data flows cleanly from ingestion to destination. Watch the sequential loop activate each stage of verification.
          </p>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative items-start">
          
          {/* Connector Line 1 */}
          <div className="hidden md:block absolute top-[52px] left-[20%] w-[12%] h-[2px] z-0">
            <svg className="w-full h-4 overflow-visible" fill="none">
              <path
                d="M0,2 L100,2"
                className="animate-[line-pulse-1_8s_infinite_ease-in-out]"
                stroke="#e4e4e7"
                strokeWidth="2"
                strokeDasharray="6,4"
                strokeDashoffset="0"
                style={{ animation: "dash 1.5s linear infinite" }}
              />
            </svg>
          </div>

          {/* Connector Line 2 */}
          <div className="hidden md:block absolute top-[52px] left-[45%] w-[12%] h-[2px] z-0">
            <svg className="w-full h-4 overflow-visible" fill="none">
              <path
                d="M0,2 L100,2"
                className="animate-[line-pulse-2_8s_infinite_ease-in-out]"
                stroke="#e4e4e7"
                strokeWidth="2"
                strokeDasharray="6,4"
                style={{ animation: "dash 1.5s linear infinite" }}
              />
            </svg>
          </div>

          {/* Connector Line 3 */}
          <div className="hidden md:block absolute top-[52px] left-[70%] w-[12%] h-[2px] z-0">
            <svg className="w-full h-4 overflow-visible" fill="none">
              <path
                d="M0,2 L100,2"
                className="animate-[line-pulse-3_8s_infinite_ease-in-out]"
                stroke="#e4e4e7"
                strokeWidth="2"
                strokeDasharray="6,4"
                style={{ animation: "dash 1.5s linear infinite" }}
              />
            </svg>
          </div>

          {nodes.map((node, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center relative z-10"
            >
              {/* Node Card */}
              <div
                className={`w-full border border-zinc-200/80 rounded-2xl p-6 bg-white flex flex-col items-center gap-4 transition-all duration-300 ${node.animationClass}`}
              >
                {/* Node Icon */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                  {node.icon}
                </div>
                
                {/* Step / Title */}
                <div>
                  <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-widest block mb-1">
                    Step {node.step}
                  </span>
                  <h3 className="text-sm font-bold text-zinc-900 font-sans tracking-tight">
                    {node.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  {node.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
export default Showcase;

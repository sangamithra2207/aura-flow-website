"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { cn } from "../../utilities/cn";

export function Hero() {
  const [simState, setSimState] = useState<"idle" | "trigger" | "ai" | "decision" | "output">("idle");
  const [logs, setLogs] = useState<string[]>(["System initialized. Ready for automation."]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const startSimulation = () => {
    if (simState !== "idle") return;
    
    // Clear logs
    setLogs(["Trigger received: Invoice_1092.pdf uploaded to Inbox."]);
    setSimState("trigger");

    // Phase 1: AI Node
    setTimeout(() => {
      setSimState("ai");
      setLogs((prev) => [
        ...prev,
        "AI Node: Extracting billing schema...",
        "AI Node: Confidence score 94.2% (Validated).",
      ]);
    }, 1000);

    // Phase 2: Decision Node
    setTimeout(() => {
      setSimState("decision");
      setLogs((prev) => [
        ...prev,
        "Decision: Checking order limits...",
        "Decision: Limit < $5,000. Auto-approval granted.",
      ]);
    }, 2000);

    // Phase 3: Output Node
    setTimeout(() => {
      setSimState("output");
      setLogs((prev) => [
        ...prev,
        "Output: Syncing structured schema to Notion DB...",
        "Output: Slack confirmation sent. Done.",
      ]);
    }, 3000);

    // Reset to idle
    setTimeout(() => {
      setSimState("idle");
    }, 4500);
  };

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-zinc-50 border-b border-zinc-200/50"
    >
      {/* Animated Mesh / Orbs Background (GPU accelerated translate + opacity only) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-100/40 to-violet-100/40 blur-3xl opacity-70 animate-[orb-float_18s_infinite_ease-in-out]"></div>
        <div className="absolute top-1/2 -right-32 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-blue-100/30 to-indigo-100/30 blur-3xl opacity-60 animate-[orb-float-delayed_22s_infinite_ease-in-out]"></div>
        <div className="absolute -bottom-20 left-1/3 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-violet-100/20 to-purple-100/20 blur-3xl opacity-50 animate-[orb-float_14s_infinite_ease-in-out_delayed]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headings & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left max-w-2xl">
          {/* Badge Entry */}
          <div className="animate-[slide-up-fade_0.4s_ease-out_0s_forwards] opacity-0 translate-y-6">
            <Badge pulse className="mb-6 bg-indigo-50 border-indigo-100 text-indigo-700">
              Trusted by 10,000+ operations teams
            </Badge>
          </div>

          {/* Heading H1 (JetBrains Mono for titles) */}
          <h1 className="animate-[slide-up-fade_0.4s_ease-out_0.08s_forwards] opacity-0 translate-y-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold font-mono tracking-tight text-zinc-900 leading-[1.1] mb-6">
            Automate data flow with{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
              semantic precision.
            </span>
          </h1>

          {/* Subtitle (Inter for body) */}
          <p className="animate-[slide-up-fade_0.4s_ease-out_0.16s_forwards] opacity-0 translate-y-6 text-base sm:text-lg text-zinc-500 leading-relaxed font-sans mb-8">
            Connect unstructured files directly to your business databases. Define pipelines visually, run safe AI schema extractions, and orchestrate with human-in-the-loop fallbacks.
          </p>

          {/* CTAs */}
          <div className="animate-[slide-up-fade_0.4s_ease-out_0.24s_forwards] opacity-0 translate-y-6 flex flex-wrap gap-4 w-full sm:w-auto">
            <Button href="#cta" variant="primary" size="lg" className="w-full sm:w-auto px-8 shadow-md shadow-indigo-100">
              Start Free Trial
            </Button>
            <Button href="#showcase" variant="outline" size="lg" className="w-full sm:w-auto px-6 border-zinc-300 text-zinc-700">
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Right Column: Interactive Canvas Showcase */}
        <div className="lg:col-span-6 animate-[slide-up-fade_0.4s_ease-out_0.32s_forwards] opacity-0 translate-y-6 flex flex-col gap-6">
          <div className="relative border border-zinc-200/80 bg-white p-6 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.03)] overflow-hidden">
            {/* Visual Glass Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
              </div>
              <div className="text-[11px] font-mono font-medium text-zinc-400 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100">
                AuraFlow Canvas v1.0
              </div>
            </div>

            {/* Simulated Canvas Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {/* Connecting line overlays */}
              <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-0.5 bg-zinc-100 z-0">
                <div
                  className={cn(
                    "h-full bg-indigo-500 rounded-full transition-all duration-[4000ms] ease-out",
                    simState !== "idle" ? "w-full shadow-[0_0_8px_#6366f1]" : "w-0"
                  )}
                />
              </div>

              {/* Node 1: Input Trigger */}
              <div
                className={cn(
                  "relative z-10 p-3 bg-zinc-50 border rounded-xl flex flex-col items-center text-center transition-all duration-300",
                  simState === "trigger"
                    ? "border-indigo-500 bg-indigo-50/20 shadow-sm ring-4 ring-indigo-50"
                    : "border-zinc-200"
                )}
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-colors",
                    simState === "trigger" ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-600"
                  )}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-zinc-800">Inbox Trigger</div>
                <div className="text-[10px] text-zinc-400 mt-1">Invoice PDF</div>
              </div>

              {/* Node 2: AI Processor */}
              <div
                className={cn(
                  "relative z-10 p-3 bg-zinc-50 border rounded-xl flex flex-col items-center text-center transition-all duration-300",
                  simState === "ai"
                    ? "border-indigo-500 bg-indigo-50/20 shadow-sm ring-4 ring-indigo-50"
                    : "border-zinc-200"
                )}
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-colors",
                    simState === "ai" ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-600"
                  )}
                >
                  <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-zinc-800">AI Parser</div>
                <div className="text-[10px] text-zinc-400 mt-1">LLM Schema</div>
              </div>

              {/* Node 3: Decision */}
              <div
                className={cn(
                  "relative z-10 p-3 bg-zinc-50 border rounded-xl flex flex-col items-center text-center transition-all duration-300",
                  simState === "decision"
                    ? "border-indigo-500 bg-indigo-50/20 shadow-sm ring-4 ring-indigo-50"
                    : "border-zinc-200"
                )}
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-colors",
                    simState === "decision" ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-600"
                  )}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-zinc-800">Limit Route</div>
                <div className="text-[10px] text-zinc-400 mt-1">Amount Threshold</div>
              </div>

              {/* Node 4: Destination */}
              <div
                className={cn(
                  "relative z-10 p-3 bg-zinc-50 border rounded-xl flex flex-col items-center text-center transition-all duration-300",
                  simState === "output"
                    ? "border-indigo-500 bg-indigo-50/20 shadow-sm ring-4 ring-indigo-50"
                    : "border-zinc-200"
                )}
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center mb-2 transition-colors",
                    simState === "output" ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-600"
                  )}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-zinc-800">Sync Notion</div>
                <div className="text-[10px] text-zinc-400 mt-1">Table Row</div>
              </div>
            </div>

            {/* Terminal Log Console */}
            <div className="mt-6 bg-zinc-950 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-zinc-300 border border-zinc-800/80 shadow-inner h-32 flex flex-col">
              <div className="flex items-center gap-1.5 text-zinc-500 mb-2 border-b border-zinc-900 pb-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
                <span>Runner Terminal Logs</span>
              </div>
              <div ref={logContainerRef} className="flex-1 overflow-y-auto flex flex-col gap-1 scroll-smooth">
                {logs.map((log, idx) => {
                  let colorClass = "text-zinc-300";
                  if (log.startsWith("AI Node:")) colorClass = "text-indigo-400";
                  if (log.startsWith("Decision:")) colorClass = "text-amber-400";
                  if (log.startsWith("Output:")) colorClass = "text-emerald-400";
                  if (log.startsWith("Trigger")) colorClass = "text-zinc-200 font-semibold";
                  return (
                    <div key={idx} className={cn("transition-all duration-200", colorClass)}>
                      <span className="text-zinc-600 mr-1.5">&gt;</span>
                      {log}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Run Button */}
            <div className="mt-4 flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                onClick={startSimulation}
                disabled={simState !== "idle"}
                className={cn(
                  "cursor-pointer",
                  simState !== "idle" && "opacity-60 cursor-not-allowed"
                )}
              >
                {simState === "idle" ? "Run Pipeline Simulation" : "Running..."}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;

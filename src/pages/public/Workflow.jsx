import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  GlobeHemisphereWest,
  Cpu,
  PaperPlaneRight,

  Copy,
  EnvelopeSimple,
  TextIndent,
  Sparkle
} from "@phosphor-icons/react";

const WORKFLOW_STEPS = [
  {
    id: "01",
    title: "Configure Parameters",
    desc: "Define the job role, target candidates, and technical requirements. The AI adapts to your specific needs instantly.",
    icon: Target,
    color: "blue",
    mockup: "config"
  },
  {
    id: "02",
    title: "Deploy Unique Portal",
    desc: "Generate a custom, GDPR-compliant portal link. Candidates drop their PDFs directly into your secure pipeline.",
    icon: GlobeHemisphereWest,
    color: "indigo",
    mockup: "deploy"
  },
  {
    id: "03",
    title: "Neural Engine Scan",
    desc: "Our engine parses, scores, and ranks every CV based on deep semantic matching, eliminating human bias.",
    icon: Cpu,
    color: "purple",
    mockup: "scan"
  },
  {
    id: "04",
    title: "Automated Outreach",
    desc: "Review executive dossiers of top-ranked talent and trigger automated, personalized interview invites.",
    icon: PaperPlaneRight,
    color: "emerald",
    mockup: "outreach"
  }
];

export default function Workflow() {
  const [activeTab, setActiveTab] = useState(0);

  // --- MOCKUP COMPONENTS FOR THE RIGHT SIDE ---

  const renderMockup = () => {
    switch (activeTab) {
      case 0:
        return (
          <motion.div key="config" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">AI Target Setup</span>
              <div className="h-4 w-8 bg-blue-100 rounded-full flex items-center p-0.5"><div className="w-3 h-3 bg-blue-500 rounded-full ml-auto shadow-sm"></div></div>
            </div>
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-[11px] font-bold text-zinc-500 mb-1.5"><span>Target Candidates</span> <span className="text-blue-600">5 Required</span></div>
                <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden"><div className="w-[15%] h-full bg-blue-500 rounded-full"></div></div>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-3">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">Required Skills Array</span>
                <div className="flex gap-2 mt-2">
                  <span className="px-2 py-1 bg-white border border-zinc-200 text-[10px] font-bold rounded-md">React.js</span>
                  <span className="px-2 py-1 bg-white border border-zinc-200 text-[10px] font-bold rounded-md">Node.js</span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold rounded-md flex items-center gap-1">+ AI Match</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 1:
        return (
          <motion.div key="deploy" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full flex flex-col items-center justify-center h-full space-y-5">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center shadow-sm">
              <GlobeHemisphereWest size={32} weight="duotone" />
            </div>
            <div className="w-full bg-zinc-50 border border-zinc-200 p-2 pl-4 rounded-xl flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500 truncate mr-2">airecruitment.works/apply/job-9...</span>
              <button className="bg-white border border-zinc-200 shadow-sm p-2 rounded-lg text-zinc-600"><Copy size={16} weight="bold" /></button>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Portal is Live
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="scan" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-4">
            <div className="bg-white border border-zinc-100 p-4 rounded-xl shadow-sm flex items-start gap-4 relative overflow-hidden">
              <motion.div animate={{ left: ["-10%", "110%", "-10%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute top-0 bottom-0 w-0.5 bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.6)] z-10" />
              <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center shrink-0"><TextIndent size={20} className="text-zinc-400" /></div>
              <div className="w-full space-y-2.5 pt-1">
                <div className="w-2/3 h-2 bg-zinc-800 rounded-full"></div>
                <div className="w-1/2 h-2 bg-zinc-200 rounded-full"></div>
              </div>
            </div>
            <div className="bg-purple-50 border border-purple-100 p-3 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-0.5">AI Match Score</p>
                <p className="text-sm font-black text-purple-600">Highly Recommended</p>
              </div>
              <div className="text-2xl font-black text-purple-600">98%</div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="outreach" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full">
            <div className="bg-white border border-zinc-100 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-zinc-50 border-b border-zinc-100 p-3 flex items-center gap-3">
                <EnvelopeSimple size={18} className="text-zinc-400" />
                <span className="text-xs font-medium text-zinc-500">New Message</span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex gap-2 items-center border-b border-zinc-50 pb-2">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase w-8">To:</span>
                  <span className="text-xs font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">Candidate (98% Match)</span>
                </div>
                <div className="space-y-2 pt-1">
                  <div className="w-3/4 h-2 bg-zinc-200 rounded-full"></div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full"></div>
                  <div className="w-5/6 h-2 bg-zinc-100 rounded-full"></div>
                </div>
                <button className="mt-2 w-24 h-6 bg-emerald-500 rounded-md flex items-center justify-center gap-1 text-[10px] font-bold text-white shadow-sm">
                  <PaperPlaneRight size={10} weight="fill" /> Send Invite
                </button>
              </div>
            </div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <section id="workflow" className="relative w-full pt-20 pb-32 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

      {/* --- 🔗 SEAMLESS BACKGROUND (MATCHING HOME & FEATURES) --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Subtle Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[30%] left-[-5%] w-[40%] h-[40%] bg-blue-300/10 blur-[120px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] bg-purple-300/10 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* --- HEADER --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-5">
            <Sparkle weight="fill" className="text-blue-500" size={14} />
            <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">
              Interactive Explorer
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.1] mb-5">
            Recruitment on <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
              autopilot.
            </span>
          </h2>
          <p className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed">
            See exactly how our engine transforms your hiring process. Click through the stages below to explore the autonomous pipeline.
          </p>
        </motion.div>

        {/* --- INTERACTIVE DASHBOARD LAYOUT --- */}
        <div className="bg-white/50 backdrop-blur-3xl border border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] rounded-4xl p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* LEFT SIDE: TAB NAVIGATION */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {WORKFLOW_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeTab === index;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveTab(index)}
                    className={`relative w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-start gap-4 group ${isActive
                      ? "bg-white border-zinc-200 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-white/60 hover:border-zinc-200/50"
                      }`}
                  >
                    {isActive && (
                      <motion.div layoutId="activeTabIndicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
                    )}

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 border ${isActive
                      ? `bg-${step.color}-50 text-${step.color}-600 border-${step.color}-100`
                      : "bg-zinc-50 text-zinc-400 border-zinc-100 group-hover:bg-zinc-100"
                      }`}>
                      <Icon size={24} weight={isActive ? "duotone" : "regular"} />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold text-zinc-400">STEP {step.id}</span>
                      </div>
                      <h3 className={`text-lg font-black tracking-tight mb-1 transition-colors ${isActive ? "text-zinc-900" : "text-zinc-600"}`}>
                        {step.title}
                      </h3>
                      {isActive && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="text-[13px] text-zinc-500 font-medium leading-relaxed pr-2">
                          {step.desc}
                        </motion.p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT SIDE: LIVE MOCKUP DISPLAY */}
            <div className="lg:col-span-7 h-75 sm:h-100 relative">
              <div className="absolute inset-0 bg-zinc-900 rounded-[28px] overflow-hidden shadow-2xl flex flex-col">
                {/* Mac OS Style Window Header */}
                <div className="h-10 bg-zinc-800/50 border-b border-zinc-700/50 flex items-center px-4 gap-2 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></div>
                  <div className="mx-auto flex items-center gap-1.5 px-3 py-1 bg-zinc-800 rounded-md text-[10px] font-mono text-zinc-400">
                    <Sparkle size={10} weight="fill" className="text-zinc-500" /> airecruitment.works/dashboard
                  </div>
                </div>

                {/* Inner Mockup Content */}
                <div className="flex-1 bg-zinc-50 p-6 sm:p-10 flex items-center justify-center relative overflow-hidden">
                  {/* Grid inside the mockup to make it look like a canvas */}
                  <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] opacity-50" />

                  <div className="relative w-full max-w-sm bg-white border border-zinc-200/80 rounded-2xl shadow-xl p-6">
                    <AnimatePresence mode="wait">
                      {renderMockup()}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
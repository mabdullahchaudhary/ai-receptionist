import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MonitorPlay,
  CheckCircle,
  XCircle,
  CircleNotch,
  PaperPlaneRight,
  ChartLineUp,
  Fingerprint
} from "@phosphor-icons/react";

export default function SimplifySection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -8, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <section id="ai-scanner" className="relative w-full pt-20 pb-32 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

      {/* --- 🔗 SEAMLESS BACKGROUND (MATCHING PREVIOUS SECTIONS) --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Subtle Orbs for depth */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-blue-300/10 blur-[120px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[45%] bg-emerald-300/10 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center relative z-10">

        {/* --- LEFT COLUMN: COPYWRITING --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-6">
            <MonitorPlay weight="fill" className="text-blue-500" size={14} />
            <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">
              Live Dashboard Overview
            </span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-[54px] font-black text-zinc-900 tracking-tighter leading-[1.05] mb-6">
            Watch the AI build <br className="hidden lg:block" />
            your <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">top-tier team</span> <br className="hidden lg:block" />
            in real-time.
          </motion.h2>

          <motion.p variants={itemVariants} className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed mb-10 pr-0 lg:pr-6">
            Once candidates upload their CVs via your unique portal link, our AI takes over. It performs deep neural screening instantly, updating your dashboard with the top-ranked profiles. Just review the dossiers, and let the system auto-mail them.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link to="/sign-up" className="group inline-flex items-center justify-center gap-2 bg-white text-zinc-900 px-8 py-4 rounded-2xl text-[15px] font-bold border border-zinc-200 hover:border-blue-200 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 active:scale-95 shadow-sm">
              Explore Dashboard Interface
              <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1 text-blue-500" />
            </Link>
          </motion.div>
        </motion.div>


        {/* --- RIGHT COLUMN: 3D WIDGET STACK MOCKUP --- */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative w-full h-125 flex items-center justify-center perspective-1000 lg:ml-10"
        >
          {/* Main 3D Container */}
          <div className="relative w-full max-w-md transform lg:-rotate-y-12 lg:rotate-x-[5deg] hover:rotate-0 transition-transform duration-700 ease-out group">

            {/* --- CARD 3 (Bottom - Rejected) --- */}
            <div className="absolute top-24 left-4 w-full bg-white/40 backdrop-blur-md border border-zinc-200/50 rounded-3xl p-5 shadow-sm opacity-50 transform scale-90 translate-y-12 group-hover:translate-y-16 group-hover:opacity-30 transition-all duration-500 pointer-events-none">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-100 rounded-full"></div>
                  <div className="space-y-1.5"><div className="w-24 h-2 bg-zinc-200 rounded-full"></div><div className="w-16 h-2 bg-zinc-100 rounded-full"></div></div>
                </div>
                <div className="px-2 py-1 bg-red-50 text-red-500 rounded-md flex items-center gap-1 text-[10px] font-bold"><XCircle weight="fill" /> 42% Match</div>
              </div>
            </div>

            {/* --- CARD 2 (Middle - Scanning) --- */}
            <div className="absolute top-12 left-2 w-full bg-white/80 backdrop-blur-xl border border-blue-100 rounded-3xl p-5 shadow-lg opacity-90 transform scale-95 translate-y-6 group-hover:translate-y-8 transition-all duration-500 overflow-hidden">
              {/* Scanning Laser Line */}
              <motion.div animate={{ left: ["-20%", "120%", "-20%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute top-0 bottom-0 w-0.75 bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10" />

              <div className="flex justify-between items-center mb-4 relative z-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center"><Fingerprint size={20} weight="duotone" /></div>
                  <div><h4 className="text-sm font-bold text-zinc-800">Processing CV...</h4><p className="text-[10px] font-mono text-zinc-400 mt-0.5">Extracting semantics</p></div>
                </div>
                <div className="px-2 py-1 bg-blue-50 text-blue-600 rounded-md flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest"><CircleNotch className="animate-spin" /> Parsing</div>
              </div>
              <div className="space-y-2 relative z-0"><div className="w-3/4 h-1.5 bg-blue-100 rounded-full"></div><div className="w-1/2 h-1.5 bg-blue-50 rounded-full"></div></div>
            </div>

            {/* --- CARD 1 (Top - Shortlisted & Actionable) --- */}
            <div className="relative w-full bg-white backdrop-blur-3xl border border-zinc-200/80 rounded-4xl p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] z-20 group-hover:-translate-y-2 transition-transform duration-500">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-linear-to-br from-emerald-100 to-teal-50 text-emerald-600 border border-emerald-100 rounded-2xl flex items-center justify-center font-black text-xl shadow-sm">
                    W
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-zinc-900 tracking-tight">Waleed Ahmad</h3>
                    <p className="text-[12px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5">Senior Backend Dev</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[22px] font-black text-emerald-500 leading-none">98%</span>
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Match Score</span>
                </div>
              </div>

              <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-1.5 mb-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <ChartLineUp size={14} weight="bold" /> AI Verdict
                </div>
                <p className="text-[13px] text-zinc-600 font-medium leading-relaxed">
                  Perfect candidate. Matches required Node.js and scalable architecture experience. Ready for technical round.
                </p>
              </div>

              <button className="w-full bg-zinc-900 text-white font-bold py-3.5 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-lg shadow-zinc-900/20 active:scale-[0.98]">
                <PaperPlaneRight size={16} weight="fill" className="text-emerald-400" /> Send Interview Invite
              </button>
            </div>

            {/* --- FLOATING TOAST NOTIFICATION --- */}
            <motion.div
              variants={floatingVariants}
              animate="animate"
              className="absolute -right-8 sm:-right-16 top-[60%] bg-white border border-zinc-100 rounded-2xl p-3 shadow-xl flex items-center gap-3 z-30"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center"><CheckCircle size={20} weight="fill" /></div>
              <div className="pr-2">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-0.5">Auto-Action</p>
                <p className="text-[12px] font-bold text-zinc-800">Email sent to Waleed!</p>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
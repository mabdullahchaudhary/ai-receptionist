import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    Brain,
    Scan,
    ShieldCheck,
    ChartPolar,
    CheckCircle,
    ArrowRight,
    Fingerprint,
    ListChecks
} from "@phosphor-icons/react";

export default function Features() {
    return (
        <section id="features" className="relative w-full pt-4 pb-24 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

            {/* --- 🔗 SEAMLESS BACKGROUND MERGE WITH HOME.JSX --- */}
            {/* Soft fade-in from top to avoid any hard lines between sections */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

            {/* Deep Glowing Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-linear-to-br from-blue-400/20 to-indigo-400/10 blur-[120px] rounded-full mix-blend-multiply" />
                <div className="absolute bottom-[10%] right-[-5%] w-[45%] h-[45%] bg-linear-to-bl from-purple-400/20 to-blue-300/10 blur-[120px] rounded-full mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* --- HEADER: REVERTED TO PROPER SIZES --- */}
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-6"
                    >
                        <Brain weight="fill" className="text-blue-500" size={18} />
                        <span className="text-[11px] font-black tracking-widest uppercase text-blue-600">
                            Beyond Keyword Matching
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.1] mb-6"
                    >
                        Intelligence that <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
                            understands context.
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-zinc-500 font-medium leading-relaxed"
                    >
                        Traditional ATS systems blindly search for keywords. Our neural engine reads CVs like a Senior Tech Recruiter, understanding experience, tone, and true potential.
                    </motion.p>
                </div>

                {/* --- BENTO GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">

                    {/* Feature 1: Deep Parsing (Large Card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="group md:col-span-2 relative bg-white/70 backdrop-blur-3xl border border-white shadow-[0_15px_40px_-15px_rgba(59,130,246,0.15)] hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.25)] rounded-4xl p-8 md:p-10 transition-all duration-500 overflow-hidden"
                    >
                        <div className="w-14 h-14 bg-blue-50/80 text-blue-600 rounded-2xl flex items-center justify-center mb-8 border border-blue-100/50 shadow-sm relative z-10 group-hover:scale-105 transition-transform duration-300">
                            <Scan size={28} weight="duotone" />
                        </div>

                        <div className="relative z-10 max-w-md">
                            <h3 className="text-2xl font-black text-zinc-900 mb-3 tracking-tight">Deep Neural Parsing</h3>
                            <p className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed mb-8">
                                Extracts complex technical skills, calculates exact years of experience, and verifies project timelines instantly from any PDF format.
                            </p>
                        </div>

                        {/* Minimalist UI Decorator */}
                        <div className="absolute bottom-[-15%] right-[-5%] w-[50%] opacity-50 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-700 pointer-events-none">
                            <div className="w-full bg-white border border-zinc-200/60 rounded-t-2xl p-5 shadow-lg">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center"><CheckCircle size={12} weight="fill" className="text-blue-500" /></div>
                                    <div className="h-2.5 w-1/3 bg-zinc-200 rounded-full"></div>
                                </div>
                                <div className="h-2 w-full bg-zinc-100 rounded-full mb-3"></div>
                                <div className="h-2 w-4/5 bg-zinc-100 rounded-full"></div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Feature 2: Unbiased Scoring (Small Card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.1 }}
                        className="group md:col-span-1 relative bg-white/70 backdrop-blur-3xl border border-white shadow-[0_15px_40px_-15px_rgba(59,130,246,0.15)] hover:shadow-[0_20px_50px_-15px_rgba(79,70,229,0.2)] rounded-4xl p-8 md:p-10 transition-all duration-500 overflow-hidden flex flex-col justify-between"
                    >
                        <div className="w-14 h-14 bg-indigo-50/80 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 border border-indigo-100/50 shadow-sm relative z-10 group-hover:scale-105 transition-transform duration-300">
                            <ShieldCheck size={28} weight="duotone" />
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-xl font-black text-zinc-900 mb-3 tracking-tight">Unbiased Evaluation</h3>
                            <p className="text-[15px] text-zinc-500 font-medium leading-relaxed">
                                Automatically strips demographic data to ensure 100% fair, skill-based candidate scoring.
                            </p>
                        </div>
                    </motion.div>

                    {/* Feature 3: Behavioral Fit (Small Card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.2 }}
                        className="group md:col-span-1 relative bg-white/70 backdrop-blur-3xl border border-white shadow-[0_15px_40px_-15px_rgba(59,130,246,0.15)] hover:shadow-[0_20px_50px_-15px_rgba(168,85,247,0.2)] rounded-4xl p-8 md:p-10 transition-all duration-500 overflow-hidden flex flex-col justify-between"
                    >
                        <div className="w-14 h-14 bg-purple-50/80 text-purple-600 rounded-2xl flex items-center justify-center mb-8 border border-purple-100/50 shadow-sm relative z-10 group-hover:scale-105 transition-transform duration-300">
                            <Fingerprint size={28} weight="duotone" />
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-xl font-black text-zinc-900 mb-3 tracking-tight">Behavioral Fit</h3>
                            <p className="text-[15px] text-zinc-500 font-medium leading-relaxed">
                                Analyzes tone and action verbs to determine if candidates align with your company culture.
                            </p>
                        </div>
                    </motion.div>

                    {/* Feature 4: Executive Dossiers (Large Card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.3 }}
                        className="group md:col-span-2 relative bg-white/70 backdrop-blur-3xl border border-white shadow-[0_15px_40px_-15px_rgba(59,130,246,0.15)] hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.25)] rounded-4xl p-8 md:p-10 transition-all duration-500 overflow-hidden flex flex-col sm:flex-row gap-8 items-center"
                    >
                        <div className="flex-1 relative z-10">
                            <div className="w-14 h-14 bg-blue-50/80 text-blue-600 rounded-2xl flex items-center justify-center mb-8 border border-blue-100/50 shadow-sm group-hover:scale-105 transition-transform duration-300">
                                <ChartPolar size={28} weight="duotone" />
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 mb-3 tracking-tight">Executive Dossiers</h3>
                            <p className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed mb-2 max-w-md">
                                Generates a concise, 3-bullet-point summary for every shortlisted candidate, explaining exactly why they match your technical requirements.
                            </p>
                        </div>

                        {/* Minimalist UI Decorator */}
                        <div className="flex-1 w-full max-w-xs relative opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="bg-white border border-zinc-200/60 rounded-3xl p-5 shadow-sm flex flex-col gap-4">
                                <div className="flex items-center gap-3">
                                    <ListChecks size={20} className="text-indigo-500" />
                                    <div className="h-2 w-1/2 bg-zinc-200 rounded-full"></div>
                                </div>
                                <div className="pl-8 space-y-3">
                                    <div className="h-2 w-full bg-zinc-100 rounded-full"></div>
                                    <div className="h-2 w-4/5 bg-zinc-100 rounded-full"></div>
                                    <div className="h-2 w-5/6 bg-zinc-100 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* --- COMPACT CTA BANNER --- */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative w-full max-w-5xl mx-auto bg-zinc-900 rounded-4xl p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between shadow-2xl overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.03)_25%,transparent_30%)] pointer-events-none" />

                    <div className="relative z-10 text-center sm:text-left mb-6 sm:mb-0">
                        <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">
                            Start building your pipeline.
                        </h3>
                        <p className="text-[14px] md:text-[15px] text-zinc-400 font-medium">Join top companies hiring 10x faster with AI.</p>
                    </div>

                    <div className="relative z-10">
                        <Link
                            to="/sign-up"
                            className="group flex items-center justify-center gap-2 bg-white text-zinc-900 px-8 py-4 rounded-xl text-[15px] font-bold hover:bg-zinc-100 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
                        >
                            Get Started Free <ArrowRight weight="bold" size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
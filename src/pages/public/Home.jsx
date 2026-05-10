import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    PlayCircle,
    CheckCircle,
    Brain,
    UserCircle,
    Code,
    Briefcase,
    ChartLineUp,
    Sparkle,
    RocketLaunch,
    Crosshair
} from "@phosphor-icons/react";

export default function Home() {
    return (
        <div className="relative min-h-screen w-full bg-[#FAFAFA] overflow-hidden text-zinc-900 selection:bg-blue-200 selection:text-blue-900 flex flex-col pt-32 sm:pt-40 pb-20">

            {/* --- 🚀 NEW BOLD BACKGROUND DESIGN --- */}
            {/* 1. Highly Visible Blueprint Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_100%_100%_at_50%_0%,#000_60%,transparent_100%)] opacity-40 pointer-events-none" />

            {/* 2. Floating Tech Elements (Decorations) */}
            <Crosshair size={32} className="absolute top-[20%] left-[5%] text-zinc-300 animate-[spin_10s_linear_infinite]" />
            <div className="absolute top-[40%] right-[5%] w-3 h-3 bg-blue-400 rounded-full animate-ping opacity-60"></div>
            <div className="absolute bottom-[20%] left-[10%] w-24 h-24 border border-indigo-200 rounded-full animate-[pulse_4s_infinite]"></div>

            {/* 3. Deep Glowing Animated Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-linear-to-br from-blue-400/30 to-indigo-400/20 blur-[120px] rounded-full mix-blend-multiply animate-[pulse_6s_infinite]" />
                <div className="absolute top-[20%] right-[-10%] w-[45%] h-[50%] bg-linear-to-bl from-purple-400/30 to-pink-300/20 blur-[120px] rounded-full mix-blend-multiply animate-[pulse_8s_infinite_reverse]" />
                <div className="absolute bottom-[0%] left-[30%] w-[40%] h-[40%] bg-linear-to-t from-sky-300/30 to-transparent blur-[120px] rounded-full mix-blend-multiply" />
            </div>

            <main className="relative z-10 w-full max-w-7xl mx-auto px-6 flex-1 flex items-center mt-6 lg:mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 w-full items-center">

                    {/* --- LEFT COLUMN: COPYWRITING --- */}
                    <div className="flex flex-col items-start text-left w-full max-w-2xl mx-auto lg:mx-0">

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 text-blue-600 mb-8 shadow-[0_4px_20px_rgb(59,130,246,0.15)] backdrop-blur-md"
                        >
                            <Brain weight="duotone" size={20} className="animate-pulse text-blue-500" />
                            <span className="text-[11px] font-black tracking-widest uppercase">AI-Powered Recruitment</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
                            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[1.05] text-zinc-900 mb-6 drop-shadow-sm"
                        >
                            Hire the best. <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 drop-shadow-sm">
                                Ignore the rest.
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                            className="text-lg md:text-xl text-zinc-600 font-medium mb-10 leading-relaxed pr-0 lg:pr-8"
                        >
                            Your intelligent AI Receptionist reads, analyzes, and ranks thousands of CVs in seconds. Stop wasting time on manual screening.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                        >
                            {/* Animated Primary Button */}
                            <Link
                                to="/sign-up"
                                className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[15px] font-bold hover:bg-blue-700 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)] transition-all duration-300 hover:-translate-y-1 active:scale-95 border border-blue-500"
                            >
                                <RocketLaunch weight="bold" size={20} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                                Start Free Trial
                                <ArrowRight weight="bold" size={16} className="opacity-70 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>

                            {/* Animated Secondary Button */}
                            <a
                                href="#demo"
                                className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-zinc-800 px-8 py-4 rounded-2xl text-[15px] font-bold border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-lg hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1 active:scale-95"
                            >
                                <PlayCircle weight="fill" size={22} className="text-zinc-400 group-hover:text-blue-500 transition-colors duration-300 group-hover:scale-110" />
                                Watch Demo
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mt-12 flex flex-wrap items-center justify-center sm:justify-start gap-6 text-[13px] font-bold text-zinc-500 uppercase tracking-wider"
                        >
                            <span className="flex items-center gap-1.5"><CheckCircle weight="fill" className="text-emerald-500" size={18} /> No CC required</span>
                            <span className="flex items-center gap-1.5"><CheckCircle weight="fill" className="text-emerald-500" size={18} /> GDPR Compliant</span>
                        </motion.div>

                    </div>

                    {/* --- RIGHT COLUMN: DETAILED AI MOCKUP --- */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8, type: "spring", bounce: 0.4 }}
                        className="relative flex justify-center items-center w-full lg:h-150 perspective-1000 mt-10 lg:mt-0"
                    >
                        <div className="relative w-full max-w-100 bg-white/70 backdrop-blur-3xl border border-white shadow-[0_30px_100px_-20px_rgba(79,70,229,0.25)] rounded-[40px] p-5 sm:p-6 flex flex-col lg:transform lg:rotate-y-[-8deg] lg:rotate-x-[5deg] transition-transform duration-500 hover:rotate-0">

                            <div className="flex items-center justify-between mb-5 border-b border-zinc-100/80 pb-4">
                                <div className="text-[10px] font-black tracking-widest uppercase text-indigo-600 flex items-center gap-1.5 bg-indigo-50 px-2 py-1 rounded-md border border-indigo-100">
                                    <Sparkle weight="fill" size={14} className="animate-pulse" /> Live AI Parsing
                                </div>
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-200"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-200"></div>
                                </div>
                            </div>

                            <div className="relative flex-1 bg-white border border-zinc-100 rounded-[28px] p-6 shadow-sm overflow-hidden">

                                <motion.div
                                    animate={{ top: ["-10%", "110%", "-10%"] }}
                                    transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                                    className="absolute left-0 w-full h-0.75 bg-linear-to-r from-transparent via-blue-500 to-transparent z-20 shadow-[0_0_20px_rgba(59,130,246,0.8)]"
                                />

                                <div className="flex gap-4 items-center mb-6">
                                    <div className="w-14 h-14 bg-zinc-50 border border-zinc-100 rounded-full flex items-center justify-center text-zinc-300 shadow-sm">
                                        <UserCircle size={32} weight="fill" />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <div className="w-3/4 h-3.5 bg-zinc-800 rounded-full"></div>
                                        <div className="w-1/2 h-2.5 bg-zinc-300 rounded-full"></div>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-center gap-1.5 mb-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                                        <Code weight="bold" size={14} /> Core Skills
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <div className="h-6 w-16 bg-blue-50 border border-blue-100 rounded-md"></div>
                                        <div className="h-6 w-20 bg-indigo-50 border border-indigo-100 rounded-md"></div>
                                        <div className="h-6 w-14 bg-purple-50 border border-purple-100 rounded-md"></div>
                                        <div className="h-6 w-12 bg-zinc-100 rounded-md"></div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-1.5 mb-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                                        <Briefcase weight="bold" size={14} /> Experience
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex gap-3">
                                            <div className="w-1.5 h-full min-h-7.5 bg-zinc-100 rounded-full"></div>
                                            <div className="flex-1 space-y-2 py-1">
                                                <div className="w-full h-2.5 bg-zinc-200 rounded-full"></div>
                                                <div className="w-4/5 h-2.5 bg-zinc-100 rounded-full"></div>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <div className="w-1.5 h-full min-h-7.5 bg-zinc-100 rounded-full"></div>
                                            <div className="flex-1 space-y-2 py-1">
                                                <div className="w-3/4 h-2.5 bg-zinc-200 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Reaction Badges */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.5, type: "spring", bounce: 0.5 }}
                                className="absolute -right-4 sm:-right-8 top-1/4 bg-zinc-900 text-white p-3 sm:p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-zinc-800 z-30"
                            >
                                <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center">
                                    <ChartLineUp weight="bold" className="text-emerald-400" size={20} />
                                </div>
                                <div className="pr-2">
                                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-0.5">Match Score</p>
                                    <p className="text-[15px] font-black tracking-tight text-emerald-400">98% Fit</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 2, type: "spring", bounce: 0.5 }}
                                className="absolute -left-4 sm:-left-6 bottom-[15%] bg-white p-3 rounded-xl shadow-xl border border-zinc-100 flex items-center gap-2 z-30"
                            >
                                <CheckCircle weight="fill" className="text-blue-500" size={20} />
                                <span className="text-[12px] font-bold text-zinc-800 pr-1">Senior React Dev</span>
                            </motion.div>

                        </div>
                    </motion.div>

                </div>
            </main>
        </div>
    );
}
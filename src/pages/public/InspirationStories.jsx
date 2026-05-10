import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import {
    TrendUp,
    Clock,
    Users,
    Robot,
    Briefcase,
    Buildings,
    CheckCircle,
    ArrowRight,
    Quotes,
    FilePdf,
    CalendarCheck,
    ChartLineUp,
    XCircle,
    Sparkle
} from "@phosphor-icons/react";

// --- CUSTOM ANIMATED COUNTER COMPONENT ---
function AnimatedNumber({ value, suffix, isFloat }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const motionValue = useMotionValue(0);

    const rounded = useTransform(motionValue, (latest) => {
        return (isFloat ? latest.toFixed(1) : Math.round(latest)) + suffix;
    });

    useEffect(() => {
        if (isInView) {
            const animation = animate(motionValue, value, {
                duration: 2.5, // Smooth 2.5s count up
                ease: "easeOut"
            });
            return animation.stop;
        }
    }, [isInView, motionValue, value]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
}

const PLATFORM_STATS = [
    { id: 1, label: "CVs Analyzed", numericValue: 2.4, suffix: "M+", isFloat: true, icon: FilePdf, color: "text-blue-500", bg: "bg-blue-50" },
    { id: 2, label: "Hours Saved", numericValue: 850, suffix: "k", isFloat: false, icon: Clock, color: "text-purple-500", bg: "bg-purple-50" },
    { id: 3, label: "Auto-Scheduled", numericValue: 145, suffix: "k", isFloat: false, icon: CalendarCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
    { id: 4, label: "Faster Hiring", numericValue: 78, suffix: "%", isFloat: false, icon: TrendUp, color: "text-indigo-500", bg: "bg-indigo-50" },
];

const SUCCESS_STORIES = [
    {
        id: 1,
        company: "NexGen Retail",
        category: "Seasonal Spikes",
        title: "Handling 10,000+ applicants effortlessly.",
        summary: "The AI parsed requirements instantly, cutting out unqualified applicants and automatically emailing the exact interview slots to the top 50 managers.",
        stat: "90% faster screening",
        icon: Buildings,
    },
    {
        id: 2,
        company: "FinSecure",
        category: "Tech Matching",
        title: "Precision matching for complex roles.",
        summary: "Finding Blockchain engineers is tough. The AI scored CVs against strict parameters, ensuring only elite candidates made it to the manager's dashboard.",
        stat: "100% technical fit",
        icon: Briefcase,
    },
    {
        id: 3,
        company: "HealthCore",
        category: "Zero Bias",
        title: "100% compliance & skill-based ranking.",
        summary: "HealthCore utilized the AI to strip away demographic data. The AI ranked purely on skills and experience before dispatching the automated interview emails.",
        stat: "40% diversity boost",
        icon: Users,
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 }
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

export default function InspirationStories() {
    return (
        <section id="stories" className="relative w-full pt-20 pb-32 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

            {/* --- 🔗 SEAMLESS BACKGROUND --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-blue-300/15 blur-[120px] rounded-full mix-blend-multiply" />
                <div className="absolute top-[40%] right-[-5%] w-[35%] h-[45%] bg-purple-300/15 blur-[120px] rounded-full mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-5">
                        <ChartLineUp weight="bold" className="text-blue-500" size={14} />
                        <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">
                            Proven Results
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.1] mb-6">
                        Companies move faster when <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
                            AI reads the stack.
                        </span>
                    </h2>

                    <p className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed max-w-2xl mx-auto">
                        From generating upload links to automatically dispatching interview emails to the top candidates. See how modern teams are eliminating the noise and hiring elite talent on autopilot.
                    </p>
                </motion.div>

                {/* --- ANIMATED STATS BENTO --- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-24"
                >
                    {PLATFORM_STATS.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div key={stat.id} variants={itemVariants} className="bg-white/70 backdrop-blur-xl border border-zinc-200/80 rounded-3xl p-6 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 group">
                                <div className={`w-12 h-12 mx-auto ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon size={24} weight="duotone" />
                                </div>
                                <h4 className="text-3xl font-black text-zinc-900 tracking-tight mb-1">
                                    {/* Triggering the Live Counter Here */}
                                    <AnimatedNumber value={stat.numericValue} suffix={stat.suffix} isFloat={stat.isFloat} />
                                </h4>
                                <p className="text-[12px] font-bold text-zinc-400 uppercase tracking-wider">{stat.label}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* --- FEATURED MEGA-STORY (DARK IMMERSIVE CARD) --- */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, type: "spring" }}
                    className="relative w-full bg-zinc-900 rounded-4xl overflow-hidden shadow-2xl mb-24"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[24px_24px] opacity-40 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="flex flex-col lg:flex-row relative z-10">
                        {/* Narrative Side */}
                        <div className="lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-white text-zinc-900 flex items-center justify-center font-black shadow-sm">
                                        TN
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white leading-none mb-1">TechNova</h3>
                                        <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">Enterprise Software</span>
                                    </div>
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight">
                                    Scaling from 50 to 500 engineers without expanding HR.
                                </h2>
                                <p className="text-[14px] text-zinc-400 font-medium leading-relaxed mb-8">
                                    TechNova was drowning in CVs. By switching to our AI Recruiter, they generated secure upload links, let the AI rank the top 10% daily, and completely automated their interview scheduling pipeline.
                                </p>
                            </div>

                            <div className="bg-zinc-800/50 border border-zinc-700/50 p-5 rounded-2xl relative">
                                <Quotes size={24} weight="fill" className="absolute -top-3 left-4 text-blue-500 bg-zinc-900 px-1" />
                                <p className="text-[13px] text-zinc-300 font-medium italic leading-relaxed mb-3 mt-1">
                                    "Setting the job requirements and waking up on the due date with 15 fully-vetted candidates already scheduled for interviews is practically magic."
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-zinc-700" />
                                    <div>
                                        <p className="text-[11px] font-bold text-white">Sarah Jenkins</p>
                                        <p className="text-[10px] text-zinc-500 font-bold uppercase">VP of Talent</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Before/After Side */}
                        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">

                            {/* Before */}
                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <Clock size={16} className="text-red-400" />
                                    <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">Legacy Process</span>
                                </div>
                                <div className="space-y-2 bg-red-950/20 border border-red-900/30 rounded-2xl p-4">
                                    {["Manual PDF downloading & keyword searching", "Messy spreadsheet tracking", "45+ days average time-to-hire"].map((item, i) => (
                                        <div key={i} className="flex items-start gap-2.5">
                                            <XCircle size={16} weight="fill" className="text-red-500 shrink-0 mt-0.5" />
                                            <span className="text-[13px] text-zinc-400 font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* After */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <Robot size={16} weight="fill" className="text-emerald-400" />
                                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">With AI Recruiter</span>
                                </div>
                                <div className="space-y-2 bg-emerald-950/20 border border-emerald-900/30 rounded-2xl p-4">
                                    {["Neural semantic parsing & automated scoring", "Executive dossiers for top-ranked talent", "Zero-touch auto-email scheduling (12 days)"].map((item, i) => (
                                        <div key={i} className="flex items-start gap-2.5">
                                            <CheckCircle size={16} weight="fill" className="text-emerald-500 shrink-0 mt-0.5" />
                                            <span className="text-[13px] text-zinc-200 font-bold">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>

                {/* --- SECONDARY STORIES GRID --- */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h3 className="text-2xl font-black text-zinc-900 tracking-tight">More Automation Wins</h3>
                        <p className="text-[13px] text-zinc-500 font-medium mt-1">How different industries leverage the AI pipeline.</p>
                    </div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
                >
                    {SUCCESS_STORIES.map((story) => {
                        const Icon = story.icon;
                        return (
                            <motion.div key={story.id} variants={itemVariants} className="group bg-white/70 backdrop-blur-xl border border-zinc-200/80 rounded-[28px] p-8 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center border border-zinc-100 group-hover:bg-blue-50 group-hover:border-blue-100 group-hover:text-blue-600 transition-colors">
                                        <Icon size={24} weight="duotone" className="text-zinc-600 group-hover:text-blue-600" />
                                    </div>
                                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-md text-[10px] font-bold uppercase tracking-widest">
                                        {story.stat}
                                    </span>
                                </div>

                                <div className="mb-4">
                                    <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">{story.category}</div>
                                    <h4 className="text-lg font-black text-zinc-900 leading-snug">{story.company}</h4>
                                </div>

                                <h5 className="text-[15px] font-bold text-zinc-800 mb-2 leading-snug">
                                    "{story.title}"
                                </h5>

                                <p className="text-[13px] text-zinc-500 font-medium leading-relaxed grow mb-6">
                                    {story.summary}
                                </p>

                                <div className="pt-4 border-t border-zinc-100">
                                    <Link to="/sign-up" className="text-[12px] font-bold text-zinc-400 group-hover:text-blue-600 flex items-center gap-1.5 transition-colors w-fit">
                                        Start Your Trial <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* --- FINAL CALL TO ACTION --- */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="relative bg-zinc-900 rounded-4xl p-10 md:p-16 text-center shadow-2xl overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[24px_24px] opacity-30" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <Sparkle size={32} weight="fill" className="text-blue-400 mx-auto mb-6 animate-pulse" />
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
                            Stop reading CVs manually.
                        </h2>
                        <p className="text-[15px] text-zinc-400 font-medium leading-relaxed mb-10 max-w-md mx-auto">
                            Post your first free job, generate a portal link, and let our AI handle the rest. Experience the future of recruitment today.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/sign-up" className="w-full sm:w-auto px-8 py-4 bg-white text-zinc-900 rounded-xl text-[15px] font-bold hover:bg-zinc-100 hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                                Launch Your First Job <ArrowRight size={16} weight="bold" />
                            </Link>
                            <a href="#workflow" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-zinc-800 text-white border border-zinc-700 rounded-xl text-[15px] font-bold hover:bg-zinc-700 transition-colors">
                                Review Workflow
                            </a>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
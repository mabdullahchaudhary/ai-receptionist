import React from 'react';
import { motion } from 'framer-motion';
import {
    Buildings, Briefcase, Users, EnvelopeSimple,
    ShieldCheck, Cloud, ArrowRight, ChartLineUp
} from '@phosphor-icons/react';

const CASE_STUDIES = [
    {
        id: 1,
        company: "TechNova Enterprises",
        category: "Enterprise Software",
        title: "Scaling from 50 to 500 engineers efficiently.",
        summary: "TechNova needed to hire rapidly but their managers were drowning in CVs. By switching to our AI Recruiter, they completely automated their interview scheduling pipeline.",
        metric: "1,200 HR hours saved/mo",
        icon: Cloud,
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        id: 2,
        company: "NexGen Retail",
        category: "Retail",
        title: "Handling seasonal hiring spikes effortlessly.",
        summary: "During Q4, NexGen receives thousands of applications for store managers. The AI parsed requirements instantly, automatically emailing exact interview slots to the top 50.",
        metric: "90% faster screening",
        icon: Buildings,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        id: 3,
        company: "FinSecure",
        category: "Fintech",
        title: "Precision matching for complex tech roles.",
        summary: "Finding Blockchain engineers is tough. The AI scored CVs against strict parameters, ensuring only elite candidates made it to the manager's dashboard.",
        metric: "100% technical fit rate",
        icon: Briefcase,
        color: "text-purple-600",
        bg: "bg-purple-50"
    },
    {
        id: 4,
        company: "HealthCore",
        category: "Healthcare",
        title: "Zero bias, 100% compliance.",
        summary: "HealthCore utilized the AI to strip away demographic data during the initial CV screening phase, ranking purely on skills and experience before dispatching emails.",
        metric: "40% increase in diversity",
        icon: Users,
        color: "text-rose-600",
        bg: "bg-rose-50"
    },
    {
        id: 5,
        company: "AeroDynamics",
        category: "Aerospace",
        title: "Automated due dates and communication.",
        summary: "Instead of ghosting candidates, AeroDynamics used the platform's auto-responder. Once the due date hit, the system scheduled the shortlisted candidates instantly.",
        metric: "0 manual emails sent",
        icon: EnvelopeSimple,
        color: "text-amber-600",
        bg: "bg-amber-50"
    },
    {
        id: 6,
        company: "CyberShield Security",
        category: "Cybersecurity",
        title: "Hiring elite analysts with zero false positives.",
        summary: "CyberShield needed analysts who understood deep-level networking. The AI engine extracted extremely nuanced skills from messy PDFs that human recruiters missed.",
        metric: "3x interview-to-hire ratio",
        icon: ShieldCheck,
        color: "text-indigo-600",
        bg: "bg-indigo-50"
    }
];

const fadeUpVar = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function CaseStudy() {
    return (
        <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pt-32 pb-32">

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 text-center mb-24">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVar}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold tracking-wide uppercase mb-6">
                        <ChartLineUp className="w-4 h-4" /> Customer Stories
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
                        See how teams are <br className="hidden md:block" /> winning with AI.
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
                        Read how industry leaders across the globe are eliminating manual CV screening and hiring elite talent faster than ever before.
                    </p>
                </motion.div>
            </div>

            {/* Stories Grid */}
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {CASE_STUDIES.map((story, index) => {
                        const Icon = story.icon;
                        return (
                            <motion.div
                                key={story.id}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { delay: index * 0.1 } }
                                }}
                                whileHover={{ y: -6 }}
                                className="bg-white border border-zinc-200/80 rounded-4xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`w-14 h-14 rounded-2xl ${story.bg} flex items-center justify-center border border-white shadow-sm group-hover:scale-110 transition-transform`}>
                                        <Icon className={`w-7 h-7 ${story.color}`} weight="duotone" />
                                    </div>
                                    <span className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-xs font-bold uppercase tracking-wider">
                                        {story.category}
                                    </span>
                                </div>

                                <div className="mb-2">
                                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">{story.company}</h4>
                                    <h3 className="text-xl font-bold text-zinc-900 leading-snug group-hover:text-blue-600 transition-colors">
                                        {story.title}
                                    </h3>
                                </div>

                                <p className="text-zinc-500 leading-relaxed mb-8 flex-1">
                                    {story.summary}
                                </p>

                                <div className="mt-auto pt-6 border-t border-zinc-100 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Key Metric</span>
                                        <span className={`font-bold ${story.color}`}>{story.metric}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <ArrowRight weight="bold" />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* CTA Section */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVar}
                className="max-w-4xl mx-auto px-6 mt-32"
            >
                <div className="bg-zinc-900 rounded-[40px] p-12 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/20 blur-[80px] rounded-full"></div>

                    <h2 className="text-3xl md:text-4xl font-black text-white mb-6 relative z-10">
                        Ready to write your own success story?
                    </h2>
                    <p className="text-zinc-400 mb-10 max-w-xl mx-auto relative z-10">
                        Join hundreds of companies that have already transformed their hiring pipeline with our AI Receptionist.
                    </p>
                    <a href="/dashboard/create-job" className="inline-block bg-white text-zinc-900 font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform shadow-xl relative z-10">
                        Post Your First Job
                    </a>
                </div>
            </motion.div>

        </div>
    );
}

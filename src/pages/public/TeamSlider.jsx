import React from "react";
import { motion } from "framer-motion";
import {
    RocketLaunch,
    CurrencyDollar,
    TerminalWindow,
    PenNib,
    Megaphone,
    Lightbulb,
    UsersThree,
    ArrowUpRight,
    Users
} from "@phosphor-icons/react";

const TEAM_MEMBERS = [
    {
        name: "Waleed Ahmad",
        role: "Chief Executive Officer",
        desc: "Driving the core vision, business strategy, and overall execution of the AI recruitment platform.",
        icon: <RocketLaunch weight="duotone" />,
        skills: ["Leadership", "Strategy", "Fundraising"],
        colorTheme: "blue",
        iconColors: "bg-blue-50/80 text-blue-600 border-blue-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.25)]",
        gridSpan: "md:col-span-2 lg:col-span-2"
    },
    {
        name: "Sameer",
        role: "Chief Financial Officer",
        desc: "Managing revenue models, freemium pricing architecture, and SaaS financial projections.",
        icon: <CurrencyDollar weight="duotone" />,
        skills: ["Finance", "Monetization", "Analytics"],
        colorTheme: "emerald",
        iconColors: "bg-emerald-50/80 text-emerald-600 border-emerald-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.25)]",
        gridSpan: "col-span-1"
    },
    {
        name: "Rimsha Nadeem",
        role: "Chief Marketing Officer",
        desc: "Crafting go-to-market strategies, SaaS positioning, and managing B2B client acquisitions.",
        icon: <Megaphone weight="duotone" />,
        skills: ["B2B Sales", "Marketing", "Growth"],
        colorTheme: "indigo",
        iconColors: "bg-indigo-50/80 text-indigo-600 border-indigo-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.25)]",
        gridSpan: "col-span-1"
    },
    {
        name: "Muhammad Waqas",
        role: "Creative & Design Head",
        desc: "Forging the premium visual language, architectural branding, and user interface aesthetics.",
        icon: <PenNib weight="duotone" />,
        skills: ["Branding", "UI/UX", "Visuals"],
        colorTheme: "pink",
        iconColors: "bg-pink-50/80 text-pink-600 border-pink-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(236,72,153,0.25)]",
        gridSpan: "col-span-1"
    },
    {
        name: "Saqib Younas",
        role: "Chief Technology Officer",
        desc: "Architecting the technical infrastructure, AI integrations, and leading the IT department.",
        icon: <TerminalWindow weight="duotone" />,
        skills: ["Architecture", "AI", "Engineering"],
        colorTheme: "cyan",
        iconColors: "bg-cyan-50/80 text-cyan-600 border-cyan-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(6,182,212,0.25)]",
        gridSpan: "col-span-1"
    },
    {
        name: "Afaf Amjid",
        role: "Product Manager",
        desc: "Conceptualizing core platform ideas, mapping user journeys, and ensuring perfect product-market fit.",
        icon: <Lightbulb weight="duotone" />,
        skills: ["Ideation", "Roadmaps", "Research"],
        colorTheme: "rose",
        iconColors: "bg-rose-50/80 text-rose-600 border-rose-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(244,63,94,0.25)]",
        gridSpan: "md:col-span-2 lg:col-span-2"
    },
    {
        name: "Rukhsar",
        role: "Head of Operations",
        desc: "Overseeing day-to-day startup operations, internal communications, and HR processes.",
        icon: <UsersThree weight="duotone" />,
        skills: ["Operations", "Management", "HR"],
        colorTheme: "teal",
        iconColors: "bg-teal-50/80 text-teal-600 border-teal-100/50",
        shadowHover: "hover:shadow-[0_20px_50px_-15px_rgba(20,184,166,0.25)]",
        gridSpan: "col-span-1"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 20 }
    }
};

export default function TeamSection() {
    return (
        <section id="team" className="relative w-full pt-10 pb-32 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

            {/* --- 🔗 PERFECT MERGE WITH FEATURES & HOME --- */}
            {/* Same Blueprint Grid from Home/Features */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

            {/* Matching Deep Glowing Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[45%] h-[45%] bg-linear-to-bl from-blue-400/20 to-indigo-300/10 blur-[120px] rounded-full mix-blend-multiply" />
                <div className="absolute bottom-[10%] left-[-5%] w-[50%] h-[50%] bg-linear-to-tr from-purple-400/20 to-pink-300/10 blur-[120px] rounded-full mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center mb-20"
                >
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-5">
                        <Users weight="fill" className="text-blue-500" size={14} />
                        <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">
                            Executive Board
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.1] mb-5">
                        The minds behind <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
                            the machine.
                        </span>
                    </h2>
                    <p className="text-[15px] sm:text-base text-zinc-500 max-w-2xl font-medium leading-relaxed">
                        Built by a hybrid team of business strategists, designers, and engineers dedicated to revolutionizing the techno-entrepreneurship space.
                    </p>
                </motion.div>

                {/* --- SEAMLESS BENTO GRID --- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {TEAM_MEMBERS.map((member, idx) => (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            // Using the exact glassmorphism classes from Features.jsx
                            className={`group relative bg-white/70 backdrop-blur-3xl border border-white shadow-[0_15px_40px_-15px_rgba(59,130,246,0.1)] rounded-4xl p-8 md:p-10 transition-all duration-500 overflow-hidden ${member.shadowHover} ${member.gridSpan}`}
                        >
                            {/* Giant Watermark Icon */}
                            <div className="absolute -bottom-6 -right-6 text-zinc-100 scale-150 transform -rotate-12 group-hover:scale-125 group-hover:rotate-0 group-hover:text-zinc-200 transition-all duration-700 pointer-events-none">
                                {React.cloneElement(member.icon, { size: 180, weight: "fill" })}
                            </div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-10">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 border ${member.iconColors}`}>
                                        {React.cloneElement(member.icon, { size: 26 })}
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-zinc-200/80 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-black hover:text-white hover:border-black text-zinc-400 cursor-pointer shadow-sm">
                                        <ArrowUpRight size={16} weight="bold" />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-zinc-900 tracking-tight mb-2">
                                    {member.name}
                                </h3>
                                <p className={`text-[12px] font-bold uppercase tracking-wider mb-5 text-${member.colorTheme}-600`}>
                                    {member.role}
                                </p>
                                <p className="text-[15px] text-zinc-500 font-medium leading-relaxed mb-8 pr-2 max-w-sm">
                                    {member.desc}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {member.skills.map((skill, sIdx) => (
                                        <span
                                            key={sIdx}
                                            className="px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-[12px] font-bold tracking-wide uppercase text-zinc-500 group-hover:bg-white group-hover:text-zinc-800 transition-colors duration-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
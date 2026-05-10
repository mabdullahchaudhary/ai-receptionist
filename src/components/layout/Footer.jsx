import { motion } from 'framer-motion';
import {
    FacebookLogo, InstagramLogo, XLogo, LinkedinLogo,
    MapPin, EnvelopeSimple, Brain, ShieldCheck, ChartLineUp, Handshake,
    ArrowUpRight, Sparkle
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';

const footerLinks = [
    {
        title: "Platform",
        icon: <Brain size={16} weight="fill" className="text-blue-500" />,
        links: [
            { name: "AI Receptionist", url: "/#features" },
            { name: "CV Scanner Engine", url: "/#workflow" },
            { name: "Smart Analytics", url: "/#features" },
            { name: "Automated Pipelines", url: "/#workflow" }
        ]
    },
    {
        title: "Company",
        icon: <Handshake size={16} weight="fill" className="text-emerald-500" />,
        links: [
            { name: "About Us", url: "/about" },
            { name: "VoiceVista AI", url: "https://voicevistaai.tech", external: true },
            { name: "Customer Stories", url: "/case-study" },
            { name: "Pricing Plans", url: "/#pricing" }
        ]
    },
    {
        title: "Legal & Privacy",
        icon: <ShieldCheck size={16} weight="fill" className="text-purple-500" />,
        links: [
            { name: "Privacy Policy", url: "/privacy" },
            { name: "Terms of Service", url: "/terms" },
            { name: "Data Protection", url: "/privacy" },
            { name: "Cookie Policy", url: "/privacy" }
        ]
    }
];

const marqueeText = [
    "AI-POWERED RECRUITMENT", "•", "AUTOMATED CV SCANNING", "•",
    "SMART ANALYTICS", "•", "NEXT-GEN HR", "•",
    "SEAMLESS INTEGRATION", "•", "10X FASTER HIRING", "•"
];

export default function Footer() {
    return (
        <footer className="relative bg-white pt-20 flex flex-col border-t border-zinc-200 overflow-hidden selection:bg-blue-200 selection:text-blue-900">

            {/* CSS Animation for Marquee */}
            <style>
                {`
                    @keyframes marquee {
                        0% { transform: translateX(0%); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-marquee {
                        display: flex;
                        width: max-content;
                        animation: marquee 30s linear infinite;
                    }
                    .animate-marquee:hover {
                        animation-play-state: paused;
                    }
                `}
            </style>

            {/* Subtle Background Elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_10%,#000_90%,transparent_100%)] opacity-20 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -z-10 h-96 w-full max-w-4xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-blue-100/50 via-transparent to-transparent pointer-events-none" />

            <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 pb-16">

                    {/* Left Column: Brand & Socials */}
                    <div className="lg:col-span-5 flex flex-col gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col gap-6"
                        >
                            <Link to="/" className="inline-block w-fit">
                                <img src={logoImg} alt="AI Receptionist Logo" className="h-10 md:h-12 w-auto drop-shadow-sm transition-transform hover:scale-105 active:scale-95" />
                            </Link>
                            <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed text-zinc-500 font-medium">
                                The next-generation autonomous recruiter. Transform your hiring workflow with deep neural parsing and zero-touch interview scheduling.
                            </p>

                            {/* Contact Pills for Mobile/Desktop */}
                            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-2">
                                <a href="mailto:team@airecruitment.works" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-[13px] font-bold text-zinc-600 hover:bg-white hover:border-blue-200 hover:text-blue-600 transition-all w-fit shadow-sm">
                                    <EnvelopeSimple size={16} weight="bold" /> team@airecruitment.works
                                </a>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-[13px] font-bold text-zinc-600 w-fit shadow-sm">
                                    <MapPin size={16} weight="bold" className="text-zinc-400" /> Lahore, PK
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Links Grid */}
                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-8">
                        {footerLinks.map((section, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex flex-col gap-5"
                            >
                                <div className="flex items-center gap-2">
                                    {section.icon}
                                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-900">{section.title}</h4>
                                </div>
                                <ul className="flex flex-col gap-3.5">
                                    {section.links.map((link, i) => (
                                        <li key={i}>
                                            {link.external || link.url.startsWith('/#') ? (
                                                <a
                                                    href={link.url}
                                                    target={link.external ? "_blank" : undefined}
                                                    rel={link.external ? "noreferrer" : undefined}
                                                    className="group flex items-center gap-1 text-[14px] font-medium text-zinc-500 hover:text-blue-600 transition-colors w-fit"
                                                >
                                                    {link.name}
                                                    {link.external && <ArrowUpRight size={12} weight="bold" className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />}
                                                </a>
                                            ) : (
                                                <Link to={link.url} className="text-[14px] font-medium text-zinc-500 hover:text-blue-600 transition-colors inline-block w-fit">
                                                    {link.name}
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom Section: Copyright & Socials */}
                <div className="py-8 border-t border-zinc-200 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
                    <p className="text-[13px] font-medium text-zinc-500 text-center md:text-left flex items-center gap-1.5 flex-wrap justify-center">
                        © {new Date().getFullYear()} AI Recruitment Works.
                        <span className="hidden sm:inline">|</span>
                        Engineered by <span className="font-bold text-zinc-900 flex items-center gap-1 cursor-default hover:text-blue-600 transition-colors"><Sparkle size={12} weight="fill" className="text-blue-500" /> Waleed Ahmad</span>
                    </p>

                    <div className="flex gap-3">
                        {[
                            { icon: FacebookLogo, href: "#" },
                            { icon: InstagramLogo, href: "#" },
                            { icon: XLogo, href: "#" }, // Using X Logo instead of old Twitter
                            { icon: LinkedinLogo, href: "#" }
                        ].map((social, i) => {
                            const Icon = social.icon;
                            return (
                                <a key={i} href={social.href} className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-400 hover:bg-zinc-900 hover:border-zinc-900 hover:text-white transition-all shadow-sm active:scale-95">
                                    <Icon size={18} weight="fill" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* The Infinite Marquee (Dark Mode Bar) */}
            <div className="w-full bg-zinc-950 py-3.5 border-t border-zinc-900 overflow-hidden relative">
                {/* Fade edges for marquee */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-zinc-950 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-zinc-950 to-transparent z-10 pointer-events-none"></div>

                <div className="animate-marquee cursor-default flex items-center">
                    {[...marqueeText, ...marqueeText, ...marqueeText, ...marqueeText].map((text, i) => (
                        <span
                            key={i}
                            className={`flex items-center text-[10px] sm:text-[11px] font-black tracking-[0.25em] px-4 sm:px-6 ${text === '•' ? 'text-zinc-800' : 'text-zinc-500'} whitespace-nowrap`}
                        >
                            {text === '•' ? <ChartLineUp size={14} weight="bold" /> : text}
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
}
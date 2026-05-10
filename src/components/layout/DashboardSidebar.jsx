import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    SquaresFour, Briefcase, Users, CreditCard,
    Gear, SignOut, List, X, LockKey, ShieldStar, Sparkle
} from "@phosphor-icons/react";
import { useClerk, useUser } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
    { name: "Overview", icon: SquaresFour, path: "/dashboard" },
    { name: "Manage Pipelines", icon: Briefcase, path: "/dashboard/jobs" },
    { name: "Elite Talent", icon: Users, path: "/dashboard/candidates" },
];

export default function DashboardSidebar({ isLocked = false }) {
    const location = useLocation();
    const { signOut } = useClerk();
    const { user } = useUser();
    const [isOpen, setIsOpen] = useState(false);

    // 🚀 SUPER ADMIN CHECK
    const ADMIN_EMAIL = "waleedahmad63300@gmail.com";
    const isAdmin = user?.primaryEmailAddress?.emailAddress === ADMIN_EMAIL;

    // Close sidebar on route change on mobile
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(false);
        }, 10);
        return () => clearTimeout(timer);
    }, [location.pathname]);

    // Lock body scroll when mobile sidebar is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        return () => { document.body.style.overflow = 'auto'; };
    }, [isOpen]);

    return (
        <>
            {/* --- MOBILE HEADER --- */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-xl border-b border-zinc-200/80 z-40 flex items-center justify-between px-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-zinc-800 to-black rounded-xl flex items-center justify-center shadow-md">
                        <Briefcase size={18} weight="fill" className="text-white" />
                    </div>
                    <span className="font-black text-zinc-900 tracking-tight text-[16px]">AI Recruiter</span>
                </div>
                <button onClick={() => setIsOpen(true)} className="p-2 text-zinc-600 hover:text-black transition-colors active:scale-95">
                    <List size={28} />
                </button>
            </div>

            {/* --- MOBILE OVERLAY --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="md:hidden fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* 🚀 THE MAGIC FIX: DESKTOP SPACER */}
            {/* Yeh div right side ke content ko dhakka de kar sidebar ke liye jagah banayega */}
            <div className="hidden md:block w-[280px] shrink-0 h-screen" />

            {/* --- SIDEBAR ASIDE (Now 100% Fixed forever) --- */}
            <aside className={`fixed top-0 left-0 h-screen z-50 w-[280px] bg-white/80 backdrop-blur-2xl border-r border-zinc-200/80 flex flex-col p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[4px_0_24px_rgba(0,0,0,0.02)] ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]`}>

                {/* Mobile Close Button */}
                <div className="md:hidden absolute top-5 right-5">
                    <button onClick={() => setIsOpen(false)} className="p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 rounded-xl transition-colors">
                        <X size={20} weight="bold" />
                    </button>
                </div>

                {/* Logo Section */}
                <div className="hidden md:flex items-center gap-3 mb-10 pl-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-zinc-800 to-black rounded-xl flex items-center justify-center shadow-lg shadow-zinc-200">
                        <Briefcase size={20} weight="fill" className="text-white" />
                    </div>
                    <span className="font-black text-zinc-900 tracking-tight text-[18px]">AI Recruiter</span>
                </div>
                <div className="md:hidden h-8 mb-8" />

                {/* Navigation Links */}
                <nav className="flex-1 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                        const Icon = item.icon;

                        if (isLocked) {
                            return (
                                <div key={item.name} className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-[14px] font-bold text-zinc-400 opacity-70 cursor-not-allowed bg-zinc-50/50 border border-transparent">
                                    <div className="flex items-center gap-3"><Icon size={20} weight="duotone" /> {item.name}</div>
                                    <LockKey size={14} weight="fill" />
                                </div>
                            );
                        }

                        return (
                            <Link key={item.name} to={item.path} className={`group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-300 ${isActive ? "bg-zinc-900 text-white shadow-md" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95"}`}>
                                <Icon size={20} weight={isActive ? "fill" : "duotone"} className={`transition-transform duration-300 ${!isActive && "group-hover:scale-110 group-hover:text-blue-500"}`} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="pt-6 border-t border-zinc-200/80 space-y-2 mt-auto">

                    {isAdmin && (
                        <Link to="/super-admin" className="group flex items-center justify-between px-4 py-3.5 rounded-2xl text-[14px] font-black bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 mb-4">
                            <div className="flex items-center gap-3">
                                <ShieldStar size={20} weight="fill" className="group-hover:rotate-12 transition-transform" />
                                Super Admin
                            </div>
                            <Sparkle size={14} weight="fill" className="animate-pulse" />
                        </Link>
                    )}

                    <Link to="/dashboard/billing" className={`group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-300 ${location.pathname === "/dashboard/billing" ? "bg-blue-50 text-blue-600 border border-blue-100" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95"}`}>
                        <CreditCard size={20} weight={location.pathname === "/dashboard/billing" ? "fill" : "duotone"} className={`transition-transform duration-300 ${location.pathname !== "/dashboard/billing" && "group-hover:scale-110 group-hover:text-blue-500"}`} />
                        Billing & Plans
                    </Link>

                    {!isLocked && (
                        <Link to="/dashboard/settings" className={`group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-300 ${location.pathname === "/dashboard/settings" ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95"}`}>
                            <Gear size={20} weight={location.pathname === "/dashboard/settings" ? "fill" : "duotone"} className="group-hover:rotate-90 transition-transform duration-500" />
                            Settings
                        </Link>
                    )}

                    <button onClick={() => signOut()} className="w-full group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold text-zinc-500 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all duration-300 cursor-pointer active:scale-95 border border-transparent">
                        <SignOut size={20} weight="duotone" className="group-hover:-translate-x-1 transition-transform duration-300" />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
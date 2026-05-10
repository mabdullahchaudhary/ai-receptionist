import { useState } from "react";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { UserProfile } from "@clerk/clerk-react";
import { GearSix, Brain, BellRinging, ToggleRight, ToggleLeft, ShieldCheck } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function Settings() {
    // Mock states for custom app preferences
    const [strictMode, setStrictMode] = useState(true);
    const [autoReject, setAutoReject] = useState(false);
    const [emailAlerts, setEmailAlerts] = useState(true);

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 text-left selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">
            <DashboardSidebar />

            {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-blue-400/20 to-indigo-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-5xl mx-auto w-full relative z-10">

                <header className="mb-12">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 mb-4 shadow-sm">
                            <GearSix weight="bold" size={14} className="animate-[spin_4s_linear_infinite]" />
                            <span className="text-[10px] font-black tracking-widest uppercase">System Configuration</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-3">Settings.</h1>
                        <p className="text-zinc-500 text-[15px] font-medium max-w-xl">Manage your workspace security, API preferences, and neural engine strictness levels.</p>
                    </motion.div>
                </header>

                <div className="space-y-8">

                    {/* --- CUSTOM APP SETTINGS (AI & Notifications) --- */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* AI Preferences Card */}
                        <div className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100"><Brain size={24} weight="duotone" /></div>
                                <div>
                                    <h3 className="font-black tracking-tight text-lg text-zinc-900">Neural Engine</h3>
                                    <p className="text-[12px] text-zinc-500 font-medium">Control AI screening strictness</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between group cursor-pointer" onClick={() => setStrictMode(!strictMode)}>
                                    <div>
                                        <h4 className="text-[14px] font-bold text-zinc-900">Strict CV Matching</h4>
                                        <p className="text-[12px] font-medium text-zinc-500">Require exact skill match (75%+)</p>
                                    </div>
                                    {strictMode ? <ToggleRight size={40} weight="fill" className="text-blue-500 transition-transform group-active:scale-95" /> : <ToggleLeft size={40} weight="fill" className="text-zinc-300 transition-transform group-active:scale-95" />}
                                </div>
                                <div className="flex items-center justify-between group cursor-pointer" onClick={() => setAutoReject(!autoReject)}>
                                    <div>
                                        <h4 className="text-[14px] font-bold text-zinc-900">Auto-Reject Garbage</h4>
                                        <p className="text-[12px] font-medium text-zinc-500">Silently drop spam applications</p>
                                    </div>
                                    {autoReject ? <ToggleRight size={40} weight="fill" className="text-blue-500 transition-transform group-active:scale-95" /> : <ToggleLeft size={40} weight="fill" className="text-zinc-300 transition-transform group-active:scale-95" />}
                                </div>
                            </div>
                        </div>

                        {/* Notifications Card */}
                        <div className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100"><BellRinging size={24} weight="duotone" /></div>
                                <div>
                                    <h3 className="font-black tracking-tight text-lg text-zinc-900">Alerts & Comms</h3>
                                    <p className="text-[12px] text-zinc-500 font-medium">Manage email dispatch rules</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between group cursor-pointer" onClick={() => setEmailAlerts(!emailAlerts)}>
                                <div>
                                    <h4 className="text-[14px] font-bold text-zinc-900">AI Outreach Emails</h4>
                                    <p className="text-[12px] font-medium text-zinc-500">Email updates for shortlisted profiles</p>
                                </div>
                                {emailAlerts ? <ToggleRight size={40} weight="fill" className="text-emerald-500 transition-transform group-active:scale-95" /> : <ToggleLeft size={40} weight="fill" className="text-zinc-300 transition-transform group-active:scale-95" />}
                            </div>
                        </div>

                    </motion.div>

                    {/* --- CLERK PROFILE SECTION (Completely White & Clean) --- */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative w-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[40px] overflow-hidden border border-zinc-200/80 bg-white">

                        {/* Custom Header for Clerk Section */}
                        <div className="px-8 py-6 border-b border-zinc-100 bg-zinc-50/50 flex items-center gap-3">
                            <ShieldCheck size={20} className="text-blue-500" weight="fill" />
                            <h3 className="text-lg font-black text-zinc-900 tracking-tight">Account & Security Center</h3>
                        </div>

                        <div className="p-2 sm:p-6 bg-white">
                            <UserProfile
                                appearance={{
                                    // Base variables forcefully set to light theme
                                    variables: {
                                        colorPrimary: '#2563eb', // Blue-600
                                        colorBackground: '#ffffff', // Pure white background
                                        colorText: '#18181b', // Zinc-900
                                        colorTextSecondary: '#71717a', // Zinc-500
                                        colorInputBackground: '#fafafa', // Zinc-50
                                        colorInputText: '#18181b',
                                        borderRadius: '16px',
                                        fontFamily: 'inherit',
                                    },
                                    elements: {
                                        rootBox: "w-full",
                                        // Force the main card to be transparent so our custom div handles the styling
                                        cardBox: "w-full shadow-none border-none m-0 bg-transparent",

                                        // 🚀 THIS FIXES THE BLACK SIDEBAR
                                        navbar: "bg-zinc-50/50 border-r border-zinc-100 p-4 space-y-1 sm:w-64",
                                        navbarButton: "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80 rounded-xl px-4 py-3 text-[14px] transition-all font-bold",
                                        navbarButton__active: "bg-white text-blue-600 shadow-sm border border-zinc-200/60 font-black",

                                        // Typography & Internal Layout
                                        headerTitle: "text-2xl font-black text-zinc-900 tracking-tight",
                                        headerSubtitle: "text-[14px] text-zinc-500 font-medium",
                                        profileSectionTitleText: "text-lg font-black text-zinc-900 border-b border-zinc-100 pb-3 mb-6",

                                        // Buttons & Inputs
                                        formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md active:scale-95 text-[14px]",
                                        formButtonReset: "text-zinc-600 font-bold hover:bg-zinc-100 py-3.5 px-5 rounded-xl transition-colors text-[14px]",
                                        formFieldInput: "bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3.5 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none font-medium text-[14px]",
                                        formFieldLabel: "text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2",
                                        avatarImageActionsUpload: "border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 shadow-sm rounded-xl px-4 py-2 font-bold transition-all text-[13px]",

                                        // Badges & Extras
                                        badge: "bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-md text-[11px] font-black uppercase tracking-wider",
                                        profileSectionPrimaryButton: "text-blue-600 hover:text-blue-700 font-bold hover:bg-blue-50 px-4 py-2 rounded-xl transition-all text-[13px]",
                                        pageScrollBox: "p-4 sm:p-8",
                                        scrollBox: "bg-white", // Ensure the scroll area stays white
                                    }
                                }}
                            />
                        </div>
                    </motion.div>

                </div>
            </main>
        </div>
    );
}
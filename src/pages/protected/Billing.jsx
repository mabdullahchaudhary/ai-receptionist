import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { supabase } from "../../lib/supabase";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { Crown, CheckCircle, WarningCircle, CircleNotch, ArrowRight, Bank, Sparkle, ShieldCheck, Lightning, Users } from "@phosphor-icons/react";
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";

export default function Billing() {
    const { user, isLoaded } = useUser();
    const [subStatus, setSubStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [transactionId, setTransactionId] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // 🚀 Optimized Fetching with isMounted to prevent memory leaks
    useEffect(() => {
        let isMounted = true;

        const fetchSubscription = async () => {
            if (isMounted) setLoading(true);
            try {
                const { data } = await supabase
                    .from('subscriptions')
                    .select('*')
                    .eq('clerk_user_id', user.id)
                    .maybeSingle();

                if (isMounted) {
                    if (data) setSubStatus(data.status);
                    else setSubStatus('none');
                }
            } catch (err) {
                console.error("Error fetching sub:", err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        if (user) fetchSubscription();

        return () => { isMounted = false; };
    }, [user]);

    const handleSubmitTransaction = async (e) => {
        e.preventDefault();
        if (!transactionId.trim()) return;
        setSubmitting(true);

        try {
            // 1. Save to Database as 'pending'
            const { error } = await supabase.from('subscriptions').upsert({
                clerk_user_id: user.id,
                transaction_id: transactionId,
                status: 'pending'
            }, { onConflict: 'clerk_user_id' });

            if (error) throw error;

            // 2. Send Email to Admin (Waleed) using SMTP
            await emailjs.send(
                'service_284jv9a', // Hostinger SMTP Service ID
                'template_3rlzdwr', // Admin Email Template ID
                {
                    admin_email: 'waleed@airecruitment.works',
                    user_name: user.fullName || 'A User',
                    user_email: user.primaryEmailAddress?.emailAddress,
                    transaction_id: transactionId,
                },
                'F7dQF1Nx10iWhyj0I'
            );

            setSubStatus('pending');
        } catch (err) {
            console.error("Transaction Error:", err);
            alert("Something went wrong processing your transaction. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (!isLoaded || loading) return (
        <div className="flex min-h-screen bg-[#FAFAFA]">
            <DashboardSidebar />
            <main className="flex-1 flex items-center justify-center">
                <CircleNotch size={40} className="animate-spin text-blue-600" />
            </main>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden text-left">
            <DashboardSidebar />

            {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-blue-400/20 to-purple-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-6xl mx-auto w-full relative z-10">

                <header className="mb-12">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-4">
                            <Crown size={14} weight="fill" className="text-blue-500" />
                            <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">Plans & Billing</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-2">Upgrade Workspace.</h1>
                        <p className="text-zinc-500 text-[15px] font-medium max-w-xl">Unlock the full potential of your autonomous AI Recruiter. Post unlimited jobs and automate candidate outreach.</p>
                    </motion.div>
                </header>

                {subStatus === 'verified' ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-zinc-900 rounded-[40px] p-10 sm:p-16 text-white shadow-2xl relative overflow-hidden border border-zinc-800">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 blur-[100px] rounded-full" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/20 blur-[100px] rounded-full" />

                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-8 relative z-10 text-center sm:text-left">
                            <div className="w-24 h-24 bg-gradient-to-br from-amber-200 to-amber-500 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.3)] shrink-0">
                                <Crown size={48} className="text-amber-900" weight="fill" />
                            </div>
                            <div>
                                <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">Pro Plan Active</h2>
                                <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[13px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                                    <CheckCircle weight="fill" size={18} /> Verified Account
                                </span>
                            </div>
                        </div>
                        <p className="text-zinc-400 max-w-2xl text-[16px] leading-relaxed relative z-10 text-center sm:text-left font-medium">
                            Your payment has been successfully verified. You now have unrestricted access to unlimited recruitment pipelines, deep AI CV analysis (8,000 tokens), and automated personalized email outreach.
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

                        {/* LEFT COLUMN: Features & Current Plan */}
                        <div className="lg:col-span-5 space-y-6">
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white/80 backdrop-blur-xl border border-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none"><Bank size={120} weight="fill" /></div>
                                <div className="w-14 h-14 bg-zinc-100 rounded-2xl flex items-center justify-center mb-6 border border-zinc-200 shadow-sm">
                                    <Bank size={28} className="text-zinc-600" weight="duotone" />
                                </div>
                                <h3 className="text-2xl font-black mb-2 text-zinc-900 tracking-tight">Starter Tier</h3>
                                <p className="text-zinc-500 text-[14px] font-medium mb-6">You are on the free tier. Limited to 1 active pipeline.</p>
                                <div className="flex justify-between items-center pt-6 border-t border-zinc-100/80">
                                    <span className="text-[12px] font-bold text-zinc-400 uppercase tracking-widest">Price</span>
                                    <span className="text-3xl font-black text-zinc-900">$0.00</span>
                                </div>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-zinc-900 to-black rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full" />
                                <h3 className="text-xl font-black tracking-tight mb-6 flex items-center gap-2"><Sparkle weight="fill" className="text-blue-400" /> Pro Features</h3>
                                <ul className="space-y-4 text-[14px] font-medium text-zinc-300">
                                    <li className="flex items-start gap-3"><CheckCircle size={20} weight="fill" className="text-blue-400 shrink-0" /> Post unlimited job pipelines</li>
                                    <li className="flex items-start gap-3"><Users size={20} weight="fill" className="text-blue-400 shrink-0" /> Deep AI Parsing (Max 8000 Tokens/CV)</li>
                                    <li className="flex items-start gap-3"><Lightning size={20} weight="fill" className="text-blue-400 shrink-0" /> Automated dynamic email dispatch</li>
                                    <li className="flex items-start gap-3"><ShieldCheck size={20} weight="fill" className="text-blue-400 shrink-0" /> Priority API processing queue</li>
                                </ul>
                            </motion.div>
                        </div>

                        {/* RIGHT COLUMN: Payment Gateway Simulation */}
                        <div className="lg:col-span-7">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/80 backdrop-blur-2xl border border-white rounded-[40px] p-8 sm:p-12 shadow-[0_20px_50px_rgb(0,0,0,0.05)] relative overflow-hidden">
                                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500" />

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                                            <Crown size={28} weight="fill" />
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-black text-zinc-900 tracking-tight">Upgrade to Pro</h3>
                                            <p className="text-[12px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Lifetime Access</p>
                                        </div>
                                    </div>
                                    <div className="text-4xl font-black text-zinc-900 bg-white px-5 py-3 rounded-2xl border border-zinc-200 shadow-sm">$49<span className="text-[18px] text-zinc-400 font-bold">.00</span></div>
                                </div>

                                {subStatus === 'pending' ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-amber-50 border border-amber-200 rounded-[32px] p-10 text-center relative overflow-hidden shadow-sm">
                                        <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/10 blur-2xl rounded-full" />
                                        <WarningCircle size={56} weight="duotone" className="text-amber-500 mx-auto mb-4 relative z-10" />
                                        <h4 className="font-black text-amber-900 text-2xl tracking-tight mb-3 relative z-10">Verification in Progress</h4>
                                        <p className="text-[15px] text-amber-700/80 font-medium leading-relaxed max-w-sm mx-auto relative z-10">We have securely logged your transaction ID. Our admin team is verifying the payment and will activate your Pro account shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmitTransaction}>
                                        <div className="bg-zinc-50/80 border border-zinc-200 rounded-[32px] p-8 mb-8 relative overflow-hidden group hover:border-blue-200 transition-colors">
                                            <div className="absolute top-0 left-0 w-1.5 h-full bg-zinc-300 group-hover:bg-blue-500 transition-colors" />
                                            <h4 className="font-black text-zinc-900 mb-2 text-[16px]">Manual Bank Transfer</h4>
                                            <p className="text-zinc-500 text-[14px] font-medium mb-6 leading-relaxed">Please securely transfer $49 (or equivalent PKR) to the verified company account below. Once completed, enter your Transaction ID for instant queueing.</p>

                                            <div className="space-y-4 text-[14px] font-medium bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1"><span className="text-zinc-400 text-[12px] font-bold uppercase tracking-widest">Bank Name</span> <span className="text-zinc-900 font-bold">Meezan Bank</span></div>
                                                <div className="w-full h-px bg-zinc-100" />
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1"><span className="text-zinc-400 text-[12px] font-bold uppercase tracking-widest">Account Title</span> <span className="text-zinc-900 font-bold">AI Recruitment Ltd.</span></div>
                                                <div className="w-full h-px bg-zinc-100" />
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                                                    <span className="text-zinc-400 text-[12px] font-bold uppercase tracking-widest">Account No</span>
                                                    <span className="text-zinc-900 font-black font-mono bg-zinc-50 px-3 py-1 rounded-lg border border-zinc-200 tracking-wider">00300113521638</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative group mb-8">
                                            <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Secure Transaction ID</label>
                                            <div className="absolute top-[38px] left-0 pl-5 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                                                <ShieldCheck size={20} weight="bold" />
                                            </div>
                                            <input
                                                type="text" required placeholder="e.g. TR-987654321000"
                                                value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                                                className="w-full bg-zinc-50/50 border border-zinc-200/80 text-zinc-900 rounded-2xl pl-13 pr-5 py-4 focus:bg-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-mono text-[15px] font-bold shadow-sm placeholder:font-sans placeholder:font-medium placeholder:text-zinc-400"
                                            />
                                        </div>

                                        <button
                                            disabled={submitting}
                                            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-4 px-8 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:grayscale text-[16px] cursor-pointer"
                                        >
                                            {submitting ? <><CircleNotch size={24} className="animate-spin" /> Verifying internally...</> : <>Submit for Priority Verification <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" /></>}
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
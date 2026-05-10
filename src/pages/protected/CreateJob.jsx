import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { supabase } from "../../lib/supabase";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { ArrowLeft, CircleNotch, Briefcase, PlusCircle, Sparkle, LockKey, Crown, Users, CalendarBlank } from "@phosphor-icons/react";
import OpenAI from "openai";
import { motion } from "framer-motion";

export default function CreateJob() {
    const { user, isLoaded } = useUser();
    const navigate = useNavigate();

    const [limitReached, setLimitReached] = useState(false);
    const [checkingLimit, setCheckingLimit] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // State for AI Auto-Write
    const [isGenerating, setIsGenerating] = useState(false);

    const [formData, setFormData] = useState({
        job_title: "", requirements_paragraph: "", candidate_count: 5, due_date: "",
    });

    useEffect(() => {
        const checkLimits = async () => {
            try {
                const { data: sub } = await supabase.from('subscriptions').select('status').eq('clerk_user_id', user.id).maybeSingle();
                if (sub?.status === 'verified') { setCheckingLimit(false); return; }

                const { count } = await supabase.from('jobs').select('*', { count: 'exact', head: true }).eq('clerk_user_id', user.id).eq('is_archived', false);
                if (count >= 1) setLimitReached(true);
            } catch (err) {
                console.error("Error checking limits:", err);
            } finally {
                setCheckingLimit(false);
            }
        };
        if (user) checkLimits();
    }, [user]);

    // 🚀 THE MAGIC AI AUTO-WRITE FUNCTION
    const handleAutoWriteAI = async () => {
        if (formData.requirements_paragraph.trim().length < 5) {
            alert("Please type at least 2-3 words about the job (e.g., 'Need a Python backend dev').");
            return;
        }

        setIsGenerating(true);
        try {
            const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
            if (!apiKey) {
                alert("API key missing. Please add VITE_OPENAI_API_KEY to your .env file.");
                setIsGenerating(false);
                return;
            }

            const openai = new OpenAI({ apiKey: apiKey, dangerouslyAllowBrowser: true });

            const systemPrompt = "You are an expert HR Technical Recruiter. The user will give you a rough, short prompt of job requirements. Convert it into a highly professional, strict, and detailed paragraph suitable for feeding into an AI CV screening engine. Make it 3-4 sentences long. Focus strictly on technical skills, experience, and core competencies required. DO NOT use introductory or concluding remarks. DO NOT use markdown formatting like asterisks or bold tags, just provide pure plain text.";

            const response = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: formData.requirements_paragraph }
                ],
                temperature: 0.7
            });

            const aiText = response.choices[0].message.content;
            setFormData(prev => ({ ...prev, requirements_paragraph: aiText.replace(/\n/g, " ").trim() }));
        } catch (error) {
            console.error("AI Auto-Write Error:", error);
            alert("Failed to auto-write with AI. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const { error } = await supabase.from('jobs').insert([{
                clerk_user_id: user.id, job_title: formData.job_title, requirements_paragraph: formData.requirements_paragraph,
                candidate_count: parseInt(formData.candidate_count), due_date: formData.due_date, is_archived: false
            }]);
            if (error) throw error;
            navigate('/dashboard/jobs');
        } catch (err) {
            console.error("Error creating job:", err);
            alert("Failed to deploy job pipeline.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    if (!isLoaded || checkingLimit) return <div className="flex min-h-screen bg-[#FAFAFA]"><DashboardSidebar /><main className="flex-1 flex items-center justify-center"><CircleNotch size={40} className="animate-spin text-blue-600" /></main></div>;

    // 🚀 PREMIUM PAYWALL UI (Synced with Dashboard)
    if (limitReached) return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">
            <DashboardSidebar isLocked={true} />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />

            <main className="flex-1 flex items-center justify-center p-6 relative z-10">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white/90 backdrop-blur-2xl border border-white shadow-[0_30px_100px_-20px_rgba(79,70,229,0.25)] rounded-[40px] p-10 max-w-md text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full" />

                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-blue-500/30">
                            <LockKey size={36} weight="fill" className="text-white" />
                        </div>
                        <h2 className="text-3xl font-black text-zinc-900 tracking-tight mb-3">Workspace Locked</h2>
                        <p className="text-zinc-500 text-[15px] font-medium leading-relaxed mb-8">
                            You have used your 1 free pipeline limit. Upgrade to the <strong className="text-zinc-900">Pro Plan</strong> to post unlimited jobs and access AI outreach.
                        </p>
                        <button onClick={() => navigate('/dashboard/billing')} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)] hover:-translate-y-1 active:scale-95 text-[15px] cursor-pointer">
                            <Crown size={20} weight="fill" className="text-amber-300" /> Upgrade to Pro
                        </button>
                    </div>
                </motion.div>
            </main>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 text-left selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">
            <DashboardSidebar />

            {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-blue-400/20 to-indigo-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-4xl mx-auto w-full relative z-10">

                <Link to="/dashboard/jobs" className="inline-flex items-center gap-2 text-[13px] font-bold text-zinc-400 hover:text-blue-600 mb-8 transition-colors">
                    <ArrowLeft size={16} weight="bold" /> Back to Pipelines
                </Link>

                <header className="mb-10">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 mb-4 shadow-sm">
                            <Sparkle weight="fill" size={14} className="animate-pulse" />
                            <span className="text-[10px] font-black tracking-widest uppercase">Job Deployment</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black tracking-tighter mb-2 text-zinc-900">Create Pipeline.</h1>
                        <p className="text-zinc-500 text-[15px] font-medium max-w-xl">Define your requirements and let our neural engine build your perfect team.</p>
                    </motion.div>
                </header>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/70 backdrop-blur-2xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[40px] p-6 sm:p-10 relative">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="relative group">
                            <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Job Title</label>
                            <div className="absolute top-[38px] left-0 pl-5 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                                <Briefcase size={20} weight="duotone" />
                            </div>
                            <input
                                type="text" name="job_title" required placeholder="e.g. Senior Backend Engineer"
                                value={formData.job_title} onChange={handleChange}
                                className="w-full bg-zinc-50/50 border border-zinc-200/80 rounded-2xl pl-13 pr-5 py-4 text-[15px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm placeholder:text-zinc-400 text-zinc-900"
                            />
                        </div>

                        <div>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-400">Strict AI Requirements</label>
                                <button
                                    type="button"
                                    onClick={handleAutoWriteAI}
                                    disabled={isGenerating}
                                    className="flex items-center justify-center gap-1.5 text-[12px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-all border border-blue-100/50 cursor-pointer disabled:opacity-50 active:scale-95 shadow-sm"
                                >
                                    {isGenerating ? <CircleNotch size={16} className="animate-spin" /> : <Sparkle size={16} weight="fill" />}
                                    {isGenerating ? "Neural Engine Writing..." : "Auto-write with AI"}
                                </button>
                            </div>

                            <textarea
                                name="requirements_paragraph" required rows={6}
                                placeholder="Type a few words (e.g., 'Need react developer with nodejs'). Click 'Auto-write' to generate a strict, professional prompt for the screening engine..."
                                value={formData.requirements_paragraph} onChange={handleChange}
                                className="w-full bg-zinc-50/50 border border-zinc-200/80 rounded-2xl px-5 py-4 text-[15px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none shadow-sm leading-relaxed placeholder:text-zinc-400 text-zinc-900"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative group">
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Target Candidates</label>
                                <div className="absolute top-[38px] left-0 pl-5 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                                    <Users size={20} weight="duotone" />
                                </div>
                                <input
                                    type="number" name="candidate_count" required min="1"
                                    value={formData.candidate_count} onChange={handleChange}
                                    className="w-full bg-zinc-50/50 border border-zinc-200/80 rounded-2xl pl-13 pr-5 py-4 text-[15px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm text-zinc-900"
                                />
                            </div>
                            <div className="relative group">
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Hiring Deadline</label>
                                <div className="absolute top-[38px] left-0 pl-5 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
                                    <CalendarBlank size={20} weight="duotone" />
                                </div>
                                <input
                                    type="date" name="due_date" required
                                    value={formData.due_date} onChange={handleChange}
                                    className="w-full bg-zinc-50/50 border border-zinc-200/80 rounded-2xl pl-13 pr-5 py-4 text-[15px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm text-zinc-900"
                                />
                            </div>
                        </div>

                        <div className="pt-8 border-t border-zinc-100/80">
                            <button
                                type="submit" disabled={submitting}
                                className="w-full flex justify-center items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-4 px-8 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:grayscale text-[16px] cursor-pointer"
                            >
                                {submitting ? <CircleNotch size={24} className="animate-spin" /> : <PlusCircle size={24} weight="fill" />}
                                Deploy AI Pipeline
                            </button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
}
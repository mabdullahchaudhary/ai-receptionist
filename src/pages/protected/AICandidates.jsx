import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { EnvelopeSimple, CircleNotch, TrendUp, Quotes, Trash, Sparkle, Star } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function AICandidates() {
    const [shortlisted, setShortlisted] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // 🚀 Optimized Fetching Logic
    useEffect(() => {
        let isMounted = true;

        const fetchShortlisted = async () => {
            if (isMounted) setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('candidates')
                    .select('*, jobs(job_title)')
                    .eq('status', 'shortlisted')
                    .order('ai_score', { ascending: false });

                if (error) throw error;
                if (isMounted) setShortlisted(data || []);
            } catch (err) {
                console.error("Error fetching candidates:", err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchShortlisted();

        return () => {
            isMounted = false;
        };
    }, [refreshTrigger]);

    // 🚀 Robust Delete Logic (DB First, Storage Second)
    const handleDeleteCandidate = async (candidateId, resumeUrl) => {
        if (!window.confirm("Are you sure you want to permanently delete this candidate? This action cannot be undone.")) return;

        // Optimistic UI update
        setShortlisted(prev => prev.filter(c => c.id !== candidateId));

        try {
            // 1. Delete from Database FIRST
            const { error: dbError } = await supabase.from('candidates').delete().eq('id', candidateId);
            if (dbError) throw dbError;

            // 2. Silently try to delete the CV from storage
            if (resumeUrl) {
                try {
                    const urlParts = resumeUrl.split('/public/');
                    if (urlParts.length === 2) {
                        const pathParts = urlParts[1].split('/');
                        const bucketName = pathParts.shift();
                        const filePath = decodeURIComponent(pathParts.join('/'));
                        await supabase.storage.from(bucketName).remove([filePath]);
                    }
                } catch (storageErr) {
                    console.warn("Could not delete CV file, but DB record is deleted.", storageErr);
                }
            }
        } catch (err) {
            console.error("Delete Error:", err);
            alert("Error deleting candidate from database.");
            setRefreshTrigger(prev => prev + 1); // Re-fetch on failure
        }
    };

    if (loading) return (
        <div className="flex min-h-screen bg-[#FAFAFA]">
            <DashboardSidebar />
            <main className="flex-1 flex items-center justify-center">
                <CircleNotch size={32} className="animate-spin text-emerald-500" />
            </main>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-emerald-200 selection:text-emerald-900 relative overflow-hidden">
            <DashboardSidebar />

            {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-emerald-400/20 to-teal-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-7xl mx-auto w-full relative z-10">

                {/* Header */}
                <header className="mb-12">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-emerald-100 text-emerald-600 mb-4 shadow-sm">
                            <Sparkle weight="fill" size={14} className="animate-pulse" />
                            <span className="text-[10px] font-black tracking-widest uppercase">Curated by AI</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-2">Elite Talent Pool.</h1>
                        <p className="text-zinc-500 text-[15px] font-medium max-w-lg">Access your top-tier candidates, automatically verified and scored by the neural engine.</p>
                    </motion.div>
                </header>

                {shortlisted.length === 0 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/60 backdrop-blur-xl border border-zinc-200/50 border-dashed rounded-[40px] p-16 text-center shadow-sm max-w-3xl mx-auto">
                        <div className="w-20 h-20 bg-zinc-50 rounded-3xl mx-auto flex items-center justify-center mb-6 border border-zinc-100">
                            <Star size={32} weight="duotone" className="text-zinc-400" />
                        </div>
                        <h3 className="text-2xl font-black text-zinc-900 mb-2 tracking-tight">No elite candidates yet</h3>
                        <p className="text-zinc-500 text-[15px] mb-8 max-w-md mx-auto font-medium leading-relaxed">Run the AI Parser on your active job pipelines to automatically populate this pool with top talent.</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {shortlisted.map((c, idx) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={c.id}
                                className="group bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] p-8 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col"
                            >
                                {/* Glowing Hover Orb inside Card */}
                                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 blur-3xl rounded-full group-hover:bg-emerald-500/10 transition-colors duration-500" />

                                <div className="flex justify-between items-start mb-6 relative z-10">
                                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-50 text-emerald-600 border border-emerald-100 rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                                        {c.full_name[0]}
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <button
                                            onClick={() => handleDeleteCandidate(c.id, c.resume_url)}
                                            className="text-zinc-400 bg-white border border-zinc-100 shadow-sm hover:text-red-500 hover:bg-red-50 hover:border-red-100 p-2 rounded-xl transition-all active:scale-90 cursor-pointer"
                                            title="Delete Candidate"
                                        >
                                            <Trash size={18} weight="duotone" />
                                        </button>
                                        <span className="text-[11px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5">
                                            <TrendUp size={14} weight="bold" /> {c.ai_score}% Match
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-6 relative z-10">
                                    <h3 className="font-black text-zinc-900 text-xl tracking-tight mb-1 truncate">{c.full_name}</h3>
                                    <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-widest truncate">{c.jobs?.job_title}</p>
                                </div>

                                <div className="bg-white/60 backdrop-blur-sm border border-zinc-100 shadow-[inset_0_2px_10px_rgb(0,0,0,0.02)] rounded-2xl p-5 mb-8 relative z-10 flex-1 group-hover:border-emerald-100/50 transition-colors">
                                    <Quotes size={16} weight="fill" className="text-emerald-300 mb-2" />
                                    <p className="text-zinc-600 text-[13px] font-medium leading-relaxed italic line-clamp-4">
                                        {c.ai_feedback || "Excellent technical fit for this role based on the neural analysis."}
                                    </p>
                                </div>

                                <a
                                    href={`mailto:${c.email}`}
                                    className="w-full bg-zinc-900 text-white py-3.5 rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-md active:scale-95 relative z-10 cursor-pointer"
                                >
                                    <EnvelopeSimple size={18} weight="bold" /> Contact Directly
                                </a>
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
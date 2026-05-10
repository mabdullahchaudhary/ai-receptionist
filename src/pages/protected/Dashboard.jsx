import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { supabase } from "../../lib/supabase";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { Plus, Briefcase, Users, FilePdf, CaretRight, CircleNotch, CalendarBlank, Crown, LockKey, Sparkle } from "@phosphor-icons/react";

export default function Dashboard() {
    const { user, isLoaded: isUserLoaded } = useUser();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLocked, setIsLocked] = useState(false);
    const [redirecting, setRedirecting] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchDashboardData = async () => {
            if (!user) return;
            try {
                // 🚀 STRICT GATEKEEPER: Check array length to avoid maybeSingle caching issues
                const { data: profile } = await supabase
                    .from('companies')
                    .select('clerk_user_id')
                    .eq('clerk_user_id', user.id);

                // Agar data null hai ya array khali hai, iska matlab profile nahi bani
                if (!profile || profile.length === 0) {
                    if (isMounted) setRedirecting(true);
                    setTimeout(() => {
                        if (isMounted) navigate('/onboarding', { replace: true });
                    }, 500); // Small delay to visually show redirect and break infinite loops
                    return;
                }

                // Proceed to Load Dashboard Data
                const { data: sub } = await supabase.from('subscriptions').select('status').eq('clerk_user_id', user.id).maybeSingle();
                const isPro = sub?.status === 'verified';

                const { data: jobsData } = await supabase.from('jobs').select('*').eq('clerk_user_id', user.id).eq('is_archived', false).order('created_at', { ascending: false });

                if (isMounted) {
                    setJobs(jobsData || []);
                    if (!isPro && jobsData?.length >= 1) setIsLocked(true);
                    setLoading(false);
                }
            } catch (err) {
                console.error("Dashboard Load Error:", err);
                if (isMounted) setLoading(false);
            }
        };

        if (isUserLoaded) fetchDashboardData();

        return () => { isMounted = false; };
    }, [user, isUserLoaded, navigate]);

    if (!isUserLoaded || loading || redirecting) {
        return (
            <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center gap-4">
                <CircleNotch size={40} className="animate-spin text-blue-600" />
                {redirecting && <p className="text-zinc-500 font-medium text-sm animate-pulse">Checking workspace profile...</p>}
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden text-left">
            <DashboardSidebar isLocked={isLocked} />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30 pointer-events-none z-0" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-7xl mx-auto w-full relative z-10">

                {/* THE PAYWALL OVERLAY */}
                {isLocked && (
                    <div className="absolute inset-0 z-40 flex items-center justify-center p-6 backdrop-blur-md bg-white/30 rounded-3xl m-4">
                        <div className="bg-white/90 backdrop-blur-2xl border border-white shadow-[0_30px_100px_-20px_rgba(79,70,229,0.25)] rounded-[40px] p-10 max-w-md text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
                            <div className="relative z-10">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-blue-500/30">
                                    <LockKey size={36} weight="fill" className="text-white" />
                                </div>
                                <h2 className="text-3xl font-black text-zinc-900 tracking-tight mb-3">Workspace Locked</h2>
                                <p className="text-zinc-500 text-[15px] font-medium leading-relaxed mb-8">
                                    You have used your 1 free job limit. Upgrade to the <strong className="text-zinc-900">Pro Plan</strong> to unlock unlimited AI pipelines and automated emails.
                                </p>
                                <Link to="/dashboard/billing" className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.6)] hover:-translate-y-1 active:scale-95">
                                    <Crown size={20} weight="fill" className="text-amber-300" /> Upgrade to Pro
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                <div className={`transition-all duration-500 ${isLocked ? 'blur-md grayscale-[30%] pointer-events-none select-none' : ''}`}>
                    <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-12 gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 mb-4 shadow-sm">
                                <Sparkle weight="fill" size={14} className="animate-pulse" />
                                <span className="text-[10px] font-black tracking-widest uppercase">Command Center</span>
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-2">Overview.</h1>
                            <p className="text-zinc-500 text-[15px] font-medium max-w-lg">Monitor your active job pipelines, AI candidate rankings, and recruitment metrics in real-time.</p>
                        </div>
                        <Link to="/dashboard/create-job" className="group flex items-center justify-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 w-full sm:w-auto">
                            <Plus size={18} weight="bold" className="group-hover:rotate-90 transition-transform" />
                            Post New Job
                        </Link>
                    </header>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {[
                            { label: "Active Pipelines", value: jobs.length, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
                            { label: "CVs Analyzed", value: "0", icon: FilePdf, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100" },
                            { label: "Shortlisted", value: "0", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
                        ].map((stat, idx) => {
                            const Icon = stat.icon;
                            return (
                                <div key={idx} className="relative group bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 rounded-[32px] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 scale-150 transform -translate-y-4"><Icon size={120} weight="fill" /></div>
                                    <div className={`w-14 h-14 ${stat.bg} ${stat.border} border rounded-2xl flex items-center justify-center mb-6 shadow-sm`}>
                                        <Icon size={28} weight="duotone" className={stat.color} />
                                    </div>
                                    <div className="text-4xl font-black text-zinc-900 tracking-tight mb-2">{stat.value}</div>
                                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            );
                        })}
                    </div>

                    {jobs.length > 0 ? (
                        <div className="bg-white/80 backdrop-blur-2xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[40px] overflow-hidden relative">
                            <div className="px-8 py-6 border-b border-zinc-100/80 bg-white/50 flex justify-between items-center">
                                <h3 className="text-lg font-black text-zinc-900 tracking-tight flex items-center gap-2">
                                    <Briefcase size={20} className="text-blue-500" weight="bold" /> Active Cycles
                                </h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse min-w-[600px]">
                                    <thead>
                                        <tr className="border-b border-zinc-100 text-[11px] uppercase tracking-widest text-zinc-400 font-bold bg-zinc-50/30">
                                            <th className="px-8 py-5">Role Title</th>
                                            <th className="px-8 py-5">Target</th>
                                            <th className="px-8 py-5">Deadline</th>
                                            <th className="px-8 py-5 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100/80">
                                        {jobs.map((job) => (
                                            <tr key={job.id} className="group hover:bg-zinc-50/50 transition-colors duration-200">
                                                <td className="px-8 py-5">
                                                    <div className="font-bold text-zinc-900 text-[15px]">{job.job_title}</div>
                                                    <div className="text-[12px] text-zinc-500 mt-1 flex items-center gap-1.5 font-medium">
                                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> Live Pipeline
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5"><div className="flex items-center gap-2 text-zinc-600 font-bold text-[14px] bg-zinc-50 w-fit px-3 py-1.5 rounded-lg border border-zinc-100"><Users size={16} className="text-blue-500" weight="fill" /> {job.candidate_count}</div></td>
                                                <td className="px-8 py-5"><div className="flex items-center gap-2 text-zinc-600 font-medium text-[14px]"><CalendarBlank size={16} className="text-zinc-400" /> {new Date(job.due_date).toLocaleDateString()}</div></td>
                                                <td className="px-8 py-5 text-right">
                                                    <Link to={`/dashboard/job/${job.id}`} className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-white border border-zinc-200 text-zinc-600 hover:bg-black hover:text-white hover:border-black transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">
                                                        <CaretRight size={18} weight="bold" />
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white/60 backdrop-blur-xl border border-zinc-200/50 border-dashed rounded-[40px] p-16 text-center shadow-sm">
                            <div className="w-20 h-20 bg-zinc-50 rounded-3xl mx-auto flex items-center justify-center mb-6 border border-zinc-100">
                                <Briefcase size={32} weight="duotone" className="text-zinc-400" />
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 mb-2 tracking-tight">No active jobs yet</h3>
                            <p className="text-zinc-500 text-[15px] mb-8 max-w-md mx-auto font-medium leading-relaxed">You haven't posted any jobs. Create your first pipeline to let AI source and rank the best candidates.</p>
                            <Link to="/dashboard/create-job" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl text-[14px] font-bold hover:bg-zinc-800 transition-all shadow-lg hover:-translate-y-1">
                                Launch first cycle
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
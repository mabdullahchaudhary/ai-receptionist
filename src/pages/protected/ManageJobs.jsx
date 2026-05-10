import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { supabase } from "../../lib/supabase";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { Briefcase, Eye, Trash, CircleNotch, Users, CalendarBlank, Sparkle, ArrowRight } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function ManageJobs() {
  const { user, isLoaded } = useUser();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await supabase
          .from('jobs')
          .select('*')
          .eq('clerk_user_id', user.id)
          .eq('is_archived', false)
          .order('created_at', { ascending: false });

        setJobs(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchJobs();
  }, [user]);

  const handleDiscardJob = async (jobId) => {
    const confirmDiscard = window.confirm("Are you sure you want to discard this pipeline? It will be hidden but will still count towards your free limit.");
    if (!confirmDiscard) return;

    // Optimistic UI update
    setJobs(prev => prev.filter(j => j.id !== jobId));
    try {
      const { error } = await supabase.from('jobs').update({ is_archived: true }).eq('id', jobId);
      if (error) throw error;
    } catch (err) {
      alert("Failed to discard job. Please try again.");
      console.error(err);
    }
  };

  if (!isLoaded || loading) return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      <DashboardSidebar />
      <main className="flex-1 flex items-center justify-center">
        <CircleNotch size={32} className="animate-spin text-blue-600" />
      </main>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">
      <DashboardSidebar />

      {/* --- PREMIUM BACKGROUND ELEMENTS (Matching Dashboard.jsx) --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-blue-400/20 to-indigo-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

      <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-7xl mx-auto w-full relative z-10">

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-12 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 mb-4 shadow-sm">
              <Sparkle weight="fill" size={14} className="animate-pulse" />
              <span className="text-[10px] font-black tracking-widest uppercase">Pipelines</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-2">Manage Jobs.</h1>
            <p className="text-zinc-500 text-[15px] font-medium max-w-lg">View, analyze, and manage all your active recruitment pipelines in one secure space.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Link to="/dashboard/create-job" className="group flex items-center justify-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 w-full sm:w-auto">
              <Briefcase size={18} weight="bold" className="group-hover:-translate-y-0.5 transition-transform" />
              Deploy New Job
            </Link>
          </motion.div>
        </header>

        {jobs.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/60 backdrop-blur-xl border border-zinc-200/50 border-dashed rounded-[40px] p-16 text-center shadow-sm max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-zinc-50 rounded-3xl mx-auto flex items-center justify-center mb-6 border border-zinc-100">
              <Briefcase size={32} weight="duotone" className="text-zinc-400" />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 mb-2 tracking-tight">No active pipelines</h3>
            <p className="text-zinc-500 text-[15px] mb-8 max-w-md mx-auto font-medium leading-relaxed">You haven't posted any jobs yet. Create your first pipeline to start receiving and analyzing CVs.</p>
            <Link to="/dashboard/create-job" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl text-[14px] font-bold hover:bg-zinc-800 transition-all shadow-lg hover:-translate-y-1">
              Launch Pipeline <ArrowRight weight="bold" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={job.id}
                className="group bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] p-8 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Glowing Hover Orb inside Card */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/5 blur-3xl rounded-full group-hover:bg-blue-500/10 transition-colors duration-500" />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm border border-zinc-100 group-hover:scale-110 transition-transform duration-500">
                      <Briefcase size={24} weight="duotone" />
                    </div>
                    <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> Active
                    </span>
                  </div>

                  <h3 className="text-2xl font-black mb-4 tracking-tight text-zinc-900 line-clamp-2 leading-tight">{job.job_title}</h3>

                  <div className="flex flex-wrap items-center gap-2 mb-8">
                    <span className="flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 rounded-xl border border-zinc-100 text-[12px] text-zinc-600 font-bold">
                      <Users size={16} weight="fill" className="text-blue-500" /> Target: {job.candidate_count}
                    </span>
                    <span className="flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 rounded-xl border border-zinc-100 text-[12px] text-zinc-600 font-bold">
                      <CalendarBlank size={16} weight="fill" className="text-blue-500" /> Due: {new Date(job.due_date).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-zinc-100/80 relative z-10">
                  <Link to={`/dashboard/job/${job.id}`} className="flex-1 bg-zinc-900 text-white py-3.5 rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-md active:scale-95 group/btn">
                    <Eye size={18} weight="bold" className="group-hover/btn:scale-110 transition-transform" /> View Details
                  </Link>
                  <button onClick={() => handleDiscardJob(job.id)} className="w-14 flex items-center justify-center text-zinc-400 bg-white border border-zinc-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-xl transition-all cursor-pointer shadow-sm active:scale-95" title="Discard Pipeline">
                    <Trash size={20} weight="duotone" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
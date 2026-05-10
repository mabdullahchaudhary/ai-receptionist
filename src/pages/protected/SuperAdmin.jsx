import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useUser } from "@clerk/clerk-react";
import { Navigate, Link } from "react-router-dom";
import {
    Buildings, CheckCircle, Clock, CircleNotch, ShieldStar,
    Check, ArrowLeft, Sparkle, IdentificationCard,
    Globe, EnvelopeSimple, UserCircle, PencilSimple, Trash, X
} from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

export default function SuperAdmin() {
    const { user, isLoaded: isUserLoaded } = useUser();
    const [companiesData, setCompaniesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(0);

    // 🚀 EDIT MODAL STATES
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [updating, setUpdating] = useState(false);

    const ADMIN_EMAIL = "waleedahmad63300@gmail.com";

    useEffect(() => {
        let isMounted = true;

        const fetchMasterData = async () => {
            if (isMounted) setLoading(true);
            try {
                // Fetch Everything for Deep Analytics
                const { data: companies } = await supabase.from('companies').select('*');
                const { data: jobs } = await supabase.from('jobs').select('id, clerk_user_id');
                const { data: subs } = await supabase.from('subscriptions').select('*');
                const { data: candidates } = await supabase.from('candidates').select('id, job_id');

                if (isMounted) {
                    const merged = (companies || []).map(comp => {
                        // 1. Calculate Jobs
                        const compJobs = (jobs || []).filter(j => j.clerk_user_id === comp.clerk_user_id);
                        const compJobIds = compJobs.map(j => j.id);

                        // 2. Calculate Total Candidates (Privacy protected, only counting)
                        const compCandidatesCount = (candidates || []).filter(c => compJobIds.includes(c.job_id)).length;

                        const compSub = (subs || []).find(s => s.clerk_user_id === comp.clerk_user_id);

                        return {
                            ...comp,
                            totalJobs: compJobs.length,
                            totalCandidates: compCandidatesCount,
                            subscription: compSub || null
                        };
                    });
                    setCompaniesData(merged);
                }
            } catch (err) {
                console.error("Master Fetch Error:", err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        if (user?.primaryEmailAddress?.emailAddress === ADMIN_EMAIL) {
            fetchMasterData();
        }

        return () => { isMounted = false; };
    }, [refresh, user]);

    // --- CRUD: VERIFY ---
    const handleVerifyPayment = async (clerkUserId) => {
        if (!window.confirm("Approve this payment and upgrade user to PRO?")) return;
        try {
            const { error } = await supabase.from('subscriptions').update({ status: 'verified' }).eq('clerk_user_id', clerkUserId);
            if (error) throw error;
            setRefresh(prev => prev + 1);
        } catch (err) { alert("Verification failed."); }
    };

    // --- CRUD: DELETE ---
    const handleDeleteWorkspace = async (clerkUserId, companyName) => {
        if (!window.confirm(`WARNING: Are you sure you want to permanently delete the workspace '${companyName}'? This will destroy all their jobs and candidate data.`)) return;
        try {
            // Note: Supabase ON DELETE CASCADE should handle jobs and candidates if configured, otherwise delete company
            const { error } = await supabase.from('companies').delete().eq('clerk_user_id', clerkUserId);
            if (error) throw error;
            setRefresh(prev => prev + 1);
        } catch (err) {
            alert("Delete failed. Ensure RLS delete policies are enabled.");
            console.error(err);
        }
    };

    // --- CRUD: UPDATE ---
    const handleOpenEdit = (comp) => {
        setEditData(comp);
        setIsEditModalOpen(true);
    };

    const handleSaveEdit = async (e) => {
        e.preventDefault();
        setUpdating(true);
        try {
            const { error } = await supabase.from('companies').update({
                company_name: editData.company_name,
                company_type: editData.company_type,
                company_size: editData.company_size,
                address: editData.address
            }).eq('clerk_user_id', editData.clerk_user_id);

            if (error) throw error;
            setIsEditModalOpen(false);
            setRefresh(prev => prev + 1);
        } catch (err) {
            alert("Update failed.");
        } finally {
            setUpdating(false);
        }
    };

    if (!isUserLoaded || loading) return (
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
            <CircleNotch size={40} className="animate-spin text-amber-500" />
        </div>
    );

    if (user?.primaryEmailAddress?.emailAddress !== ADMIN_EMAIL) {
        return <Navigate to="/dashboard" replace />;
    }

    const pendingApprovals = companiesData.filter(c => c.subscription?.status === 'pending');
    const verifiedUsers = companiesData.filter(c => c.subscription?.status === 'verified');

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-amber-200 selection:text-amber-900 relative overflow-hidden text-left">

            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] right-[-5%] w-[45%] h-[45%] bg-gradient-to-br from-amber-400/20 to-orange-400/10 blur-[140px] rounded-full pointer-events-none z-0 animate-[pulse_8s_infinite]" />

            <div className="max-w-7xl mx-auto p-6 sm:p-12 relative z-10">

                <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-amber-200 shadow-sm mb-6">
                            <ShieldStar size={18} weight="fill" className="text-amber-600" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-700">Central Intelligence</span>
                        </div>
                        <h1 className="text-5xl sm:text-6xl font-black tracking-tighter text-zinc-900 mb-3">Super Admin.</h1>
                        <p className="text-zinc-500 text-[15px] font-medium max-w-lg">Manage enterprise accounts, execute CRUD operations, and monitor deep recruitment analytics.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                        <Link to="/dashboard" className="group flex items-center gap-2 bg-white border border-zinc-200 text-zinc-600 font-bold py-4 px-8 rounded-2xl hover:bg-black hover:text-white hover:border-black transition-all shadow-sm hover:shadow-xl active:scale-95 text-sm">
                            <ArrowLeft size={18} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
                            Exit Admin Mode
                        </Link>
                    </motion.div>
                </header>

                {/* --- STATS GRID --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {[
                        { label: "Total Workspaces", value: companiesData.length, icon: Buildings, bg: "bg-blue-50", color: "text-blue-600", border: "border-blue-100" },
                        { label: "Pending Verification", value: pendingApprovals.length, icon: Clock, bg: "bg-amber-50", color: "text-amber-600", border: "border-amber-100" },
                        { label: "Premium Accounts", value: verifiedUsers.length, icon: CheckCircle, bg: "bg-emerald-50", color: "text-emerald-600", border: "border-emerald-100" }
                    ].map((stat, i) => (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[32px] flex items-center gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-4 opacity-[0.02] group-hover:scale-110 transition-transform duration-500 transform -translate-y-4"><stat.icon size={120} weight="fill" /></div>
                            <div className={`w-16 h-16 ${stat.bg} ${stat.border} border rounded-2xl flex items-center justify-center shadow-sm relative z-10`}>
                                <stat.icon size={32} weight="duotone" className={stat.color} />
                            </div>
                            <div className="relative z-10">
                                <div className="text-4xl font-black text-zinc-900 tracking-tight">{stat.value}</div>
                                <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mt-1">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* --- PENDING QUEUE --- */}
                <AnimatePresence>
                    {pendingApprovals.length > 0 && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-16">
                            <div className="bg-amber-50/50 border border-amber-200 rounded-[40px] overflow-hidden shadow-sm">
                                <div className="px-8 py-6 border-b border-amber-200/50 bg-amber-100/30 flex items-center gap-3">
                                    <Sparkle size={20} weight="fill" className="text-amber-600 animate-pulse" />
                                    <h3 className="text-lg font-black text-amber-900 uppercase tracking-tight">Payment Verification Queue</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-amber-100 text-[10px] uppercase tracking-widest text-amber-700/60 font-black">
                                                <th className="px-8 py-5">Company & Rep</th>
                                                <th className="px-8 py-5">Transaction ID</th>
                                                <th className="px-8 py-5 text-right">Verification</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-amber-100/50">
                                            {pendingApprovals.map((comp) => (
                                                <tr key={comp.clerk_user_id} className="hover:bg-amber-100/20 transition-colors">
                                                    <td className="px-8 py-6">
                                                        <div className="font-black text-zinc-900 text-[15px] mb-1">{comp.company_name}</div>
                                                        <div className="text-[12px] font-bold text-zinc-500 flex items-center gap-1.5"><IdentificationCard size={14} /> {comp.position}</div>
                                                    </td>
                                                    <td className="px-8 py-6"><span className="font-mono text-sm font-black text-amber-700 bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200">{comp.subscription?.transaction_id}</span></td>
                                                    <td className="px-8 py-6 text-right">
                                                        <button onClick={() => handleVerifyPayment(comp.clerk_user_id)} className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-black text-white font-black px-6 py-3 rounded-xl text-[13px] transition-all shadow-md active:scale-95 cursor-pointer">
                                                            <Check weight="bold" size={16} /> Approve Pro
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* --- MASTER DIRECTORY WITH CRUD & DEEP STATS --- */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/80 backdrop-blur-2xl border border-white rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                    <div className="px-8 py-7 border-b border-zinc-100/80 bg-zinc-50/30 flex justify-between items-center">
                        <h3 className="text-xl font-black text-zinc-900 tracking-tight">Workspace Directory</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1100px]">
                            <thead>
                                <tr className="border-b border-zinc-100 text-[10px] uppercase tracking-widest text-zinc-400 font-black bg-white/50">
                                    <th className="px-8 py-6">Account Owner</th>
                                    <th className="px-8 py-6">Company Details</th>
                                    <th className="px-8 py-6">Usage Stats</th>
                                    <th className="px-8 py-6 text-center">Tier Status</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100/80">
                                {companiesData.map((comp) => (
                                    <tr key={comp.clerk_user_id} className="group hover:bg-zinc-50/50 transition-colors duration-200">
                                        <td className="px-8 py-7 align-top">
                                            <div className="font-black text-zinc-900 text-[14px] mb-1 flex items-center gap-1.5"><UserCircle size={16} className="text-zinc-400" /> {comp.contact_name || comp.position}</div>
                                            <div className="text-[12px] font-bold text-zinc-500 flex items-center gap-1.5"><EnvelopeSimple size={14} className="text-zinc-400" /> {comp.contact_email || "Not Provided"}</div>
                                        </td>
                                        <td className="px-8 py-7 align-top">
                                            <div className="text-[14px] font-black text-zinc-900 mb-1">{comp.company_name}</div>
                                            <div className="text-[12px] text-zinc-500 font-medium flex items-center gap-1.5 mb-1"><Globe size={14} /> {comp.company_type} • {comp.company_size}</div>
                                            <div className="text-[11px] text-zinc-400 italic">{comp.address}</div>
                                        </td>
                                        <td className="px-8 py-7 align-top">
                                            <div className="flex gap-4">
                                                <div className="text-center bg-white border border-zinc-200 px-3 py-1.5 rounded-xl shadow-sm">
                                                    <div className="text-lg font-black text-blue-600">{comp.totalJobs}</div>
                                                    <div className="text-[9px] font-black uppercase text-zinc-400 tracking-tighter">Jobs</div>
                                                </div>
                                                <div className="text-center bg-white border border-zinc-200 px-3 py-1.5 rounded-xl shadow-sm">
                                                    <div className="text-lg font-black text-purple-600">{comp.totalCandidates}</div>
                                                    <div className="text-[9px] font-black uppercase text-zinc-400 tracking-tighter">CVs Got</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-7 align-middle text-center">
                                            {comp.subscription?.status === 'verified' ? (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-emerald-600 border border-emerald-200 bg-emerald-50 px-3 py-1.5 rounded-full"><Sparkle weight="fill" /> Pro</span>
                                            ) : comp.subscription?.status === 'pending' ? (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-amber-600 border border-amber-200 bg-amber-50 px-3 py-1.5 rounded-full"><Clock weight="fill" /> Pending</span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-zinc-500 border border-zinc-200 bg-zinc-50 px-3 py-1.5 rounded-full">Free</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-7 align-middle text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => handleOpenEdit(comp)} className="p-2 bg-white border border-zinc-200 text-zinc-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 rounded-xl transition-all shadow-sm active:scale-90" title="Edit Company">
                                                    <PencilSimple size={18} weight="bold" />
                                                </button>
                                                <button onClick={() => handleDeleteWorkspace(comp.clerk_user_id, comp.company_name)} className="p-2 bg-white border border-zinc-200 text-zinc-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 rounded-xl transition-all shadow-sm active:scale-90" title="Delete Workspace">
                                                    <Trash size={18} weight="bold" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </div>

            {/* --- PREMIUM EDIT MODAL --- */}
            <AnimatePresence>
                {isEditModalOpen && editData && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)} />

                        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white/90 backdrop-blur-2xl border border-white rounded-[40px] p-8 sm:p-10 shadow-2xl w-full max-w-lg z-10 overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

                            <div className="flex justify-between items-center mb-8 relative z-10">
                                <div>
                                    <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Edit Workspace</h2>
                                    <p className="text-[13px] font-medium text-zinc-500">Update company identity and details.</p>
                                </div>
                                <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 rounded-xl transition-colors"><X size={20} weight="bold" /></button>
                            </div>

                            <form onSubmit={handleSaveEdit} className="space-y-5 relative z-10">
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Company Name</label>
                                    <input type="text" value={editData.company_name} onChange={e => setEditData({ ...editData, company_name: e.target.value })} className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl px-4 py-3.5 text-[14px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Industry</label>
                                        <input type="text" value={editData.company_type} onChange={e => setEditData({ ...editData, company_type: e.target.value })} className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl px-4 py-3.5 text-[14px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm" required />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Size</label>
                                        <input type="text" value={editData.company_size} onChange={e => setEditData({ ...editData, company_size: e.target.value })} className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl px-4 py-3.5 text-[14px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm" required />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Headquarters</label>
                                    <input type="text" value={editData.address} onChange={e => setEditData({ ...editData, address: e.target.value })} className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl px-4 py-3.5 text-[14px] font-medium outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm" required />
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 px-6 py-4 rounded-xl text-[14px] font-bold text-zinc-600 bg-white border border-zinc-200 hover:bg-zinc-50 transition-colors">Cancel</button>
                                    <button type="submit" disabled={updating} className="flex-1 flex justify-center items-center gap-2 bg-black text-white px-6 py-4 rounded-xl text-[14px] font-bold hover:bg-zinc-800 transition-colors shadow-md disabled:opacity-50">
                                        {updating ? <CircleNotch size={18} className="animate-spin" /> : <Check size={18} weight="bold" />} Save Changes
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}
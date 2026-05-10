import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { Buildings, Briefcase, Users, MapPin, ArrowRight, WarningCircle, CircleNotch, Sparkle } from "@phosphor-icons/react";
import { supabase } from "../../lib/supabase";
import { motion } from "framer-motion";

export default function Onboarding() {
    const { user, isLoaded } = useUser();
    const [loading, setLoading] = useState(false);
    const [checkingProfile, setCheckingProfile] = useState(true);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        companyName: "", position: "", companySize: "", companyType: "", address: "",
    });

    // 🚀 ALREADY EXISTS CHECK (Strict Mode without unused variables)
    useEffect(() => {
        let isMounted = true;

        const checkExistingProfile = async () => {
            if (!user) return;
            try {
                // Fetching only data to prevent unused 'error' warnings
                const { data } = await supabase
                    .from('companies')
                    .select('clerk_user_id')
                    .eq('clerk_user_id', user.id);

                if (data && data.length > 0) {
                    window.location.href = "/dashboard"; // Hard redirect to break loop
                } else {
                    if (isMounted) setCheckingProfile(false);
                }
            } catch (err) {
                console.error("Error checking profile:", err);
                if (isMounted) setCheckingProfile(false);
            }
        };

        if (isLoaded) checkExistingProfile();

        return () => { isMounted = false; };
    }, [user, isLoaded]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            // 1. Double check before inserting
            const { data: existing } = await supabase.from('companies').select('clerk_user_id').eq('clerk_user_id', user.id);
            if (existing && existing.length > 0) {
                window.location.href = "/dashboard";
                return;
            }

            // 2. Perform Insert
            const { error: dbError } = await supabase.from('companies').insert([{
                clerk_user_id: user.id,
                company_name: formData.companyName,
                position: formData.position,
                company_size: formData.companySize,
                company_type: formData.companyType,
                address: formData.address,
                contact_email: user?.primaryEmailAddress?.emailAddress || "no-email",
                contact_name: user?.fullName || user?.firstName || "Unknown"
            }]);

            if (dbError) throw dbError;

            // 3. HARD RELOAD to clear any React Router caching issues
            window.location.href = "/dashboard";
        } catch (err) {
            console.error("Insert error:", err);
            setError(err.message || "Something went wrong while saving your profile.");
            setLoading(false);
        }
    };

    if (!isLoaded || checkingProfile) {
        return (
            <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
                <CircleNotch size={32} className="animate-spin text-blue-600" />
            </div>
        );
    }

    return (
        <div className="relative min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4 selection:bg-blue-200 selection:text-blue-900 overflow-hidden text-left">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] opacity-40 pointer-events-none" />
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-300/20 blur-[120px] rounded-full pointer-events-none" />

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-2xl bg-white/80 backdrop-blur-2xl border border-white rounded-[40px] p-8 sm:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-5">
                        <Sparkle weight="fill" className="text-blue-500" size={14} />
                        <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">Step 1 of 1</span>
                    </div>
                    <h1 className="text-3xl font-black text-zinc-900 tracking-tight mb-2">Setup your workspace</h1>
                    <p className="text-zinc-500 text-[15px] font-medium max-w-md mx-auto">
                        Welcome <span className="font-bold text-zinc-900">{user?.firstName}</span>! Let's tailor the AI engine for your company.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-[13px] font-bold flex items-center gap-3">
                        <WarningCircle size={18} weight="fill" /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="relative group">
                            <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-widest">Company Name</label>
                            <div className="absolute top-[34px] left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors"><Buildings size={18} weight="bold" /></div>
                            <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Acme Corp" className="w-full bg-zinc-50/50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all shadow-sm" required />
                        </div>
                        <div className="relative group">
                            <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-widest">Your Role</label>
                            <div className="absolute top-[34px] left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors"><Briefcase size={18} weight="bold" /></div>
                            <input type="text" name="position" value={formData.position} onChange={handleChange} placeholder="HR Director" className="w-full bg-zinc-50/50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all shadow-sm" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="relative group">
                            <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-widest">Employees</label>
                            <div className="absolute top-[34px] left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors"><Users size={18} weight="bold" /></div>
                            <select name="companySize" value={formData.companySize} onChange={handleChange} className="w-full bg-zinc-50/50 border border-zinc-200 text-zinc-900 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all appearance-none cursor-pointer shadow-sm" required>
                                <option value="" disabled>Select size</option>
                                <option value="1-10">1-10</option>
                                <option value="11-50">11-50</option>
                                <option value="51-200">51-200</option>
                                <option value="200+">200+</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-widest">Industry Type</label>
                            <select name="companyType" value={formData.companyType} onChange={handleChange} className="w-full bg-zinc-50/50 border border-zinc-200 text-zinc-900 rounded-xl px-4 py-3.5 text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all cursor-pointer shadow-sm" required>
                                <option value="" disabled>Select industry</option>
                                <option value="Technology">Technology / IT</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Finance">Finance</option>
                                <option value="Education">Education</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="relative group">
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-widest">Headquarters</label>
                        <div className="absolute top-[34px] left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors"><MapPin size={18} weight="bold" /></div>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Lahore, Pakistan" className="w-full bg-zinc-50/50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 rounded-xl pl-11 pr-4 py-3.5 text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all shadow-sm" required />
                    </div>

                    <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold py-4 px-4 rounded-xl transition-all mt-4 disabled:opacity-50 text-[15px] shadow-[0_4px_15px_rgba(0,0,0,0.1)] active:scale-[0.98]">
                        {loading ? <CircleNotch size={20} className="animate-spin" /> : "Enter Dashboard"}
                        {!loading && <ArrowRight size={16} weight="bold" />}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
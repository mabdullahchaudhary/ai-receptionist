import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import {
    Briefcase, UploadSimple,
    Robot, X, PaperPlaneRight, CheckCircle, Sparkle
} from "@phosphor-icons/react";

export default function CandidateApply() {
    const { jobId } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([
        { role: 'ai', text: "Hi! I'm the AI Assistant for this role. Have any questions about the requirements or process?" }
    ]);
    const [chatInput, setChatInput] = useState("");

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        cvFile: null
    });

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data, error } = await supabase
                    .from('jobs')
                    .select('*')
                    .eq('id', jobId)
                    .single();

                if (error) throw error;
                setJob(data);
            } catch (err) {
                console.error("Job not found");
            } finally {
                setLoading(false);
            }
        };
        if (jobId) fetchJob();
    }, [jobId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.cvFile) {
            alert("Please upload your CV PDF file first.");
            return;
        }

        setSubmitting(true);

        try {
            const fileExt = formData.cvFile.name.split('.').pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${jobId}/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('resumes')
                .upload(filePath, formData.cvFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('resumes')
                .getPublicUrl(filePath);

            const { error: dbError } = await supabase
                .from('candidates')
                .insert([{
                    job_id: jobId,
                    full_name: formData.fullName,
                    email: formData.email,
                    resume_url: publicUrl
                }]);

            if (dbError) throw dbError;

            setSuccess(true);

        } catch (err) {
            console.error("Submission Error:", err);
            alert("Failed to submit application. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        setChatMessages([...chatMessages, { role: 'user', text: chatInput }]);
        setChatInput("");

        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                role: 'ai',
                text: "Thanks for asking! I'm currently in demo mode, but soon I'll answer this based on the job description."
            }]);
        }, 1000);
    };

    if (loading) return <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center"><div className="w-8 h-8 border-4 border-zinc-200 border-t-black rounded-full animate-spin"></div></div>;
    if (!job) return <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center text-zinc-500">Job posting not found or has expired.</div>;

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-black selection:text-white py-12 px-4 relative overflow-hidden">

            <div className="max-w-3xl mx-auto w-full">
                <div className="text-center mb-10">
                    <div className="w-12 h-12 bg-black rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-md">
                        <Briefcase size={24} weight="fill" className="text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight mb-2">Apply for {job.job_title}</h1>
                    <p className="text-zinc-500">Powered by AI Recruitment Works</p>
                </div>

                {success ? (
                    <div className="bg-white border border-zinc-200 rounded-4xl p-12 text-center shadow-sm transform transition-all">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={40} weight="fill" className="text-green-500" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Application Received!</h2>
                        <p className="text-zinc-500 mb-8 max-w-sm mx-auto">Your CV has been successfully uploaded. Our AI is now analyzing your profile against the job requirements.</p>
                        <button onClick={() => navigate("/")} className="font-bold text-black border-b-2 border-black pb-1 hover:text-zinc-600 hover:border-zinc-600 transition-colors">
                            Return to Home
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-white border border-zinc-200/60 rounded-4xl p-8 sm:p-10 shadow-sm relative z-10">
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-[12px] font-bold text-zinc-800 mb-2 uppercase tracking-widest">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-zinc-50/50 border border-zinc-200 rounded-2xl px-5 py-4 text-[14px] focus:outline-none focus:border-black transition-all" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-bold text-zinc-800 mb-2 uppercase tracking-widest">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full bg-zinc-50/50 border border-zinc-200 rounded-2xl px-5 py-4 text-[14px] focus:outline-none focus:border-black transition-all" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-bold text-zinc-800 mb-2 uppercase tracking-widest">Resume / CV</label>
                                <div className="border-2 border-dashed border-zinc-300 bg-zinc-50/50 rounded-3xl p-10 flex flex-col items-center justify-center text-center hover:border-black hover:bg-zinc-50 transition-all cursor-pointer group relative overflow-hidden">
                                    <input type="file" accept=".pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => setFormData({ ...formData, cvFile: e.target.files[0] })} required />
                                    <div className="w-14 h-14 bg-white border border-zinc-200 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:-translate-y-1 transition-transform">
                                        <UploadSimple size={24} weight="duotone" className="text-black" />
                                    </div>
                                    <p className="font-bold text-zinc-900 mb-1">Click or drag PDF to upload</p>
                                    <p className="text-zinc-500 text-sm">{formData.cvFile ? formData.cvFile.name : "Maximum file size 5MB"}</p>
                                </div>
                            </div>

                            <button type="submit" disabled={submitting} className="w-full bg-black hover:bg-zinc-800 text-white font-bold py-4.5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-1 disabled:opacity-50 mt-4">
                                {submitting ? "Analyzing..." : "Submit Application"}
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
                {isChatOpen && (
                    <div className="w-87.5 h-112.5 bg-white border border-zinc-200 rounded-3xl shadow-2xl mb-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
                        <div className="bg-black p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <Sparkle size={18} weight="fill" className="text-yellow-400" />
                                <span className="font-bold text-sm tracking-tight">AI Job Assistant</span>
                            </div>
                            <button onClick={() => setIsChatOpen(false)} className="text-zinc-400 hover:text-white transition-colors"><X size={18} weight="bold" /></button>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-50/50">
                            {chatMessages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[80%] p-3 text-[13px] rounded-2xl ${msg.role === 'ai' ? 'bg-white border border-zinc-200 text-zinc-800 rounded-tl-none shadow-sm' : 'bg-black text-white rounded-tr-none'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-zinc-100 flex items-center gap-2">
                            <input type="text" placeholder="Ask about this role..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 bg-zinc-100 border-none rounded-xl px-4 py-2.5 text-[13px] focus:outline-none focus:ring-1 focus:ring-black" />
                            <button type="submit" className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center hover:bg-zinc-800 transition-colors shrink-0">
                                <PaperPlaneRight size={16} weight="fill" />
                            </button>
                        </form>
                    </div>
                )}

                <button
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform border-4 border-white"
                >
                    {isChatOpen ? <X size={24} weight="bold" /> : <Robot size={28} weight="fill" />}
                </button>
            </div>

        </div>
    );
}
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { useUser } from "@clerk/clerk-react";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import {
    ArrowLeft, Users, FilePdf, CheckCircle, XCircle,
    CircleNotch, Brain, TextIndent, Copy, Check, Trash,
    CalendarBlank, MagnifyingGlass, ChartLineUp, Sparkle
} from "@phosphor-icons/react";
import OpenAI from "openai";
import emailjs from '@emailjs/browser';
import * as pdfjsLib from 'pdfjs-dist';
import { motion } from "framer-motion";

import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export default function JobDetails() {
    const { id } = useParams();
    const { user } = useUser();
    const [job, setJob] = useState(null);
    const [company, setCompany] = useState(null);
    const [candidates, setCandidates] = useState([]);

    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [copied, setCopied] = useState(false);
    const [isPro, setIsPro] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const applyLink = `${window.location.origin}/apply/${id}`;

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            if (isMounted) setLoading(true);
            try {
                // 1. Fetch Job
                const { data: jobData, error: jobError } = await supabase.from('jobs').select('*').eq('id', id).single();
                if (jobError) throw jobError;
                if (isMounted) setJob(jobData);

                if (jobData?.clerk_user_id) {
                    // 2. Fetch Company Details
                    const { data: companyData } = await supabase.from('companies').select('company_name').eq('clerk_user_id', jobData.clerk_user_id).single();
                    if (isMounted) setCompany(companyData);

                    // 3. Fetch Subscription Status
                    const { data: subData } = await supabase.from('subscriptions').select('status').eq('clerk_user_id', jobData.clerk_user_id).maybeSingle();
                    if (isMounted) setIsPro(subData?.status === 'verified');
                }

                // 4. Fetch Candidates & Cleanup
                const { data: candidateData, error: candidateError } = await supabase.from('candidates').select('*').eq('job_id', id).order('ai_score', { ascending: false });
                if (candidateError) throw candidateError;

                const now = new Date();
                const twoDaysMs = 48 * 60 * 60 * 1000;
                const validCandidates = [];
                const cleanupTasks = [];

                (candidateData || []).forEach(c => {
                    const createdAt = new Date(c.created_at || Date.now()).getTime();
                    const isOld = (now - createdAt) > twoDaysMs;

                    if (c.status === 'rejected' && isOld) {
                        cleanupTasks.push((async () => {
                            if (c.resume_url) {
                                try {
                                    const urlParts = c.resume_url.split('/public/');
                                    if (urlParts.length === 2) {
                                        const pathParts = urlParts[1].split('/');
                                        const bucket = pathParts.shift();
                                        const path = decodeURIComponent(pathParts.join('/'));
                                        await supabase.storage.from(bucket).remove([path]);
                                    }
                                } catch (e) {
                                    console.error("Storage cleanup error:", e);
                                }
                            }
                            await supabase.from('candidates').delete().eq('id', c.id);
                        })());
                    } else {
                        validCandidates.push(c);
                    }
                });

                await Promise.allSettled(cleanupTasks);
                if (isMounted) setCandidates(validCandidates);

            } catch (err) {
                console.error("Data Fetch Error:", err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchData();

        return () => { isMounted = false; };
    }, [id, refreshTrigger]);

    const extractTextFromPDF = async (pdfUrl) => {
        try {
            const loadingTask = pdfjsLib.getDocument(pdfUrl);
            const pdf = await loadingTask.promise;
            let fullText = "";
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                fullText += textContent.items.map(item => item.str).join(" ") + "\n";
            }
            return fullText;
        } catch (error) {
            console.error("PDF Parsing Error:", error);
            return "ERROR_READING_PDF";
        }
    };

    const handleCopyLink = async () => {
        const linkTitle = `${job?.job_title} at ${company?.company_name || 'Our Company'}`;
        const htmlFormat = `<a href="${applyLink}">${linkTitle}</a>`;
        const plainText = `${linkTitle}\nApply here: ${applyLink}`;

        try {
            const clipboardItem = new ClipboardItem({
                "text/html": new Blob([htmlFormat], { type: "text/html" }),
                "text/plain": new Blob([plainText], { type: "text/plain" })
            });
            await navigator.clipboard.write([clipboardItem]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            navigator.clipboard.writeText(applyLink);
            console.error("Failed to copy link to clipboard.", err);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleDeleteCandidate = async (candidateId, resumeUrl) => {
        if (!window.confirm("Are you sure you want to permanently delete this candidate? This action cannot be undone.")) return;

        setCandidates(prev => prev.filter(c => c.id !== candidateId));

        try {
            // ALWAYS Delete from Database FIRST
            const { error: dbError } = await supabase.from('candidates').delete().eq('id', candidateId);
            if (dbError) throw dbError;

            // Then silently delete from storage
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
                    console.warn("Storage delete failed, but DB record removed. Candidate ID:", candidateId, "Error:", storageErr);
                }
            }
        } catch (err) {
            console.error("Candidate Deletion Error:", err);
            alert("Error deleting candidate from database.");
            setRefreshTrigger(prev => prev + 1);
        }
    };

    const runAIAnalysis = async () => {
        setAnalyzing(true);
        try {
            const pendingCandidates = candidates.filter(c => c.status === 'pending');

            if (pendingCandidates.length === 0) {
                alert("All candidates have been processed.");
                setAnalyzing(false);
                return;
            }

            const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
            if (!apiKey) { alert("API key missing."); setAnalyzing(false); return; }

            const openai = new OpenAI({ apiKey: apiKey, dangerouslyAllowBrowser: true });
            const newlyEvaluated = [];

            const maxCvChars = isPro ? 8000 : 3500;

            const systemPrompt = isPro
                ? `You are an expert Technical Recruiter. Evaluate if the CV meets Job Requirements. Return ONLY valid JSON: {"score": number (0-100), "feedback": "string"}. Feedback MUST be a detailed 2-3 sentences explaining exact skill matches and gaps.`
                : `You are an HR assistant. Evaluate CV against requirements. Return ONLY valid JSON: {"score": number (0-100), "feedback": "string"}. Provide ONLY 1 short sentence of basic feedback.`;

            for (const candidate of pendingCandidates) {
                let cvText = candidate.resume_url ? await extractTextFromPDF(candidate.resume_url) : "No CV provided.";

                if (cvText === "ERROR_READING_PDF" || cvText.trim().length < 50) {
                    newlyEvaluated.push({
                        ...candidate,
                        newScore: 0,
                        newStatus: 'rejected',
                        newFeedback: "Document unreadable or insufficient text."
                    });
                    continue;
                }

                const response = await openai.chat.completions.create({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: systemPrompt },
                        { role: "user", content: `JOB REQUIREMENTS:\n"${job.requirements_paragraph}"\n\nCANDIDATE CV:\n"${cvText.substring(0, maxCvChars)}"` }
                    ],
                    response_format: { type: "json_object" },
                    temperature: 0.1
                });

                const result = JSON.parse(response.choices[0].message.content);
                const score = result.score || 0;

                newlyEvaluated.push({
                    ...candidate,
                    newScore: score,
                    newStatus: score >= 75 ? 'shortlisted' : 'rejected',
                    newFeedback: result.feedback || "Evaluation completed."
                });
            }

            const previouslyShortlistedCount = candidates.filter(c => c.status === 'shortlisted').length;
            const naturalShortlistedCount = newlyEvaluated.filter(c => c.newStatus === 'shortlisted').length;
            let totalShortlistedCount = previouslyShortlistedCount + naturalShortlistedCount;

            const targetCount = job.candidate_count || 1;
            const candidatesToUpdate = [...newlyEvaluated];

            if (totalShortlistedCount < targetCount) {
                const shortfall = targetCount - totalShortlistedCount;
                const previouslyRejected = candidates.filter(c => c.status === 'rejected').map(c => ({ ...c, newScore: c.ai_score, newFeedback: c.ai_feedback, newStatus: 'rejected' }));
                const poolToUpgrade = [...previouslyRejected, ...newlyEvaluated.filter(c => c.newStatus === 'rejected')];
                poolToUpgrade.sort((a, b) => b.newScore - a.newScore);

                let upgradedCount = 0;
                for (const candidate of poolToUpgrade) {
                    if (upgradedCount >= shortfall) break;

                    if (candidate.newScore >= 50) {
                        candidate.newStatus = 'shortlisted';
                        candidate.newFeedback = "🌟 [Target Selection] " + candidate.newFeedback;

                        const existingIndex = candidatesToUpdate.findIndex(c => c.id === candidate.id);
                        if (existingIndex >= 0) {
                            candidatesToUpdate[existingIndex] = candidate;
                        } else {
                            candidatesToUpdate.push(candidate);
                        }
                        upgradedCount++;
                    }
                }
            }

            for (const cand of candidatesToUpdate) {
                await supabase.from('candidates').update({ ai_score: cand.newScore, status: cand.newStatus, ai_feedback: cand.newFeedback }).eq('id', cand.id);

                if (isPro && cand.newStatus === 'shortlisted' && cand.status !== 'shortlisted') {
                    try {
                        await emailjs.send(
                            'service_284jv9a',
                            'template_j0zrier',
                            {
                                to_name: cand.full_name,
                                to_email: cand.email,
                                job_title: job.job_title,
                                company_name: company?.company_name || "Our Company",
                                sender_name: user?.fullName || "Hiring Manager",
                                reply_to: user?.primaryEmailAddress?.emailAddress || "support@airecruitment.works"
                            },
                            'F7dQF1Nx10iWhyj0I'
                        );
                    } catch (emailErr) {
                        console.error(`Failed to send email to ${cand.email}:`, emailErr);
                    }
                }
            }
            setRefreshTrigger(prev => prev + 1);

        } catch (err) {
            console.error("AI Analysis Execution Error:", err);
            alert("Analysis processing encountered an error.");
        } finally {
            setAnalyzing(false);
        }
    };

    if (loading) return (
        <div className="flex min-h-screen bg-[#FAFAFA]">
            <DashboardSidebar />
            <main className="flex-1 flex items-center justify-center"><CircleNotch size={32} className="animate-spin text-blue-600" /></main>
        </div>
    );

    const shortlistedCount = candidates.filter(c => c.status === 'shortlisted').length;
    const filteredCandidates = candidates.filter(c => c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] text-zinc-900 text-left selection:bg-blue-200 selection:text-blue-900 relative overflow-hidden">
            <DashboardSidebar />

            {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)] opacity-30 pointer-events-none z-0" />
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-blue-400/20 to-indigo-400/10 blur-[120px] rounded-full pointer-events-none z-0 animate-[pulse_6s_infinite]" />

            <main className="flex-1 p-5 pt-20 sm:pt-12 sm:p-12 max-w-7xl mx-auto w-full relative z-10">

                <Link to="/dashboard/jobs" className="inline-flex items-center gap-2 text-[13px] font-bold text-zinc-400 hover:text-black mb-8 transition-colors">
                    <ArrowLeft size={16} weight="bold" /> Back to Pipelines
                </Link>

                <header className="flex flex-col xl:flex-row xl:justify-between xl:items-start mb-12 gap-8">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex-1">

                        <div className="flex items-center gap-3 mb-4">
                            <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-zinc-900 drop-shadow-sm">{job?.job_title}</h1>
                            {!isPro && (
                                <span className="text-[10px] font-black uppercase tracking-widest bg-white text-zinc-500 px-3 py-1.5 rounded-lg border border-zinc-200 shadow-sm whitespace-nowrap">Free Tier</span>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-[13px] font-bold text-zinc-500 mb-8">
                            <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-zinc-200/80 px-4 py-2 rounded-xl shadow-sm">
                                <Users size={18} weight="fill" className="text-blue-500" /> Target: {job?.candidate_count}
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-zinc-200/80 px-4 py-2 rounded-xl shadow-sm">
                                <CalendarBlank size={18} weight="fill" className="text-blue-500" /> Due: {new Date(job?.due_date).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3 bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-2 sm:pl-5 rounded-2xl shadow-sm max-w-xl w-full group hover:border-blue-300 transition-colors">
                            <span className="text-[13px] font-medium text-zinc-500 truncate flex-1 px-2 sm:px-0 font-mono">{applyLink}</span>
                            <button
                                onClick={handleCopyLink}
                                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[13px] font-bold transition-all shadow-sm ${copied ? 'bg-emerald-500 text-white' : 'bg-zinc-900 text-white hover:bg-black active:scale-95'}`}
                            >
                                {copied ? <><Check size={16} weight="bold" /> Copied!</> : <><Copy size={16} weight="bold" /> Share Link</>}
                            </button>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col items-start xl:items-end gap-3 w-full xl:w-auto">
                        <button
                            onClick={runAIAnalysis}
                            disabled={analyzing || candidates.filter(c => c.status === 'pending').length === 0}
                            className="group w-full xl:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-4 px-10 rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-95 text-[15px] disabled:opacity-50 disabled:grayscale"
                        >
                            {analyzing ? <><CircleNotch size={20} className="animate-spin" /> Neural Scan Active</> : <><Brain size={24} weight="fill" className="group-hover:scale-110 transition-transform" /> Trigger AI Scan</>}
                        </button>
                        {!isPro && candidates.filter(c => c.status === 'pending').length > 0 && (
                            <p className="text-[11px] text-amber-600 font-bold bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 flex items-center gap-1.5 w-full xl:w-auto justify-center xl:justify-end">
                                <Sparkle size={14} weight="fill" /> Free tier: Basic AI parsing. Emails disabled.
                            </p>
                        )}
                    </motion.div>
                </header>

                {/* --- STATS GRID --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {[
                        { label: "Total Applicants", value: candidates.length, icon: Users, bg: "bg-blue-50", color: "text-blue-600", border: "border-blue-100" },
                        { label: "Shortlisted Pool", value: shortlistedCount, icon: ChartLineUp, bg: "bg-emerald-50", color: "text-emerald-600", border: "border-emerald-100" }
                    ].map((stat, i) => (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[32px] flex items-center gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group">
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

                {/* --- TABLE AREA --- */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/80 backdrop-blur-2xl border border-white rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden relative">

                    <div className="px-6 sm:px-8 py-6 border-b border-zinc-100/80 bg-white/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h3 className="text-lg font-black text-zinc-900 tracking-tight">Applicant Intelligence Log</h3>
                        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl shadow-sm focus-within:bg-white focus-within:border-blue-300 transition-all w-full sm:w-auto">
                            <MagnifyingGlass size={16} className="text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Search candidates..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-transparent border-none text-[13px] outline-none font-medium w-full sm:w-48 text-zinc-700 placeholder:text-zinc-400"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="border-b border-zinc-100 text-[10px] uppercase tracking-widest text-zinc-400 font-black bg-zinc-50/30">
                                    <th className="px-8 py-5">Profile</th>
                                    <th className="px-8 py-5 text-center">Resume</th>
                                    <th className="px-8 py-5 max-w-[350px]">AI Neural Feedback</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5 text-right">Delete</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100/80">
                                {filteredCandidates.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-16 text-center text-zinc-500 font-medium text-[14px]">
                                            No candidates found.
                                        </td>
                                    </tr>
                                ) : filteredCandidates.map((c) => (
                                    <tr key={c.id} className="group hover:bg-zinc-50/50 transition-colors duration-200">
                                        <td className="px-8 py-6 align-top">
                                            <div className="font-black text-[15px] text-zinc-900 mb-1 leading-tight">{c.full_name}</div>
                                            <div className="text-[12px] font-bold text-zinc-400">{c.email}</div>
                                        </td>
                                        <td className="px-8 py-6 align-top text-center">
                                            {c.resume_url ? (
                                                <a href={c.resume_url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-red-50 text-red-500 border border-red-100 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                                                    <FilePdf size={20} weight="fill" />
                                                </a>
                                            ) : <span className="text-[11px] font-bold text-zinc-300 italic">No File</span>}
                                        </td>
                                        <td className="px-8 py-6 align-top max-w-[350px]">
                                            {c.status === 'pending' ? <span className="text-zinc-400 font-medium italic text-[13px] flex items-center gap-2"><CircleNotch size={14} className="animate-spin" /> Awaiting Scan...</span> : (
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden border border-zinc-200/50">
                                                            <div className={`h-full rounded-full ${c.ai_score >= 70 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-400'}`} style={{ width: `${c.ai_score}%` }}></div>
                                                        </div>
                                                        <span className="font-black text-[13px] text-zinc-900">{c.ai_score}%</span>
                                                    </div>
                                                    <div className="text-[12.5px] text-zinc-600 font-medium leading-relaxed bg-zinc-50/80 p-3.5 rounded-2xl border border-zinc-100 flex items-start gap-2.5">
                                                        <TextIndent size={16} className="text-blue-500 shrink-0 mt-0.5" weight="bold" />
                                                        {c.ai_feedback}
                                                    </div>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 align-top">
                                            {c.status === 'shortlisted' && <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-emerald-600 border border-emerald-200 bg-emerald-50 px-3 py-1.5 rounded-full shadow-sm"><CheckCircle size={14} weight="fill" /> Match</span>}
                                            {c.status === 'rejected' && <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-red-500 border border-red-100 bg-red-50 px-3 py-1.5 rounded-full shadow-sm"><XCircle size={14} weight="fill" /> Skip</span>}
                                            {c.status === 'pending' && <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-zinc-400 border border-zinc-200 bg-white px-3 py-1.5 rounded-full shadow-sm">Queue</span>}
                                        </td>
                                        <td className="px-8 py-6 align-top text-right">
                                            <button onClick={() => handleDeleteCandidate(c.id, c.resume_url)} className="w-10 h-10 inline-flex items-center justify-center text-zinc-400 bg-white border border-zinc-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200 rounded-xl transition-all shadow-sm active:scale-90 cursor-pointer">
                                                <Trash size={20} weight="duotone" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
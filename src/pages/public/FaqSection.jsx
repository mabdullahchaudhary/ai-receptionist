import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
    CaretDown,
    SealQuestion,
    ChatCircleText,
    UserPlus,
    RocketLaunch,
    Crown,
    NotePencil,
    LinkSimpleHorizontal,
    CloudArrowUp,
    MagnifyingGlass,
    Layout,
    MagicWand,
    EnvelopeSimple,
    SealCheck
} from "@phosphor-icons/react";

const FaqItem = ({ question, answer, icon, isOpen, onClick }) => {
    return (
        <div className={`mb-4 overflow-hidden rounded-[28px] border transition-all duration-300 ${isOpen ? 'border-blue-100 bg-blue-50/40' : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm'}`}>
            <button
                onClick={onClick}
                className="flex w-full items-center justify-between p-6 text-left outline-none"
            >
                <div className="flex items-center gap-4">
                    <div className={`${isOpen ? 'text-blue-600' : 'text-slate-400'}`}>
                        {icon}
                    </div>
                    <span className={`text-faq-question tracking-tight ${isOpen ? 'text-blue-600' : 'text-slate-900'}`}>
                        {question}
                    </span>
                </div>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className={`${isOpen ? 'text-blue-600' : 'text-slate-400'}`}
                >
                    <CaretDown size={20} weight="bold" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-18 pb-6 text-faq-answer text-slate-500 font-medium">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "How do I create an account on RecruitAI?",
            answer: "You can sign up by entering basic personal and company information, including size, type, and address. All data is securely stored in our backend.",
            icon: <UserPlus size={22} weight="duotone" />
        },
        {
            question: "Is there a free trial plan available?",
            answer: "Yes, we offer a free plan where you can create a single job post and test our AI analysis engine to experience the platform's capabilities.",
            icon: <RocketLaunch size={22} weight="duotone" />
        },
        {
            question: "What are the benefits of the Paid plans?",
            answer: "Paid plans unlock a professional dashboard where you can manage multiple job posts, view deep analytics, and access automated candidate outreach.",
            icon: <Crown size={22} weight="duotone" />
        },
        {
            question: "What details are required to create a job?",
            answer: "You'll need to provide the job requirements, specific skills, required candidate count, and your availability for interview slots.",
            icon: <NotePencil size={22} weight="duotone" />
        },
        {
            question: "How does the unique recruitment link work?",
            answer: "Every job you create automatically generates a secure, unique link that you can share with candidates or post on social media platforms.",
            icon: <LinkSimpleHorizontal size={22} weight="duotone" />
        },
        {
            question: "Do candidates need to login to upload their CV?",
            answer: "No, we've made it frictionless. Candidates can simply open your unique link and upload their CV directly without any registration.",
            icon: <CloudArrowUp size={22} weight="duotone" />
        },
        {
            question: "How does the AI perform daily screenings?",
            answer: "Our AI engine analyzes new CVs every day, ranking them based on your specific requirements to keep your candidate list updated in real-time.",
            icon: <MagnifyingGlass size={22} weight="duotone" />
        },
        {
            question: "What data is displayed on the Manager Dashboard?",
            answer: "The dashboard provides a list of top-ranked candidates, showing their names, emails, phone numbers, and direct links to their CVs.",
            icon: <Layout size={22} weight="duotone" />
        },
        {
            question: "How does the AI rank candidate profiles?",
            answer: "The neural engine evaluates technical skills, years of experience, and role relevance to ensure only the best fits reach the top of your list.",
            icon: <MagicWand size={22} weight="duotone" />
        },
        {
            question: "When does the automated mailing trigger?",
            answer: "Once your set due date arrives, you can review the final shortlist and trigger automated interview invites to your selected candidates.",
            icon: <EnvelopeSimple size={22} weight="duotone" />
        },
        {
            question: "Can I track the total number of applications?",
            answer: "Yes, your panel features visual blocks that display the live count of total CV uploads versus AI-shortlisted candidates.",
            icon: <SealCheck size={22} weight="duotone" />
        }
    ];

    return (
        <section id="faq" className="relative w-full py-24 bg-white">

            <div className="absolute top-0 right-0 -z-10 h-72 w-72 bg-blue-50/60 blur-[120px] rounded-full" />

            <div className="mx-auto max-w-212.5 px-6">

                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-micro font-bold uppercase tracking-[0.2em] text-blue-600 border border-blue-100"
                    >
                        <SealQuestion weight="fill" size={14} /> Knowledge Base
                    </motion.div>
                    <h2 className="text-section-title text-slate-900 leading-tight">
                        Everything You Need <br /> to <span className="text-blue-600">Know</span>
                    </h2>
                </div>

                <div className="relative z-10">
                    {faqs.map((faq, index) => (
                        <FaqItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            icon={faq.icon}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                        />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-14 p-8 rounded-4xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-white p-3 rounded-2xl shadow-sm text-blue-600">
                            <ChatCircleText size={28} weight="duotone" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-faq-support-title text-slate-900">Still have questions?</h4>
                            <p className="text-faq-support-body text-slate-500 font-medium">Our team is ready to assist you with your hiring process.</p>
                        </div>
                    </div>
                    <Link to="/contact" className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl text-button-lg hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/10 inline-block text-center">
                        Contact Support
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default FaqSection;
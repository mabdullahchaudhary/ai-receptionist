import React from 'react';
import { FileText } from '@phosphor-icons/react';

export default function TermsOfService() {
    return (
        <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto text-zinc-900">
            <div className="mb-12 border-b border-zinc-200 pb-12">
                <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    <FileText size={32} weight="duotone" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Terms of Service</h1>
                <p className="text-zinc-500 text-lg">Last updated: April 30, 2026</p>
            </div>

            <div className="prose prose-zinc prose-lg max-w-none text-zinc-600">
                <p>
                    Welcome to AI Receptionist. By accessing our website and using our AI recruitment services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">1. Acceptance of Terms</h2>
                <p>
                    If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">2. Use License</h2>
                <p>
                    Permission is granted to temporarily download one copy of the materials (information or software) on AI Receptionist's website for personal, non-commercial transitory viewing only.
                </p>
                <ul className="list-disc pl-6 space-y-2 my-6">
                    <li>You may not modify or copy the materials.</li>
                    <li>You may not use the materials for any commercial purpose, or for any public display (commercial or non-commercial).</li>
                    <li>You may not attempt to decompile or reverse engineer any software contained on AI Receptionist's website.</li>
                </ul>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">3. Fair Use & API Limits</h2>
                <p>
                    To ensure high quality of service for all users, AI Receptionist implements fair use limits on CV parsing. Free "Starter" accounts are limited to 1 active job posting. 
                    Users attempting to bypass limits by creating multiple automated accounts will be permanently banned.
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">4. Payments and Refunds</h2>
                <p>
                    Our Pro Plan requires manual verification via bank transfer. By submitting a Transaction ID, you confirm that you have legally transferred the required funds. 
                    Because access to the AI engine incurs immediate server compute costs, <strong>all subscriptions are strictly non-refundable</strong> once verified and activated by our administration team.
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">5. Limitations</h2>
                <p>
                    In no event shall AI Receptionist or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on AI Receptionist's website.
                </p>

                <div className="bg-zinc-50 border border-zinc-200 p-8 rounded-3xl mt-16">
                    <h3 className="text-xl font-bold text-zinc-900 mb-2">Need legal clarification?</h3>
                    <p className="text-zinc-600 mb-4">If you have specific questions about these terms or enterprise licensing, our legal team can assist you.</p>
                    <a href="mailto:support@airecruitment.works" className="font-bold text-zinc-900 hover:text-black underline">support@airecruitment.works</a>
                </div>
            </div>
        </div>
    );
}

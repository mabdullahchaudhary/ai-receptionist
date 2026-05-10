import React from 'react';
import { ShieldCheck } from '@phosphor-icons/react';

export default function PrivacyPolicy() {
    return (
        <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto text-zinc-900">
            <div className="mb-12 border-b border-zinc-200 pb-12">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck size={32} weight="duotone" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Privacy Policy</h1>
                <p className="text-zinc-500 text-lg">Last updated: April 30, 2026</p>
            </div>

            <div className="prose prose-zinc prose-lg max-w-none text-zinc-600">
                <p>
                    At AI Receptionist, accessible from airecruitment.works, one of our main priorities is the privacy of our visitors and users. 
                    This Privacy Policy document contains types of information that is collected and recorded by AI Receptionist and how we use it.
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">1. Information We Collect</h2>
                <p>
                    The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
                </p>
                <ul className="list-disc pl-6 space-y-2 my-6">
                    <li><strong>Account Data:</strong> Name, email address, and company details when you register.</li>
                    <li><strong>Recruitment Data:</strong> Candidate resumes, CVs, and cover letters uploaded to the platform.</li>
                    <li><strong>Usage Data:</strong> Information on how the service is accessed and used.</li>
                </ul>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">2. How We Use Your Information</h2>
                <p>
                    We use the information we collect in various ways, including to:
                </p>
                <ul className="list-disc pl-6 space-y-2 my-6">
                    <li>Provide, operate, and maintain our website and AI scanning engine.</li>
                    <li>Process candidate resumes to generate objective AI scores based exclusively on job requirements.</li>
                    <li>Send you emails, including candidate shortlisting updates and billing invoices.</li>
                    <li>Find and prevent fraud.</li>
                </ul>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">3. AI Processing & Third Parties</h2>
                <p>
                    We utilize OpenAI's secure API infrastructure to parse and analyze resumes. We strictly utilize 
                    their zero-retention enterprise tier, which guarantees that <strong>no candidate data or company data is ever used to train public LLM models</strong>. 
                </p>

                <h2 className="text-2xl font-bold text-black mt-12 mb-6">4. Data Retention & Deletion</h2>
                <p>
                    We retain candidate data only for as long as your recruitment cycle is active. Once a job is archived or deleted, 
                    all associated candidate records and PDF files are permanently purged from our Supabase storage buckets within 48 hours.
                </p>

                <div className="bg-blue-50 border border-blue-100 p-8 rounded-3xl mt-16">
                    <h3 className="text-xl font-bold text-blue-900 mb-2">Questions about your privacy?</h3>
                    <p className="text-blue-800 mb-4">If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.</p>
                    <a href="mailto:privacy@airecruitment.works" className="font-bold text-blue-700 hover:text-blue-900 underline">privacy@airecruitment.works</a>
                </div>
            </div>
        </div>
    );
}

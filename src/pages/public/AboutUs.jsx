import React from 'react';
import { Users, Target, Lightbulb, RocketLaunch } from '@phosphor-icons/react';

export default function AboutUs() {
    return (
        <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto text-zinc-900">
            
            {/* Hero Section */}
            <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-bold mb-6">
                    <RocketLaunch size={16} weight="duotone" /> Our Story
                </div>
                <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-zinc-900">
                    Revolutionizing the way <br className="hidden md:block" /> companies hire.
                </h1>
                <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
                    We're on a mission to eliminate the tedious, manual work of screening thousands of resumes, giving HR teams their time back to focus on the human side of hiring.
                </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                <div className="bg-white border border-zinc-200/60 p-8 rounded-4xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                        <Target size={28} weight="duotone" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Our Mission</h3>
                    <p className="text-zinc-500 leading-relaxed">
                        To build the most accurate, unbiased, and fast AI recruitment engine that connects the right talent with the right opportunities.
                    </p>
                </div>

                <div className="bg-white border border-zinc-200/60 p-8 rounded-4xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <Lightbulb size={28} weight="duotone" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Our Vision</h3>
                    <p className="text-zinc-500 leading-relaxed">
                        A world where hiring is based purely on skill, potential, and merit, entirely free from human fatigue and unconscious bias.
                    </p>
                </div>

                <div className="bg-white border border-zinc-200/60 p-8 rounded-4xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                        <Users size={28} weight="duotone" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">The Team</h3>
                    <p className="text-zinc-500 leading-relaxed">
                        We are a passionate team of AI researchers, HR professionals, and software engineers working together to shape the future of work.
                    </p>
                </div>
            </div>

            {/* Story Content */}
            <div className="max-w-3xl mx-auto bg-zinc-50 rounded-[40px] p-10 md:p-16 border border-zinc-100">
                <h2 className="text-3xl font-bold mb-6">Why we built AI Receptionist</h2>
                <div className="space-y-6 text-zinc-600 leading-relaxed text-lg">
                    <p>
                        Every great product is born out of frustration. For us, it was the realization that talented recruiters were spending 80% of their days doing data entry—staring at PDFs and trying to match keywords to job descriptions.
                    </p>
                    <p>
                        We knew there had to be a better way. By leveraging state-of-the-art Large Language Models (LLMs), we built an engine that doesn't just look for keywords; it actually understands context, experience, and nuance, exactly like a senior technical recruiter would.
                    </p>
                    <p>
                        Today, AI Receptionist is helping companies process thousands of applications in minutes, ensuring that no great candidate ever slips through the cracks.
                    </p>
                </div>
            </div>
            
        </div>
    );
}

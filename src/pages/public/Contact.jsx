import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center pt-20 pb-32 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl w-full bg-white p-10 rounded-4xl border border-zinc-200 shadow-sm text-center"
            >
                <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-zinc-900">Contact Support</h1>
                <p className="text-zinc-500 mb-8">
                    Our team is here to help! Please email us directly at 
                    <a href="mailto:support@receptionist.ai" className="text-blue-600 ml-1 hover:underline">support@receptionist.ai</a> 
                    and we will get back to you shortly.
                </p>
                <a href="/" className="inline-block px-8 py-3 bg-black text-white rounded-xl font-bold hover:bg-zinc-800 transition-colors">
                    Back to Home
                </a>
            </motion.div>
        </div>
    );
}

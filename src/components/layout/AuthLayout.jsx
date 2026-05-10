import { MagicWand, ShieldCheck, Lightning } from "@phosphor-icons/react";

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen flex bg-[#FAFCFF]">
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
                <div className="w-full max-w-105 mx-auto">
                    {children}
                </div>
            </div>

            <div className="hidden lg:flex flex-1 relative bg-slate-950 overflow-hidden items-center justify-center p-12">
                <div className="absolute top-[-20%] right-[-10%] w-150 h-150 bg-blue-600/30 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-150 h-150 bg-purple-600/30 rounded-full blur-[120px]"></div>

                <div className="relative z-10 w-full max-w-lg bg-white/5 backdrop-blur-2xl border border-white/10 rounded-4xl p-10 shadow-2xl">
                    <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl mb-8 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Lightning size={32} weight="fill" className="text-white" />
                    </div>

                    <h2 className="text-auth-title text-white mb-4 leading-snug">
                        Welcome to <br /> Voice Vista AI.
                    </h2>
                    <p className="text-slate-400 text-auth-subtitle mb-8">
                        Experience the next generation of autonomous digital reception. Handle workflows, schedule intelligently, and analyze technical interactions with zero friction.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                            <div className="bg-blue-500/20 p-2 rounded-xl">
                                <MagicWand size={20} weight="fill" className="text-blue-400" />
                            </div>
                            <div className="text-slate-300 text-auth-subtitle font-medium">Smart Technical Parsing</div>
                        </div>
                        <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                            <div className="bg-purple-500/20 p-2 rounded-xl">
                                <ShieldCheck size={20} weight="fill" className="text-purple-400" />
                            </div>
                            <div className="text-slate-300 text-auth-subtitle font-medium">Enterprise-Grade Security</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
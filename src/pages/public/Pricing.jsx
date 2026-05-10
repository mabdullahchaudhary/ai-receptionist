import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  RocketLaunch,
  Crown,
  Key,
  ArrowRight,
  Sparkle,
  Code
} from "@phosphor-icons/react";

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: "Free Trial",
    desc: "Test the AI engine risk-free before scaling your hiring.",
    price: "0",
    period: "forever",
    buttonText: "Start Sourcing Free",
    buttonStyle: "bg-white text-zinc-900 border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 shadow-sm",
    cardStyle: "bg-white/60 backdrop-blur-3xl border border-zinc-200/80 shadow-sm",
    icon: RocketLaunch,
    iconColor: "text-blue-500 bg-blue-50 border-blue-100",
    features: [
      "1 Active Job Posting",
      "Standard Neural CV Parsing",
      "Executive Dossier Summaries",
      "48-Hour Data Retention"
    ]
  },
  {
    id: "pro",
    name: "Professional",
    badge: "Recommended",
    desc: "For growing companies that need automated recruitment pipelines.",
    price: "49",
    period: "per month",
    buttonText: "Upgrade to Pro",
    buttonStyle: "bg-white text-black hover:bg-zinc-100 shadow-[0_0_20px_rgba(255,255,255,0.3)]",
    cardStyle: "bg-zinc-900 border border-zinc-800 text-white shadow-2xl relative overflow-hidden transform md:-translate-y-4",
    icon: Crown,
    iconColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    features: [
      "Unlimited Job Postings",
      "Advanced GPT-4o-Mini Matching",
      "Automated EmailJS Pipelines",
      "Permanent Data Retention",
      "Priority 24/7 Support"
    ],
    isPopular: true
  },
  {
    id: "byok",
    name: "Agency BYOK",
    badge: "Tech Savvy",
    desc: "Bring Your Own Key. Use your own OpenAI API key for raw-cost scaling.",
    price: "29",
    period: "platform fee/mo",
    buttonText: "Setup BYOK Plan",
    buttonStyle: "bg-indigo-600 text-white border border-indigo-500 hover:bg-indigo-700 shadow-md shadow-indigo-500/20",
    cardStyle: "bg-white/60 backdrop-blur-3xl border border-indigo-100 shadow-sm",
    icon: Key,
    iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
    features: [
      "Everything in Pro Plan",
      "Plug in your OpenAI API Key",
      "Zero Markup on LLM Processing",
      "Custom Prompt Injection",
      "High-Volume API Rate Limits"
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 }
  }
};

export default function Pricing() {
  return (
    <section id="pricing" className="relative w-full pt-20 pb-32 bg-[#FAFAFA] overflow-hidden selection:bg-blue-200 selection:text-blue-900">

      {/* --- 🔗 SEAMLESS BACKGROUND (MATCHING PREVIOUS SECTIONS) --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[linear-gradient(to_bottom,transparent_0%,#000_15%,#000_85%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Subtle Glowing Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-blue-300/15 blur-[120px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-purple-300/15 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* --- HEADER --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-5">
            <Sparkle weight="fill" className="text-blue-500" size={14} />
            <span className="text-[10px] font-black tracking-widest uppercase text-blue-600">
              Transparent Pricing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.1] mb-5">
            Scale your team, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600">
              not your budget.
            </span>
          </h2>
          <p className="text-[15px] sm:text-base text-zinc-500 font-medium leading-relaxed">
            Start hiring smarter today with our freemium tier. Upgrade to full autopilot or plug in your own API keys when you're ready to scale.
          </p>
        </motion.div>

        {/* --- 3-TIER PRICING GRID --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 items-center"
        >
          {PRICING_PLANS.map((plan) => {
            const Icon = plan.icon;
            const isDark = plan.isPopular;

            return (
              <motion.div
                key={plan.id}
                variants={cardVariants}
                className={`group rounded-4xl p-8 lg:p-10 transition-all duration-500 ${plan.cardStyle}`}
              >
                {/* Background effects for Pro Plan */}
                {isDark && (
                  <>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[50px] rounded-full pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />
                  </>
                )}

                <div className="relative z-10 flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${plan.iconColor}`}>
                    <Icon size={24} weight="duotone" />
                  </div>
                  <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md ${isDark ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 'bg-zinc-100 text-zinc-500'}`}>
                    {plan.badge}
                  </span>
                </div>

                <div className="relative z-10 border-b border-zinc-200/50 pb-6 mb-6">
                  <h3 className={`text-2xl font-black tracking-tight mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-[13px] font-medium leading-relaxed h-10 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {plan.desc}
                  </p>
                </div>

                <div className="relative z-10 mb-8">
                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className={`text-[20px] font-bold ${isDark ? 'text-zinc-400' : 'text-zinc-400'}`}>$</span>
                    <span className={`text-5xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-zinc-900'}`}>{plan.price}</span>
                  </div>
                  <div className={`text-[13px] font-bold ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {plan.period}
                  </div>
                </div>

                <Link
                  to="/sign-up"
                  className={`relative z-10 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-[14px] font-bold transition-all duration-300 active:scale-95 mb-8 ${plan.buttonStyle}`}
                >
                  {plan.buttonText} <ArrowRight size={16} weight="bold" />
                </Link>

                <div className="relative z-10 space-y-4">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className={`shrink-0 mt-0.5 ${isDark ? 'text-amber-400' : (plan.id === 'byok' ? 'text-indigo-500' : 'text-blue-500')}`}
                      />
                      <span className={`text-[14px] font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* --- BYOK EXPLAINER --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 bg-indigo-50 border border-indigo-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0 border border-indigo-50">
              <Code size={28} weight="duotone" className="text-indigo-600" />
            </div>
            <div>
              <h4 className="text-lg font-black text-indigo-900 tracking-tight">How does BYOK work?</h4>
              <p className="text-[13px] text-indigo-700/80 font-medium leading-relaxed max-w-xl">
                Instead of paying markup for our AI usage, you connect your own OpenAI API key in Settings. We only charge a small platform maintenance fee ($29/mo), and you pay OpenAI directly for the raw processing cost. Ideal for agencies!
              </p>
            </div>
          </div>
          <Link to="/sign-up" className="shrink-0 bg-white text-indigo-600 px-6 py-3 rounded-xl text-[14px] font-bold shadow-sm hover:shadow-md transition-shadow border border-indigo-100">
            Learn More
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
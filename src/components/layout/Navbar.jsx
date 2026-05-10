import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import {
    List, X, MagicWand, UserCircleGear,
    SquaresFour, FlyingSaucer, IdentificationCard, Tag, SignOut
} from '@phosphor-icons/react';
import { useState, useEffect } from 'react';
import { SignedIn, SignedOut, useClerk, SignInButton, SignUpButton } from '@clerk/clerk-react';
import { Link, useNavigate } from 'react-router-dom';
import logoImg from '../../assets/logo.png';

const navLinks = [
    { name: 'Features', href: '/#features', icon: <SquaresFour size={18} /> },
    { name: 'Workflow', href: '/#workflow', icon: <FlyingSaucer size={18} /> },
    { name: 'AI Scanner', href: '/#ai-scanner', icon: <IdentificationCard size={18} /> },
    { name: 'Pricing', href: '/#pricing', icon: <Tag size={18} /> },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const [hoveredPath, setHoveredPath] = useState(null);
    const { scrollY } = useScroll();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { signOut } = useClerk();
    const navigate = useNavigate();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsAtTop(latest <= 20);
    });

    const handleLogout = async () => {
        await signOut();
        setIsOpen(false);
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center">
            <motion.div
                animate={{
                    width: isMobile ? "calc(100% - 2rem)" : (isAtTop ? "calc(100% - 4rem)" : "calc(100% - 12rem)"),
                    maxWidth: isAtTop ? "80rem" : "65rem",
                    borderRadius: isMobile ? "16px" : (isAtTop ? "16px" : "32px"),
                    marginTop: isMobile ? "16px" : (isAtTop ? "16px" : "24px"),
                    paddingLeft: isAtTop ? "2rem" : "1.5rem",
                    paddingRight: isAtTop ? "2rem" : "1.5rem",
                    paddingTop: "0.75rem",
                    paddingBottom: "0.75rem"
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-between border border-zinc-200/50 bg-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.04)] backdrop-blur-2xl"
            >

                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 cursor-pointer transition-transform hover:scale-105 active:scale-95">
                    <img
                        src={logoImg}
                        alt="AI Receptionist Logo"
                        className="h-10 md:h-12 w-auto rounded-xl object-contain shadow-sm border border-zinc-100"
                    />
                </Link>

                <span className="absolute left-1/2 -translate-x-1/2 text-[19px] font-black tracking-tight text-blue-600 md:hidden">
                    Ai Recruiters
                </span>

                <div className="hidden md:flex items-center gap-3">
                    <div className="flex items-center gap-1 mr-4 border-r border-zinc-200 pr-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onMouseEnter={() => setHoveredPath(link.name)}
                                onMouseLeave={() => setHoveredPath(null)}
                                className="relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-zinc-500 transition-colors hover:text-blue-600 cursor-pointer"
                            >
                                <AnimatePresence>
                                    {hoveredPath === link.name && (
                                        <motion.div
                                            layoutId="nav-hover-pill"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute inset-0 z-0 rounded-lg bg-blue-50/80"
                                        />
                                    )}
                                </AnimatePresence>
                                <span className={`relative z-10 transition-colors duration-300 ${hoveredPath === link.name ? 'text-blue-600' : 'text-zinc-400'}`}>
                                    {link.icon}
                                </span>
                                <span className="relative z-10">{link.name}</span>
                            </a>
                        ))}
                    </div>

                    <SignedOut>
                        <SignInButton mode="redirect" fallbackRedirectUrl="/onboarding">
                            <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-zinc-800 transition-all hover:bg-zinc-100 cursor-pointer">
                                <UserCircleGear size={20} weight="bold" className="text-zinc-400" />
                                Sign In
                            </button>
                        </SignInButton>
                        <SignUpButton mode="redirect" fallbackRedirectUrl="/onboarding">
                            <button className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-emerald-500 px-6 py-2.5 text-sm font-bold tracking-tight text-white transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-blue-500/30">
                                <MagicWand size={18} weight="fill" className="text-white group-hover:rotate-12 transition-transform" />
                                Get Started
                            </button>
                        </SignUpButton>
                    </SignedOut>

                    <SignedIn>
                        <Link to="/dashboard" className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-zinc-800 transition-all hover:bg-zinc-100 cursor-pointer">
                            <UserCircleGear size={20} weight="bold" className="text-orange-500" />
                            Dashboard
                        </Link>
                        <button onClick={handleLogout} className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-red-500 transition-all hover:bg-red-50 cursor-pointer">
                            <SignOut size={18} weight="bold" />
                            Logout
                        </button>
                    </SignedIn>
                </div>

                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-zinc-950 p-2 rounded-xl bg-zinc-50 cursor-pointer">
                    {isOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
                </button>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 top-full mt-3 flex flex-col gap-4 rounded-3xl border border-zinc-200/50 bg-white/95 p-6 shadow-2xl backdrop-blur-3xl md:hidden"
                        >
                            <div className="flex flex-col gap-1 border-b border-zinc-100 pb-4">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-zinc-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                                    >
                                        <span className="text-zinc-400">{link.icon}</span>
                                        {link.name}
                                    </a>
                                ))}
                            </div>

                            <div className="flex flex-col gap-3 pt-1">
                                <SignedOut>
                                    <SignInButton mode="redirect" fallbackRedirectUrl="/onboarding">
                                        <button onClick={() => setIsOpen(false)} className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold text-zinc-800 transition-colors hover:bg-zinc-100">
                                            <UserCircleGear size={20} className="text-zinc-400" weight="bold" />
                                            Sign In
                                        </button>
                                    </SignInButton>
                                    <SignUpButton mode="redirect" fallbackRedirectUrl="/onboarding">
                                        <button onClick={() => setIsOpen(false)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-emerald-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-transform active:scale-95">
                                            <MagicWand size={20} weight="fill" />
                                            Get Started
                                        </button>
                                    </SignUpButton>
                                </SignedOut>

                                <SignedIn>
                                    <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold text-zinc-800 transition-colors hover:bg-zinc-100">
                                        <UserCircleGear size={20} className="text-orange-500" weight="bold" />
                                        Dashboard
                                    </Link>
                                    <button onClick={handleLogout} className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-100">
                                        <SignOut size={20} weight="bold" />
                                        Logout
                                    </button>
                                </SignedIn>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </nav>
    );
}
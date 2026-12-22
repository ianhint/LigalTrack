
import { Link } from '@inertiajs/react';
import { Scale, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout({ children }) {
    const [menuOpen, setMenuOpen] = useState(false);

   const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Features', href: '/#features' },
    { name: 'How It Works', href: '/#how-it-works' },
    { name: 'Contact', href: '/#contact' },
  ];

    return (
        <div className="min-h-screen bg-white text-slate-800">

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102744] text-[#D6A343]">
                            <Scale size={25} />
                        </div>

                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-[#102744]">
                                Legal<span className="text-[#D6A343]">Track</span>
                            </h1>
                            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">
                                Legal Management System
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-semibold text-slate-600 transition hover:text-[#D6A343]"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Buttons */}
                    <div className="hidden items-center gap-5 lg:flex">
                        <Link
                            href="/login"
                            className="text-sm font-bold text-[#102744] hover:text-[#D6A343]"
                        >
                            Login
                        </Link>

                        <Link
                            href="/register"
                            className="flex items-center gap-2 rounded-lg bg-[#D6A343] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#bd8d30]"
                        >
                            Get Started
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg border border-slate-200 p-2 text-[#102744] lg:hidden"
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
                        <div className="flex flex-col gap-5">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="font-semibold text-slate-700 hover:text-[#D6A343]"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <Link
                                href="/login"
                                className="font-bold text-[#102744]"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg bg-[#D6A343] px-5 py-3 text-center font-bold text-white"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main>
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-[#102744] px-5 py-10 text-center text-white">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-extrabold">
                        Legal<span className="text-[#D6A343]">Track</span>
                    </h2>

                    <p className="mt-3 text-sm text-slate-300">
                        Smart Legal Case & Court Proceedings Management System.
                    </p>

                    <div className="mt-8 border-t border-white/10 pt-6">
                        <p className="text-xs text-slate-400">
                            © {new Date().getFullYear()} LegalTrack. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>

        </div>
    );
}

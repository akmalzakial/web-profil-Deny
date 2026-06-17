import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    Menu,
    X,
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Youtube,
    Twitter,
} from 'lucide-react';
import type { Contact } from '@/types';

// Custom Simple Tik Tok Icon since Lucide doesn't have a direct TikTok icon in all versions
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

type SharedProps = {
    settings: {
        site_name: string;
        site_description: string;
        footer_text: string;
    };
    socials: {
        facebook: string;
        instagram: string;
        tiktok: string;
        youtube: string;
        twitter: string;
    };
    contact: Contact;
    auth: {
        user: any;
    };
};

type PublicLayoutProps = {
    children: React.ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
    const { props } = usePage();
    const { settings, socials, contact, auth } =
        props as unknown as SharedProps;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Beranda', href: '/' },
        { label: 'Profil', href: '/profil' },
        { label: 'Program', href: '/program' },
        { label: 'Berita', href: '/berita' },
        { label: 'Galeri', href: '/galeri' },
        { label: 'Agenda', href: '/agenda' },
        { label: 'Dokumen', href: '/dokumen' },
        { label: 'Aspirasi', href: '/aspirasi' },
        { label: 'Kontak', href: '/kontak' },
    ];

    const currentPath = window.location.pathname;

    const isActive = (href: string) => {
        if (href === '/') {
            return currentPath === '/';
        }
        return currentPath.startsWith(href);
    };

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 selection:bg-primary selection:text-white">
            {/* Header / Navbar */}
            <header
                className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${isScrolled
                        ? 'border-b border-slate-100 bg-white/95 py-3 shadow-md backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95'
                        : 'border-b border-transparent bg-white/80 py-4 backdrop-blur-sm dark:bg-zinc-950/80'
                    }`}
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        {/* Logo & Site Name */}
                        <Link
                            href="/"
                            className="group flex items-center gap-2"
                        >
                            <img
                                src="/images/PKS_logo.png"
                                alt="Logo PKS"
                                className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                            />
                            <div className="flex flex-col">
                                <span className="text-md line-clamp-1 leading-tight font-bold text-slate-900 transition-colors group-hover:text-primary">
                                    {settings?.site_name ||
                                        'Profil Anggota DPRD'}
                                </span>
                                <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                                    Dapil Anggota DPRD
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation Links */}
                        <nav className="hidden items-center gap-1 lg:flex">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${isActive(link.href)
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {/* {auth?.user ? (
                                <Link
                                    href="/admin/dashboard"
                                    className="hover:bg-primary-hover ml-4 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white shadow-md shadow-primary/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="ml-4 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition-all hover:border-primary hover:text-primary"
                                >
                                    Masuk Admin
                                </Link>
                            )} */}
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none lg:hidden"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Drawer */}
                {isMenuOpen && (
                    <div className="absolute top-full right-0 left-0 animate-in border-b border-slate-100 bg-white px-6 py-4 shadow-xl duration-200 slide-in-from-top-5 lg:hidden dark:bg-zinc-950">
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`rounded-xl px-4 py-3 text-sm font-bold transition-all ${isActive(link.href)
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <hr className="my-2 border-slate-100" />
                            {/* {auth?.user ? (
                                <Link
                                    href="/admin/dashboard"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="hover:bg-primary-hover w-full rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-white shadow-md transition-all"
                                >
                                    Dashboard Admin
                                </Link>
                            ) 
                            : (
                                <Link
                                    href="/login"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700 transition-all hover:bg-slate-50"
                                >
                                    Masuk Admin
                                </Link>
                            )
                            } */}
                        </nav>
                    </div>
                )}
            </header>

            {/* Main Content Area */}
            <main className="flex-grow pt-[72px] pb-12">{children}</main>

            {/* Footer */}
            <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
                {/* Upper Footer */}
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                        {/* Column 1: Site Info & Socials */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <img
                                    src="/images/PKS_logo.png"
                                    alt="Logo PKS"
                                    className="h-9 w-auto object-contain"
                                />
                                <span className="font-sans text-lg font-bold text-white">
                                    {settings?.site_name ||
                                        'Profil Anggota DPRD'}
                                </span>
                            </div>
                            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                                {settings?.site_description ||
                                    'Website profil resmi sebagai wadah informasi program kerja, berita kegiatan, dokumentasi, aspirasi rakyat, dan sarana komunikasi langsung dengan masyarakat.'}
                            </p>
                            {/* Social Media Link Icons */}
                            <div className="flex items-center gap-3 pt-2">
                                {socials?.facebook && (
                                    <a
                                        href={socials.facebook}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        <Facebook className="h-4 w-4" />
                                    </a>
                                )}
                                {socials?.instagram && (
                                    <a
                                        href={socials.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        <Instagram className="h-4 w-4" />
                                    </a>
                                )}
                                {socials?.tiktok && (
                                    <a
                                        href={socials.tiktok}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        <TikTokIcon className="text-current" />
                                    </a>
                                )}
                                {socials?.youtube && (
                                    <a
                                        href={socials.youtube}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        <Youtube className="h-4 w-4" />
                                    </a>
                                )}
                                {socials?.twitter && (
                                    <a
                                        href={socials.twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        <Twitter className="h-4 w-4" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="space-y-4">
                            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
                                Tautan Cepat
                            </h4>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <Link
                                    href="/"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Beranda
                                </Link>
                                <Link
                                    href="/profil"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Profil Bio
                                </Link>
                                <Link
                                    href="/program"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Program Kerja
                                </Link>
                                <Link
                                    href="/berita"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Berita Kegiatan
                                </Link>
                                <Link
                                    href="/galeri"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Galeri Foto
                                </Link>
                                <Link
                                    href="/agenda"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Agenda Acara
                                </Link>
                                <Link
                                    href="/dokumen"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Dokumen PDF
                                </Link>
                                <Link
                                    href="/aspirasi"
                                    className="transition-all hover:text-primary hover:underline"
                                >
                                    Aspirasi Rakyat
                                </Link>
                            </div>
                        </div>

                        {/* Column 3: Address & Office Contact */}
                        <div className="space-y-4 text-sm">
                            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
                                Kontak & Alamat
                            </h4>
                            <div className="space-y-3">
                                {contact?.address && (
                                    <div className="flex items-start gap-2.5">
                                        <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                                        <span className="leading-relaxed text-slate-400">
                                            {contact.address}
                                        </span>
                                    </div>
                                )}
                                {contact?.phone && (
                                    <div className="flex items-center gap-2.5">
                                        <Phone className="h-4.5 w-4.5 shrink-0 text-primary" />
                                        <span className="text-slate-400">
                                            {contact.phone}
                                        </span>
                                    </div>
                                )}
                                {contact?.email && (
                                    <div className="flex items-center gap-2.5">
                                        <Mail className="h-4.5 w-4.5 shrink-0 text-primary" />
                                        <span className="text-slate-400">
                                            {contact.email}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lower Footer */}
                <div className="border-t border-slate-900 bg-slate-950 py-6 text-slate-500">
                    <div className="mx-auto max-w-7xl px-4 text-center text-xs sm:px-6 lg:px-8">
                        <p>
                            {settings?.footer_text ||
                                `© ${new Date().getFullYear()} Website Profil Anggota DPRD. All rights reserved.`}
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

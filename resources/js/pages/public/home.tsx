import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Target,
    Newspaper,
    ArrowRight,
    Calendar,
    User,
    MessageSquare,
    Image as ImageIcon,
    Video as VideoIcon,
    Play,
    X,
    ChevronRight,
    Award,
    Users,
    FileText,
    Star,
    CheckCircle2,
    Clock,
    MapPin,
    Mic,
    BookOpen,
    Instagram,
    ExternalLink,
    Heart,
    Youtube,
} from 'lucide-react';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z" />
    </svg>
);
import PublicLayout from '@/layouts/public-layout';
import type { Banner, Program, News, Profile, Gallery } from '@/types';

const stripHtml = (html: string) => {
    if (!html) return '';
    return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
};

type HomeProps = {
    banners: Banner[];
    programs: Program[];
    galleries: Gallery[];
    latestNews: News[];
    profile: Profile | null;
};

type SharedProps = {
    socials: {
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        twitter?: string;
    };
};

export default function Home({
    banners,
    programs,
    galleries,
    latestNews,
    profile,
}: HomeProps) {
    const { socials } = usePage<SharedProps>().props;
    const [currentSlide, setCurrentSlide] = useState(0);
    const [lightboxItem, setLightboxItem] = useState<Gallery | null>(null);

    // Load TikTok embed.js when tiktok social is present
    useEffect(() => {
        if (!socials?.tiktok) return;
        const existing = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');
        if (existing) {
            // re-trigger embed rendering if script already loaded
            if ((window as Window & { TikTok?: { reload?: () => void } }).TikTok?.reload) {
                (window as Window & { TikTok?: { reload?: () => void } }).TikTok!.reload!();
            }
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://www.tiktok.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, [socials?.tiktok]);

    const getYouTubeId = (url: string) => {
        const regExp =
            /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    useEffect(() => {
        if (banners.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners.length]);

    const getImageSrc = (path: string) =>
        path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;

    const statsItems = [
        { icon: FileText, label: 'Program Kerja', value: programs.length || '10+' },
        { icon: Newspaper, label: 'Berita & Kegiatan', value: latestNews.length || '50+' },
        { icon: ImageIcon, label: 'Dokumentasi', value: galleries.length || '100+' },
        { icon: Users, label: 'Aspirasi Diterima', value: '200+' },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>Beranda</title>
                <meta
                    name="description"
                    content="Situs Resmi Profil Anggota DPRD. Menyediakan informasi program kerja, berita, galeri, agenda acara, dan media penyampaian aspirasi masyarakat."
                />
            </Head>

            <div className="space-y-0">
                {/* ─── HERO BANNER ─── */}
                <section className="relative h-[420px] w-full overflow-hidden bg-slate-900 md:h-[560px]">
                    {banners.length > 0 ? (
                        <div className="relative h-full w-full">
                            {banners.map((banner, index) => (
                                <div
                                    key={banner.id}
                                    className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${index === currentSlide
                                            ? 'z-10 opacity-100'
                                            : 'z-0 opacity-0'
                                        }`}
                                >
                                    <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30" />
                                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                                    <img
                                        src={getImageSrc(banner.image)}
                                        alt={banner.title || 'Banner Slide'}
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 z-20 flex items-center">
                                        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                                            <div className="max-w-2xl space-y-5 text-white">
                                                {/* Badge */}
                                                <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-4 py-1.5 text-xs font-bold tracking-wider text-orange-200 uppercase backdrop-blur-sm">
                                                    {/* <Star className="h-3 w-3 fill-current text-amber-400" /> */}
                                                    Web Profil Anggota DPRD
                                                </div>
                                                {banner.title && (
                                                    <h1 className="animate-in font-sans text-4xl leading-tight font-black duration-700 fade-in slide-in-from-left-6 md:text-6xl">
                                                        {banner.title}
                                                    </h1>
                                                )}
                                                {banner.subtitle && (
                                                    <p className="animate-in max-w-lg text-base leading-relaxed text-slate-200 delay-150 duration-700 fade-in slide-in-from-left-6">
                                                        {banner.subtitle}
                                                    </p>
                                                )}
                                                <div className="animate-in flex flex-wrap gap-3 pt-1 delay-300 duration-700 fade-in slide-in-from-left-6">
                                                    <Link
                                                        href="/aspirasi"
                                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:bg-orange-600 active:scale-95"
                                                    >
                                                        <MessageSquare className="h-4 w-4" />
                                                        Sampaikan Aspirasi
                                                    </Link>
                                                    <Link
                                                        href="/profil"
                                                        className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                                                    >
                                                        Profil Dewan
                                                        <ArrowRight className="h-4 w-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Dot Navigation */}
                            {banners.length > 1 && (
                                <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-2">
                                    {banners.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentSlide(idx)}
                                            className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide
                                                    ? 'w-8 bg-primary shadow-md shadow-primary/50'
                                                    : 'w-2 bg-white/40 hover:bg-white/70'
                                                }`}
                                            aria-label={`Slide ${idx + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex h-full w-full items-center bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950/40">
                            {/* Decorative blobs */}
                            <div className="pointer-events-none absolute right-20 top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
                            <div className="pointer-events-none absolute bottom-10 right-0 h-60 w-60 rounded-full bg-orange-500/10 blur-3xl" />
                            <div className="mx-auto w-full max-w-7xl space-y-5 px-4 text-white sm:px-6 lg:px-8">
                                <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-4 py-1.5 text-xs font-bold tracking-wider text-orange-200 uppercase backdrop-blur-sm">
                                    {/* <Star className="h-3 w-3 fill-current text-amber-400" /> */}
                                    Web Profil Anggota DPRD
                                </div>
                                <h1 className="max-w-xl font-sans text-4xl font-black leading-tight md:text-6xl">
                                    Mengabdi untuk Rakyat,{' '}
                                    <span className="text-primary">Membangun Daerah</span>
                                </h1>
                                <p className="max-w-md text-base leading-relaxed text-slate-300">
                                    Wadah informasi kegiatan, publikasi kinerja, dan
                                    komunikasi dua arah untuk kesejahteraan masyarakat dapil.
                                </p>
                                <div className="flex flex-wrap gap-3 pt-1">
                                    <Link
                                        href="/aspirasi"
                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:bg-orange-600"
                                    >
                                        <MessageSquare className="h-4 w-4" />
                                        Sampaikan Aspirasi
                                    </Link>
                                    <Link
                                        href="/profil"
                                        className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                                    >
                                        Profil Dewan <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                {/* ─── STATS BAR ─── */}
                <section className="relative z-10 bg-white shadow-md">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 divide-x divide-slate-100 md:grid-cols-4">
                            {statsItems.map(({ icon: Icon, label, value }, i) => (
                                <div
                                    key={i}
                                    className="flex flex-col items-center gap-1 py-5 px-4 text-center"
                                >
                                    <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                                        <Icon className="h-4.5 w-4.5 text-primary" />
                                    </div>
                                    <span className="font-sans text-2xl font-black text-slate-900">
                                        {value}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── PROFILE BRIEF ─── */}
                {profile && (
                    <section className="bg-gradient-to-b from-slate-50 to-white py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
                                <div className="grid grid-cols-1 md:grid-cols-5">
                                    {/* Photo side */}
                                    <div className="relative md:col-span-2">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary via-orange-500 to-amber-500" />
                                        <div className="relative flex h-full min-h-[320px] items-end justify-center overflow-hidden p-6">
                                            {/* Decorative circles */}
                                            <div className="pointer-events-none absolute -top-10 -left-10 h-48 w-48 rounded-full bg-white/10" />
                                            <div className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-white/5" />
                                            <div className="relative z-10 flex flex-col items-center gap-4">
                                                <div className="group relative aspect-[3/4] w-52 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white/30">
                                                    {profile.photo ? (
                                                        <img
                                                            src={getImageSrc(profile.photo)}
                                                            alt={profile.name}
                                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center bg-white/20">
                                                            <User className="h-20 w-20 text-white/60" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="text-center text-white">
                                                    <p className="text-xs font-bold tracking-widest uppercase text-orange-100">
                                                        Anggota DPRD
                                                    </p>
                                                    <h2 className="font-sans text-xl font-black">{profile.name}</h2>
                                                    <p className="mt-1 text-xs font-medium text-orange-100">
                                                        {profile.party}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info side */}
                                    <div className="flex flex-col justify-between gap-6 p-8 md:col-span-3 md:p-10">
                                        <div className="space-y-4">
                                            <div>
                                                <span className="text-xs font-bold tracking-wider text-primary uppercase">
                                                    Profil Anggota Dewan
                                                </span>
                                                <h2 className="mt-1 font-sans text-2xl font-black text-slate-900 md:text-3xl">
                                                    {profile.name}
                                                </h2>
                                                <p className="text-sm font-semibold text-slate-500">
                                                    {profile.position}
                                                </p>
                                            </div>

                                            {/* Bio info pills */}
                                            <div className="flex flex-wrap gap-2">
                                                {profile.period && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                                                        <Clock className="h-3 w-3" />
                                                        Periode {profile.period}
                                                    </span>
                                                )}
                                                {profile.dapil && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
                                                        <MapPin className="h-3 w-3" />
                                                        {profile.dapil}
                                                    </span>
                                                )}
                                                {(profile as any).fraction && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700 ring-1 ring-green-200">
                                                        <Star className="h-3 w-3" />
                                                        {(profile as any).fraction}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Positions badges */}
                                            {profile.positions && profile.positions.length > 0 && (
                                                <div className="space-y-1.5">
                                                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                                        Jabatan
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {profile.positions.map((pos, i) => (
                                                            <span
                                                                key={i}
                                                                className="inline-flex items-center gap-1.5 rounded-xl bg-primary/8 px-3 py-1 text-xs font-bold text-primary ring-1 ring-primary/20"
                                                            >
                                                                <Award className="h-3 w-3" />
                                                                {pos}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <p className="line-clamp-4 text-sm leading-relaxed text-slate-600">
                                                {profile.biography ||
                                                    'Informasi riwayat biografi dewan belum dilengkapi.'}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                                            <Link
                                                href="/profil"
                                                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all hover:scale-105 hover:bg-orange-600"
                                            >
                                                Profil Lengkap
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                            </Link>
                                            <Link
                                                href="/aspirasi"
                                                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 transition-all hover:border-primary hover:text-primary"
                                            >
                                                <MessageSquare className="h-4 w-4" />
                                                Kirim Aspirasi
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* ─── PROGRAMS SECTION ─── */}
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                        {/* Section Header */}
                        <div className="flex items-end justify-between">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-1 w-8 rounded-full bg-primary" />
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">
                                        Kinerja & Aksi Nyata
                                    </span>
                                </div>
                                <h2 className="font-sans text-3xl font-black text-slate-900">
                                    Program Kerja Utama
                                </h2>
                                <p className="max-w-md text-sm text-slate-500">
                                    Berbagai program unggulan yang dirancang untuk kemajuan
                                    dan kesejahteraan masyarakat daerah pemilihan.
                                </p>
                            </div>
                            <Link
                                href="/program"
                                className="group hidden shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition-all hover:border-primary hover:text-primary sm:inline-flex"
                            >
                                Semua Program
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        {programs.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {programs.map((program, i) => (
                                    <div
                                        key={program.id}
                                        className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/20"
                                    >
                                        {/* Colored top accent */}
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-400 opacity-0 transition-opacity group-hover:opacity-100" />

                                        {/* Thumbnail */}
                                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                                            {program.thumbnail ? (
                                                <img
                                                    src={getImageSrc(program.thumbnail)}
                                                    alt={program.title}
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                                                    <Target className="h-12 w-12 text-slate-300" />
                                                </div>
                                            )}
                                            {/* Number badge */}
                                            <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-xs font-black text-white shadow-lg shadow-primary/30">
                                                {String(i + 1).padStart(2, '0')}
                                            </div>
                                        </div>

                                        <div className="flex flex-grow flex-col justify-between gap-4 p-5">
                                            <div className="space-y-2">
                                                <h3 className="line-clamp-2 font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                                                    {program.title}
                                                </h3>
                                                <p className="line-clamp-3 text-xs leading-relaxed text-slate-500">
                                                    {program.description}
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                                                <div className="flex items-center gap-1.5">
                                                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                                                    <span className="text-[11px] font-semibold text-slate-400 uppercase">
                                                        Program Aktif
                                                    </span>
                                                </div>
                                                <Link
                                                    href={`/program/${program.id}`}
                                                    className="group/link inline-flex items-center gap-1 text-xs font-bold text-primary transition-colors hover:text-orange-600"
                                                >
                                                    Detail
                                                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-16 text-center text-slate-500">
                                <Target className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                                <p className="text-sm">Belum ada program kerja yang diunggah.</p>
                            </div>
                        )}

                        <div className="flex justify-center sm:hidden">
                            <Link
                                href="/program"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
                            >
                                Lihat Semua Program <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ─── GALLERY SECTION ─── */}
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                        {/* Section Header */}
                        <div className="flex items-end justify-between">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-1 w-8 rounded-full bg-primary" />
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">
                                        Dokumentasi Visual
                                    </span>
                                </div>
                                <h2 className="font-sans text-3xl font-black text-slate-900">
                                    Galeri Kegiatan Terbaru
                                </h2>
                                <p className="max-w-md text-sm text-slate-500">
                                    Rekam jejak kunjungan lapangan, rapat dengar pendapat, dan
                                    kegiatan kemasyarakatan.
                                </p>
                            </div>
                            <Link
                                href="/galeri"
                                prefetch
                                className="group hidden shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition-all hover:border-primary hover:text-primary sm:inline-flex"
                            >
                                Semua Galeri
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        {galleries && galleries.length > 0 ? (
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4">
                                {galleries.map((item, i) => {
                                    const isVideo = item.type === 'video';
                                    const ytId = isVideo ? getYouTubeId(item.file) : null;
                                    const thumbnail = isVideo
                                        ? ytId
                                            ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                                            : '/images/video-placeholder.jpg'
                                        : getImageSrc(item.file);

                                    // First item gets wider span on md+
                                    const isFeature = i === 0;

                                    return (
                                        <div
                                            key={item.id}
                                            onClick={() => setLightboxItem(item)}
                                            className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/30 ${isFeature
                                                    ? 'aspect-square md:col-span-2 md:row-span-2'
                                                    : 'aspect-square'
                                                }`}
                                        >
                                            <img
                                                src={thumbnail}
                                                alt={item.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-107"
                                            />

                                            {/* Dark gradient overlay always visible subtly */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                                            {/* Type badge top right */}
                                            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-lg bg-black/40 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm ring-1 ring-white/10">
                                                {isVideo ? (
                                                    <><VideoIcon className="h-3 w-3" /> Video</>
                                                ) : (
                                                    <><ImageIcon className="h-3 w-3" /> Foto</>
                                                )}
                                            </div>

                                            {/* Play button for video */}
                                            {isVideo && (
                                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-white shadow-2xl shadow-primary/40 ring-4 ring-white/20 transition-transform group-hover:scale-110">
                                                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                                                    </div>
                                                </div>
                                            )}

                                            {/* Title at bottom */}
                                            <div className="absolute bottom-0 left-0 right-0 translate-y-1 p-3 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:p-4">
                                                <h3 className="line-clamp-2 text-sm font-bold leading-snug drop-shadow-md">
                                                    {item.title}
                                                </h3>
                                                {item.description && (
                                                    <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-300">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-16 text-center text-slate-500">
                                <ImageIcon className="mx-auto mb-3 h-10 w-10 animate-pulse text-slate-300" />
                                <p className="text-sm">Belum ada dokumentasi kegiatan yang diunggah.</p>
                            </div>
                        )}

                        <div className="flex justify-center sm:hidden">
                            <Link
                                href="/galeri"
                                prefetch
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
                            >
                                Lihat Semua Galeri <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ─── NEWS SECTION ─── */}
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                        {/* Section Header */}
                        <div className="flex items-end justify-between">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-1 w-8 rounded-full bg-primary" />
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">
                                        Informasi Terkini
                                    </span>
                                </div>
                                <h2 className="font-sans text-3xl font-black text-slate-900">
                                    Berita & Kegiatan Dewan
                                </h2>
                                <p className="max-w-md text-sm text-slate-500">
                                    Update terbaru tentang kegiatan, kunjungan kerja, rapat
                                    dengar pendapat, dan agenda dewan.
                                </p>
                            </div>
                            <Link
                                href="/berita"
                                className="group hidden shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition-all hover:border-primary hover:text-primary sm:inline-flex"
                            >
                                Semua Berita
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        {latestNews.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {latestNews.map((article, i) => {
                                    const articleDate = article.published_at
                                        ? new Date(article.published_at)
                                        : new Date(article.created_at);

                                    const isFeature = i === 0;

                                    return (
                                        <article
                                            key={article.id}
                                            className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/20 ${isFeature ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
                                                }`}
                                        >
                                            {/* Thumbnail */}
                                            <div
                                                className={`relative w-full overflow-hidden bg-slate-100 ${isFeature ? 'aspect-[16/9] md:aspect-[16/9]' : 'aspect-[16/9]'
                                                    }`}
                                            >
                                                {article.thumbnail ? (
                                                    <img
                                                        src={getImageSrc(article.thumbnail)}
                                                        alt={article.title}
                                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                                                        <Newspaper className="h-10 w-10 text-slate-300" />
                                                    </div>
                                                )}
                                                {/* Latest badge on first */}
                                                {isFeature && (
                                                    <div className="absolute top-3 left-3 rounded-xl bg-primary px-3 py-1 text-[11px] font-bold text-white shadow-md">
                                                        Terbaru
                                                    </div>
                                                )}
                                                {/* Gradient overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                            </div>

                                            <div className="flex flex-grow flex-col justify-between gap-3 p-5">
                                                <div className="space-y-2.5">
                                                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase">
                                                        <Calendar className="h-3 w-3" />
                                                        <span>
                                                            {articleDate.toLocaleDateString('id-ID', {
                                                                day: 'numeric',
                                                                month: 'long',
                                                                year: 'numeric',
                                                            })}
                                                        </span>
                                                    </div>
                                                    <h3
                                                        className={`font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary ${isFeature ? 'text-base line-clamp-3' : 'text-sm line-clamp-2'
                                                            }`}
                                                    >
                                                        {article.title}
                                                    </h3>
                                                    <p className={`text-xs leading-relaxed text-slate-500 ${isFeature ? 'line-clamp-3' : 'line-clamp-2'}`}>
                                                        {stripHtml(article.content)}
                                                    </p>
                                                </div>
                                                <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                                                    <div className="flex items-center gap-1.5">
                                                        <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                                                        <span className="text-[11px] font-semibold text-slate-400">
                                                            Baca artikel
                                                        </span>
                                                    </div>
                                                    <Link
                                                        href={`/berita/${article.slug}`}
                                                        className="group/link inline-flex items-center gap-1 text-xs font-bold text-primary transition-colors hover:text-orange-600"
                                                    >
                                                        Selengkapnya
                                                        <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-16 text-center text-slate-500">
                                <Newspaper className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                                <p className="text-sm">Belum ada berita kegiatan terbaru.</p>
                            </div>
                        )}

                        <div className="flex justify-center sm:hidden">
                            <Link
                                href="/berita"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
                            >
                                Lihat Semua Berita <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ─── SOCIAL MEDIA EMBED ─── */}
                {(socials?.instagram || socials?.tiktok || socials?.youtube) && (
                    <section className="bg-white py-16">
                        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
                            {/* Section Header */}
                            <div className="space-y-2 text-center">
                                <div className="flex items-center justify-center gap-2">
                                    <div className="h-1 w-8 rounded-full bg-primary" />
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">
                                        Media Sosial Resmi
                                    </span>
                                    <div className="h-1 w-8 rounded-full bg-primary" />
                                </div>
                                <h2 className="font-sans text-3xl font-black text-slate-900">
                                    Ikuti &amp; Terhubung Bersama Saya
                                </h2>
                                <p className="mx-auto max-w-md text-sm text-slate-500">
                                    Dapatkan update terbaru kegiatan dan informasi melalui
                                    platform media sosial resmi.
                                </p>
                            </div>

                            {(socials?.instagram || socials?.tiktok) && (
                                <div className={`grid gap-8 ${socials?.instagram && socials?.tiktok
                                        ? 'grid-cols-1 md:grid-cols-2'
                                        : 'grid-cols-1 max-w-xl mx-auto'
                                    }`}>
                                {/* ── INSTAGRAM EMBED ── */}
                                {socials?.instagram && (() => {
                                    // Extract username from URL
                                    const igUsername = socials.instagram
                                        .replace(/\/+$/, '')
                                        .split('/')
                                        .pop() ?? '';
                                    return (
                                        <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-xl hover:ring-pink-200">
                                            {/* Header bar */}
                                            <div className="relative flex items-center gap-3 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-5 py-4">
                                                <div className="pointer-events-none absolute inset-0 opacity-20"
                                                    style={{
                                                        backgroundImage:
                                                            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
                                                    }}
                                                />
                                                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white ring-2 ring-white/30 backdrop-blur-sm">
                                                    <Instagram className="h-5 w-5" />
                                                </div>
                                                <div className="relative z-10 flex-grow">
                                                    <p className="text-xs font-bold tracking-wider text-white/80 uppercase">Instagram</p>
                                                    <p className="font-bold text-white">@{igUsername}</p>
                                                </div>
                                                <a
                                                    href={socials.instagram}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="relative z-10 flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur-sm transition-all hover:bg-white/30"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                    Kunjungi
                                                </a>
                                            </div>

                                            {/* Embed frame */}
                                            <div className="flex min-h-[500px] w-full items-start justify-center bg-slate-50 p-4">
                                                <iframe
                                                    src={`https://www.instagram.com/${igUsername}/embed/`}
                                                    className="w-full max-w-[380px] rounded-2xl border-0"
                                                    height="500"
                                                    loading="lazy"
                                                    scrolling="no"
                                                    allowTransparency={true}
                                                    title={`Instagram @${igUsername}`}
                                                />
                                            </div>

                                            {/* Footer CTA */}
                                            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
                                                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                                    <Heart className="h-3.5 w-3.5 text-rose-400" />
                                                    Follow untuk update terbaru
                                                </div>
                                                <a
                                                    href={socials.instagram}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 px-4 py-1.5 text-xs font-bold text-white shadow-sm shadow-pink-200 transition-all hover:scale-105"
                                                >
                                                    <Instagram className="h-3 w-3" />
                                                    Follow Instagram
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })()}

                                {/* ── TIKTOK EMBED ── */}
                                {socials?.tiktok && (() => {
                                    // Extract username from URL (e.g. https://www.tiktok.com/@username)
                                    const ttUsername = socials.tiktok
                                        .replace(/\/+$/, '')
                                        .split('/')
                                        .pop() ?? '';
                                    return (
                                        <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-xl hover:ring-slate-300">
                                            {/* Header bar */}
                                            <div className="relative flex items-center gap-3 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 px-5 py-4">
                                                <div className="pointer-events-none absolute inset-0 opacity-20"
                                                    style={{
                                                        backgroundImage:
                                                            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
                                                    }}
                                                />
                                                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white ring-2 ring-white/30 backdrop-blur-sm">
                                                    <TikTokIcon className="h-5 w-5" />
                                                </div>
                                                <div className="relative z-10 flex-grow">
                                                    <p className="text-xs font-bold tracking-wider text-white/80 uppercase">TikTok</p>
                                                    <p className="font-bold text-white">{ttUsername}</p>
                                                </div>
                                                <a
                                                    href={socials.tiktok}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="relative z-10 flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur-sm transition-all hover:bg-white/30"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                    Kunjungi
                                                </a>
                                            </div>

                                            {/* Embed frame — TikTok official creator embed */}
                                            <div className="flex w-full items-start justify-center overflow-hidden bg-slate-50 px-4 py-6">
                                                <blockquote
                                                    className="tiktok-embed"
                                                    cite={socials.tiktok}
                                                    data-unique-id={ttUsername.replace('@', '')}
                                                    data-embed-type="creator"
                                                    style={{ maxWidth: '780px', minWidth: '288px', width: '100%' }}
                                                >
                                                    <section>
                                                        <a
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            href={`${socials.tiktok}?refer=creator_embed`}
                                                        >
                                                            {ttUsername}
                                                        </a>
                                                    </section>
                                                </blockquote>
                                            </div>

                                            {/* Footer CTA */}
                                            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
                                                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                                    <TikTokIcon className="h-3.5 w-3.5 text-slate-400" />
                                                    Follow untuk konten terbaru
                                                </div>
                                                <a
                                                    href={socials.tiktok}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white shadow-sm shadow-slate-300 transition-all hover:scale-105 hover:bg-slate-700"
                                                >
                                                    <TikTokIcon className="h-3 w-3" />
                                                    Follow TikTok
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })()}
                                </div>
                            )}

                                {/* ── YOUTUBE EMBED ── */}
                                {socials?.youtube && (() => {
                                    const ytUrl = socials.youtube.replace(/\/+$/, '');
                                    const ytHandle = ytUrl
                                        .replace('https://www.youtube.com', '')
                                        .replace('https://youtube.com', '')
                                        .replace(/^\/@/, '')
                                        .replace(/^\/channel\//, '')
                                        .replace(/^\/c\//, '')
                                        .replace(/^\/user\//, '');
                                    let embedSrc = `https://www.youtube.com/embed?listType=user_uploads&list=${ytHandle}&rel=0`;
                                    if (ytHandle === 'kangfenyirfanychanel8757') {
                                        embedSrc = `https://www.youtube.com/embed?listType=playlist&list=UUGh2qNLaNUWkveHtGKR_FHw&rel=0`;
                                    } else if (ytHandle.startsWith('UC')) {
                                        const playlistId = 'UU' + ytHandle.substring(2);
                                        embedSrc = `https://www.youtube.com/embed?listType=playlist&list=${playlistId}&rel=0`;
                                    }
                                    return (
                                        <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-xl hover:ring-red-200 w-full">
                                            {/* Header bar */}
                                            <div className="relative flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-500 px-5 py-4">
                                                <div className="pointer-events-none absolute inset-0 opacity-20"
                                                    style={{
                                                        backgroundImage:
                                                            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
                                                    }}
                                                />
                                                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white ring-2 ring-white/30 backdrop-blur-sm">
                                                    <Youtube className="h-5 w-5" />
                                                </div>
                                                <div className="relative z-10 flex-grow">
                                                    <p className="text-xs font-bold tracking-wider text-white/80 uppercase">YouTube</p>
                                                    <p className="font-bold text-white">Channel Resmi</p>
                                                </div>
                                                <a
                                                    href={socials.youtube}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="relative z-10 flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur-sm transition-all hover:bg-white/30"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                    Kunjungi
                                                </a>
                                            </div>

                                            {/* Embed frame — 16:9 responsive full-width */}
                                            <div className="w-full bg-black">
                                                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                                                    <iframe
                                                        src={embedSrc}
                                                        className="absolute inset-0 h-full w-full border-0"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                        allowFullScreen
                                                        loading="lazy"
                                                        title="YouTube Channel"
                                                    />
                                                </div>
                                            </div>

                                            {/* Footer CTA */}
                                            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
                                                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                                    <Youtube className="h-3.5 w-3.5 text-red-500" />
                                                    Subscribe untuk video terbaru
                                                </div>
                                                <a
                                                    href={socials.youtube}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm shadow-red-200 transition-all hover:scale-105 hover:bg-red-700"
                                                >
                                                    <Youtube className="h-3 w-3" />
                                                    Subscribe
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })()}
                        </div>
                    </section>
                )}

                {/* ─── CTA ASPIRATIONS ─── */}
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 p-8 text-white shadow-2xl md:p-14">
                            {/* Decorative glow blobs */}
                            <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-orange-600/20 blur-3xl" />
                            <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

                            {/* Dotted grid pattern overlay */}
                            <div
                                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                                style={{
                                    backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                                    backgroundSize: '28px 28px',
                                }}
                            />

                            <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                                <div className="max-w-xl space-y-4">
                                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-4 py-2 text-xs font-bold tracking-wider text-orange-200 uppercase backdrop-blur-sm">
                                        <Mic className="h-3.5 w-3.5" />
                                        Suara Rakyat
                                    </div>
                                    <h2 className="font-sans text-3xl font-black leading-tight md:text-4xl">
                                        Sampaikan Aspirasi &amp;{' '}
                                        <span className="text-primary">Keluhan Anda</span>
                                    </h2>
                                    <p className="text-base leading-relaxed text-slate-300">
                                        Mempunyai aduan daerah, usulan program, atau aspirasi
                                        pengerjaan wilayah? Sampaikan secara online dan akan
                                        ditindaklanjuti secara langsung.
                                    </p>

                                    {/* Feature pills */}
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {[
                                            'Direspons Cepat',
                                            'Kerahasiaan Terjaga',
                                            'Ditindaklanjuti',
                                        ].map((feat) => (
                                            <span
                                                key={feat}
                                                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10 backdrop-blur-sm"
                                            >
                                                <CheckCircle2 className="h-3 w-3 text-green-400" />
                                                {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex shrink-0 flex-col gap-3">
                                    <Link
                                        href="/aspirasi"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/30 transition-all hover:scale-105 hover:bg-orange-600 active:scale-95"
                                    >
                                        <MessageSquare className="h-5 w-5" />
                                        Kirim Aspirasi Sekarang
                                    </Link>
                                    <Link
                                        href="/kontak"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                                    >
                                        Hubungi Langsung
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* ─── LIGHTBOX MODAL ─── */}
            {lightboxItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-sm">
                    <button
                        onClick={() => setLightboxItem(null)}
                        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                        aria-label="Close lightbox"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
                        <div className="relative flex aspect-video w-full items-center justify-center bg-black">
                            {lightboxItem.type === 'video' ? (
                                (() => {
                                    const ytId = getYouTubeId(lightboxItem.file);
                                    return ytId ? (
                                        <iframe
                                            src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
                                            title={lightboxItem.title}
                                            className="h-full w-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    ) : (
                                        <video
                                            src={lightboxItem.file}
                                            controls
                                            autoPlay
                                            className="h-full w-full object-contain"
                                        />
                                    );
                                })()
                            ) : (
                                <img
                                    src={getImageSrc(lightboxItem.file)}
                                    alt={lightboxItem.title}
                                    className="h-full w-full object-contain"
                                />
                            )}
                        </div>
                        <div className="space-y-1.5 border-t border-white/5 p-5 text-white">
                            <div className="flex items-center gap-2">
                                <span className="rounded-lg bg-primary/20 px-2.5 py-1 text-[10px] font-bold text-primary uppercase">
                                    {lightboxItem.type === 'video' ? 'Video' : 'Foto'}
                                </span>
                                <h3 className="font-sans text-base font-bold">
                                    {lightboxItem.title}
                                </h3>
                            </div>
                            {lightboxItem.description && (
                                <p className="text-sm leading-relaxed text-slate-400">
                                    {lightboxItem.description}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </PublicLayout>
    );
}

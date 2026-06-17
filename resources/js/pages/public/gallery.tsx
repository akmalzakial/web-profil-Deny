import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Image as ImageIcon,
    Video as VideoIcon,
    Play,
    X,
    Eye,
} from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { Gallery, PaginatedData } from '@/types';

type GalleryProps = {
    galleries: PaginatedData<Gallery>;
    filters: {
        type?: string;
    };
};

export default function GalleryPage({ galleries, filters }: GalleryProps) {
    const [lightboxItem, setLightboxItem] = useState<Gallery | null>(null);

    const handleFilterType = (type: string | null) => {
        router.get(
            '/galeri',
            { type: type || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const activeType = filters.type || null;

    const tabs = [
        { label: 'Semua Media', value: null },
        { label: 'Foto Kegiatan', value: 'image' },
        { label: 'Video Kegiatan', value: 'video' },
    ];

    // Helper to get YouTube video ID if possible
    const getYouTubeId = (url: string) => {
        const regExp =
            /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    return (
        <PublicLayout>
            <Head>
                <title>Galeri Dokumentasi</title>
                <meta
                    name="description"
                    content="Dokumentasi foto dan video kunjungan kerja, rapat dengar pendapat, dan kegiatan kemasyarakatan dewan."
                />
            </Head>

            <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Dokumentasi Visual
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900 md:text-4xl">
                        Galeri Kegiatan Dewan
                    </h1>
                    <p className="text-sm leading-relaxed text-slate-500">
                        Galeri visual dokumentasi foto kunjungan lapangan,
                        penyerahan bantuan, dan video rekaman sidang dewan.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-center border-b border-slate-100 pb-1">
                    <div className="flex gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.label}
                                onClick={() => handleFilterType(tab.value)}
                                className={`-mb-[9px] border-b-2 px-5 py-2 text-sm font-semibold transition-all ${activeType === tab.value
                                        ? 'border-primary font-bold text-primary'
                                        : 'border-transparent text-slate-500 hover:text-slate-950'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Media Grid */}
                {galleries.data.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {galleries.data.map((item) => {
                            const isVideo = item.type === 'video';
                            const ytId = isVideo
                                ? getYouTubeId(item.file)
                                : null;
                            const thumbnail = isVideo
                                ? ytId
                                    ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                                    : '/images/video-placeholder.jpg'
                                : item.file.startsWith('http') ||
                                    item.file.startsWith('/')
                                    ? item.file
                                    : `/storage/${item.file}`;

                            return (
                                <div
                                    key={item.id}
                                    onClick={() => setLightboxItem(item)}
                                    className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                                >
                                    {/* Image */}
                                    <img
                                        src={thumbnail}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 flex flex-col justify-between bg-slate-950/40 p-4 text-white opacity-0 transition-opacity group-hover:opacity-100">
                                        <div className="self-end rounded-lg bg-white/20 p-1.5 backdrop-blur-sm">
                                            {isVideo ? (
                                                <VideoIcon className="h-4.5 w-4.5" />
                                            ) : (
                                                <ImageIcon className="h-4.5 w-4.5" />
                                            )}
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="line-clamp-2 text-sm leading-snug font-bold">
                                                {item.title}
                                            </h3>
                                            {item.description && (
                                                <p className="line-clamp-1 text-[10px] text-slate-200">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Play button overlay for video */}
                                    {isVideo && (
                                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                                                <Play className="ml-0.5 h-5 w-5 fill-current" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center text-slate-500">
                        <ImageIcon className="mx-auto mb-4 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                        <p className="text-sm">
                            Tidak ditemukan media dokumentasi.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {galleries.last_page > 1 && (
                    <div className="flex justify-center gap-1.5 pt-4">
                        {galleries.links.map((link, idx) => {
                            if (!link.url) return null;
                            return (
                                <Link
                                    key={idx}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${link.active
                                            ? 'border-primary bg-primary text-white shadow-md shadow-primary/10'
                                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                        }`}
                                />
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Lightbox Modal */}
            {lightboxItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm">
                    <button
                        onClick={() => setLightboxItem(null)}
                        className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                        aria-label="Close lightbox"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
                        {/* Media display */}
                        <div className="relative flex aspect-video w-full items-center justify-center bg-black">
                            {lightboxItem.type === 'video' ? (
                                (() => {
                                    const ytId = getYouTubeId(
                                        lightboxItem.file,
                                    );
                                    if (ytId) {
                                        return (
                                            <iframe
                                                src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
                                                title={lightboxItem.title}
                                                className="h-full w-full"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        );
                                    } else {
                                        return (
                                            <video
                                                src={lightboxItem.file}
                                                controls
                                                autoPlay
                                                className="h-full w-full object-contain"
                                            />
                                        );
                                    }
                                })()
                            ) : (
                                <img
                                    src={
                                        lightboxItem.file.startsWith('http') ||
                                            lightboxItem.file.startsWith('/')
                                            ? lightboxItem.file
                                            : `/storage/${lightboxItem.file}`
                                    }
                                    alt={lightboxItem.title}
                                    className="h-full w-full object-contain"
                                />
                            )}
                        </div>
                        {/* Info details */}
                        <div className="space-y-2 border-t border-white/5 bg-slate-900 p-6 text-white">
                            <h3 className="font-sans text-lg font-bold">
                                {lightboxItem.title}
                            </h3>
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

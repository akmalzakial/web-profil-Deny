import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Newspaper, Calendar, Search } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import { Input } from '@/components/ui/input';
import type { News, PaginatedData } from '@/types';

const stripHtml = (html: string) => {
    if (!html) return '';
    return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
};

type NewsIndexProps = {
    news: PaginatedData<News>;
    filters: {
        search?: string;
    };
};

export default function NewsIndex({ news, filters }: NewsIndexProps) {
    const [searchVal, setSearchVal] = useState(filters.search || '');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/berita',
            { search: searchVal },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    return (
        <PublicLayout>
            <Head>
                <title>Berita & Kegiatan</title>
                <meta
                    name="description"
                    content="Kabar terbaru, siaran pers, liputan kegiatan dewan, dan kunjungan kerja di lapangan untuk masyarakat."
                />
            </Head>

            <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-xl space-y-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                            Informasi Terkini
                        </span>
                        <h1 className="font-sans text-3xl font-black text-slate-900">
                            Kabar & Kegiatan Dewan
                        </h1>
                        <p className="text-sm text-slate-500">
                            Ikuti rilis berita resmi, liputan kunjungan kerja
                            lapangan, dan perkembangan terkini dari aktivitas
                            legislatif.
                        </p>
                    </div>

                    {/* Search Form */}
                    <form
                        onSubmit={handleSearchSubmit}
                        className="relative w-full shrink-0 md:w-80"
                    >
                        <Input
                            type="text"
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Cari berita..."
                            className="rounded-xl bg-white pr-10"
                        />
                        <button
                            type="submit"
                            className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-primary"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    </form>
                </div>

                {/* News Grid */}
                {news.data.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        {news.data.map((item) => {
                            const date = item.published_at
                                ? new Date(item.published_at)
                                : new Date(item.created_at);
                            return (
                                <article
                                    key={item.id}
                                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-slate-50 bg-slate-100">
                                        {item.thumbnail ? (
                                            <img
                                                src={
                                                    item.thumbnail.startsWith(
                                                        'http',
                                                    ) ||
                                                        item.thumbnail.startsWith(
                                                            '/',
                                                        )
                                                        ? item.thumbnail
                                                        : `/storage/${item.thumbnail}`
                                                }
                                                alt={item.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center">
                                                <Newspaper className="h-10 w-10 text-slate-300" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-grow flex-col justify-between space-y-4 p-6">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                                <Calendar className="h-3.5 w-3.5" />
                                                <span>
                                                    {date.toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </span>
                                            </div>
                                            <h3 className="line-clamp-2 leading-snug font-bold text-slate-900 transition-colors group-hover:text-primary">
                                                <Link
                                                    href={`/berita/${item.slug}`}
                                                >
                                                    {item.title}
                                                </Link>
                                            </h3>
                                            <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                                                {stripHtml(item.content)}
                                            </p>
                                        </div>
                                        <div className="pt-2">
                                            <Link
                                                href={`/berita/${item.slug}`}
                                                className="text-xs font-bold text-primary hover:underline"
                                            >
                                                Baca Selengkapnya
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center text-slate-500">
                        <Newspaper className="mx-auto mb-4 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                        <p className="text-sm">
                            Tidak ditemukan berita kegiatan dewan.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {news.last_page > 1 && (
                    <div className="flex justify-center gap-1.5 pt-4">
                        {news.links.map((link, idx) => {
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
        </PublicLayout>
    );
}

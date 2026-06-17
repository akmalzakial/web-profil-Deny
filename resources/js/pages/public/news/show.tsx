import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Newspaper } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { News } from '@/types';

type NewsShowProps = {
    news: News;
    latestNews: News[];
};

export default function NewsShow({ news, latestNews }: NewsShowProps) {
    const publishedDate = news.published_at
        ? new Date(news.published_at)
        : new Date(news.created_at);
    const formattedDate = publishedDate.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <PublicLayout>
            <Head>
                <title>{news.title}</title>
                <meta
                    name="description"
                    content={news.content.substring(0, 160)}
                />
            </Head>

            <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                {/* Back Link */}
                <div className="flex items-center">
                    <Link
                        href="/berita"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke Kabar & Berita
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Left: Article Details */}
                    <div className="space-y-6 lg:col-span-2">
                        <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                            {/* Meta & Title */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span>Dipublikasikan {formattedDate}</span>
                                </div>
                                <h1 className="font-sans text-2xl leading-tight font-black text-slate-900 md:text-3xl">
                                    {news.title}
                                </h1>
                            </div>

                            {/* Thumbnail */}
                            {news.thumbnail && (
                                <div className="aspect-[21/9] w-full overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                                    <img
                                        src={
                                            news.thumbnail.startsWith('http') ||
                                                news.thumbnail.startsWith('/')
                                                ? news.thumbnail
                                                : `/storage/${news.thumbnail}`
                                        }
                                        alt={news.title}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            )}

                            {/* Body Content */}
                            <div
                                className="prose prose-slate md:text-md max-w-none text-sm leading-relaxed text-slate-700"
                                dangerouslySetInnerHTML={{
                                    __html: news.content,
                                }}
                            />
                        </div>
                    </div>

                    {/* Right Sidebar: Latest News */}
                    <div className="space-y-6">
                        <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-900 uppercase">
                                <Newspaper className="h-4 w-4 text-primary" />
                                Berita Terpopuler
                            </h3>

                            {latestNews.length > 0 ? (
                                <div className="divide-y divide-slate-100">
                                    {latestNews.map((latest) => {
                                        const latestDate = latest.published_at
                                            ? new Date(latest.published_at)
                                            : new Date(latest.created_at);
                                        return (
                                            <div
                                                key={latest.id}
                                                className="group py-3.5 first:pt-0 last:pb-0"
                                            >
                                                <Link
                                                    href={`/berita/${latest.slug}`}
                                                    className="block space-y-1"
                                                >
                                                    <span className="block text-[10px] font-semibold text-muted-foreground">
                                                        {latestDate.toLocaleDateString(
                                                            'id-ID',
                                                            {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric',
                                                            },
                                                        )}
                                                    </span>
                                                    <h4 className="line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-primary">
                                                        {latest.title}
                                                    </h4>
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-xs text-slate-400">
                                    Tidak ada berita lainnya.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}

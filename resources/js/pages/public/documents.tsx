import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Download, Search } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import { Input } from '@/components/ui/input';
import type { Document as DocumentModel, PaginatedData } from '@/types';

type DocumentsProps = {
    documents: PaginatedData<DocumentModel>;
    filters: {
        search?: string;
        category?: string;
    };
};

export default function DocumentsPage({ documents, filters }: DocumentsProps) {
    const [searchVal, setSearchVal] = useState(filters.search || '');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/dokumen',
            { ...filters, search: searchVal },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleCategoryFilter = (category: string | null) => {
        router.get(
            '/dokumen',
            { ...filters, category: category || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const formatBytes = (bytes: number, decimals = 2) => {
        if (!bytes) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return (
            parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
        );
    };

    const activeCategory = filters.category || null;

    const categories = [
        { label: 'Semua Kategori', value: null },
        { label: 'Laporan', value: 'Laporan' },
        { label: 'Peraturan', value: 'Peraturan' },
        { label: 'Pengumuman', value: 'Pengumuman' },
        { label: 'Lainnya', value: 'Lainnya' },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>Unduh Dokumen</title>
                <meta
                    name="description"
                    content="Akses berkas digital dokumen laporan kerja, risalah rapat, draf peraturan daerah, serta lembaran publikasi resmi dewan."
                />
            </Head>

            <div className="mx-auto max-w-4xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Transparansi Publik
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900">
                        Arsip & Dokumen Publik
                    </h1>
                    <p className="text-sm text-slate-500">
                        Unduh salinan dokumen PDF resmi, rancangan peraturan
                        daerah, risalah rapat, dan laporan kinerja kedewanan.
                    </p>
                </div>

                {/* Search & Category Filter */}
                <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-4 md:flex-row md:items-center">
                    {/* Category tabs */}
                    <div className="flex flex-wrap gap-1">
                        {categories.map((cat) => (
                            <button
                                key={cat.label}
                                onClick={() => handleCategoryFilter(cat.value)}
                                className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${activeCategory === cat.value
                                        ? 'bg-primary text-white shadow-md shadow-primary/10'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Search bar */}
                    <form
                        onSubmit={handleSearchSubmit}
                        className="relative w-full md:w-64"
                    >
                        <Input
                            type="text"
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder="Cari berkas..."
                            className="rounded-xl bg-white pr-10 text-xs"
                        />
                        <button
                            type="submit"
                            className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-primary"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    </form>
                </div>

                {/* Documents list */}
                {documents.data.length > 0 ? (
                    <div className="space-y-4">
                        {documents.data.map((doc) => (
                            <div
                                key={doc.id}
                                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                            >
                                <div className="flex min-w-0 items-center gap-3.5">
                                    <div className="shrink-0 rounded-2xl bg-red-50 p-3 text-red-600">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div className="min-w-0 space-y-1">
                                        <h3 className="line-clamp-1 leading-snug font-bold text-slate-900">
                                            {doc.title}
                                        </h3>
                                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 uppercase">
                                            <span className="text-primary">
                                                {doc.category}
                                            </span>
                                            <span>•</span>
                                            <span>
                                                Ukuran:{' '}
                                                {formatBytes(doc.file_size)}
                                            </span>
                                            <span>•</span>
                                            <span>
                                                Diunduh: {doc.download_count}{' '}
                                                kali
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Download link (Direct HTTP link, not Inertia Link) */}
                                <a
                                    href={`/dokumen/${doc.id}/download`}
                                    className="hover:bg-primary-hover inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/10 transition-transform active:scale-[0.95]"
                                    aria-label={`Unduh ${doc.title}`}
                                >
                                    <Download className="h-4 w-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center text-slate-500">
                        <FileText className="mx-auto mb-4 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                        <p className="text-sm">
                            Tidak ditemukan dokumen publik.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {documents.last_page > 1 && (
                    <div className="flex justify-center gap-1.5 pt-4">
                        {documents.links.map((link, idx) => {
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

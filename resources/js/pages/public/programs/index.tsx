import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Target, ArrowRight } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { Program, PaginatedData } from '@/types';

type ProgramIndexProps = {
    programs: PaginatedData<Program>;
};

export default function ProgramIndex({ programs }: ProgramIndexProps) {
    return (
        <PublicLayout>
            <Head>
                <title>Program Kerja</title>
                <meta
                    name="description"
                    content="Kumpulan program kerja, advokasi, dan rencana pembangunan daerah yang dijalankan demi kesejahteraan konstituen."
                />
            </Head>

            <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Rencana & Aksi
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900 md:text-4xl">
                        Program Kerja Legislatif
                    </h1>
                    <p className="text-sm leading-relaxed text-slate-500">
                        Menyalurkan aspirasi rakyat melalui program kerja yang
                        nyata, transparan, dan berdampak langsung bagi kemajuan
                        daerah pemilihan.
                    </p>
                </div>

                {/* Grid */}
                {programs.data.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {programs.data.map((program) => (
                            <div
                                key={program.id}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                            >
                                <div className="relative aspect-video w-full overflow-hidden border-b border-slate-50 bg-slate-100">
                                    {program.thumbnail ? (
                                        <img
                                            src={
                                                program.thumbnail.startsWith(
                                                    'http',
                                                ) ||
                                                    program.thumbnail.startsWith(
                                                        '/',
                                                    )
                                                    ? program.thumbnail
                                                    : `/storage/${program.thumbnail}`
                                            }
                                            alt={program.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center">
                                            <Target className="h-10 w-10 text-slate-300" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-grow flex-col justify-between space-y-4 p-6">
                                    <div className="space-y-2">
                                        <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-primary">
                                            {program.title}
                                        </h3>
                                        <p className="line-clamp-3 text-sm leading-relaxed text-slate-500">
                                            {program.description}
                                        </p>
                                    </div>
                                    <div className="pt-2">
                                        <Link
                                            href={`/program/${program.id}`}
                                            className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary"
                                        >
                                            Selengkapnya
                                            <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover/link:translate-x-0.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center text-slate-500">
                        <Target className="mx-auto mb-4 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                        <p className="text-sm">
                            Belum ada program kerja yang diunggah.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {programs.last_page > 1 && (
                    <div className="flex justify-center gap-1.5 pt-4">
                        {programs.links.map((link, idx) => {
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

import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Target, Calendar } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { Program } from '@/types';

type ProgramShowProps = {
    program: Program;
};

export default function ProgramShow({ program }: ProgramShowProps) {
    const createdDate = new Date(program.created_at);

    return (
        <PublicLayout>
            <Head>
                <title>{program.title}</title>
                <meta
                    name="description"
                    content={program.description.substring(0, 160)}
                />
            </Head>

            <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                {/* Back button */}
                <div className="flex items-center">
                    <Link
                        href="/program"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke Program Kerja
                    </Link>
                </div>

                {/* Banner Image / Thumbnail Cover */}
                <div className="relative aspect-[21/9] w-full overflow-hidden rounded-3xl border border-slate-100 bg-slate-100 shadow-sm">
                    {program.thumbnail ? (
                        <img
                            src={
                                program.thumbnail.startsWith('http') ||
                                    program.thumbnail.startsWith('/')
                                    ? program.thumbnail
                                    : `/storage/${program.thumbnail}`
                            }
                            alt={program.title}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-slate-300">
                            <Target className="mb-2 h-16 w-16 stroke-1" />
                            <span className="text-sm font-medium">
                                Program Kerja Legislatif
                            </span>
                        </div>
                    )}
                </div>

                {/* Program Details */}
                <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>
                                Diunggah pada{' '}
                                {createdDate.toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </span>
                        </div>
                        <h1 className="font-sans text-2xl leading-tight font-black text-slate-900 md:text-3xl">
                            {program.title}
                        </h1>
                    </div>

                    <div className="prose prose-slate md:text-md max-w-none space-y-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-600">
                        {program.description}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}

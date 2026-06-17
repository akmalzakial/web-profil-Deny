import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Calendar, MapPin, Clock, Info } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { Agenda } from '@/types';

type AgendaProps = {
    upcomingAgendas: Agenda[];
    pastAgendas: Agenda[];
};

export default function AgendaPage({
    upcomingAgendas,
    pastAgendas,
}: AgendaProps) {
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

    const formatLongDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    const formatTime = (timeString: string | null) => {
        if (!timeString) return 'Selesai';
        // Clean H:i:s or H:i to H:i
        return timeString.substring(0, 5);
    };

    const agendasToDisplay =
        activeTab === 'upcoming' ? upcomingAgendas : pastAgendas;

    return (
        <PublicLayout>
            <Head>
                <title>Agenda & Acara</title>
                <meta
                    name="description"
                    content="Tinjau jadwal rapat, dengar pendapat, agenda kunjungan daerah, serta acara sosial legislatif dewan."
                />
            </Head>

            <div className="mx-auto max-w-4xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Jadwal & Kegiatan
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900">
                        Agenda Kegiatan Dewan
                    </h1>
                    <p className="text-sm text-slate-500">
                        Pantau agenda rapat kedinasan, dengar pendapat (RDP),
                        penyerahan bantuan daerah, dan sosialisasi peraturan
                        daerah.
                    </p>
                </div>

                {/* Tab Switcher */}
                <div className="flex justify-center border-b border-slate-100 pb-1">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`-mb-[9px] border-b-2 px-5 py-2 text-sm font-semibold transition-all ${activeTab === 'upcoming'
                                    ? 'border-primary font-bold text-primary'
                                    : 'border-transparent text-slate-500 hover:text-slate-950'
                                }`}
                        >
                            Akan Datang ({upcomingAgendas.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('past')}
                            className={`-mb-[9px] border-b-2 px-5 py-2 text-sm font-semibold transition-all ${activeTab === 'past'
                                    ? 'border-primary font-bold text-primary'
                                    : 'border-transparent text-slate-500 hover:text-slate-950'
                                }`}
                        >
                            Riwayat Acara ({pastAgendas.length})
                        </button>
                    </div>
                </div>

                {/* Agenda List */}
                {agendasToDisplay.length > 0 ? (
                    <div className="space-y-6">
                        {agendasToDisplay.map((agenda) => (
                            <div
                                key={agenda.id}
                                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                            >
                                {/* Lefthand accent decoration */}
                                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-primary opacity-80 transition-opacity group-hover:opacity-100" />

                                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                                    <div className="flex-grow space-y-3">
                                        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="h-4 w-4 text-primary" />
                                                <span>
                                                    {formatLongDate(
                                                        agenda.date,
                                                    )}
                                                </span>
                                            </div>
                                            {agenda.time && (
                                                <div className="flex items-center gap-1.5">
                                                    <Clock className="h-4 w-4 text-primary" />
                                                    <span>
                                                        {formatTime(
                                                            agenda.time,
                                                        )}{' '}
                                                        WIB
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <h3 className="text-lg leading-tight font-bold text-slate-900">
                                            {agenda.title}
                                        </h3>

                                        {agenda.description && (
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-600">
                                                {agenda.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Location Card */}
                                    <div className="flex max-w-xs shrink-0 items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600 md:text-sm">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                        <div className="space-y-0.5">
                                            <span className="font-bold text-slate-800">
                                                Lokasi Acara:
                                            </span>
                                            <p className="leading-snug">
                                                {agenda.location}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-100 bg-white py-20 text-center text-slate-500">
                        <Calendar className="mx-auto mb-4 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                        <p className="text-sm">
                            {activeTab === 'upcoming'
                                ? 'Tidak ada agenda kegiatan yang direncanakan saat ini.'
                                : 'Belum ada riwayat agenda yang tersimpan.'}
                        </p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}

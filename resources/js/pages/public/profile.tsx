import React from 'react';
import { Head } from '@inertiajs/react';
import {
    User,
    GraduationCap,
    Building,
    Briefcase,
    Eye,
    Award,
    Calendar,
    Users,
    MapPin,
    Clock,
} from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import type { Profile } from '@/types';

type ProfilePageProps = {
    profile: Profile | null;
};

export default function ProfilePage({ profile }: ProfilePageProps) {
    if (!profile) {
        return (
            <PublicLayout>
                <Head title="Profil Anggota DPRD" />
                <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-500 sm:px-6 lg:px-8">
                    <User className="mx-auto mb-4 h-16 w-16 stroke-1 text-slate-300" />
                    <p>Informasi profil dewan belum diisi.</p>
                </div>
            </PublicLayout>
        );
    }

    const formattedBirthDate = profile.birth_date
        ? new Date(profile.birth_date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })
        : null;

    return (
        <PublicLayout>
            <Head>
                <title>{`Profil ${profile.name}`}</title>
                <meta
                    name="description"
                    content={`Tinjau visi, misi, latar belakang pendidikan, riwayat organisasi, dan perjalanan karir politik ${profile.name}.`}
                />
            </Head>

            <div className="space-y-12">
                {/* Hero Section */}
                <section className="border-b border-slate-100 bg-gradient-to-b from-primary/10 via-slate-50 to-slate-50 py-12 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 md:gap-12">
                            {/* Profile Photo */}
                            <div className="flex justify-center">
                                <div className="relative aspect-[3/4] w-64 overflow-hidden rounded-3xl border border-white bg-white shadow-xl md:w-80">
                                    {profile.photo ? (
                                        <img
                                            src={
                                                profile.photo.startsWith(
                                                    'http',
                                                ) ||
                                                    profile.photo.startsWith('/')
                                                    ? profile.photo
                                                    : `/storage/${profile.photo}`
                                            }
                                            alt={profile.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-slate-100">
                                            <User className="h-24 w-24 text-slate-300" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bio details */}
                            <div className="space-y-6 md:col-span-2">
                                <div className="space-y-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                                        Anggota DPRD
                                    </span>
                                    <h1 className="font-sans text-3xl leading-tight font-black text-slate-900 md:text-5xl">
                                        {profile.name}
                                    </h1>
                                </div>

                                {/* Info Grid */}
                                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-white/60 p-5 shadow-xs backdrop-blur-xs sm:grid-cols-2">
                                    {profile.birth_place ||
                                        profile.birth_date ? (
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                                <Calendar className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-slate-400">
                                                    Tempat, Tanggal Lahir
                                                </p>
                                                <p className="text-sm font-bold text-slate-700">
                                                    {[
                                                        profile.birth_place,
                                                        formattedBirthDate,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(', ')}
                                                </p>
                                            </div>
                                        </div>
                                    ) : null}

                                    {profile.party ? (
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                                <Users className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-slate-400">
                                                    Fraksi / Partai
                                                </p>
                                                <p className="text-sm font-bold text-slate-700">
                                                    {profile.party}
                                                </p>
                                            </div>
                                        </div>
                                    ) : null}

                                    {profile.dapil ? (
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                                <MapPin className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-slate-400">
                                                    Daerah Pemilihan (Dapil)
                                                </p>
                                                <p className="text-sm font-bold text-slate-700">
                                                    {profile.dapil}
                                                </p>
                                            </div>
                                        </div>
                                    ) : null}

                                    {profile.period ? (
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                                <Clock className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-semibold text-slate-400">
                                                    Periode Jabatan
                                                </p>
                                                <p className="text-sm font-bold text-slate-700">
                                                    {profile.period}
                                                </p>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>

                                {/* Jabatan Badges */}
                                {profile.positions &&
                                    profile.positions.length > 0 ? (
                                    <div className="space-y-2">
                                        <h3 className="text-xs font-bold tracking-wider text-slate-800 uppercase">
                                            Jabatan Utama & Komisi
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {profile.positions.map((pos, i) => (
                                                <span
                                                    key={i}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary"
                                                >
                                                    <Award className="h-3.5 w-3.5" />
                                                    {pos}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-md font-bold text-slate-500 md:text-lg">
                                        {profile.position} — {profile.party}
                                    </p>
                                )}

                                <div className="space-y-3 pt-2">
                                    <h3 className="text-sm font-bold tracking-wider text-slate-800 uppercase">
                                        Biografi Singkat
                                    </h3>
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-600">
                                        {profile.biography ||
                                            'Belum ada deskripsi biografi.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Vision & Mission Section */}
                <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {/* Vision Card */}
                        <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
                                <Eye className="h-6 w-6 text-primary" />
                                <h2 className="font-sans text-xl font-bold text-slate-950">
                                    Visi Utama
                                </h2>
                            </div>
                            <div className="rounded-xl border border-primary/10 bg-primary/5 p-5 text-sm leading-relaxed whitespace-pre-wrap text-slate-600">
                                {profile.vision || 'Visi belum dilengkapi.'}
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
                                <Award className="h-6 w-6 text-primary" />
                                <h2 className="font-sans text-xl font-bold text-slate-950">
                                    Misi Pembangunan
                                </h2>
                            </div>
                            <div className="text-sm leading-relaxed whitespace-pre-wrap text-slate-600">
                                {profile.mission || 'Misi belum dilengkapi.'}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Timelines: Educations, Organizations, Careers */}
                <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Education Timeline */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                                <div className="rounded-xl bg-primary/10 p-2 text-primary">
                                    <GraduationCap className="h-5 w-5" />
                                </div>
                                <h3 className="font-sans text-lg font-black text-slate-900">
                                    Riwayat Pendidikan
                                </h3>
                            </div>

                            {profile.educations &&
                                profile.educations.length > 0 ? (
                                <div className="relative space-y-6 border-l border-slate-200 pl-4">
                                    {profile.educations.map((edu) => (
                                        <div
                                            key={edu.id}
                                            className="relative space-y-1"
                                        >
                                            {/* dot */}
                                            <div className="absolute top-1.5 -left-[21px] h-3.5 w-3.5 rounded-full border-2 border-primary bg-white" />
                                            <span className="font-mono text-xs font-bold text-primary">
                                                {edu.year_start} -{' '}
                                                {edu.year_end || 'Sekarang'}
                                            </span>
                                            <h4 className="leading-tight font-bold text-slate-900">
                                                {edu.institution}
                                            </h4>
                                            <p className="text-xs font-semibold text-slate-500">
                                                {edu.level}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400">
                                    Data pendidikan belum diisi.
                                </p>
                            )}
                        </div>

                        {/* Organization Timeline */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                                <div className="rounded-xl bg-primary/10 p-2 text-primary">
                                    <Building className="h-5 w-5" />
                                </div>
                                <h3 className="font-sans text-lg font-black text-slate-900">
                                    Riwayat Organisasi
                                </h3>
                            </div>

                            {profile.organizations &&
                                profile.organizations.length > 0 ? (
                                <div className="relative space-y-6 border-l border-slate-200 pl-4">
                                    {profile.organizations.map((org) => (
                                        <div
                                            key={org.id}
                                            className="relative space-y-1"
                                        >
                                            {/* dot */}
                                            <div className="absolute top-1.5 -left-[21px] h-3.5 w-3.5 rounded-full border-2 border-primary bg-white" />
                                            <span className="font-mono text-xs font-bold text-primary">
                                                {org.year}
                                            </span>
                                            <h4 className="leading-tight font-bold text-slate-900">
                                                {org.organization_name}
                                            </h4>
                                            <p className="text-xs font-semibold text-slate-500">
                                                {org.position}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400">
                                    Data organisasi belum diisi.
                                </p>
                            )}
                        </div>

                        {/* Political Career Timeline */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                                <div className="rounded-xl bg-primary/10 p-2 text-primary">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <h3 className="font-sans text-lg font-black text-slate-900">
                                    Karir Politik
                                </h3>
                            </div>

                            {profile.political_careers &&
                                profile.political_careers.length > 0 ? (
                                <div className="relative space-y-6 border-l border-slate-200 pl-4">
                                    {profile.political_careers.map((career) => (
                                        <div
                                            key={career.id}
                                            className="relative space-y-1"
                                        >
                                            {/* dot */}
                                            <div className="absolute top-1.5 -left-[21px] h-3.5 w-3.5 rounded-full border-2 border-primary bg-white" />
                                            <span className="font-mono text-xs font-bold text-primary">
                                                {career.period}
                                            </span>
                                            <h4 className="leading-tight font-bold text-slate-900">
                                                {career.position}
                                            </h4>
                                            <p className="text-xs font-semibold text-slate-500">
                                                {career.institution}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400">
                                    Data karir politik belum diisi.
                                </p>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}

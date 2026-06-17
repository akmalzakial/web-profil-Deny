import React from 'react';
import { Head } from '@inertiajs/react';
import {
    Phone,
    Mail,
    MapPin,
    Map,
    Facebook,
    Instagram,
    Youtube,
    Twitter,
} from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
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

type ContactProps = {
    contact: Contact | null;
    socials: {
        facebook?: string;
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        twitter?: string;
    };
};

export default function ContactPage({ contact, socials }: ContactProps) {
    return (
        <PublicLayout>
            <Head>
                <title>Kontak & Alamat</title>
                <meta
                    name="description"
                    content="Hubungi kantor aspirasi dewan legislatif. Hubungi via email, telepon, WhatsApp, atau kunjungi alamat kantor aspirasi kami."
                />
            </Head>

            <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Hubungi Dewan
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900">
                        Kontak & Alamat Kantor
                    </h1>
                    <p className="text-sm text-slate-500">
                        Ingin bertemu secara tatap muka atau berkonsultasi?
                        Silakan kunjungi alamat kantor kami atau hubungi nomor
                        kontak di bawah ini.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
                    {/* Left: Contact Info details */}
                    <div className="space-y-6 md:col-span-1">
                        <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h3 className="border-b border-slate-50 pb-3 text-sm font-bold tracking-wider text-slate-900 uppercase">
                                Informasi Kontak
                            </h3>

                            <div className="space-y-4 text-sm">
                                {contact?.address && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 shrink-0 rounded-xl bg-primary/10 p-2.5 text-primary">
                                            <MapPin className="h-4.5 w-4.5" />
                                        </div>
                                        <div className="space-y-1">
                                            <span className="font-bold text-slate-800">
                                                Alamat Kantor:
                                            </span>
                                            <p className="leading-relaxed text-slate-600">
                                                {contact.address}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {contact?.phone && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 shrink-0 rounded-xl bg-primary/10 p-2.5 text-primary">
                                            <Phone className="h-4.5 w-4.5" />
                                        </div>
                                        <div className="space-y-1">
                                            <span className="font-bold text-slate-800">
                                                Telepon / WhatsApp:
                                            </span>
                                            <p className="text-slate-600">
                                                {contact.phone}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {contact?.email && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 shrink-0 rounded-xl bg-primary/10 p-2.5 text-primary">
                                            <Mail className="h-4.5 w-4.5" />
                                        </div>
                                        <div className="space-y-1">
                                            <span className="font-bold text-slate-800">
                                                Email Resmi:
                                            </span>
                                            <p className="text-slate-600">
                                                {contact.email}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Social Media Details */}
                            {socials &&
                                Object.values(socials).some(Boolean) && (
                                    <div className="space-y-3 border-t border-slate-100 pt-4">
                                        <span className="block text-xs font-bold tracking-wider text-slate-800 uppercase">
                                            Media Sosial Resmi
                                        </span>
                                        <div className="flex flex-wrap gap-2.5">
                                            {socials.facebook && (
                                                <a
                                                    href={socials.facebook}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    <Facebook className="h-4 w-4" />
                                                </a>
                                            )}
                                            {socials.instagram && (
                                                <a
                                                    href={socials.instagram}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    <Instagram className="h-4 w-4" />
                                                </a>
                                            )}
                                            {socials.tiktok && (
                                                <a
                                                    href={socials.tiktok}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    <TikTokIcon className="text-current" />
                                                </a>
                                            )}
                                            {socials.youtube && (
                                                <a
                                                    href={socials.youtube}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    <Youtube className="h-4 w-4" />
                                                </a>
                                            )}
                                            {socials.twitter && (
                                                <a
                                                    href={socials.twitter}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    <Twitter className="h-4 w-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                )}
                        </div>
                    </div>

                    {/* Right: Map Embed */}
                    <div className="md:col-span-2">
                        <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-900 uppercase">
                                <Map className="h-4 w-4 text-primary" />
                                Lokasi Google Maps
                            </h3>

                            {contact?.maps_embed ? (
                                <div
                                    className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-100 [&>iframe]:h-full [&>iframe]:w-full"
                                    dangerouslySetInnerHTML={{
                                        __html: contact.maps_embed,
                                    }}
                                />
                            ) : (
                                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 p-6 text-center text-slate-400">
                                    <Map className="mb-2 h-12 w-12 animate-pulse stroke-1 text-slate-300" />
                                    <p className="text-xs">
                                        Lokasi peta belum diatur.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}

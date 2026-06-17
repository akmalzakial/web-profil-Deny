import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    Settings,
    Share2,
    Globe,
    Save,
    Facebook,
    Instagram,
    Youtube,
    Twitter,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

// Custom Simple Tik Tok Icon since Lucide doesn't have a direct TikTok icon in all versions
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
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

type SettingsIndexProps = {
    general: {
        site_name?: string;
        site_description?: string;
        footer_text?: string;
    };
    socialMedia: {
        facebook?: string;
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        twitter?: string;
    };
};

export default function SettingsIndex({
    general,
    socialMedia,
}: SettingsIndexProps) {
    const [activeTab, setActiveTab] = useState<'general' | 'social'>('general');

    // General Settings Form
    const generalForm = useForm({
        group: 'general',
        settings: {
            site_name: general?.site_name || '',
            site_description: general?.site_description || '',
            footer_text: general?.footer_text || '',
        },
    });

    // Social Media Settings Form
    const socialForm = useForm({
        group: 'social_media',
        settings: {
            facebook: socialMedia?.facebook || '',
            instagram: socialMedia?.instagram || '',
            tiktok: socialMedia?.tiktok || '',
            youtube: socialMedia?.youtube || '',
            twitter: socialMedia?.twitter || '',
        },
    });

    const handleGeneralSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        generalForm.put('/admin/settings', {
            onSuccess: () => {
                toast.success('Pengaturan umum berhasil disimpan.');
            },
            onError: () => {
                toast.error('Gagal menyimpan pengaturan umum.');
            },
        });
    };

    const handleSocialSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        socialForm.put('/admin/settings', {
            onSuccess: () => {
                toast.success('Link media sosial berhasil disimpan.');
            },
            onError: () => {
                toast.error('Gagal menyimpan link media sosial.');
            },
        });
    };

    return (
        <>
            <Head title="Pengaturan Situs" />

            <div className="max-w-4xl space-y-6">
                <PageHeader
                    title="Pengaturan Website"
                    description="Kelola konfigurasi nama situs, meta deskripsi, dan link media sosial."
                />

                {/* Tab Navigation */}
                <div className="flex border-b border-border">
                    <button
                        onClick={() => setActiveTab('general')}
                        className={`-mb-[2px] flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
                            activeTab === 'general'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <Globe className="h-4 w-4" />
                        Pengaturan Umum
                    </button>
                    <button
                        onClick={() => setActiveTab('social')}
                        className={`-mb-[2px] flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
                            activeTab === 'social'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <Share2 className="h-4 w-4" />
                        Media Sosial
                    </button>
                </div>

                {/* Content Panels */}
                {activeTab === 'general' && (
                    <form
                        onSubmit={handleGeneralSubmit}
                        className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
                    >
                        <div className="space-y-1">
                            <Label htmlFor="site_name">
                                Nama Website (Site Name)
                            </Label>
                            <Input
                                id="site_name"
                                value={generalForm.data.settings.site_name}
                                onChange={(e) =>
                                    generalForm.setData('settings', {
                                        ...generalForm.data.settings,
                                        site_name: e.target.value,
                                    })
                                }
                                placeholder="Contoh: Website Resmi Anggota DPRD John Doe"
                                className="rounded-lg"
                                required
                            />
                            {generalForm.errors['settings.site_name'] && (
                                <p className="text-xs text-destructive">
                                    {generalForm.errors['settings.site_name']}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="site_description">
                                Deskripsi Website (Meta Description)
                            </Label>
                            <textarea
                                id="site_description"
                                rows={4}
                                value={
                                    generalForm.data.settings.site_description
                                }
                                onChange={(e) =>
                                    generalForm.setData('settings', {
                                        ...generalForm.data.settings,
                                        site_description: e.target.value,
                                    })
                                }
                                placeholder="Tuliskan deskripsi singkat untuk keperluan SEO pencarian Google..."
                                className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            {generalForm.errors[
                                'settings.site_description'
                            ] && (
                                <p className="text-xs text-destructive">
                                    {
                                        generalForm.errors[
                                            'settings.site_description'
                                        ]
                                    }
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="footer_text">
                                Teks Kaki (Footer Copyright)
                            </Label>
                            <Input
                                id="footer_text"
                                value={generalForm.data.settings.footer_text}
                                onChange={(e) =>
                                    generalForm.setData('settings', {
                                        ...generalForm.data.settings,
                                        footer_text: e.target.value,
                                    })
                                }
                                placeholder="Contoh: © 2026 DPRD Kabupaten/Kota. All rights reserved."
                                className="rounded-lg"
                            />
                            {generalForm.errors['settings.footer_text'] && (
                                <p className="text-xs text-destructive">
                                    {generalForm.errors['settings.footer_text']}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end pt-2">
                            <Button
                                type="submit"
                                disabled={generalForm.processing}
                                className="rounded-lg"
                            >
                                <Save className="mr-2 h-4 w-4" />
                                Simpan Pengaturan Umum
                            </Button>
                        </div>
                    </form>
                )}

                {activeTab === 'social' && (
                    <form
                        onSubmit={handleSocialSubmit}
                        className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
                    >
                        <div className="space-y-1">
                            <Label
                                htmlFor="facebook"
                                className="flex items-center gap-1.5 text-foreground"
                            >
                                <Facebook className="h-4 w-4 text-blue-600" />
                                Facebook URL
                            </Label>
                            <Input
                                id="facebook"
                                type="url"
                                value={socialForm.data.settings.facebook}
                                onChange={(e) =>
                                    socialForm.setData('settings', {
                                        ...socialForm.data.settings,
                                        facebook: e.target.value,
                                    })
                                }
                                placeholder="https://facebook.com/username"
                                className="rounded-lg"
                            />
                            {socialForm.errors['settings.facebook'] && (
                                <p className="text-xs text-destructive">
                                    {socialForm.errors['settings.facebook']}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="instagram"
                                className="flex items-center gap-1.5 text-foreground"
                            >
                                <Instagram className="h-4 w-4 text-pink-600" />
                                Instagram URL
                            </Label>
                            <Input
                                id="instagram"
                                type="url"
                                value={socialForm.data.settings.instagram}
                                onChange={(e) =>
                                    socialForm.setData('settings', {
                                        ...socialForm.data.settings,
                                        instagram: e.target.value,
                                    })
                                }
                                placeholder="https://instagram.com/username"
                                className="rounded-lg"
                            />
                            {socialForm.errors['settings.instagram'] && (
                                <p className="text-xs text-destructive">
                                    {socialForm.errors['settings.instagram']}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="tiktok"
                                className="flex items-center gap-1.5 text-foreground"
                            >
                                <TikTokIcon className="h-4 w-4 text-black dark:text-white" />
                                TikTok URL
                            </Label>
                            <Input
                                id="tiktok"
                                type="url"
                                value={socialForm.data.settings.tiktok}
                                onChange={(e) =>
                                    socialForm.setData('settings', {
                                        ...socialForm.data.settings,
                                        tiktok: e.target.value,
                                    })
                                }
                                placeholder="https://tiktok.com/@username"
                                className="rounded-lg"
                            />
                            {socialForm.errors['settings.tiktok'] && (
                                <p className="text-xs text-destructive">
                                    {socialForm.errors['settings.tiktok']}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="youtube"
                                className="flex items-center gap-1.5 text-foreground"
                            >
                                <Youtube className="h-4 w-4 text-red-600" />
                                YouTube Channel URL
                            </Label>
                            <Input
                                id="youtube"
                                type="url"
                                value={socialForm.data.settings.youtube}
                                onChange={(e) =>
                                    socialForm.setData('settings', {
                                        ...socialForm.data.settings,
                                        youtube: e.target.value,
                                    })
                                }
                                placeholder="https://youtube.com/c/channelname"
                                className="rounded-lg"
                            />
                            {socialForm.errors['settings.youtube'] && (
                                <p className="text-xs text-destructive">
                                    {socialForm.errors['settings.youtube']}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="twitter"
                                className="flex items-center gap-1.5 text-foreground"
                            >
                                <Twitter className="h-4 w-4 text-sky-500" />X /
                                Twitter URL
                            </Label>
                            <Input
                                id="twitter"
                                type="url"
                                value={socialForm.data.settings.twitter}
                                onChange={(e) =>
                                    socialForm.setData('settings', {
                                        ...socialForm.data.settings,
                                        twitter: e.target.value,
                                    })
                                }
                                placeholder="https://x.com/username"
                                className="rounded-lg"
                            />
                            {socialForm.errors['settings.twitter'] && (
                                <p className="text-xs text-destructive">
                                    {socialForm.errors['settings.twitter']}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end pt-2">
                            <Button
                                type="submit"
                                disabled={socialForm.processing}
                                className="rounded-lg"
                            >
                                <Save className="mr-2 h-4 w-4" />
                                Simpan Media Sosial
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </>
    );
}

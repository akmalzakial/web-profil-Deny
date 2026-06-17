import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Phone, Mail, MapPin, Map, Save } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import type { Contact } from '@/types';

type ContactIndexProps = {
    contact: Contact | null;
};

export default function ContactIndex({ contact }: ContactIndexProps) {
    const { data, setData, put, processing, errors } = useForm({
        phone: contact?.phone || '',
        email: contact?.email || '',
        address: contact?.address || '',
        maps_embed: contact?.maps_embed || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put('/admin/contact', {
            onSuccess: () => {
                toast.success('Informasi kontak berhasil diperbarui.');
            },
            onError: () => {
                toast.error('Gagal memperbarui informasi kontak.');
            },
        });
    };

    return (
        <>
            <Head title="Kontak Kantor" />

            <div className="max-w-4xl space-y-6">
                <PageHeader
                    title="Kontak & Alamat Kantor"
                    description="Kelola informasi kontak dewan dan lokasi kantor aspirasi."
                />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* Left: Contact Info Form */}
                    <div className="md:col-span-2">
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
                        >
                            <div className="space-y-1">
                                <Label
                                    htmlFor="phone"
                                    className="flex items-center gap-1.5 font-semibold text-foreground"
                                >
                                    <Phone className="h-4 w-4 text-primary" />
                                    No. Telepon / WhatsApp
                                </Label>
                                <Input
                                    id="phone"
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData('phone', e.target.value)
                                    }
                                    placeholder="Contoh: 081234567890 atau (021) 123456"
                                    className="rounded-lg"
                                />
                                {errors.phone && (
                                    <p className="text-xs text-destructive">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="email"
                                    className="flex items-center gap-1.5 font-semibold text-foreground"
                                >
                                    <Mail className="h-4 w-4 text-primary" />
                                    Email Kantor
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="Contoh: kontak@dewan-dprd.go.id"
                                    className="rounded-lg"
                                />
                                {errors.email && (
                                    <p className="text-xs text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="address"
                                    className="flex items-center gap-1.5 font-semibold text-foreground"
                                >
                                    <MapPin className="h-4 w-4 text-primary" />
                                    Alamat Kantor Lengkap
                                </Label>
                                <textarea
                                    id="address"
                                    rows={4}
                                    value={data.address}
                                    onChange={(e) =>
                                        setData('address', e.target.value)
                                    }
                                    placeholder="Contoh: Gedung DPRD Kabupaten/Kota, Jl. Merdeka No. 123, Kecamatan, Kota, Provinsi, Kode Pos..."
                                    className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                {errors.address && (
                                    <p className="text-xs text-destructive">
                                        {errors.address}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="maps_embed"
                                    className="flex items-center gap-1.5 font-semibold text-foreground"
                                >
                                    <Map className="h-4 w-4 text-primary" />
                                    Kode Embed Google Maps (Iframe)
                                </Label>
                                <textarea
                                    id="maps_embed"
                                    rows={4}
                                    value={data.maps_embed}
                                    onChange={(e) =>
                                        setData('maps_embed', e.target.value)
                                    }
                                    placeholder='Contoh: <iframe src="https://www.google.com/maps/embed?..." width="600" height="450" ...></iframe>'
                                    className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <p className="text-[11px] text-muted-foreground">
                                    Dapatkan kode iframe dari Google Maps &gt;
                                    Share &gt; Embed map &gt; Copy HTML.
                                </p>
                                {errors.maps_embed && (
                                    <p className="text-xs text-destructive">
                                        {errors.maps_embed}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end pt-2">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg"
                                >
                                    <Save className="mr-2 h-4 w-4" />
                                    Simpan Perubahan
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Right: Maps Preview */}
                    <div className="space-y-6">
                        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-md flex items-center gap-2 font-bold text-foreground">
                                <Map className="h-4 w-4 text-primary" />
                                Pratinjau Peta
                            </h3>

                            {data.maps_embed ? (
                                <div
                                    className="aspect-video w-full overflow-hidden rounded-xl border border-border [&>iframe]:h-full [&>iframe]:w-full"
                                    dangerouslySetInnerHTML={{
                                        __html: data.maps_embed,
                                    }}
                                />
                            ) : (
                                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-border p-4 text-center text-muted-foreground">
                                    <Map className="mb-2 h-8 w-8 stroke-1 text-muted-foreground/60" />
                                    <p className="text-xs">
                                        Masukkan kode Google Maps iframe di
                                        sebelah kiri untuk melihat pratinjau
                                        peta.
                                    </p>
                                </div>
                            )}

                            <div className="rounded-xl border border-primary/10 bg-primary/5 p-4 text-xs leading-relaxed text-foreground/80">
                                <strong>Catatan Penting:</strong>
                                <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground">
                                    <li>
                                        Pastikan link iframe valid dan berasal
                                        dari Google Maps resmi.
                                    </li>
                                    <li>
                                        Situs web akan menyesuaikan lebar peta
                                        secara otomatis agar responsif.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

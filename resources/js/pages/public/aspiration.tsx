import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    MessageSquare,
    User,
    Mail,
    Phone,
    Tag,
    Send,
    CheckCircle2,
} from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AspirationPublicPage() {
    const { data, setData, post, processing, errors, reset, wasSuccessful } =
        useForm({
            name: '',
            email: '',
            phone: '',
            title: '',
            message: '',
        });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/aspirasi', {
            onSuccess: () => {
                reset();
                toast.success(
                    'Aspirasi Anda berhasil dikirimkan. Terima kasih atas partisipasi Anda!',
                );
            },
            onError: () => {
                toast.error(
                    'Gagal mengirimkan aspirasi. Silakan periksa kembali isian formulir.',
                );
            },
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>Layanan Aspirasi Rakyat</title>
                <meta
                    name="description"
                    content="Saluran pengaduan online masyarakat. Sampaikan usul pembangunan, aspirasi wilayah, dan aduan secara langsung dan transparan."
                />
            </Head>

            <div className="mx-auto max-w-4xl space-y-12 px-4 py-6 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-xl space-y-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
                        Kotak Suara Online
                    </span>
                    <h1 className="font-sans text-3xl font-black text-slate-900">
                        Saluran Aspirasi Rakyat
                    </h1>
                    <p className="text-sm text-slate-500">
                        Sampaikan masukan, keluhan fasilitas umum, kritik,
                        usulan program, atau aspirasi pembangunan daerah secara
                        langsung kepada saya.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
                    {/* Left: Instructions */}
                    <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                        <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-900 uppercase">
                            <MessageSquare className="h-4 w-4 text-primary" />
                            Petunjuk Pengiriman
                        </h3>
                        <ol className="list-inside list-decimal space-y-3 text-xs leading-relaxed text-slate-500">
                            <li>
                                <strong>Isi Identitas Asli:</strong> Pastikan
                                nama, email, dan no. telepon Anda aktif agar
                                dapat kami hubungi untuk koordinasi lanjutan.
                            </li>
                            <li>
                                <strong>Gunakan Judul Jelas:</strong> Buat judul
                                ringkas yang menggambarkan topik aduan/usul Anda
                                (misal: "Kerusakan Jalan Raya Desa X").
                            </li>
                            <li>
                                <strong>Deskripsikan Secara Rinci:</strong>{' '}
                                Jelaskan secara detail permasalahan, lokasi
                                spesifik, dan harapan tindak lanjut.
                            </li>
                            <li>
                                <strong>Verifikasi & Tindak Lanjut:</strong>{' '}
                                Setiap aspirasi yang masuk akan diverifikasi
                                terlebih dahulu sebelum diproses oleh tim kami.
                            </li>
                        </ol>
                    </div>

                    {/* Right: Form */}
                    <div className="md:col-span-2">
                        {wasSuccessful ? (
                            <div className="animate-in space-y-4 rounded-3xl border border-slate-100 bg-white p-8 py-12 text-center shadow-sm duration-300 zoom-in-95 fade-in">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-500">
                                    <CheckCircle2 className="h-8 w-8" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-slate-900">
                                        Aspirasi Berhasil Dikirim!
                                    </h3>
                                    <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-500">
                                        Terima kasih. Aspirasi Anda telah
                                        terdaftar di sistem kami dan akan segera
                                        ditinjau oleh staf administrasi kantor
                                        aspirasi dewan.
                                    </p>
                                </div>
                                <div className="pt-2">
                                    <Button
                                        onClick={() => reset()}
                                        variant="outline"
                                        className="rounded-xl text-xs font-bold"
                                    >
                                        Kirim Aspirasi Baru
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
                            >
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="name"
                                            className="flex items-center gap-1.5 font-semibold text-foreground"
                                        >
                                            <User className="h-4 w-4 text-primary" />
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            placeholder="Masukkan nama lengkap"
                                            className="rounded-lg"
                                            required
                                        />
                                        {errors.name && (
                                            <p className="text-xs text-destructive">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="email"
                                            className="flex items-center gap-1.5 font-semibold text-foreground"
                                        >
                                            <Mail className="h-4 w-4 text-primary" />
                                            Email Aktif
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            placeholder="Contoh: nama@domain.com"
                                            className="rounded-lg"
                                            required
                                        />
                                        {errors.email && (
                                            <p className="text-xs text-destructive">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <Label
                                        htmlFor="phone"
                                        className="flex items-center gap-1.5 font-semibold text-foreground"
                                    >
                                        <Phone className="h-4 w-4 text-primary" />
                                        No. Telepon / WhatsApp (Opsional)
                                    </Label>
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        placeholder="Contoh: 0812XXXXXXXX"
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
                                        htmlFor="title"
                                        className="flex items-center gap-1.5 font-semibold text-foreground"
                                    >
                                        <Tag className="h-4 w-4 text-primary" />
                                        Judul Aspirasi / Aduan
                                    </Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData('title', e.target.value)
                                        }
                                        placeholder="Tuliskan subjek ringkas mengenai aspirasi"
                                        className="rounded-lg"
                                        required
                                    />
                                    {errors.title && (
                                        <p className="text-xs text-destructive">
                                            {errors.title}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <Label
                                        htmlFor="message"
                                        className="flex items-center gap-1.5 font-semibold text-foreground"
                                    >
                                        <MessageSquare className="h-4 w-4 text-primary" />
                                        Detail Aspirasi & Masukan
                                    </Label>
                                    <textarea
                                        id="message"
                                        rows={6}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData('message', e.target.value)
                                        }
                                        placeholder="Jelaskan secara lengkap mengenai aspirasi atau aduan yang ingin Anda sampaikan..."
                                        className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        required
                                    />
                                    {errors.message && (
                                        <p className="text-xs text-destructive">
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end pt-2">
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-lg"
                                    >
                                        <Send className="mr-2 h-4 w-4" />
                                        Kirim Aspirasi
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}

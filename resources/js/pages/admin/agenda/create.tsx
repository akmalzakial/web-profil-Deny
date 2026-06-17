import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Save, ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

export default function AgendaCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        location: '',
        date: '',
        time: '',
        description: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/admin/agenda', {
            onSuccess: () => {
                toast.success('Agenda berhasil ditambahkan!');
            },
            onError: () => {
                toast.error(
                    'Gagal menambahkan agenda. Silakan periksa kembali form.',
                );
            },
        });
    };

    return (
        <>
            <Head title="Tambah Agenda Baru" />

            <div className="space-y-6">
                <PageHeader
                    title="Tambah Agenda Baru"
                    description="Buat jadwal kegiatan rapat, reses, kunjungan lapangan baru."
                    action={
                        <Button
                            variant="outline"
                            asChild
                            className="rounded-lg"
                        >
                            <Link href="/admin/agenda">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Kembali
                            </Link>
                        </Button>
                    }
                />

                <form
                    onSubmit={handleSubmit}
                    className="mx-auto max-w-2xl space-y-6"
                >
                    <Card className="rounded-2xl border-border">
                        <CardContent className="space-y-4 p-6">
                            <div className="space-y-1">
                                <Label htmlFor="title">Judul Agenda</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Rapat Paripurna LKPJ Kepala Daerah"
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
                                <Label htmlFor="location">
                                    Lokasi Kegiatan
                                </Label>
                                <Input
                                    id="location"
                                    value={data.location}
                                    onChange={(e) =>
                                        setData('location', e.target.value)
                                    }
                                    placeholder="Contoh: Gedung Paripurna DPRD Lantai 3"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.location && (
                                    <p className="text-xs text-destructive">
                                        {errors.location}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="date">Tanggal</Label>
                                    <Input
                                        id="date"
                                        type="date"
                                        value={data.date}
                                        onChange={(e) =>
                                            setData('date', e.target.value)
                                        }
                                        className="rounded-lg"
                                        required
                                    />
                                    {errors.date && (
                                        <p className="text-xs text-destructive">
                                            {errors.date}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="time">
                                        Waktu (Opsional)
                                    </Label>
                                    <Input
                                        id="time"
                                        type="time"
                                        value={data.time}
                                        onChange={(e) =>
                                            setData('time', e.target.value)
                                        }
                                        className="rounded-lg"
                                    />
                                    {errors.time && (
                                        <p className="text-xs text-destructive">
                                            {errors.time}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="description">
                                    Deskripsi / Keterangan (Opsional)
                                </Label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Jelaskan detail jalannya acara, pembahasan, atau perwakilan dewan yang hadir..."
                                />
                                {errors.description && (
                                    <p className="text-xs text-destructive">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center space-x-2 pt-2">
                                <Checkbox
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) =>
                                        setData('is_active', !!checked)
                                    }
                                />
                                <Label
                                    htmlFor="is_active"
                                    className="cursor-pointer"
                                >
                                    Tampilkan ke Publik
                                </Label>
                            </div>

                            <div className="mt-6 flex items-center justify-end border-t border-border pt-4">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-2 rounded-lg px-6"
                                >
                                    <Save className="h-4 w-4" />
                                    {processing
                                        ? 'Menyimpan...'
                                        : 'Simpan Agenda'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </>
    );
}

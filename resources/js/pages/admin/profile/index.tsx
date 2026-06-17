import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save, Trash2, User } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { FileUpload } from '@/components/ui/file-upload';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import type { Profile } from '@/types';

type ProfileProps = {
    profile: Profile;
};

export default function ProfileIndex({ profile }: ProfileProps) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        delete: destroy,
    } = useForm({
        name: profile.name || '',
        position: profile.position || '',
        party: profile.party || '',
        photo: (profile.photo as string | null | File) || null,
        biography: profile.biography || '',
        vision: profile.vision || '',
        mission: profile.mission || '',
        birth_place: profile.birth_place || '',
        birth_date: profile.birth_date
            ? profile.birth_date.substring(0, 10)
            : '',
        period: profile.period || '',
        dapil: profile.dapil || '',
        positions: profile.positions || [],
        // Laravel needs _method = POST for file uploads via PUT/PATCH,
        // so we use POST routing to /admin/profile
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/admin/profile', {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Profil berhasil diperbarui!');
            },
            onError: () => {
                toast.error(
                    'Gagal memperbarui profil. Silakan periksa kembali form.',
                );
            },
        });
    };

    const handleDeletePhoto = () => {
        if (confirm('Apakah Anda yakin ingin menghapus foto profil ini?')) {
            destroy('/admin/profile/photo', {
                onSuccess: () => {
                    setData('photo', null);
                    toast.success('Foto profil berhasil dihapus.');
                },
            });
        }
    };

    return (
        <>
            <Head title="Pengaturan Profil" />

            <div className="space-y-6">
                <PageHeader
                    title="Pengaturan Profil"
                    description="Kelola informasi biografi, foto, jabatan, visi & misi."
                />

                <form
                    onSubmit={handleSubmit}
                    className="grid gap-6 md:grid-cols-3"
                >
                    {/* Left Column - Photo & Basics */}
                    <div className="space-y-6 md:col-span-1">
                        <Card className="rounded-2xl border-border">
                            <CardContent className="space-y-6 p-6">
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold">
                                        Foto Profil
                                    </Label>
                                    <FileUpload
                                        accept="image/*"
                                        value={data.photo}
                                        onChange={(file) =>
                                            setData('photo', file)
                                        }
                                        error={errors.photo}
                                        label=""
                                        description="Rekomendasi rasio 3:4 atau persegi (max 5MB)"
                                    />
                                    {profile.photo &&
                                        typeof data.photo === 'string' && (
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={handleDeletePhoto}
                                                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Hapus Foto
                                            </Button>
                                        )}
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="name"
                                            className="text-xs font-semibold"
                                        >
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            className="rounded-lg"
                                            error={errors.name}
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
                                            htmlFor="position"
                                            className="text-xs font-semibold"
                                        >
                                            Jabatan DPRD
                                        </Label>
                                        <Input
                                            id="position"
                                            value={data.position}
                                            onChange={(e) =>
                                                setData(
                                                    'position',
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg"
                                            placeholder="Contoh: Ketua DPRD"
                                            error={errors.position}
                                            required
                                        />
                                        {errors.position && (
                                            <p className="text-xs text-destructive">
                                                {errors.position}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="party"
                                            className="text-xs font-semibold"
                                        >
                                            Fraksi / Partai Politik
                                        </Label>
                                        <Input
                                            id="party"
                                            value={data.party}
                                            onChange={(e) =>
                                                setData('party', e.target.value)
                                            }
                                            className="rounded-lg"
                                            placeholder="Contoh: Fraksi PDI Perjuangan"
                                            error={errors.party}
                                            required
                                        />
                                        {errors.party && (
                                            <p className="text-xs text-destructive">
                                                {errors.party}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Rich Bio, Vision & Mission */}
                    <div className="space-y-6 md:col-span-2">
                        <Card className="rounded-2xl border-border">
                            <CardContent className="space-y-6 p-6">
                                <h3 className="border-b border-border pb-2 text-sm font-semibold text-slate-900">
                                    Detail Informasi Dewan
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="birth_place"
                                            className="text-xs font-semibold"
                                        >
                                            Tempat Lahir
                                        </Label>
                                        <Input
                                            id="birth_place"
                                            value={data.birth_place}
                                            onChange={(e) =>
                                                setData(
                                                    'birth_place',
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg"
                                            placeholder="Contoh: Jakarta"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="birth_date"
                                            className="text-xs font-semibold"
                                        >
                                            Tanggal Lahir
                                        </Label>
                                        <Input
                                            id="birth_date"
                                            type="date"
                                            value={data.birth_date}
                                            onChange={(e) =>
                                                setData(
                                                    'birth_date',
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="dapil"
                                            className="text-xs font-semibold"
                                        >
                                            Daerah Pemilihan (Dapil)
                                        </Label>
                                        <Input
                                            id="dapil"
                                            value={data.dapil}
                                            onChange={(e) =>
                                                setData('dapil', e.target.value)
                                            }
                                            className="rounded-lg"
                                            placeholder="Contoh: Dapil 3"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label
                                            htmlFor="period"
                                            className="text-xs font-semibold"
                                        >
                                            Periode Jabatan
                                        </Label>
                                        <Input
                                            id="period"
                                            value={data.period}
                                            onChange={(e) =>
                                                setData(
                                                    'period',
                                                    e.target.value,
                                                )
                                            }
                                            className="rounded-lg"
                                            placeholder="Contoh: 2024 - 2029"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-xs font-semibold">
                                        Daftar Jabatan Lainnya (Bisa Lebih dari
                                        Satu)
                                    </Label>
                                    <div className="space-y-2">
                                        {data.positions.map((pos, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-2"
                                            >
                                                <Input
                                                    value={pos}
                                                    onChange={(e) => {
                                                        const newPos = [
                                                            ...data.positions,
                                                        ];
                                                        newPos[idx] =
                                                            e.target.value;
                                                        setData(
                                                            'positions',
                                                            newPos,
                                                        );
                                                    }}
                                                    placeholder="Contoh: Anggota Bamus / Ketua Komisi"
                                                    className="rounded-lg"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => {
                                                        const newPos =
                                                            data.positions.filter(
                                                                (_, i) =>
                                                                    i !== idx,
                                                            );
                                                        setData(
                                                            'positions',
                                                            newPos,
                                                        );
                                                    }}
                                                    className="text-destructive hover:bg-destructive/10"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setData('positions', [
                                                ...data.positions,
                                                '',
                                            ]);
                                        }}
                                        className="mt-2 text-xs"
                                    >
                                        + Tambah Jabatan
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="rounded-2xl border-border">
                            <CardContent className="space-y-6 p-6">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="biography"
                                        className="text-sm font-semibold"
                                    >
                                        Biografi Lengkap
                                    </Label>
                                    <textarea
                                        id="biography"
                                        rows={8}
                                        value={data.biography}
                                        onChange={(e) =>
                                            setData('biography', e.target.value)
                                        }
                                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Tuliskan biografi singkat dan latar belakang..."
                                    />
                                    {errors.biography && (
                                        <p className="text-xs text-destructive">
                                            {errors.biography}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label
                                        htmlFor="vision"
                                        className="text-sm font-semibold"
                                    >
                                        Visi
                                    </Label>
                                    <textarea
                                        id="vision"
                                        rows={4}
                                        value={data.vision}
                                        onChange={(e) =>
                                            setData('vision', e.target.value)
                                        }
                                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Visi kerja legislatif..."
                                    />
                                    {errors.vision && (
                                        <p className="text-xs text-destructive">
                                            {errors.vision}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label
                                        htmlFor="mission"
                                        className="text-sm font-semibold"
                                    >
                                        Misi
                                    </Label>
                                    <textarea
                                        id="mission"
                                        rows={6}
                                        value={data.mission}
                                        onChange={(e) =>
                                            setData('mission', e.target.value)
                                        }
                                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Misi kerja legislatif (pisahkan dengan baris baru)..."
                                    />
                                    {errors.mission && (
                                        <p className="text-xs text-destructive">
                                            {errors.mission}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center justify-end border-t border-border pt-4">
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="flex items-center gap-2 rounded-lg px-6"
                                    >
                                        <Save className="h-4 w-4" />
                                        {processing
                                            ? 'Menyimpan...'
                                            : 'Simpan Profil'}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </form>
            </div>
        </>
    );
}

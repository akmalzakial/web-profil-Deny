import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import {
    Plus,
    Pencil,
    Trash2,
    Image,
    ToggleLeft,
    ToggleRight,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { FileUpload } from '@/components/ui/file-upload';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { Banner } from '@/types';

type BannerIndexProps = {
    banners: Banner[];
};

export default function BannerIndex({ banners }: BannerIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedBanner, setSelectedBanner] = useState<Banner | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        subtitle: '',
        image: null as File | string | null,
        is_active: true,
        sort_order: 0,
        _method: 'POST', // Dynamic method spoofing for Laravel
    });

    const handleCreate = () => {
        setSelectedBanner(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (banner: Banner) => {
        setSelectedBanner(banner);
        setData({
            title: banner.title || '',
            subtitle: banner.subtitle || '',
            image: banner.image,
            is_active: banner.is_active,
            sort_order: banner.sort_order,
            _method: 'PUT', // Spoof PUT method for update
        });
        setIsFormOpen(true);
    };

    const handleDelete = (banner: Banner) => {
        setSelectedBanner(banner);
        setIsDeleteOpen(true);
    };

    const handleToggleActive = (banner: Banner) => {
        router.patch(
            `/admin/banner/${banner.id}/toggle`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Status aktif banner diperbarui.');
                },
            },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedBanner) {
            // Spoofed PUT request via POST due to multipart/form-data support in PHP
            post(`/admin/banner/${selectedBanner.id}`, {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Banner berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui banner.');
                },
            });
        } else {
            setData('_method', 'POST');
            post('/admin/banner', {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Banner berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan banner.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedBanner) return;

        router.delete(`/admin/banner/${selectedBanner.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedBanner(null);
                toast.success('Banner berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus banner.');
            },
        });
    };

    return (
        <>
            <Head title="Banner Slider" />

            <div className="space-y-6">
                <PageHeader
                    title="Manajemen Banner Slider"
                    description="Kelola gambar dan teks untuk slider halaman depan public."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Banner
                        </Button>
                    }
                />

                {banners.length === 0 ? (
                    <Card className="rounded-2xl border-2 border-dashed border-border bg-card/30 p-12 text-center">
                        <CardContent className="flex flex-col items-center justify-center space-y-4">
                            <div className="rounded-full bg-primary/10 p-3 text-primary">
                                <Image className="h-8 w-8" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-lg font-semibold">
                                    Belum Ada Banner
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Tambah banner pertama Anda untuk ditampilkan
                                    di halaman depan.
                                </p>
                            </div>
                            <Button
                                onClick={handleCreate}
                                className="rounded-lg"
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Tambah Banner
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {banners.map((banner) => (
                            <Card
                                key={banner.id}
                                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
                            >
                                <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-border bg-muted">
                                    {banner.image ? (
                                        <img
                                            src={
                                                banner.image.startsWith(
                                                    'http',
                                                ) ||
                                                banner.image.startsWith('/')
                                                    ? banner.image
                                                    : `/storage/${banner.image}`
                                            }
                                            alt={banner.title || 'Banner Image'}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <Image className="h-10 w-10 text-muted-foreground" />
                                    )}
                                    <div className="absolute top-2 left-2">
                                        <StatusBadge
                                            status={
                                                banner.is_active
                                                    ? 'aktif'
                                                    : 'nonaktif'
                                            }
                                        />
                                    </div>
                                </div>
                                <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
                                    <div className="space-y-1">
                                        <h4 className="line-clamp-1 text-base font-bold text-foreground">
                                            {banner.title || '(Tanpa Judul)'}
                                        </h4>
                                        <p className="line-clamp-2 text-xs text-muted-foreground">
                                            {banner.subtitle ||
                                                '(Tanpa Sub-judul)'}
                                        </p>
                                        <span className="inline-block rounded border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                                            Urutan: {banner.sort_order}
                                        </span>
                                    </div>
                                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleToggleActive(banner)
                                            }
                                            className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {banner.is_active ? (
                                                <>
                                                    <ToggleRight className="h-5 w-5 text-primary" />
                                                    Aktif
                                                </>
                                            ) : (
                                                <>
                                                    <ToggleLeft className="h-5 w-5" />
                                                    Nonaktif
                                                </>
                                            )}
                                        </button>
                                        <div className="flex items-center gap-1">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    handleEdit(banner)
                                                }
                                                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    handleDelete(banner)
                                                }
                                                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[450px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Image className="h-5 w-5 text-primary" />
                                {selectedBanner
                                    ? 'Edit Banner'
                                    : 'Tambah Banner'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label>Gambar Banner</Label>
                                <FileUpload
                                    accept="image/*"
                                    value={data.image}
                                    onChange={(file) => setData('image', file)}
                                    error={errors.image}
                                    label=""
                                    description="Disarankan rasio lebar landscape (1920x1080) max 5MB"
                                />
                                {errors.image && (
                                    <p className="text-xs text-destructive">
                                        {errors.image}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="title">
                                    Judul Banner (Opsional)
                                </Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Kerja Nyata untuk Rakyat"
                                    className="rounded-lg"
                                />
                                {errors.title && (
                                    <p className="text-xs text-destructive">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="subtitle">
                                    Sub-judul / Deskripsi Singkat
                                </Label>
                                <Input
                                    id="subtitle"
                                    value={data.subtitle}
                                    onChange={(e) =>
                                        setData('subtitle', e.target.value)
                                    }
                                    placeholder="Deskripsi pendukung yang muncul di bawah judul..."
                                    className="rounded-lg"
                                />
                                {errors.subtitle && (
                                    <p className="text-xs text-destructive">
                                        {errors.subtitle}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 items-center gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="sort_order">
                                        Urutan Tampilan
                                    </Label>
                                    <Input
                                        id="sort_order"
                                        type="number"
                                        value={data.sort_order}
                                        onChange={(e) =>
                                            setData(
                                                'sort_order',
                                                parseInt(e.target.value) || 0,
                                            )
                                        }
                                        className="rounded-lg"
                                    />
                                    {errors.sort_order && (
                                        <p className="text-xs text-destructive">
                                            {errors.sort_order}
                                        </p>
                                    )}
                                </div>
                                <div className="mt-5 flex items-center space-x-2">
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
                                        Tampilkan Publik
                                    </Label>
                                </div>
                            </div>

                            <DialogFooter className="flex gap-2 pt-4">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setIsFormOpen(false)}
                                    disabled={processing}
                                    className="rounded-lg"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg"
                                >
                                    {selectedBanner ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Banner Slider"
                    description={`Apakah Anda yakin ingin menghapus banner "${selectedBanner?.title || 'ini'}"? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

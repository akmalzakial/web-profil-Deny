import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Images, Film, FileVideo } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { FileUpload } from '@/components/ui/file-upload';
import { StatusBadge } from '@/components/ui/status-badge';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import type { Gallery, PaginatedData } from '@/types';

type GalleryIndexProps = {
    galleries: PaginatedData<Gallery>;
    filters: {
        search?: string;
        type?: string;
    };
};

export default function GalleryIndex({
    galleries,
    filters,
}: GalleryIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Gallery | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        type: 'image', // image or video
        file: null as File | string | null,
        description: '',
        is_active: true,
        _method: 'POST',
    });

    const handleCreate = () => {
        setSelectedItem(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (item: Gallery) => {
        setSelectedItem(item);
        setData({
            title: item.title,
            type: item.type,
            file: item.file,
            description: item.description || '',
            is_active: item.is_active,
            _method: 'PUT',
        });
        setIsFormOpen(true);
    };

    const handleDelete = (item: Gallery) => {
        setSelectedItem(item);
        setIsDeleteOpen(true);
    };

    const handleSearch = (value: string) => {
        router.get(
            '/admin/gallery',
            { ...filters, search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleFilterType = (type: string | null) => {
        router.get(
            '/admin/gallery',
            { ...filters, type: type || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedItem) {
            post(`/admin/gallery/${selectedItem.id}`, {
                forceFormData: true,
                onSpread: () => {
                    // Fix in case files aren't sent
                },
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Media galeri berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui media galeri.');
                },
            });
        } else {
            setData('_method', 'POST');
            post('/admin/gallery', {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Media galeri berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan media galeri.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedItem) return;

        router.delete(`/admin/gallery/${selectedItem.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedItem(null);
                toast.success('Media galeri berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus media galeri.');
            },
        });
    };

    const columns: Column<Gallery>[] = [
        {
            key: 'preview',
            label: 'Media',
            render: (item) => {
                if (item.type === 'image') {
                    return (
                        <div className="flex h-10 w-16 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                            {item.file ? (
                                <img
                                    src={
                                        item.file.startsWith('http') ||
                                        item.file.startsWith('/')
                                            ? item.file
                                            : `/storage/${item.file}`
                                    }
                                    alt={item.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <Images className="h-4 w-4 text-muted-foreground" />
                            )}
                        </div>
                    );
                } else {
                    return (
                        <div className="flex h-10 w-16 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted text-primary">
                            <FileVideo className="h-5 w-5" />
                        </div>
                    );
                }
            },
        },
        {
            key: 'title',
            label: 'Judul',
            sortable: true,
            render: (item) => (
                <span className="line-clamp-1 font-semibold text-foreground">
                    {item.title}
                </span>
            ),
        },
        {
            key: 'type',
            label: 'Tipe',
            sortable: true,
            render: (item) => (
                <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-bold ${
                        item.type === 'image'
                            ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-blue-400'
                            : 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/50 dark:bg-indigo-950/20 dark:text-indigo-400'
                    }`}
                >
                    {item.type === 'image' ? 'Foto' : 'Video'}
                </span>
            ),
        },
        {
            key: 'description',
            label: 'Keterangan',
            render: (item) => (
                <span className="line-clamp-1 text-sm text-muted-foreground">
                    {item.description || '-'}
                </span>
            ),
        },
        {
            key: 'is_active',
            label: 'Status',
            sortable: true,
            render: (item) => (
                <StatusBadge status={item.is_active ? 'aktif' : 'nonaktif'} />
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (item) => (
                <div className="flex items-center gap-1">
                    {item.type === 'video' && item.file && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                        >
                            <a
                                href={item.file}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Film className="h-4 w-4" />
                            </a>
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(item)}
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                        <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item)}
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ),
        },
    ];

    const currentType = filters.type || '';

    return (
        <>
            <Head title="Galeri Media" />

            <div className="space-y-6">
                <PageHeader
                    title="Galeri Dokumentasi"
                    description="Kelola foto dan link video liputan kegiatan DPRD."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Media
                        </Button>
                    }
                />

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 border-b border-border pb-px">
                    <button
                        onClick={() => handleFilterType(null)}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentType === ''
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Semua Media
                    </button>
                    <button
                        onClick={() => handleFilterType('image')}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentType === 'image'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Foto
                    </button>
                    <button
                        onClick={() => handleFilterType('video')}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentType === 'video'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Video
                    </button>
                </div>

                <DataTable
                    columns={columns}
                    data={galleries.data}
                    pagination={galleries}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada item galeri yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[450px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Images className="h-5 w-5 text-primary" />
                                {selectedItem
                                    ? 'Edit Item Galeri'
                                    : 'Tambah Item Galeri'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label htmlFor="type">Tipe Media</Label>
                                <Select
                                    value={data.type}
                                    onValueChange={(val) => {
                                        setData((prev) => ({
                                            ...prev,
                                            type: val,
                                            file: val === 'video' ? '' : null,
                                        }));
                                    }}
                                    disabled={selectedItem !== null} // Type cannot be changed on edit
                                >
                                    <SelectTrigger className="rounded-lg">
                                        <SelectValue placeholder="Pilih Tipe" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="image">
                                            Foto (Upload File)
                                        </SelectItem>
                                        <SelectItem value="video">
                                            Video (YouTube/Link URL)
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.type && (
                                    <p className="text-xs text-destructive">
                                        {errors.type}
                                    </p>
                                )}
                            </div>

                            {data.type === 'image' ? (
                                <div className="space-y-1">
                                    <Label>Upload Foto</Label>
                                    <FileUpload
                                        accept="image/*"
                                        value={data.file}
                                        onChange={(file) =>
                                            setData('file', file)
                                        }
                                        error={errors.file}
                                        label=""
                                        description="Rekomendasi rasio 4:3 atau 16:9 (max 5MB)"
                                    />
                                    {errors.file && (
                                        <p className="text-xs text-destructive">
                                            {errors.file}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    <Label htmlFor="file_url">
                                        Tautan Video (YouTube)
                                    </Label>
                                    <Input
                                        id="file_url"
                                        value={
                                            typeof data.file === 'string'
                                                ? data.file
                                                : ''
                                        }
                                        onChange={(e) =>
                                            setData('file', e.target.value)
                                        }
                                        placeholder="Contoh: https://www.youtube.com/watch?v=..."
                                        className="rounded-lg"
                                        required
                                    />
                                    {errors.file && (
                                        <p className="text-xs text-destructive">
                                            {errors.file}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="space-y-1">
                                <Label htmlFor="title">Judul Media</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="Tuliskan judul media..."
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
                                <Label htmlFor="description">
                                    Deskripsi / Keterangan
                                </Label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    className="flex min-h-[60px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Jelaskan mengenai foto/video kegiatan ini..."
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
                                    Aktif / Tampilkan Publik
                                </Label>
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
                                    {selectedItem ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Galeri Media"
                    description={`Apakah Anda yakin ingin menghapus media "${selectedItem?.title}" dari galeri? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

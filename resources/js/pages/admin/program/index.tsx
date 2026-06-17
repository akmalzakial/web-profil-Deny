import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Target } from 'lucide-react';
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
import { Checkbox } from '@/components/ui/checkbox';
import { FileUpload } from '@/components/ui/file-upload';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { Program, PaginatedData } from '@/types';

type ProgramIndexProps = {
    programs: PaginatedData<Program>;
    filters: {
        search?: string;
    };
};

export default function ProgramIndex({ programs, filters }: ProgramIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedProgram, setSelectedProgram] = useState<Program | null>(
        null,
    );

    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        thumbnail: null as File | string | null,
        description: '',
        is_active: true,
        sort_order: 0,
        _method: 'POST',
    });

    const handleCreate = () => {
        setSelectedProgram(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (program: Program) => {
        setSelectedProgram(program);
        setData({
            title: program.title,
            thumbnail: program.thumbnail,
            description: program.description,
            is_active: program.is_active,
            sort_order: program.sort_order,
            _method: 'PUT',
        });
        setIsFormOpen(true);
    };

    const handleDelete = (program: Program) => {
        setSelectedProgram(program);
        setIsDeleteOpen(true);
    };

    const handleSearch = (value: string) => {
        router.get(
            '/admin/program',
            { search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedProgram) {
            post(`/admin/program/${selectedProgram.id}`, {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Program kerja berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui program kerja.');
                },
            });
        } else {
            setData('_method', 'POST');
            post('/admin/program', {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Program kerja berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan program kerja.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedProgram) return;

        router.delete(`/admin/program/${selectedProgram.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedProgram(null);
                toast.success('Program kerja berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus program kerja.');
            },
        });
    };

    const columns: Column<Program>[] = [
        {
            key: 'thumbnail',
            label: 'Cover',
            render: (item) => (
                <div className="flex h-10 w-16 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                    {item.thumbnail ? (
                        <img
                            src={
                                item.thumbnail.startsWith('http') ||
                                item.thumbnail.startsWith('/')
                                    ? item.thumbnail
                                    : `/storage/${item.thumbnail}`
                            }
                            alt={item.title}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <Target className="h-4 w-4 text-muted-foreground" />
                    )}
                </div>
            ),
        },
        {
            key: 'title',
            label: 'Judul Program',
            sortable: true,
            render: (item) => (
                <span className="line-clamp-1 font-semibold text-foreground">
                    {item.title}
                </span>
            ),
        },
        {
            key: 'description',
            label: 'Deskripsi Singkat',
            render: (item) => (
                <span className="line-clamp-1 text-sm text-muted-foreground">
                    {item.description}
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
            key: 'sort_order',
            label: 'Urutan',
            sortable: true,
            render: (item) => (
                <span className="font-mono text-sm">{item.sort_order}</span>
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (item) => (
                <div className="flex items-center gap-1">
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

    return (
        <>
            <Head title="Program Kerja" />

            <div className="space-y-6">
                <PageHeader
                    title="Program Kerja Legislatif"
                    description="Kelola daftar program kerja kerja dewan untuk kemajuan dapil."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Program
                        </Button>
                    }
                />

                <DataTable
                    columns={columns}
                    data={programs.data}
                    pagination={programs}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada program kerja yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[450px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Target className="h-5 w-5 text-primary" />
                                {selectedProgram
                                    ? 'Edit Program Kerja'
                                    : 'Tambah Program Kerja'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label>Thumbnail Cover (Opsional)</Label>
                                <FileUpload
                                    accept="image/*"
                                    value={data.thumbnail}
                                    onChange={(file) =>
                                        setData('thumbnail', file)
                                    }
                                    error={errors.thumbnail}
                                    label=""
                                    description="Format JPG, PNG atau WEBP (max 5MB)"
                                />
                                {errors.thumbnail && (
                                    <p className="text-xs text-destructive">
                                        {errors.thumbnail}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="title">
                                    Judul Program Kerja
                                </Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Pendampingan UMKM Naik Kelas"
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
                                    Deskripsi Lengkap
                                </Label>
                                <textarea
                                    id="description"
                                    rows={5}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Jelaskan mengenai detail, sasaran dan rencana program..."
                                    required
                                />
                                {errors.description && (
                                    <p className="text-xs text-destructive">
                                        {errors.description}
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
                                    {selectedProgram ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Program Kerja"
                    description={`Apakah Anda yakin ingin menghapus program "${selectedProgram?.title}"? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, FileText, Download } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { StatusBadge } from '@/components/ui/status-badge';
import { cn } from '@/lib/utils';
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
import { toast } from 'sonner';
import type { Document, PaginatedData } from '@/types';

type DocumentIndexProps = {
    documents: PaginatedData<Document>;
    filters: {
        search?: string;
        category?: string;
    };
};

export default function DocumentIndex({
    documents,
    filters,
}: DocumentIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        category: '',
        status: 'private' as 'public' | 'private',
        file: null as File | string | null,
        _method: 'POST',
    });

    const handleCreate = () => {
        setSelectedDoc(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (doc: Document) => {
        setSelectedDoc(doc);
        setData({
            title: doc.title,
            category: doc.category,
            status: doc.status,
            file: doc.file,
            _method: 'PUT',
        });
        setIsFormOpen(true);
    };

    const handleDelete = (doc: Document) => {
        setSelectedDoc(doc);
        setIsDeleteOpen(true);
    };

    const handleSearch = (value: string) => {
        router.get(
            '/admin/document',
            { ...filters, search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleFilterCategory = (category: string | null) => {
        router.get(
            '/admin/document',
            { ...filters, category: category || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedDoc) {
            post(`/admin/document/${selectedDoc.id}`, {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Dokumen berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui dokumen.');
                },
            });
        } else {
            setData('_method', 'POST');
            post('/admin/document', {
                forceFormData: true,
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Dokumen berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan dokumen.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedDoc) return;

        router.delete(`/admin/document/${selectedDoc.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedDoc(null);
                toast.success('Dokumen berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus dokumen.');
            },
        });
    };

    const handleStatusChange = (doc: Document, newStatus: 'public' | 'private') => {
        router.post(
            `/admin/document/${doc.id}`,
            {
                _method: 'PUT',
                title: doc.title,
                category: doc.category,
                status: newStatus,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Status dokumen berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui status dokumen.');
                },
            },
        );
    };

    // Helper function to format file sizes
    const formatBytes = (bytes: number, decimals = 2) => {
        if (!bytes || bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return (
            parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
        );
    };

    const columns: Column<Document>[] = [
        {
            key: 'title',
            label: 'Judul Dokumen',
            sortable: true,
            render: (item) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    <span className="line-clamp-1 font-semibold text-foreground">
                        {item.title}
                    </span>
                </div>
            ),
        },
        {
            key: 'category',
            label: 'Kategori',
            sortable: true,
            render: (item) => (
                <span className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-700 dark:border-zinc-700/50 dark:bg-zinc-800/40 dark:text-zinc-300">
                    {item.category}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (item) => {
                const triggerClass = item.status === 'public'
                    ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 hover:bg-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-700 border-rose-500/20 hover:bg-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30';

                return (
                    <Select
                        value={item.status}
                        onValueChange={(val: 'public' | 'private') => handleStatusChange(item, val)}
                    >
                        <SelectTrigger className={cn("h-7 w-[95px] rounded-full text-[11px] font-bold border font-mono capitalize justify-between gap-1 px-2.5 shadow-none hover:opacity-90 transition-opacity focus:ring-0 focus:ring-offset-0", triggerClass)}>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="public" className="text-xs font-semibold">Publik</SelectItem>
                            <SelectItem value="private" className="text-xs font-semibold">Privat</SelectItem>
                        </SelectContent>
                    </Select>
                );
            },
        },
        {
            key: 'file_size',
            label: 'Ukuran',
            sortable: true,
            render: (item) => (
                <span className="font-mono text-sm text-muted-foreground">
                    {formatBytes(item.file_size)}
                </span>
            ),
        },
        {
            key: 'download_count',
            label: 'Unduhan',
            sortable: true,
            render: (item) => (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Download className="h-3.5 w-3.5" />
                    {item.download_count}
                </span>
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

    const currentCategory = filters.category || '';

    return (
        <>
            <Head title="Manajemen Dokumen" />

            <div className="space-y-6">
                <PageHeader
                    title="Manajemen Dokumen Publik"
                    description="Upload laporan tahunan, draf RUU/Raperda, dan berkas sosialisasi."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Dokumen
                        </Button>
                    }
                />

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-2 border-b border-border pb-px">
                    <button
                        onClick={() => handleFilterCategory(null)}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentCategory === ''
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Semua Kategori
                    </button>
                    {['Laporan', 'Peraturan', 'Pengumuman', 'Lainnya'].map(
                        (cat) => (
                            <button
                                key={cat}
                                onClick={() => handleFilterCategory(cat)}
                                className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                                    currentCategory === cat
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                {cat}
                            </button>
                        ),
                    )}
                </div>

                <DataTable
                    columns={columns}
                    data={documents.data}
                    pagination={documents}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada dokumen yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5 text-primary" />
                                {selectedDoc
                                    ? 'Edit Dokumen'
                                    : 'Tambah Dokumen'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1.5">
                                <Label>File PDF</Label>
                                {selectedDoc && typeof data.file === 'string' ? (
                                    <div className="flex items-center justify-between rounded-xl border border-border bg-zinc-50 dark:bg-zinc-900/50 p-4 gap-3">
                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                            <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-2 text-red-600 dark:text-red-400 flex-shrink-0">
                                                <FileText className="h-6 w-6" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-semibold text-foreground truncate" title={data.file.split('/').pop()}>
                                                    {data.file.split('/').pop()}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatBytes(selectedDoc.file_size)}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setData('file', null)}
                                            className="text-xs h-8 border-dashed hover:text-primary hover:border-primary transition-colors flex-shrink-0"
                                        >
                                            Ganti File
                                        </Button>
                                    </div>
                                ) : (
                                    <FileUpload
                                        accept="application/pdf"
                                        value={data.file}
                                        onChange={(file) => setData('file', file)}
                                        error={errors.file}
                                        label=""
                                        description="Hanya menerima file PDF (max 10MB)"
                                    />
                                )}
                                {errors.file && (
                                    <p className="text-xs text-destructive">
                                        {errors.file}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="title">Judul Dokumen</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Laporan Kinerja Fraksi 2025"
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
                                <Label htmlFor="category">
                                    Kategori Dokumen
                                </Label>
                                <Select
                                    value={data.category}
                                    onValueChange={(val) =>
                                        setData('category', val)
                                    }
                                >
                                    <SelectTrigger className="rounded-lg">
                                        <SelectValue placeholder="Pilih Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[
                                            'Laporan',
                                            'Peraturan',
                                            'Pengumuman',
                                            'Lainnya',
                                        ].map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.category && (
                                    <p className="text-xs text-destructive">
                                        {errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="status">
                                    Status Visibilitas
                                </Label>
                                <Select
                                    value={data.status}
                                    onValueChange={(val: 'public' | 'private') =>
                                        setData('status', val)
                                    }
                                >
                                    <SelectTrigger className="rounded-lg">
                                        <SelectValue placeholder="Pilih Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="private">
                                            Privat (Hanya Admin)
                                        </SelectItem>
                                        <SelectItem value="public">
                                            Publik (Semua Pengunjung)
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.status && (
                                    <p className="text-xs text-destructive">
                                        {errors.status}
                                    </p>
                                )}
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
                                    {selectedDoc ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Dokumen"
                    description={`Apakah Anda yakin ingin menghapus dokumen "${selectedDoc?.title}"? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

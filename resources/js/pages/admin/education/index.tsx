import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, GraduationCap } from 'lucide-react';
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
import { toast } from 'sonner';
import type { Education } from '@/types';

type EducationIndexProps = {
    educations: Education[];
    profileId: number;
};

export default function EducationIndex({
    educations,
    profileId,
}: EducationIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedEducation, setSelectedEducation] =
        useState<Education | null>(null);

    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        institution: '',
        level: '',
        year_start: '',
        year_end: '',
        sort_order: 0,
    });

    const handleCreate = () => {
        setSelectedEducation(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (education: Education) => {
        setSelectedEducation(education);
        setData({
            institution: education.institution,
            level: education.level,
            year_start: education.year_start,
            year_end: education.year_end || '',
            sort_order: education.sort_order,
        });
        setIsFormOpen(true);
    };

    const handleDelete = (education: Education) => {
        setSelectedEducation(education);
        setIsDeleteOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedEducation) {
            put(`/admin/education/${selectedEducation.id}`, {
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Pendidikan berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui pendidikan.');
                },
            });
        } else {
            post('/admin/education', {
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Pendidikan berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan pendidikan.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedEducation) return;

        destroy(`/admin/education/${selectedEducation.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedEducation(null);
                toast.success('Pendidikan berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus pendidikan.');
            },
        });
    };

    const columns: Column<Education>[] = [
        {
            key: 'level',
            label: 'Tingkat',
            sortable: true,
            render: (item) => (
                <span className="rounded border border-primary/10 bg-primary/5 px-2 py-0.5 text-xs font-semibold text-primary">
                    {item.level}
                </span>
            ),
        },
        {
            key: 'institution',
            label: 'Nama Instansi / Sekolah',
            sortable: true,
            render: (item) => (
                <span className="font-medium text-foreground">
                    {item.institution}
                </span>
            ),
        },
        {
            key: 'year_start',
            label: 'Tahun',
            sortable: true,
            render: (item) => (
                <span className="text-sm text-muted-foreground">
                    {item.year_start} - {item.year_end || 'Sekarang'}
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

    return (
        <>
            <Head title="Pendidikan Dewan" />

            <div className="space-y-6">
                <PageHeader
                    title="Pendidikan Anggota DPRD"
                    description="Kelola daftar riwayat pendidikan formal."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Riwayat
                        </Button>
                    }
                />

                <DataTable
                    columns={columns}
                    data={educations}
                    searchable={true}
                    emptyMessage="Belum ada riwayat pendidikan yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-primary" />
                                {selectedEducation
                                    ? 'Edit Pendidikan'
                                    : 'Tambah Pendidikan'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label htmlFor="level">
                                    Tingkat Pendidikan
                                </Label>
                                <Select
                                    value={data.level}
                                    onValueChange={(val) =>
                                        setData('level', val)
                                    }
                                >
                                    <SelectTrigger className="rounded-lg">
                                        <SelectValue placeholder="Pilih Tingkat" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[
                                            'SD',
                                            'SMP',
                                            'SMA',
                                            'Diploma',
                                            'S1',
                                            'S2',
                                            'S3',
                                        ].map((lvl) => (
                                            <SelectItem key={lvl} value={lvl}>
                                                {lvl}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.level && (
                                    <p className="text-xs text-destructive">
                                        {errors.level}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="institution">
                                    Nama Institusi / Sekolah
                                </Label>
                                <Input
                                    id="institution"
                                    value={data.institution}
                                    onChange={(e) =>
                                        setData('institution', e.target.value)
                                    }
                                    placeholder="Contoh: Universitas Indonesia"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.institution && (
                                    <p className="text-xs text-destructive">
                                        {errors.institution}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="year_start">
                                        Tahun Mulai
                                    </Label>
                                    <Input
                                        id="year_start"
                                        value={data.year_start}
                                        onChange={(e) =>
                                            setData(
                                                'year_start',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: 2010"
                                        className="rounded-lg"
                                        maxLength={4}
                                        required
                                    />
                                    {errors.year_start && (
                                        <p className="text-xs text-destructive">
                                            {errors.year_start}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="year_end">
                                        Tahun Lulus
                                    </Label>
                                    <Input
                                        id="year_end"
                                        value={data.year_end}
                                        onChange={(e) =>
                                            setData('year_end', e.target.value)
                                        }
                                        placeholder="Contoh: 2014 (kosongkan jika belum)"
                                        className="rounded-lg"
                                        maxLength={4}
                                    />
                                    {errors.year_end && (
                                        <p className="text-xs text-destructive">
                                            {errors.year_end}
                                        </p>
                                    )}
                                </div>
                            </div>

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
                                    {selectedEducation ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Pendidikan"
                    description={`Apakah Anda yakin ingin menghapus riwayat pendidikan di ${selectedEducation?.institution}? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

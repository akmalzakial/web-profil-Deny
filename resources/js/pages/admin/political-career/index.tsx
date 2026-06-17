import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Briefcase } from 'lucide-react';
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
import { toast } from 'sonner';
import type { PoliticalCareer } from '@/types';

type PoliticalCareerIndexProps = {
    politicalCareers: PoliticalCareer[];
    profileId: number;
};

export default function PoliticalCareerIndex({
    politicalCareers,
    profileId,
}: PoliticalCareerIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedCareer, setSelectedCareer] =
        useState<PoliticalCareer | null>(null);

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
        position: '',
        institution: '',
        period: '',
        sort_order: 0,
    });

    const handleCreate = () => {
        setSelectedCareer(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (career: PoliticalCareer) => {
        setSelectedCareer(career);
        setData({
            position: career.position,
            institution: career.institution,
            period: career.period,
            sort_order: career.sort_order,
        });
        setIsFormOpen(true);
    };

    const handleDelete = (career: PoliticalCareer) => {
        setSelectedCareer(career);
        setIsDeleteOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedCareer) {
            put(`/admin/political-career/${selectedCareer.id}`, {
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Karir politik berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui karir politik.');
                },
            });
        } else {
            post('/admin/political-career', {
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success('Karir politik berhasil ditambahkan.');
                },
                onError: () => {
                    toast.error('Gagal menambahkan karir politik.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedCareer) return;

        destroy(`/admin/political-career/${selectedCareer.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedCareer(null);
                toast.success('Karir politik berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus karir politik.');
            },
        });
    };

    const columns: Column<PoliticalCareer>[] = [
        {
            key: 'position',
            label: 'Jabatan / Posisi',
            sortable: true,
            render: (item) => (
                <span className="font-semibold text-foreground">
                    {item.position}
                </span>
            ),
        },
        {
            key: 'institution',
            label: 'Lembaga / Instansi',
            sortable: true,
            render: (item) => (
                <span className="text-sm font-medium text-muted-foreground">
                    {item.institution}
                </span>
            ),
        },
        {
            key: 'period',
            label: 'Masa Jabatan / Periode',
            sortable: true,
            render: (item) => (
                <span className="text-sm text-muted-foreground">
                    {item.period}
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
            <Head title="Karir Politik Dewan" />

            <div className="space-y-6">
                <PageHeader
                    title="Riwayat Karir Politik"
                    description="Kelola daftar pengalaman karir di lembaga politik dan pemerintahan."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Riwayat
                        </Button>
                    }
                />

                <DataTable
                    columns={columns}
                    data={politicalCareers}
                    searchable={true}
                    emptyMessage="Belum ada riwayat karir politik yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-primary" />
                                {selectedCareer
                                    ? 'Edit Karir Politik'
                                    : 'Tambah Karir Politik'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label htmlFor="position">
                                    Jabatan / Posisi
                                </Label>
                                <Input
                                    id="position"
                                    value={data.position}
                                    onChange={(e) =>
                                        setData('position', e.target.value)
                                    }
                                    placeholder="Contoh: Anggota DPRD, Ketua Fraksi"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.position && (
                                    <p className="text-xs text-destructive">
                                        {errors.position}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="institution">
                                    Lembaga / Instansi
                                </Label>
                                <Input
                                    id="institution"
                                    value={data.institution}
                                    onChange={(e) =>
                                        setData('institution', e.target.value)
                                    }
                                    placeholder="Contoh: DPRD Kota/Kabupaten, DPD Partai"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.institution && (
                                    <p className="text-xs text-destructive">
                                        {errors.institution}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="period">Periode Jabatan</Label>
                                <Input
                                    id="period"
                                    value={data.period}
                                    onChange={(e) =>
                                        setData('period', e.target.value)
                                    }
                                    placeholder="Contoh: 2019 - 2024 atau 2024 - Sekarang"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.period && (
                                    <p className="text-xs text-destructive">
                                        {errors.period}
                                    </p>
                                )}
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
                                    {selectedCareer ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Karir Politik"
                    description={`Apakah Anda yakin ingin menghapus riwayat karir sebagai ${selectedCareer?.position} di ${selectedCareer?.institution}? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

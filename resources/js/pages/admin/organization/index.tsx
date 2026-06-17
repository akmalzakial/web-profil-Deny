import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Building } from 'lucide-react';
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
import type { Organization } from '@/types';

type OrganizationIndexProps = {
    organizations: Organization[];
    profileId: number;
};

export default function OrganizationIndex({
    organizations,
    profileId,
}: OrganizationIndexProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedOrganization, setSelectedOrganization] =
        useState<Organization | null>(null);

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
        organization_name: '',
        position: '',
        year: '',
        sort_order: 0,
    });

    const handleCreate = () => {
        setSelectedOrganization(null);
        reset();
        setIsFormOpen(true);
    };

    const handleEdit = (org: Organization) => {
        setSelectedOrganization(org);
        setData({
            organization_name: org.organization_name,
            position: org.position,
            year: org.year,
            sort_order: org.sort_order,
        });
        setIsFormOpen(true);
    };

    const handleDelete = (org: Organization) => {
        setSelectedOrganization(org);
        setIsDeleteOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedOrganization) {
            put(`/admin/organization/${selectedOrganization.id}`, {
                onSuccess: () => {
                    setIsFormOpen(false);
                    toast.success('Pengalaman organisasi berhasil diperbarui.');
                },
                onError: () => {
                    toast.error('Gagal memperbarui pengalaman organisasi.');
                },
            });
        } else {
            post('/admin/organization', {
                onSuccess: () => {
                    setIsFormOpen(false);
                    reset();
                    toast.success(
                        'Pengalaman organisasi berhasil ditambahkan.',
                    );
                },
                onError: () => {
                    toast.error('Gagal menambahkan pengalaman organisasi.');
                },
            });
        }
    };

    const confirmDelete = () => {
        if (!selectedOrganization) return;

        destroy(`/admin/organization/${selectedOrganization.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedOrganization(null);
                toast.success('Pengalaman organisasi berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus pengalaman organisasi.');
            },
        });
    };

    const columns: Column<Organization>[] = [
        {
            key: 'organization_name',
            label: 'Nama Organisasi',
            sortable: true,
            render: (item) => (
                <span className="font-semibold text-foreground">
                    {item.organization_name}
                </span>
            ),
        },
        {
            key: 'position',
            label: 'Jabatan',
            sortable: true,
            render: (item) => (
                <span className="text-sm font-medium text-muted-foreground">
                    {item.position}
                </span>
            ),
        },
        {
            key: 'year',
            label: 'Tahun / Periode',
            sortable: true,
            render: (item) => (
                <span className="text-sm text-muted-foreground">
                    {item.year}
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
            <Head title="Organisasi Dewan" />

            <div className="space-y-6">
                <PageHeader
                    title="Riwayat Organisasi"
                    description="Kelola daftar pengalaman organisasi kemasyarakatan dan kepemudaan."
                    action={
                        <Button onClick={handleCreate} className="rounded-lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Riwayat
                        </Button>
                    }
                />

                <DataTable
                    columns={columns}
                    data={organizations}
                    searchable={true}
                    emptyMessage="Belum ada riwayat organisasi yang ditambahkan."
                />

                {/* Form Add/Edit Dialog */}
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogContent className="rounded-2xl sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Building className="h-5 w-5 text-primary" />
                                {selectedOrganization
                                    ? 'Edit Pengalaman Organisasi'
                                    : 'Tambah Pengalaman Organisasi'}
                            </DialogTitle>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1">
                                <Label htmlFor="organization_name">
                                    Nama Organisasi
                                </Label>
                                <Input
                                    id="organization_name"
                                    value={data.organization_name}
                                    onChange={(e) =>
                                        setData(
                                            'organization_name',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Contoh: KNPI Kota/Kabupaten"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.organization_name && (
                                    <p className="text-xs text-destructive">
                                        {errors.organization_name}
                                    </p>
                                )}
                            </div>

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
                                    placeholder="Contoh: Ketua Umum, Anggota"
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
                                <Label htmlFor="year">Tahun / Periode</Label>
                                <Input
                                    id="year"
                                    value={data.year}
                                    onChange={(e) =>
                                        setData('year', e.target.value)
                                    }
                                    placeholder="Contoh: 2015 - 2020 atau 2022"
                                    className="rounded-lg"
                                    required
                                />
                                {errors.year && (
                                    <p className="text-xs text-destructive">
                                        {errors.year}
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
                                    {selectedOrganization ? 'Simpan' : 'Tambah'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Pengalaman Organisasi"
                    description={`Apakah Anda yakin ingin menghapus riwayat organisasi di ${selectedOrganization?.organization_name}? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

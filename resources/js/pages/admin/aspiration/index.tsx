import React from 'react';
import { Head, router } from '@inertiajs/react';
import { Eye, Trash2, MessageSquare } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { Aspiration, PaginatedData } from '@/types';

type AspirationIndexProps = {
    aspirations: PaginatedData<Aspiration>;
    filters: {
        search?: string;
        status?: string;
    };
};

export default function AspirationIndex({
    aspirations,
    filters,
}: AspirationIndexProps) {
    const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
    const [selectedAspiration, setSelectedAspiration] =
        React.useState<Aspiration | null>(null);
    const [processing, setProcessing] = React.useState(false);

    const handleSearch = (value: string) => {
        router.get(
            '/admin/aspiration',
            { ...filters, search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleStatusFilter = (status: string | null) => {
        router.get(
            '/admin/aspiration',
            { ...filters, status: status || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleDelete = (aspiration: Aspiration) => {
        setSelectedAspiration(aspiration);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (!selectedAspiration) return;

        setProcessing(true);
        router.delete(`/admin/aspiration/${selectedAspiration.id}`, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setSelectedAspiration(null);
                toast.success('Aspirasi berhasil dihapus.');
            },
            onError: () => {
                toast.error('Gagal menghapus aspirasi.');
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    const columns: Column<Aspiration>[] = [
        {
            key: 'name',
            label: 'Nama Pengirim',
            sortable: true,
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-semibold text-foreground">
                        {item.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {item.email}
                    </span>
                </div>
            ),
        },
        {
            key: 'title',
            label: 'Judul Aspirasi',
            sortable: true,
            render: (item) => (
                <div className="flex max-w-[300px] flex-col">
                    <span className="line-clamp-1 font-medium text-foreground">
                        {item.title}
                    </span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                        {item.message}
                    </span>
                </div>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (item) => {
                // Map database values (new, processing, completed) to StatusBadge expected format
                let displayStatus = 'baru';
                if (item.status === 'processing') displayStatus = 'diproses';
                if (item.status === 'completed') displayStatus = 'selesai';

                return <StatusBadge status={displayStatus} />;
            },
        },
        {
            key: 'created_at',
            label: 'Tanggal Masuk',
            sortable: true,
            render: (item) => {
                const date = new Date(item.created_at);
                return (
                    <span className="text-sm">
                        {date.toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                        })}
                    </span>
                );
            },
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
                        onClick={() =>
                            router.get(`/admin/aspiration/${item.id}`)
                        }
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                        <Eye className="h-4 w-4" />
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

    const statusTabs = [
        { label: 'Semua', value: null },
        { label: 'Baru', value: 'new' },
        { label: 'Diproses', value: 'processing' },
        { label: 'Selesai', value: 'completed' },
    ];

    const activeStatus = filters.status || null;

    return (
        <>
            <Head title="Aspirasi Rakyat" />

            <div className="space-y-6">
                <PageHeader
                    title="Aspirasi & Masukan Rakyat"
                    description="Kelola dan tanggapi aduan serta aspirasi yang disampaikan oleh masyarakat."
                />

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-border pb-1">
                    {statusTabs.map((tab) => (
                        <button
                            key={tab.label}
                            onClick={() => handleStatusFilter(tab.value)}
                            className={`-mb-[9px] border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                                activeStatus === tab.value
                                    ? 'border-primary font-semibold text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <DataTable
                    columns={columns}
                    data={aspirations.data}
                    pagination={aspirations}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada aspirasi dari masyarakat."
                />

                {/* Confirm Delete Dialog */}
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Hapus Aspirasi"
                    description={`Apakah Anda yakin ingin menghapus aspirasi dari "${selectedAspiration?.name}"? Tindakan ini tidak dapat dibatalkan.`}
                    confirmLabel="Hapus"
                    variant="destructive"
                    loading={processing}
                    onConfirm={confirmDelete}
                />
            </div>
        </>
    );
}

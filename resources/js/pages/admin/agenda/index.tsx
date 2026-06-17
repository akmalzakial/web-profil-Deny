import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Calendar, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { Agenda, PaginatedData } from '@/types';

type AgendaIndexProps = {
    agendas: PaginatedData<Agenda>;
    filters: {
        search?: string;
    };
};

export default function AgendaIndex({ agendas, filters }: AgendaIndexProps) {
    const handleSearch = (value: string) => {
        router.get(
            '/admin/agenda',
            { search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleDelete = (agenda: Agenda) => {
        if (
            confirm(
                `Apakah Anda yakin ingin menghapus agenda "${agenda.title}"?`,
            )
        ) {
            router.delete(`/admin/agenda/${agenda.id}`, {
                onSuccess: () => {
                    toast.success('Agenda berhasil dihapus.');
                },
                onError: () => {
                    toast.error('Gagal menghapus agenda.');
                },
            });
        }
    };

    const columns: Column<Agenda>[] = [
        {
            key: 'title',
            label: 'Judul Agenda',
            sortable: true,
            render: (item) => (
                <span className="line-clamp-1 font-semibold text-foreground">
                    {item.title}
                </span>
            ),
        },
        {
            key: 'date',
            label: 'Tanggal & Waktu',
            sortable: true,
            render: (item) => (
                <div className="space-y-0.5 text-sm">
                    <span className="flex items-center gap-1 font-medium text-foreground">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        {new Date(item.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </span>
                    {item.time && (
                        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {item.time.substring(0, 5)} WIB
                        </span>
                    )}
                </div>
            ),
        },
        {
            key: 'location',
            label: 'Lokasi',
            sortable: true,
            render: (item) => (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
                    <span className="line-clamp-1">{item.location}</span>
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
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        asChild
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                        <Link href={`/admin/agenda/${item.id}/edit`}>
                            <Pencil className="h-4 w-4" />
                        </Link>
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
            <Head title="Agenda Kerja" />

            <div className="space-y-6">
                <PageHeader
                    title="Agenda Kegiatan Dewan"
                    description="Kelola daftar rapat paripurna, kunjungan kerja, reses, dan kegiatan dinas."
                    action={
                        <Button asChild className="rounded-lg">
                            <Link href="/admin/agenda/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Tambah Agenda
                            </Link>
                        </Button>
                    }
                />

                <DataTable
                    columns={columns}
                    data={agendas.data}
                    pagination={agendas}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada agenda kegiatan yang ditambahkan."
                />
            </div>
        </>
    );
}

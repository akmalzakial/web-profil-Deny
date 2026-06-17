import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Plus,
    Pencil,
    Trash2,
    Globe,
    FileText,
    ToggleLeft,
    ToggleRight,
    CalendarDays,
    Eye,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { News, PaginatedData } from '@/types';

type NewsIndexProps = {
    news: PaginatedData<News>;
    filters: {
        search?: string;
        status?: string;
    };
};

export default function NewsIndex({ news, filters }: NewsIndexProps) {
    const handleSearch = (value: string) => {
        router.get(
            '/admin/news',
            { ...filters, search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleFilterStatus = (status: string | null) => {
        router.get(
            '/admin/news',
            { ...filters, status: status || undefined },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleToggleStatus = (article: News) => {
        router.patch(
            `/admin/news/${article.slug}/toggle-status`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Status publikasi berita diperbarui.');
                },
            },
        );
    };

    const handleDelete = (article: News) => {
        if (
            confirm(
                `Apakah Anda yakin ingin menghapus artikel berita "${article.title}"?`,
            )
        ) {
            router.delete(`/admin/news/${article.slug}`, {
                onSuccess: () => {
                    toast.success('Berita berhasil dihapus.');
                },
                onError: () => {
                    toast.error('Gagal menghapus berita.');
                },
            });
        }
    };

    const columns: Column<News>[] = [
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
                        <Globe className="h-4 w-4 text-muted-foreground" />
                    )}
                </div>
            ),
        },
        {
            key: 'title',
            label: 'Judul Berita',
            sortable: true,
            render: (item) => (
                <div className="max-w-xs sm:max-w-md">
                    <span className="line-clamp-1 font-semibold text-foreground">
                        {item.title}
                    </span>
                    <span className="block font-mono text-xs text-muted-foreground">
                        slug: {item.slug}
                    </span>
                </div>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (item) => <StatusBadge status={item.status} />,
        },
        {
            key: 'published_at',
            label: 'Tanggal Terbit',
            sortable: true,
            render: (item) => (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {item.published_at
                        ? new Date(item.published_at).toLocaleDateString(
                              'id-ID',
                          )
                        : 'Belum Terbit'}
                </span>
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (item) => (
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => handleToggleStatus(item)}
                        className="p-1 text-muted-foreground transition-colors hover:text-primary focus:outline-none"
                        title={
                            item.status === 'published'
                                ? 'Jadikan Draft'
                                : 'Terbitkan'
                        }
                    >
                        {item.status === 'published' ? (
                            <ToggleRight className="h-5 w-5 text-primary" />
                        ) : (
                            <ToggleLeft className="h-5 w-5" />
                        )}
                    </button>
                    {item.status === 'published' && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                        >
                            <a
                                href={`/berita/${item.slug}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Eye className="h-4 w-4" />
                            </a>
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        asChild
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                        <Link href={`/admin/news/${item.slug}/edit`}>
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

    const currentStatus = filters.status || '';

    return (
        <>
            <Head title="Manajemen Berita" />

            <div className="space-y-6">
                <PageHeader
                    title="Artikel & Berita Kegiatan"
                    description="Kelola publikasi berita kegiatan DPRD, agenda dewan, dan rilis media."
                    action={
                        <Button asChild className="rounded-lg">
                            <Link href="/admin/news/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Tulis Berita
                            </Link>
                        </Button>
                    }
                />

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 border-b border-border pb-px">
                    <button
                        onClick={() => handleFilterStatus(null)}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentStatus === ''
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Semua
                    </button>
                    <button
                        onClick={() => handleFilterStatus('published')}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentStatus === 'published'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Diterbitkan
                    </button>
                    <button
                        onClick={() => handleFilterStatus('draft')}
                        className={`border-b-2 px-4 py-2 text-sm font-medium transition-all focus:outline-none ${
                            currentStatus === 'draft'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Draft
                    </button>
                </div>

                <DataTable
                    columns={columns}
                    data={news.data}
                    pagination={news}
                    searchable={true}
                    searchValue={filters.search || ''}
                    onSearch={handleSearch}
                    emptyMessage="Belum ada artikel berita yang ditambahkan."
                />
            </div>
        </>
    );
}

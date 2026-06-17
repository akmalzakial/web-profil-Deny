import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
    ChevronDown, 
    ChevronUp, 
    ChevronsUpDown, 
    Search, 
    Trash2 
} from 'lucide-react';

export type Column<T> = {
    key: string;
    label: string;
    sortable?: boolean;
    render?: (item: T) => React.ReactNode;
};

export type DataTableProps<T extends { id: number }> = {
    columns: Column<T>[];
    data: T[];
    pagination?: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    searchable?: boolean;
    searchValue?: string;
    onSearch?: (value: string) => void;
    bulkActions?: boolean;
    onBulkDelete?: (ids: number[]) => void;
    emptyMessage?: string;
};

export function DataTable<T extends { id: number }>({
    columns,
    data,
    pagination,
    searchable = true,
    searchValue = '',
    onSearch,
    bulkActions = false,
    onBulkDelete,
    emptyMessage = 'Tidak ada data ditemukan.',
}: DataTableProps<T>) {
    const [search, setSearch] = useState(searchValue);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [sortKey, setSortKey] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | null>(null);

    // Sync search input with prop
    useEffect(() => {
        setSearch(searchValue);
    }, [searchValue]);

    // Handle debounced search input
    useEffect(() => {
        if (!onSearch) return;
        const delayDebounceFn = setTimeout(() => {
            if (search !== searchValue) {
                onSearch(search);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [search, onSearch, searchValue]);

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedIds(data.map((item) => item.id));
        } else {
            setSelectedIds([]);
        }
    };

    const handleSelectRow = (id: number, checked: boolean) => {
        if (checked) {
            setSelectedIds((prev) => [...prev, id]);
        } else {
            setSelectedIds((prev) => prev.filter((item) => item !== id));
        }
    };

    const handleSort = (key: string) => {
        if (sortKey === key) {
            if (sortDirection === 'asc') {
                setSortDirection('desc');
            } else if (sortDirection === 'desc') {
                setSortKey(null);
                setSortDirection(null);
            } else {
                setSortDirection('asc');
            }
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };

    // Sort data locally if not paginated on server
    const sortedData = React.useMemo(() => {
        if (!sortKey || !sortDirection) return data;

        return [...data].sort((a: any, b: any) => {
            const valA = a[sortKey];
            const valB = b[sortKey];

            if (valA === valB) return 0;
            if (valA === null || valA === undefined) return 1;
            if (valB === null || valB === undefined) return -1;

            const comparison = valA.toString().localeCompare(valB.toString(), undefined, {
                numeric: true,
                sensitivity: 'base',
            });

            return sortDirection === 'asc' ? comparison : -comparison;
        });
    }, [data, sortKey, sortDirection]);

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {searchable && (
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Cari..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 bg-background rounded-lg border-input"
                        />
                    </div>
                )}

                {bulkActions && selectedIds.length > 0 && onBulkDelete && (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                            onBulkDelete(selectedIds);
                            setSelectedIds([]);
                        }}
                        className="flex items-center gap-2 rounded-lg"
                    >
                        <Trash2 className="h-4 w-4" />
                        Hapus Terpilih ({selectedIds.length})
                    </Button>
                )}
            </div>

            <div className="border border-border rounded-xl overflow-hidden bg-card shadow-sm">
                <Table>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            {bulkActions && (
                                <TableHead className="w-12 text-center">
                                    <Checkbox
                                        checked={data.length > 0 && selectedIds.length === data.length}
                                        onCheckedChange={(checked) => handleSelectAll(!!checked)}
                                    />
                                </TableHead>
                            )}
                            {columns.map((column) => (
                                <TableHead key={column.key} className="font-semibold text-foreground">
                                    {column.sortable ? (
                                        <button
                                            type="button"
                                            onClick={() => handleSort(column.key)}
                                            className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none"
                                        >
                                            {column.label}
                                            {sortKey !== column.key && <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />}
                                            {sortKey === column.key && sortDirection === 'asc' && <ChevronUp className="h-3.5 w-3.5 text-primary" />}
                                            {sortKey === column.key && sortDirection === 'desc' && <ChevronDown className="h-3.5 w-3.5 text-primary" />}
                                        </button>
                                    ) : (
                                        column.label
                                    )}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedData.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length + (bulkActions ? 1 : 0)}
                                    className="h-24 text-center text-muted-foreground"
                                >
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        ) : (
                            sortedData.map((item) => (
                                <TableRow key={item.id} className="hover:bg-muted/30 transition-colors">
                                    {bulkActions && (
                                        <TableCell className="text-center">
                                            <Checkbox
                                                checked={selectedIds.includes(item.id)}
                                                onCheckedChange={(checked) => handleSelectRow(item.id, !!checked)}
                                            />
                                        </TableCell>
                                    )}
                                    {columns.map((column) => (
                                        <TableCell key={column.key}>
                                            {column.render ? column.render(item) : (item as any)[column.key]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {pagination && pagination.last_page > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <span className="text-sm text-muted-foreground">
                        Menampilkan Halaman {pagination.current_page} dari {pagination.last_page} ({pagination.total} Total Data)
                    </span>
                    <div className="flex flex-wrap items-center gap-1">
                        {pagination.links.map((link, idx) => {
                            // Clean up label (sometimes Laravel pagination has &laquo; or &raquo; or html entities)
                            const cleanLabel = link.label
                                .replace('&laquo; Previous', 'Sebelumnya')
                                .replace('Next &raquo;', 'Berikutnya')
                                .replace('Sebelumnya', '←')
                                .replace('Berikutnya', '→');

                            if (!link.url) {
                                return (
                                    <span
                                        key={idx}
                                        className="px-3 py-1.5 text-sm rounded-lg text-muted-foreground border border-transparent select-none"
                                        dangerouslySetInnerHTML={{ __html: cleanLabel }}
                                    />
                                );
                            }

                            return (
                                <Link
                                    key={idx}
                                    href={link.url}
                                    preserveScroll
                                    className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
                                        link.active
                                            ? 'bg-primary text-primary-foreground border-primary font-medium'
                                            : 'bg-background hover:bg-muted text-foreground border-border'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: cleanLabel }}
                                />
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

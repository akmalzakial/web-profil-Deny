import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type StatusBadgeProps = {
    status: string;
    className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const getBadgeStyle = (statusStr: string) => {
        const cleanStatus = statusStr.toLowerCase();

        switch (cleanStatus) {
            // Success / Active states
            case 'published':
            case 'completed':
            case 'selesai':
            case 'aktif':
            case 'active':
            case 'yes':
            case 'public':
            case 'publik':
            case '1':
            case 'true':
                return {
                    label: statusStr === '1' || statusStr === 'true' ? 'Aktif' : (cleanStatus === 'public' || cleanStatus === 'publik' ? 'Publik' : statusStr),
                    class: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30',
                };

            // Warning / Pending states
            case 'draft':
            case 'new':
            case 'baru':
            case 'pending':
            case 'tunda':
                return {
                    label: cleanStatus === 'new' || cleanStatus === 'baru' ? 'Baru' : statusStr,
                    class: 'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30',
                };

            // Info / Processing states
            case 'processing':
            case 'proses':
            case 'diproses':
            case 'info':
                return {
                    label: cleanStatus === 'processing' || cleanStatus === 'proses' ? 'Diproses' : statusStr,
                    class: 'bg-blue-500/10 text-blue-700 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30',
                };

            // Destructive / Inactive states
            case 'inactive':
            case 'nonaktif':
            case 'batal':
            case 'cancelled':
            case 'private':
            case 'privat':
            case 'no':
            case '0':
            case 'false':
                return {
                    label: statusStr === '0' || statusStr === 'false' ? 'Nonaktif' : (cleanStatus === 'private' || cleanStatus === 'privat' ? 'Privat' : statusStr),
                    class: 'bg-rose-500/10 text-rose-700 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30',
                };

            // Default fallback
            default:
                return {
                    label: statusStr,
                    class: 'bg-zinc-500/10 text-zinc-700 border-zinc-500/20 dark:bg-zinc-500/20 dark:text-zinc-400 dark:border-zinc-500/30',
                };
        }
    };

    const style = getBadgeStyle(status);

    return (
        <Badge
            variant="outline"
            className={cn('capitalize rounded-full px-2.5 py-0.5 border font-medium font-mono text-[11px]', style.class, className)}
        >
            {style.label}
        </Badge>
    );
}

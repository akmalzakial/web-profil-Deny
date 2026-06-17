import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    User,
    Mail,
    Phone,
    Calendar,
    MessageSquare,
    Save,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { StatusBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';
import type { Aspiration } from '@/types';

type AspirationShowProps = {
    aspiration: Aspiration;
};

export default function AspirationShow({ aspiration }: AspirationShowProps) {
    const { data, setData, patch, processing, errors } = useForm({
        status: aspiration.status,
        admin_notes: aspiration.admin_notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(`/admin/aspiration/${aspiration.id}/status`, {
            onSuccess: () => {
                toast.success(
                    'Status dan catatan aspirasi berhasil diperbarui.',
                );
            },
            onError: () => {
                toast.error('Gagal memperbarui aspirasi.');
            },
        });
    };

    const date = new Date(aspiration.created_at);
    const formattedDate = date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    // Translate DB status to Badge status
    let displayStatus = 'baru';
    if (aspiration.status === 'processing') displayStatus = 'diproses';
    if (aspiration.status === 'completed') displayStatus = 'selesai';

    return (
        <>
            <Head title={`Detail Aspirasi - ${aspiration.title}`} />

            <div className="max-w-4xl space-y-6">
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        asChild
                        className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                        <Link href="/admin/aspiration">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                    </Button>
                    <PageHeader
                        title="Detail Aspirasi Rakyat"
                        description="Tinjau isi aspirasi dan perbarui status pengerjaan aduan."
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* Left: Detail Content */}
                    <div className="space-y-6 md:col-span-2">
                        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <div className="flex items-start justify-between gap-4">
                                <h2 className="text-xl font-bold text-foreground">
                                    {aspiration.title}
                                </h2>
                                <StatusBadge status={displayStatus} />
                            </div>

                            <p className="rounded-xl border border-border/50 bg-muted/30 p-4 text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                                {aspiration.message}
                            </p>

                            <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 text-sm text-muted-foreground sm:grid-cols-2">
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-primary" />
                                    <span>{aspiration.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-primary" />
                                    <span>{aspiration.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-primary" />
                                    <span>{aspiration.phone || '-'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span>{formattedDate} WIB</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Actions / Updates */}
                    <div className="space-y-6">
                        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h3 className="text-md flex items-center gap-2 font-bold text-foreground">
                                <MessageSquare className="h-4 w-4 text-primary" />
                                Tindakan & Catatan
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="status">
                                        Perbarui Status
                                    </Label>
                                    <select
                                        id="status"
                                        value={data.status}
                                        onChange={(e) =>
                                            setData(
                                                'status',
                                                e.target.value as any,
                                            )
                                        }
                                        className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <option value="new">Baru</option>
                                        <option value="processing">
                                            Diproses
                                        </option>
                                        <option value="completed">
                                            Selesai
                                        </option>
                                    </select>
                                    {errors.status && (
                                        <p className="text-xs text-destructive">
                                            {errors.status}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="admin_notes">
                                        Catatan Internal Admin
                                    </Label>
                                    <textarea
                                        id="admin_notes"
                                        rows={6}
                                        value={data.admin_notes}
                                        onChange={(e) =>
                                            setData(
                                                'admin_notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Tuliskan catatan tindak lanjut, koordinasi dinas terkait, atau balasan untuk konstituen..."
                                        className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                    {errors.admin_notes && (
                                        <p className="text-xs text-destructive">
                                            {errors.admin_notes}
                                        </p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-lg"
                                >
                                    <Save className="mr-2 h-4 w-4" />
                                    Simpan Perubahan
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

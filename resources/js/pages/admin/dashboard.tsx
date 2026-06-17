import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Newspaper,
    Images,
    Target,
    MessageSquare,
    FileText,
    Bell,
    ArrowRight,
    CalendarDays,
    MapPin,
    Clock,
    Upload,
    Plus,
    FolderUp,
} from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { WelcomeHero } from '@/components/ui/welcome-hero';
import type { News, Aspiration, Agenda } from '@/types';

type DashboardProps = {
    stats: {
        total_news: number;
        total_galleries: number;
        total_programs: number;
        total_aspirations: number;
        total_documents: number;
        new_aspirations: number;
    };
    recentNews: News[];
    recentAspirations: Aspiration[];
    upcomingAgendas: Agenda[];
};

const quickActions = [
    {
        label: 'Berita Baru',
        href: '/admin/news/create',
        icon: Newspaper,
        color: 'text-orange-600 dark:text-orange-400',
        bg: 'bg-orange-500/10 group-hover/qa:bg-orange-500/20',
    },
    {
        label: 'Upload Galeri',
        href: '/admin/gallery/create',
        icon: Upload,
        color: 'text-emerald-600 dark:text-emerald-400',
        bg: 'bg-emerald-500/10 group-hover/qa:bg-emerald-500/20',
    },
    {
        label: 'Program Baru',
        href: '/admin/program/create',
        icon: Target,
        color: 'text-blue-600 dark:text-blue-400',
        bg: 'bg-blue-500/10 group-hover/qa:bg-blue-500/20',
    },
    {
        label: 'Kelola Aspirasi',
        href: '/admin/aspiration',
        icon: MessageSquare,
        color: 'text-purple-600 dark:text-purple-400',
        bg: 'bg-purple-500/10 group-hover/qa:bg-purple-500/20',
    },
    {
        label: 'Upload Dokumen',
        href: '/admin/document/create',
        icon: FolderUp,
        color: 'text-amber-600 dark:text-amber-400',
        bg: 'bg-amber-500/10 group-hover/qa:bg-amber-500/20',
    },
    {
        label: 'Agenda Baru',
        href: '/admin/agenda/create',
        icon: Plus,
        color: 'text-rose-600 dark:text-rose-400',
        bg: 'bg-rose-500/10 group-hover/qa:bg-rose-500/20',
    },
];

const statCardConfigs = [
    {
        key: 'total_news',
        title: 'Total Berita',
        icon: Newspaper,
        description: 'Artikel berita yang dipublikasi & draft',
        iconBg: 'bg-orange-500/10',
        iconColor: 'text-orange-600 dark:text-orange-400',
        iconHoverBg: 'group-hover:bg-orange-500',
        accentGradient: 'from-orange-500/50 to-orange-500',
    },
    {
        key: 'total_galleries',
        title: 'Galeri Media',
        icon: Images,
        description: 'Foto dan video dokumentasi kegiatan',
        iconBg: 'bg-emerald-500/10',
        iconColor: 'text-emerald-600 dark:text-emerald-400',
        iconHoverBg: 'group-hover:bg-emerald-500',
        accentGradient: 'from-emerald-500/50 to-emerald-500',
    },
    {
        key: 'total_programs',
        title: 'Program Kerja',
        icon: Target,
        description: 'Daftar program kerja legislatif',
        iconBg: 'bg-blue-500/10',
        iconColor: 'text-blue-600 dark:text-blue-400',
        iconHoverBg: 'group-hover:bg-blue-500',
        accentGradient: 'from-blue-500/50 to-blue-500',
    },
    {
        key: 'total_aspirations',
        title: 'Aspirasi Masyarakat',
        icon: MessageSquare,
        description: 'Total aspirasi masuk dari konstituen',
        iconBg: 'bg-purple-500/10',
        iconColor: 'text-purple-600 dark:text-purple-400',
        iconHoverBg: 'group-hover:bg-purple-500',
        accentGradient: 'from-purple-500/50 to-purple-500',
    },
    {
        key: 'total_documents',
        title: 'Dokumen Unduhan',
        icon: FileText,
        description: 'Laporan, raperda, dan berkas lainnya',
        iconBg: 'bg-amber-500/10',
        iconColor: 'text-amber-600 dark:text-amber-400',
        iconHoverBg: 'group-hover:bg-amber-500',
        accentGradient: 'from-amber-500/50 to-amber-500',
    },
    {
        key: 'new_aspirations',
        title: 'Aspirasi Baru',
        icon: Bell,
        description: 'Perlu segera ditindaklanjuti',
        iconBg: 'bg-rose-500/10',
        iconColor: 'text-rose-600 dark:text-rose-400',
        iconHoverBg: 'group-hover:bg-rose-500',
        accentGradient: 'from-rose-500/50 to-rose-500',
    },
] as const;

function getRelativeTime(dateStr: string): string {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMinutes < 1) return 'Baru saja';
    if (diffMinutes < 60) return `${diffMinutes} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    if (diffDays < 7) return `${diffDays} hari lalu`;
    return date.toLocaleDateString('id-ID');
}

export default function Dashboard({
    stats,
    recentNews,
    recentAspirations,
    upcomingAgendas,
}: DashboardProps) {
    return (
        <>
            <Head title="Dashboard Admin" />

            <div className="space-y-8">
                {/* Welcome Hero */}
                <WelcomeHero
                    newAspirationCount={stats.new_aspirations}
                />

                {/* Statistics Grid - Color-coded */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {statCardConfigs.map((config) => (
                        <StatCard
                            key={config.key}
                            title={config.title}
                            value={stats[config.key]}
                            icon={config.icon}
                            description={config.description}
                            iconBg={config.iconBg}
                            iconColor={config.iconColor}
                            iconHoverBg={config.iconHoverBg}
                            accentGradient={config.accentGradient}
                            className={
                                config.key === 'new_aspirations' &&
                                stats.new_aspirations > 0
                                    ? 'border-rose-500/30 bg-rose-500/5 dark:border-rose-500/20'
                                    : ''
                            }
                        />
                    ))}
                </div>

                {/* Quick Actions Strip */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {quickActions.map((action) => (
                        <Link
                            key={action.label}
                            href={action.href}
                            className="group/qa flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
                        >
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${action.bg}`}
                            >
                                <action.icon
                                    className={`h-5 w-5 ${action.color}`}
                                />
                            </div>
                            <span className="text-xs font-medium text-muted-foreground transition-colors group-hover/qa:text-foreground">
                                {action.label}
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Bottom Grid: Agenda + Aspirations + News */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Upcoming Agendas */}
                    <Card className="rounded-2xl border-border">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                                <CalendarDays className="h-5 w-5 text-primary" />
                                Agenda Mendatang
                            </CardTitle>
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="rounded-lg"
                            >
                                <Link
                                    href="/admin/agenda"
                                    className="flex items-center gap-1"
                                >
                                    Semua
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {upcomingAgendas.length === 0 ? (
                                <div className="flex flex-col items-center gap-3 py-8 text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                        <CalendarDays className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">
                                            Tidak ada agenda mendatang
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground/70">
                                            Jadwal kegiatan akan muncul di sini
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="relative space-y-1">
                                    {upcomingAgendas.map((agenda, index) => (
                                        <div
                                            key={agenda.id}
                                            className="group relative flex gap-3 rounded-xl p-3 transition-colors hover:bg-muted/30"
                                        >
                                            {/* Timeline connector */}
                                            <div className="flex flex-col items-center">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                                    {new Date(
                                                        agenda.date,
                                                    ).getDate()}
                                                </div>
                                                {index <
                                                    upcomingAgendas.length -
                                                        1 && (
                                                    <div className="mt-1 h-full w-px bg-border" />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1 space-y-1">
                                                <h4 className="truncate text-sm font-semibold leading-tight">
                                                    {agenda.title}
                                                </h4>
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {agenda.location}
                                                    </span>
                                                    {agenda.time && (
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="h-3 w-3" />
                                                            {agenda.time}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-[11px] font-medium text-primary/70">
                                                    {new Date(
                                                        agenda.date,
                                                    ).toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            weekday: 'long',
                                                            day: 'numeric',
                                                            month: 'short',
                                                        },
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Aspirations */}
                    <Card className="rounded-2xl border-border">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                                <Bell className="h-5 w-5 text-primary" />
                                Aspirasi Baru
                            </CardTitle>
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="rounded-lg"
                            >
                                <Link
                                    href="/admin/aspiration"
                                    className="flex items-center gap-1"
                                >
                                    Semua
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentAspirations.length === 0 ? (
                                <div className="flex flex-col items-center gap-3 py-8 text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                        <MessageSquare className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">
                                            Tidak ada aspirasi baru
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground/70">
                                            Aspirasi masuk akan tampil di sini
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {recentAspirations.map((aspiration) => (
                                        <div
                                            key={aspiration.id}
                                            className="group flex flex-col gap-2 rounded-xl border-l-[3px] border-l-amber-500 bg-muted/20 p-3.5 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div className="min-w-0 space-y-1">
                                                <h4 className="truncate text-sm font-semibold">
                                                    {aspiration.title}
                                                </h4>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <span className="font-medium text-foreground">
                                                        {aspiration.name}
                                                    </span>
                                                    <span>•</span>
                                                    <span
                                                        title={new Date(
                                                            aspiration.created_at,
                                                        ).toLocaleDateString(
                                                            'id-ID',
                                                        )}
                                                    >
                                                        {getRelativeTime(
                                                            aspiration.created_at,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-2">
                                                <StatusBadge
                                                    status={aspiration.status}
                                                />
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    asChild
                                                    className="h-8 rounded-lg"
                                                >
                                                    <Link
                                                        href={`/admin/aspiration/${aspiration.id}`}
                                                    >
                                                        Detail
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent News */}
                    <Card className="rounded-2xl border-border">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                                <Newspaper className="h-5 w-5 text-primary" />
                                Berita Terbaru
                            </CardTitle>
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="rounded-lg"
                            >
                                <Link
                                    href="/admin/news"
                                    className="flex items-center gap-1"
                                >
                                    Semua
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentNews.length === 0 ? (
                                <div className="flex flex-col items-center gap-3 py-8 text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                        <Newspaper className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">
                                            Belum ada berita
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground/70">
                                            Berita terbaru akan muncul di sini
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {recentNews.map((article) => (
                                        <div
                                            key={article.id}
                                            className="group flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-muted/30"
                                        >
                                            {article.thumbnail ? (
                                                <img
                                                    src={
                                                        article.thumbnail.startsWith(
                                                            'http',
                                                        ) ||
                                                        article.thumbnail.startsWith(
                                                            '/',
                                                        )
                                                            ? article.thumbnail
                                                            : `/storage/${article.thumbnail}`
                                                    }
                                                    alt={article.title}
                                                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                                                    <Newspaper className="h-5 w-5 text-muted-foreground" />
                                                </div>
                                            )}
                                            <div className="min-w-0 flex-1 space-y-1">
                                                <h4 className="truncate text-sm font-semibold">
                                                    {article.title}
                                                </h4>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <StatusBadge
                                                        status={article.status}
                                                    />
                                                    {article.published_at && (
                                                        <span
                                                            className="flex items-center gap-1"
                                                            title={new Date(
                                                                article.published_at,
                                                            ).toLocaleDateString(
                                                                'id-ID',
                                                            )}
                                                        >
                                                            <CalendarDays className="h-3 w-3" />
                                                            {getRelativeTime(
                                                                article.published_at,
                                                            )}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                asChild
                                                className="h-8 shrink-0 rounded-lg"
                                            >
                                                <Link
                                                    href={`/admin/news/${article.id}/edit`}
                                                >
                                                    Edit
                                                </Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

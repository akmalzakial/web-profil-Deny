import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Plus, MessageSquare, CalendarDays, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Auth } from '@/types';

function getGreeting(): string {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 11) return 'Selamat Pagi';
    if (hour >= 11 && hour < 15) return 'Selamat Siang';
    if (hour >= 15 && hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
}

function getFormattedDate(): string {
    return new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export type WelcomeHeroProps = {
    newAspirationCount?: number;
};

export function WelcomeHero({ newAspirationCount = 0 }: WelcomeHeroProps) {
    const { auth } = usePage().props as unknown as { auth: Auth };
    const firstName = auth.user.name.split(' ')[0];

    return (
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-background p-6 sm:p-8">
            {/* Decorative background shapes */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-primary/8 blur-2xl" />
            <div className="pointer-events-none absolute right-1/4 top-1/2 h-24 w-24 rounded-full bg-primary/3 blur-xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
                            <Sparkles className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Panel Administrasi
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {getGreeting()},{' '}
                        <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                            {firstName}
                        </span>
                        ! 👋
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {getFormattedDate()}
                        {newAspirationCount > 0 && (
                            <>
                                {' '}
                                · Ada{' '}
                                <span className="font-semibold text-primary">
                                    {newAspirationCount} aspirasi baru
                                </span>{' '}
                                menunggu tindak lanjut
                            </>
                        )}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button asChild className="rounded-xl shadow-sm">
                        <Link href="/admin/news/create">
                            <Plus className="mr-1.5 h-4 w-4" />
                            Tulis Berita
                        </Link>
                    </Button>
                    <Button
                        variant="outline"
                        asChild
                        className="rounded-xl shadow-sm"
                    >
                        <Link href="/admin/aspiration">
                            <MessageSquare className="mr-1.5 h-4 w-4" />
                            Aspirasi
                            {newAspirationCount > 0 && (
                                <span className="ml-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                                    {newAspirationCount}
                                </span>
                            )}
                        </Link>
                    </Button>
                    <Button
                        variant="outline"
                        asChild
                        className="rounded-xl shadow-sm"
                    >
                        <Link href="/admin/agenda/create">
                            <CalendarDays className="mr-1.5 h-4 w-4" />
                            Tambah Agenda
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

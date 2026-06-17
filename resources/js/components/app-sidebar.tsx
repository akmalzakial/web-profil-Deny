import { Link, usePage } from '@inertiajs/react';
import {
    LayoutGrid,
    User,
    GraduationCap,
    Building,
    Briefcase,
    Image,
    Target,
    Newspaper,
    Images,
    Calendar,
    FileText,
    MessageSquare,
    Phone,
    Settings,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';

export function AppSidebar() {
    const { isCurrentUrl } = useCurrentUrl();
    const { newAspirationCount } = usePage().props as unknown as {
        newAspirationCount: number;
    };

    const navigationGroups = [
        {
            label: 'Platform',
            items: [
                {
                    title: 'Dashboard',
                    href: '/admin/dashboard',
                    icon: LayoutGrid,
                },
            ],
        },
        {
            label: 'Profil Dewan',
            items: [
                {
                    title: 'Biografi',
                    href: '/admin/profile',
                    icon: User,
                },
                {
                    title: 'Pendidikan',
                    href: '/admin/education',
                    icon: GraduationCap,
                },
                {
                    title: 'Organisasi',
                    href: '/admin/organization',
                    icon: Building,
                },
                {
                    title: 'Karir Politik',
                    href: '/admin/political-career',
                    icon: Briefcase,
                },
            ],
        },
        {
            label: 'Manajemen Konten',
            items: [
                {
                    title: 'Banner Slider',
                    href: '/admin/banner',
                    icon: Image,
                },
                {
                    title: 'Program Kerja',
                    href: '/admin/program',
                    icon: Target,
                },
                {
                    title: 'Berita',
                    href: '/admin/news',
                    icon: Newspaper,
                },
                {
                    title: 'Galeri Media',
                    href: '/admin/gallery',
                    icon: Images,
                },
                {
                    title: 'Agenda Acara',
                    href: '/admin/agenda',
                    icon: Calendar,
                },
                {
                    title: 'Unduh Dokumen',
                    href: '/admin/document',
                    icon: FileText,
                },
            ],
        },
        {
            label: 'Komunitas',
            items: [
                {
                    title: 'Aspirasi Rakyat',
                    href: '/admin/aspiration',
                    icon: MessageSquare,
                    badge:
                        newAspirationCount > 0 ? newAspirationCount : undefined,
                },
                {
                    title: 'Kontak Kantor',
                    href: '/admin/contact',
                    icon: Phone,
                },
            ],
        },
        {
            label: 'Sistem',
            items: [
                {
                    title: 'Pengaturan Situs',
                    href: '/admin/settings',
                    icon: Settings,
                },
            ],
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {navigationGroups.map((group) => (
                    <SidebarGroup key={group.label} className="px-2 py-1">
                        <SidebarGroupLabel className="px-3 text-[10px] font-bold tracking-wider text-muted-foreground/80 uppercase">
                            {group.label}
                        </SidebarGroupLabel>
                        <SidebarMenu>
                            {group.items.map((item) => {
                                const active = isCurrentUrl(item.href);
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={active}
                                            tooltip={{ children: item.title }}
                                            className="transition-colors hover:text-primary active:text-primary"
                                        >
                                            <Link href={item.href} prefetch>
                                                {item.icon && (
                                                    <item.icon
                                                        className={
                                                            active
                                                                ? 'text-primary'
                                                                : ''
                                                        }
                                                    />
                                                )}
                                                <span className="flex-1 text-sm font-medium">
                                                    {item.title}
                                                </span>
                                                {item.badge !== undefined && (
                                                    <span className="flex h-5 min-w-[20px] animate-pulse items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroup>
                ))}
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

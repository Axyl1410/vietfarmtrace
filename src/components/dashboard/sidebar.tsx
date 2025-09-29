'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
    LayoutDashboard,
    Thermometer,
    Bell,
    Settings as SettingsIcon,
    Power,
    BookOpen,
    BarChart3,
    Users,
    Building,
    Shield,
    TrendingUp,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import { User, getUserFromStorage, removeUserFromStorage } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

interface SidebarProps {
    className?: string;
}

interface NavItem {
    title: string;
    href: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    roles: ('farmer' | 'enterprise')[];
}

const navigationItems: NavItem[] = [
    {
        title: 'Tổng quan',
        href: '/dashboard',
        icon: LayoutDashboard,
        roles: ['farmer', 'enterprise']
    },
    // Farmer specific
    {
        title: 'Giám sát IoT',
        href: '/dashboard/monitoring',
        icon: Thermometer,
        roles: ['farmer']
    },
    {
        title: 'Cảnh báo',
        href: '/dashboard/alerts',
        icon: Bell,
        roles: ['farmer']
    },
    {
        title: 'Điều khiển thiết bị',
        href: '/dashboard/devices',
        icon: Power,
        roles: ['farmer']
    },
    {
        title: 'Nhật ký canh tác',
        href: '/dashboard/activity-log',
        icon: BookOpen,
        roles: ['farmer']
    },
    {
        title: 'Báo cáo',
        href: '/dashboard/reports',
        icon: BarChart3,
        roles: ['farmer']
    },
    // Enterprise specific
    {
        title: 'Quản lý nhà cung cấp',
        href: '/dashboard/suppliers',
        icon: Users,
        roles: ['enterprise']
    },
    {
        title: 'Kiểm tra chất lượng',
        href: '/dashboard/quality-check',
        icon: Shield,
        roles: ['enterprise']
    },
    {
        title: 'Đánh giá & So sánh',
        href: '/dashboard/evaluation',
        icon: TrendingUp,
        roles: ['enterprise']
    },
    {
        title: 'Truy xuất nguồn gốc',
        href: '/dashboard/traceability',
        icon: Building,
        roles: ['enterprise']
    },
    // Common
    {
        title: 'Cài đặt',
        href: '/dashboard/settings',
        icon: SettingsIcon,
        roles: ['farmer', 'enterprise']
    }
];

export function Sidebar({ className }: SidebarProps) {
    const [user, setUser] = useState<User | null>(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();

    useEffect(() => {
        const userData = getUserFromStorage();
        if (userData) {
            setUser(userData);
        } else {
            router.push('/auth/login');
        }
    }, [router]);

    const handleLogout = () => {
        removeUserFromStorage();
        toast({
            title: 'Đăng xuất thành công',
            description: 'Hẹn gặp lại bạn!',
        });
        router.push('/auth/login');
    };

    const filteredNavItems = navigationItems.filter(item =>
        user && item.roles.includes(user.role)
    );

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-2 px-6 py-4">
                <Image
                    src="/logo.png"
                    alt="VietFarmTrace"
                    width={40}
                    height={40}
                    className="rounded-lg"
                />
                <div>
                    <h1 className="text-xl font-bold text-primary">VietFarmTrace</h1>
                    <p className="text-xs text-muted-foreground">Smart Farming</p>
                </div>
            </div>

            <Separator />

            {/* User Info */}
            {user && (
                <div className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">
                                {user.name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user.name}</p>
                            <p className="text-xs text-muted-foreground">
                                {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <Separator />

            {/* Navigation */}
            <ScrollArea className="flex-1 px-3">
                <div className="space-y-1 py-4">
                    {filteredNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={isActive ? "secondary" : "ghost"}
                                    className={cn(
                                        "w-full justify-start gap-3 h-11",
                                        isActive && "bg-primary/10 text-primary hover:bg-primary/15"
                                    )}
                                    onClick={() => setIsMobileOpen(false)}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.title}
                                </Button>
                            </Link>
                        );
                    })}
                </div>
            </ScrollArea>

            <Separator />

            {/* Logout */}
            <div className="p-3">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-11 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4" />
                    Đăng xuất
                </Button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Toggle */}
            <Button
                variant="ghost"
                size="sm"
                className="md:hidden fixed top-4 left-4 z-50"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
                {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>

            {/* Desktop Sidebar */}
            <div className={cn(
                "hidden md:flex flex-col w-64 bg-card border-r h-screen",
                className
            )}>
                <SidebarContent />
            </div>

            {/* Mobile Sidebar */}
            {isMobileOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40 bg-black/50 md:hidden"
                        onClick={() => setIsMobileOpen(false)}
                    />
                    <div className="fixed left-0 top-0 z-50 w-64 h-screen bg-card border-r md:hidden">
                        <SidebarContent />
                    </div>
                </>
            )}
        </>
    );
}

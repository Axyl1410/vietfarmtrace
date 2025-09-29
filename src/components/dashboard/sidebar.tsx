'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Menu, X } from 'lucide-react';
import { User, getUserFromStorage } from '@/lib/auth';
import { navigationItems } from '@/components/dashboard/nav-items';
import { getNavLinkClasses } from '@/components/dashboard/nav-link-classes';

interface SidebarProps {
    className?: string;
}

// Nav items are imported from shared config

export function Sidebar({ className }: SidebarProps) {
    const [user, setUser] = useState<User | null>(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const userData = getUserFromStorage();
        if (userData) {
            setUser(userData);
        } else {
            router.push('/auth/login');
        }
    }, [router]);

    const filteredNavItems = navigationItems.filter(item =>
        user && item.roles.includes(user.role)
    );

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 h-16">
                <Image
                    src="/logo.png"
                    alt="VietFarmTrace"
                    width={44}
                    height={44}
                    className="rounded-lg shrink-0"
                />
                <div className="shrink-0 whitespace-nowrap">
                    <h1 className="text-lg md:text-xl font-bold leading-tight text-primary">VietFarmTrace</h1>
                    <p className="text-sm leading-none text-muted-foreground">Smart Farming</p>
                </div>
            </div>

            <Separator />

            {/* Navigation */}
            <ScrollArea className="flex-1 px-3">
                <div className="space-y-1.5 py-3">
                    {filteredNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link key={item.href} href={item.href} className="block">
                                <Button
                                    variant={isActive ? "secondary" : "ghost"}
                                    className={getNavLinkClasses(isActive, "sidebar")}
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

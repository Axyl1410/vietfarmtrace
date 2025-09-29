'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { navigationItems } from '@/components/dashboard/nav-items';
import { getUserFromStorage, removeUserFromStorage, User } from '@/lib/auth';
import { getNavLinkClasses } from '@/components/dashboard/nav-link-classes';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const u = getUserFromStorage();
        if (!u) {
            router.push('/auth/login');
            return;
        }
        setUser(u);
    }, [router]);

    const filtered = useMemo(() => {
        return navigationItems.filter((n) => (user ? n.roles.includes(user.role) : false));
    }, [user]);

    const onLogout = () => {
        removeUserFromStorage();
        router.push('/auth/login');
    };

    return (
        <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="h-16 grid grid-cols-[1fr_auto_1fr] items-center px-4 md:px-6">
                <div />

                <nav className="justify-self-center">
                    <ul className="flex items-center gap-1.5 md:gap-2 lg:gap-2.5">
                        {filtered.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <li key={item.href}>
                                    <Link href={item.href} aria-current={isActive ? 'page' : undefined}>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className={cn(
                                                getNavLinkClasses(isActive, 'navbar'),
                                                'hover:bg-primary hover:text-white'
                                            )}
                                        >
                                            <Icon
                                                className={cn(
                                                    'h-3.5 w-3.5 transition-colors',
                                                    isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-white'
                                                )}
                                            />
                                            <span
                                                className={cn(
                                                    'text-sm leading-none transition-colors',
                                                    isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-white'
                                                )}
                                            >
                                                {item.title}
                                            </span>
                                        </Button>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="justify-self-end flex items-center">
                    {user && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-10 gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <span className="text-xs font-medium text-primary">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="text-left hidden sm:block">
                                        <div className="text-sm font-medium leading-tight">{user.name}</div>
                                        <div className="text-xs text-muted-foreground leading-tight">
                                            {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                                        </div>
                                    </div>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" sideOffset={8} className="w-48 p-1.5 rounded-lg border bg-popover/95 backdrop-blur shadow-md">
                                <DropdownMenuItem
                                    onClick={onLogout}
                                    className="gap-2 rounded-md text-sm px-2.5 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                >
                                    Đăng xuất
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>
        </header>
    );
}



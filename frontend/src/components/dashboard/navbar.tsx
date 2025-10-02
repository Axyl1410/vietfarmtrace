"use client";

import { navigationItems } from "@/components/dashboard/nav-items";
import { getNavLinkClasses } from "@/components/dashboard/nav-link-classes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "@/lib/auth-client";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/login");
    }
  }, [isPending, session, router]);

  const filtered = useMemo(() => {
    // If you need role-based filtering, map session.user.role ("USER"|"ADMIN") to app roles here
    // For now, show all items when authenticated
    return navigationItems;
  }, []);

  const onLogout = async () => {
    await signOut();
    router.push("/auth/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-4 md:px-6">
        <div />

        <nav className="justify-self-center">
          <ul className="flex items-center gap-1.5 md:gap-2 lg:gap-2.5">
            {filtered.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Button
                      size="sm"
                      variant={isActive ? "secondary" : "ghost"}
                      className={getNavLinkClasses(isActive, "navbar")}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="text-sm leading-none">{item.title}</span>
                    </Button>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end">
          {session?.user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="group h-10 gap-2 px-3 transition-all duration-200 hover:bg-accent/50 hover:shadow-sm data-[state=open]:bg-accent/70 data-[state=open]:shadow-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 ring-2 ring-primary/10 transition-all duration-200 group-hover:ring-primary/20">
                    <span className="text-xs font-semibold text-primary">
                      {(session.user.name ?? session.user.email ?? "?")
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden text-left sm:block">
                    <div className="text-sm font-medium leading-tight transition-colors group-hover:text-foreground">
                      {session.user.name ?? session.user.email}
                    </div>
                    <div className="text-xs leading-tight text-muted-foreground transition-colors group-hover:text-muted-foreground/80">
                      Tài khoản
                    </div>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground transition-all duration-200 group-hover:text-foreground group-data-[state=open]:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-48 rounded-lg border bg-popover/95 p-1.5 shadow-md backdrop-blur"
              >
                <DropdownMenuItem
                  onClick={onLogout}
                  className="gap-2 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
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

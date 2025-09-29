import { cn } from "@/lib/utils";

type Placement = "sidebar" | "navbar";

export function getNavLinkClasses(isActive: boolean, placement: Placement) {
    const base = placement === "sidebar"
        ? "w-full justify-start gap-2 h-9"
        : "gap-2 h-9 px-3 group";

    const active = "bg-primary/10 text-primary hover:bg-primary/15";

    return cn(base, isActive && active);
}



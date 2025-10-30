// src/components/layout/sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    Home,
    LayoutDashboard,
    CreditCard,
    Users,
    Settings,
    FileText,
    PieChart,
    ChevronLeft,
    Building2,
} from "lucide-react";
import { useSidebar } from "@/contexts/sidebar-context";

interface NavItem {
    title: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
}

const navItems: NavItem[] = [
    { title: "Inicio", href: "/home", icon: Home },
    { title: "Dashboard", href: "/home/dashboard", icon: LayoutDashboard },
    { title: "Transacciones", href: "/home/transactions", icon: CreditCard },
    { title: "Clientes", href: "/home/customers", icon: Users },
    { title: "Reportes", href: "/home/reports", icon: FileText },
    { title: "Estadísticas", href: "/home/statistics", icon: PieChart },
    { title: "Configuración", href: "/home/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const { collapsed, setCollapsed, setOpen } = useSidebar();

    const handleLinkClick = () => {
        // En mobile, cerrar el drawer al hacer clic
        if (window.innerWidth < 1024) {
            setOpen(false);
        }
    };

    return (
        <div className={cn(
            "flex h-full flex-col bg-card border-r transition-all duration-300",
            collapsed ? "w-16" : "w-64"
        )}>
            {/* Header */}
            <div className="flex h-14 items-center justify-between border-b px-3">
                {!collapsed && (
                    <div className="flex items-center gap-2">
                        <Building2 className="h-6 w-6 text-primary" />
                        <span className="font-semibold text-lg">Bank Ito</span>
                    </div>
                )}
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn("hidden lg:flex", collapsed && "mx-auto")}
                >
                    <ChevronLeft className={cn(
                        "h-4 w-4 transition-transform",
                        collapsed && "rotate-180"
                    )} />
                </Button>
            </div>

            {/* Navigation */}
            <ScrollArea className="flex-1 px-2 py-4">
                <nav className="flex flex-col gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={handleLinkClick}
                                className={cn(
                                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    "hover:bg-accent hover:text-accent-foreground",
                                    isActive && "bg-accent text-accent-foreground",
                                    collapsed && "justify-center px-2"
                                )}
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                {!collapsed && (
                                    <>
                                        <span className="flex-1">{item.title}</span>
                                        {item.badge && (
                                            <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                        {item.badge}
                      </span>
                                        )}
                                    </>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t p-3">
                {!collapsed && (
                    <div className="text-xs text-muted-foreground">
                        © 2025 Bank Ito. Todos los derechos reservados.
                    </div>
                )}
            </div>
        </div>
    );
}
// src/app/home/layout.tsx
"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { SidebarProvider, useSidebar } from "@/contexts/sidebar-context";
import { isAuthenticated } from "@/app/lib/mock-auth";
import { cn } from "@/lib/utils";

function HomeShell({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { open, setOpen, collapsed } = useSidebar();

    // Protección de ruta
    useEffect(() => {
        if (!isAuthenticated()) {
            router.replace("/auth/login");
        }
    }, [router]);

    // Cerrar sidebar en mobile al presionar Escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape" && open) {
                setOpen(false);
            }
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [open, setOpen]);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:block">
                <Sidebar />
            </aside>

            {/* Sidebar Mobile (Drawer) */}
            {open && (
                <>
                    <div
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                        onClick={() => setOpen(false)}
                    />
                    <aside className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden">
                        <Sidebar />
                    </aside>
                </>
            )}

            {/* Main Content */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <Topbar />
                <main className="flex-1 overflow-y-auto bg-muted/30">
                    <div className="container mx-auto p-4 lg:p-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default function HomeLayout({ children }: { children: ReactNode }) {
    return (
        <SidebarProvider>
            <HomeShell>{children}</HomeShell>
        </SidebarProvider>
    );
}
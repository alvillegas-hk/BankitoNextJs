// src/components/layout/topbar.tsx
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
    DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Menu, Bell, Search, User, LogOut } from "lucide-react";
import { mockLogout, getCurrentUser } from "@/app/lib/mock-auth"; // <- ojo ruta
import { useSidebar } from "@/contexts/sidebar-context";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/app/lib/get-initials";              // <- util

export function Topbar() {
    const router = useRouter();
    const user = getCurrentUser();
    const { setOpen } = useSidebar();

    const handleLogout = () => {
        mockLogout();
        router.replace("/auth/login");
    };

    return (
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
            {/* Menu Button (Mobile) */}
            <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={() => setOpen(true)}>
                <Menu className="h-5 w-5" />
            </Button>

            {/* Search */}
            <div className="flex-1 max-w-md">
                <Button variant="outline" className="w-full justify-start text-muted-foreground">
                    <Search className="h-4 w-4 mr-2" />
                    <span className="hidden sm:inline">Buscar...</span>
                </Button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon-sm" className="relative">
                    <Bell className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">3</Badge>
                </Button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2 px-2">
                            <Avatar className="h-7 w-7">
                                <AvatarFallback className="text-xs">
                                    {getInitials(user?.name || "Usuario")}
                                </AvatarFallback>
                            </Avatar>
                            <span className="hidden sm:inline text-sm font-medium">
                {user?.name ?? "Usuario"}
              </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">{user?.name ?? "Usuario"}</p>
                                <p className="text-xs text-muted-foreground">{user?.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => router.push("/home/profile")}>
                            <User className="mr-2 h-4 w-4" /> Perfil
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                            <LogOut className="mr-2 h-4 w-4" /> Cerrar sesión
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}

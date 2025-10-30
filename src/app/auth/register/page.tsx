"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockRegister } from "@/app/lib/mock-auth";
import { Building2, User, Mail, Lock, ArrowRight, Github, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setMsg(null);
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") || "");
        const email = String(data.get("email") || "");
        const password = String(data.get("password") || "");
        const res = mockRegister(name, email, password);
        setLoading(false);
        setMsg(res.message || "Listo");
        setTimeout(() => router.push("/auth/login"), 600);
    }

    return (
        <main className="min-h-screen flex">
            {/* Panel Izquierdo - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/95 to-primary/80 p-12 flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="p-2 bg-white/10 backdrop-blur-sm rounded-lg">
                            <Building2 className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">BanK Ito</h2>
                            <p className="text-white/80 text-sm">Sistema de Gestión Financiera</p>
                        </div>
                    </div>

                    <div className="space-y-6 max-w-md">
                        <h1 className="text-4xl font-bold text-white leading-tight">
                            Comienza tu viaje con nosotros
                        </h1>
                        <p className="text-white/90 text-lg">
                            Únete a miles de empresas que confían en nuestra plataforma
                            para gestionar sus operaciones financieras.
                        </p>
                    </div>
                </div>
            </div>

            {/* Panel Derecho - Formulario */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
                <div className="w-full max-w-md space-y-8">
                    <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
                        <Building2 className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold">Bank Ito</span>
                    </div>

                    <Card className="border-2">
                        <CardHeader className="space-y-1 pb-4">
                            <CardTitle className="text-2xl font-bold">
                                Crear una cuenta
                            </CardTitle>
                            <CardDescription>
                                Ingresa tus datos para comenzar
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={onSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-sm font-medium">
                                        Nombre completo
                                    </Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            name="name"
                                            placeholder="Juan Pérez"
                                            className="pl-10 h-11"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Correo electrónico
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="tu@email.com"
                                            className="pl-10 h-11"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-sm font-medium">
                                        Contraseña
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-10 pr-10 h-11"
                                            required
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-0 top-0 h-11 px-3 hover:bg-transparent"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5 text-muted-foreground" />
                                            ) : (
                                                <Eye className="h-5 w-5 text-muted-foreground" />
                                            )}
                                        </Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Mínimo 8 caracteres
                                    </p>
                                </div>

                                {msg && (
                                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
                                        <p className="text-sm text-emerald-600 dark:text-emerald-400">{msg}</p>
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    className="w-full h-11 text-base"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                            Creando cuenta...
                                        </>
                                    ) : (
                                        <>
                                            Crear cuenta
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>

                            </form>

                            <Separator className="my-6" />

                            <div className="text-center text-sm text-muted-foreground">
                                ¿Ya tienes una cuenta?{" "}
                                <Button asChild variant="link" className="px-1 font-semibold">
                                    <Link href="/auth/login">Iniciar sesión</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <p className="text-center text-xs text-muted-foreground">
                        Al crear una cuenta, aceptas nuestros{" "}
                        <Button variant="link" className="px-1 h-auto text-xs">
                            Términos de Servicio
                        </Button>{" "}
                        y{" "}
                        <Button variant="link" className="px-1 h-auto text-xs">
                            Política de Privacidad
                        </Button>
                    </p>
                </div>
            </div>
        </main>
    );
}
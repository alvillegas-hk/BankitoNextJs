
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { isAuthenticated, mockLogin } from "@/app/lib/mock-auth";
import { Building2, Mail, Lock, ArrowRight, Github, Eye, EyeOff, Copy, Check, Loader2 } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedPassword, setCopiedPassword] = useState(false);

    useEffect(() => {
        if (isAuthenticated()) {
            router.replace("/home");
        }
    }, [router]);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const data = new FormData(e.currentTarget);
        const email = String(data.get("email") || "");
        const password = String(data.get("password") || "");

        const res = mockLogin(email, password);
        setLoading(false);

        if (!res.ok) return setError(res.message || "Credenciales inválidas");

        router.replace("/home");
    }

    const copyToClipboard = async (text: string, type: 'email' | 'password') => {
        try {
            // Intenta usar la API moderna del portapapeles
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                // Fallback para navegadores antiguos o contextos no seguros
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.position = "fixed";
                textArea.style.left = "-999999px";
                textArea.style.top = "-999999px";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand('copy');
                textArea.remove();
            }

            // Actualizar el estado según el tipo
            if (type === 'email') {
                setCopiedEmail(true);
                setTimeout(() => setCopiedEmail(false), 2000);
            } else {
                setCopiedPassword(true);
                setTimeout(() => setCopiedPassword(false), 2000);
            }
        } catch (err) {
            console.error('Error al copiar:', err);
        }
    };

    return (
        <main className="min-h-screen flex">
            {/* Panel Izquierdo - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/95 to-primary/80 p-12 flex-col justify-between relative overflow-hidden">
                {/* Patrón de fondo decorativo */}
                <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="p-2 bg-white/10 backdrop-blur-sm rounded-lg">
                            <Building2 className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">Bank Ito</h2>
                            <p className="text-white/80 text-sm">Sistema de Gestión Financiar</p>
                        </div>
                    </div>

                    <div className="space-y-6 max-w-md">
                        <h1 className="text-4xl font-bold text-white leading-tight">
                            Gestiona tu negocio de manera inteligente
                        </h1>
                        <p className="text-white/90 text-lg">
                            Accede a herramientas poderosas para administrar clientes,
                            transacciones y reportes en un solo lugar.
                        </p>
                    </div>
                </div>

                {/* Features */}
            </div>

            {/* Panel Derecho - Formulario */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo móvil */}
                    <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
                        <Building2 className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold">Bank Ito</span>
                    </div>

                    <Card className="border-2">
                        <CardHeader className="space-y-1 pb-4">
                            <CardTitle className="text-2xl font-bold">
                                Bienvenido de nuevo
                            </CardTitle>
                            <CardDescription>
                                Ingresa tus credenciales para acceder a tu cuenta
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={onSubmit} className="space-y-4">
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
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-medium">
                                            Contraseña
                                        </Label>
                                        <Button
                                            type="button"
                                            variant="link"
                                            className="px-0 text-xs h-auto"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Button>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-10 pr-10 h-11"
                                            required
                                            disabled={loading}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="absolute right-0 top-0 h-11 px-3 hover:bg-transparent"
                                            onClick={() => setShowPassword(!showPassword)}
                                            disabled={loading}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5 text-muted-foreground" />
                                            ) : (
                                                <Eye className="h-5 w-5 text-muted-foreground" />
                                            )}
                                        </Button>
                                    </div>
                                </div>

                                {error && (
                                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                                        <p className="text-sm text-destructive">{error}</p>
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    className="w-full h-11 text-base"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Ingresando...
                                        </>
                                    ) : (
                                        <>
                                            Ingresar
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>

                                <div className="relative my-6">
                                    <Separator />
                                </div>
                            </form>

                            <div className="mt-6">
                                <div className="p-4 bg-muted/50 rounded-lg border border-dashed">
                                    <p className="text-xs text-muted-foreground font-medium mb-3">
                                        🎯 Credenciales de prueba:
                                    </p>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2 p-2 rounded-md hover:bg-muted/70 transition-colors group">
                                            <div className="flex-1">
                                                <p className="text-xs text-muted-foreground mb-0.5">Email:</p>
                                                <p className="font-mono text-sm text-primary font-medium">
                                                    test@demo.com
                                                </p>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={() => copyToClipboard('test@demo.com', 'email')}
                                            >
                                                {copiedEmail ? (
                                                    <Check className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                        <div className="flex items-center justify-between gap-2 p-2 rounded-md hover:bg-muted/70 transition-colors group">
                                            <div className="flex-1">
                                                <p className="text-xs text-muted-foreground mb-0.5">Password:</p>
                                                <p className="font-mono text-sm text-primary font-medium">
                                                    123456
                                                </p>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={() => copyToClipboard('123456', 'password')}
                                            >
                                                {copiedPassword ? (
                                                    <Check className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Separator className="my-6" />

                            <div className="text-center text-sm text-muted-foreground">
                                ¿No tienes una cuenta?{" "}
                                <Button asChild variant="link" className="px-1 font-semibold">
                                    <Link href="/auth/register">Crear cuenta gratis</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <p className="text-center text-xs text-muted-foreground">
                        Al continuar, aceptas nuestros{" "}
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
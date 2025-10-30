// src/app/home/configuracion/page.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Bell,
    Lock,
    User,
    Globe,
    Palette,
    Shield,
    CreditCard,
    Mail,
    Smartphone,
    AlertTriangle,
    Check,
} from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Configuración</h1>
                <p className="text-muted-foreground mt-2">
                    Administra las preferencias de tu cuenta
                </p>
            </div>

            {/* Profile Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        <CardTitle>Perfil</CardTitle>
                    </div>
                    <CardDescription>
                        Información personal y datos de la cuenta
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nombre Completo</Label>
                            <Input id="name" defaultValue="Juan Pérez" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" defaultValue="juan@email.com" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Teléfono</Label>
                            <Input id="phone" defaultValue="+34 612 345 678" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="position">Cargo</Label>
                            <Select defaultValue="admin">
                                <SelectTrigger id="position">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="admin">Administrador</SelectItem>
                                    <SelectItem value="manager">Gerente</SelectItem>
                                    <SelectItem value="analyst">Analista</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <Button>Guardar Cambios</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Lock className="h-5 w-5" />
                        <CardTitle>Seguridad</CardTitle>
                    </div>
                    <CardDescription>
                        Gestiona la seguridad de tu cuenta
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Shield className="h-4 w-4 text-green-600" />
                                    <span className="font-medium">Autenticación de dos factores</span>
                                    <Badge variant="default" className="ml-2">Activa</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Protege tu cuenta con un código adicional
                                </p>
                            </div>
                            <Button variant="outline" size="sm">Configurar</Button>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Smartphone className="h-4 w-4 text-blue-600" />
                                    <span className="font-medium">Dispositivos de confianza</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Gestiona los dispositivos con acceso a tu cuenta
                                </p>
                            </div>
                            <Button variant="outline" size="sm">Ver dispositivos</Button>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-purple-600" />
                                    <span className="font-medium">Cambiar contraseña</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Actualiza tu contraseña regularmente
                                </p>
                            </div>
                            <Button variant="outline" size="sm">Cambiar</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        <CardTitle>Notificaciones</CardTitle>
                    </div>
                    <CardDescription>
                        Configura cómo y cuándo recibir notificaciones
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[
                        { icon: Mail, label: "Notificaciones por email", description: "Recibe actualizaciones en tu correo", checked: true },
                        { icon: Smartphone, label: "Notificaciones push", description: "Alertas en tiempo real en tu dispositivo", checked: true },
                        { icon: CreditCard, label: "Alertas de transacciones", description: "Notificación por cada movimiento", checked: false },
                        { icon: AlertTriangle, label: "Alertas de seguridad", description: "Avisos de actividad sospechosa", checked: true },
                    ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center gap-3">
                                <item.icon className="h-5 w-5 text-muted-foreground" />
                                <div className="space-y-1">
                                    <p className="font-medium">{item.label}</p>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            </div>
                            <Button
                                variant={item.checked ? "default" : "outline"}
                                size="sm"
                                className="min-w-[80px]"
                            >
                                {item.checked ? (
                                    <>
                                        <Check className="h-4 w-4 mr-1" />
                                        Activo
                                    </>
                                ) : (
                                    "Activar"
                                )}
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Appearance */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Palette className="h-5 w-5" />
                        <CardTitle>Apariencia</CardTitle>
                    </div>
                    <CardDescription>
                        Personaliza la interfaz según tus preferencias
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Tema</Label>
                        <Select defaultValue="system">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Claro</SelectItem>
                                <SelectItem value="dark">Oscuro</SelectItem>
                                <SelectItem value="system">Sistema</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Idioma</Label>
                        <Select defaultValue="es">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="es">Español</SelectItem>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="pt">Português</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Zona Horaria</Label>
                        <Select defaultValue="europe-madrid">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="europe-madrid">Madrid (UTC+1)</SelectItem>
                                <SelectItem value="america-newyork">New York (UTC-5)</SelectItem>
                                <SelectItem value="asia-tokyo">Tokyo (UTC+9)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-destructive">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <CardTitle className="text-destructive">Zona de Peligro</CardTitle>
                    </div>
                    <CardDescription>
                        Acciones irreversibles que afectan tu cuenta
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-destructive/50 rounded-lg">
                        <div className="space-y-1">
                            <p className="font-medium">Cerrar cuenta</p>
                            <p className="text-sm text-muted-foreground">
                                Elimina permanentemente tu cuenta y todos los datos asociados
                            </p>
                        </div>
                        <Button variant="destructive" size="sm">Cerrar Cuenta</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
// src/app/home/reportes/page.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { FileText, Download, Eye, Calendar, FileCheck, Loader2, AlertCircle, Plus } from "lucide-react";
import { mockReports, Report } from "@/app/lib/mock-data";

export default function ReportsPage() {
    const getStatusIcon = (status: Report["status"]) => {
        switch (status) {
            case "generado":
                return <FileCheck className="h-4 w-4 text-green-600" />;
            case "procesando":
                return <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />;
            case "error":
                return <AlertCircle className="h-4 w-4 text-red-600" />;
        }
    };

    const getStatusBadge = (status: Report["status"]) => {
        const variants = {
            generado: "default",
            procesando: "secondary",
            error: "destructive",
        } as const;

        const labels = {
            generado: "Generado",
            procesando: "Procesando",
            error: "Error",
        };

        return (
            <Badge variant={variants[status]} className="capitalize">
                {labels[status]}
            </Badge>
        );
    };

    const getTypeColor = (type: Report["type"]) => {
        const colors = {
            mensual: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
            trimestral: "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400",
            anual: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
        };
        return colors[type];
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Reportes</h1>
                    <p className="text-muted-foreground mt-2">
                        Genera y descarga informes financieros
                    </p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Generar Reporte
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Generar Nuevo Reporte</DialogTitle>
                            <DialogDescription>
                                Selecciona el tipo y período del reporte
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Tipo de Reporte</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un tipo" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mensual">Mensual</SelectItem>
                                        <SelectItem value="trimestral">Trimestral</SelectItem>
                                        <SelectItem value="anual">Anual</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Período</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un período" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2025-01">Enero 2025</SelectItem>
                                        <SelectItem value="2024-12">Diciembre 2024</SelectItem>
                                        <SelectItem value="2024-11">Noviembre 2024</SelectItem>
                                        <SelectItem value="q4-2024">Q4 2024</SelectItem>
                                        <SelectItem value="2024">Año 2024</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button className="w-full">
                                <FileText className="h-4 w-4 mr-2" />
                                Generar Reporte
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Reportes
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockReports.length}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Generados este año
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Último Reporte
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Enero 2025</div>
                        <p className="text-xs text-muted-foreground mt-1">Mensual</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Próximo Reporte
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Febrero 2025</div>
                        <p className="text-xs text-muted-foreground mt-1">En 10 días</p>
                    </CardContent>
                </Card>
            </div>

            {/* Reports Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mockReports.map((report) => (
                    <Card key={report.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-primary" />
                                    <Badge className={getTypeColor(report.type)}>
                                        {report.type}
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-1">
                                    {getStatusIcon(report.status)}
                                </div>
                            </div>
                            <CardTitle className="text-lg mt-2">{report.title}</CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-2">
                                <Calendar className="h-3 w-3" />
                                {formatDate(report.date)}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Tamaño:</span>
                                <span className="font-medium">{report.size}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Estado:</span>
                                {getStatusBadge(report.status)}
                            </div>

                            <div className="flex gap-2 pt-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1"
                                    disabled={report.status !== "generado"}
                                >
                                    <Eye className="h-4 w-4 mr-2" />
                                    Ver
                                </Button>
                                <Button
                                    size="sm"
                                    className="flex-1"
                                    disabled={report.status !== "generado"}
                                >
                                    <Download className="h-4 w-4 mr-2" />
                                    Descargar
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Acciones Rápidas</CardTitle>
                    <CardDescription>Operaciones comunes de reportes</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                        <FileText className="h-6 w-6" />
                        <span className="text-sm">Balance General</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                        <FileText className="h-6 w-6" />
                        <span className="text-sm">Estado de Resultados</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                        <FileText className="h-6 w-6" />
                        <span className="text-sm">Flujo de Caja</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                        <FileText className="h-6 w-6" />
                        <span className="text-sm">Análisis de Clientes</span>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
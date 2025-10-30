// src/app/home/estadisticas/page.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { TrendingUp, TrendingDown, ArrowRight, Download } from "lucide-react";
import { mockStatistics } from "@/app/lib/mock-data";
import { cn } from "@/lib/utils";

export default function StatisticsPage() {
    const formatNumber = (value: number, isBalance: boolean = false) => {
        if (isBalance) {
            return new Intl.NumberFormat("es-ES", {
                style: "currency",
                currency: "EUR",
                minimumFractionDigits: 2,
            }).format(value);
        }
        return new Intl.NumberFormat("es-ES").format(value);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Estadísticas</h1>
                    <p className="text-muted-foreground mt-2">
                        Métricas y análisis del rendimiento
                    </p>
                </div>
                <div className="flex gap-2">
                    <Select defaultValue="30d">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="7d">Últimos 7 días</SelectItem>
                            <SelectItem value="30d">Últimos 30 días</SelectItem>
                            <SelectItem value="90d">Últimos 90 días</SelectItem>
                            <SelectItem value="1y">Último año</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Exportar
                    </Button>
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mockStatistics.map((stat, index) => {
                    const isBalance = stat.label.includes("Balance") || stat.label.includes("Ingresos") || stat.label.includes("Egresos");

                    return (
                        <Card key={index} className="hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <CardDescription className="text-sm font-medium">
                                    {stat.label}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="text-3xl font-bold">
                                        {formatNumber(stat.value, isBalance)}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {stat.trend === "up" ? (
                                            <TrendingUp className="h-4 w-4 text-green-600" />
                                        ) : (
                                            <TrendingDown className="h-4 w-4 text-red-600" />
                                        )}
                                        <span
                                            className={cn(
                                                "text-sm font-medium",
                                                stat.trend === "up" ? "text-green-600" : "text-red-600"
                                            )}
                                        >
                      {stat.trend === "up" ? "+" : ""}
                                            {stat.change}%
                    </span>
                                        <span className="text-sm text-muted-foreground">
                      vs mes anterior
                    </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Charts Placeholder */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Evolución de Transacciones</CardTitle>
                        <CardDescription>Últimos 6 meses</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-lg">
                            <div className="text-center space-y-2">
                                <p className="text-muted-foreground">Gráfico de líneas</p>
                                <p className="text-xs text-muted-foreground">
                                    Aquí iría un gráfico con la evolución temporal
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Distribución por Tipo</CardTitle>
                        <CardDescription>Transacciones del mes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-lg">
                            <div className="text-center space-y-2">
                                <p className="text-muted-foreground">Gráfico de dona</p>
                                <p className="text-xs text-muted-foreground">
                                    Aquí iría un gráfico circular con la distribución
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Category Breakdown */}
            <Card>
                <CardHeader>
                    <CardTitle>Desglose por Categoría</CardTitle>
                    <CardDescription>Movimientos del período actual</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[
                            { category: "Nómina", amount: 25000, percentage: 42, color: "bg-green-500" },
                            { category: "Servicios", amount: 8500, percentage: 14, color: "bg-blue-500" },
                            { category: "Transferencias", amount: 15400, percentage: 26, color: "bg-purple-500" },
                            { category: "Compras", amount: 6800, percentage: 11, color: "bg-orange-500" },
                            { category: "Otros", amount: 4300, percentage: 7, color: "bg-gray-500" },
                        ].map((item, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className={cn("w-3 h-3 rounded-full", item.color)} />
                                        <span className="font-medium">{item.category}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">
                      {formatNumber(item.amount, true)}
                    </span>
                                        <Badge variant="secondary">{item.percentage}%</Badge>
                                    </div>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={cn("h-full transition-all", item.color)}
                                        style={{ width: `${item.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Quick Insights */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Insights Clave</CardTitle>
                        <CardDescription>Análisis automático del período</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-3 p-3 border rounded-lg">
                            <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Crecimiento Sostenido</p>
                                <p className="text-xs text-muted-foreground">
                                    Las transacciones aumentaron un 19% este mes, superando el promedio trimestral.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 border rounded-lg">
                            <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Nuevos Clientes</p>
                                <p className="text-xs text-muted-foreground">
                                    Se registraron 180 nuevos clientes, un incremento del 8.5% respecto al mes anterior.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 border rounded-lg">
                            <TrendingDown className="h-5 w-5 text-orange-600 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Optimización de Gastos</p>
                                <p className="text-xs text-muted-foreground">
                                    Los egresos se redujeron un 5.4%, mejorando la eficiencia operativa.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Comparativa Anual</CardTitle>
                        <CardDescription>vs mismo período año anterior</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { label: "Ingresos", current: 28450, previous: 24800, change: 14.7 },
                            { label: "Egresos", current: 18320, previous: 19650, change: -6.8 },
                            { label: "Transacciones", current: 12234, previous: 10280, change: 19.0 },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <p className="text-sm font-medium">{item.label}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Actual: {formatNumber(item.current, true)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {item.change > 0 ? (
                                        <TrendingUp className="h-4 w-4 text-green-600" />
                                    ) : (
                                        <TrendingDown className="h-4 w-4 text-red-600" />
                                    )}
                                    <span
                                        className={cn(
                                            "text-sm font-medium",
                                            item.change > 0 ? "text-green-600" : "text-red-600"
                                        )}
                                    >
                    {item.change > 0 ? "+" : ""}
                                        {item.change}%
                  </span>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
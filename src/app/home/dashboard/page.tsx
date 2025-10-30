// src/app/home/dashboard/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowUpRight, ArrowDownRight, DollarSign, Users, CreditCard, Activity } from "lucide-react";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { CustomersPieChart } from "@/components/charts/customers-pie-chart";
import { GrowthAreaChart } from "@/components/charts/growth-area-chart";
import { ProductsBarChart } from "@/components/charts/products-bar-chart";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                    Análisis detallado de métricas y rendimiento
                </p>
            </div>

            {/* Tarjetas de Métricas Principales */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Ingresos Totales
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                            <span className="text-green-500">+20.1%</span>
                            <span className="ml-1">desde el mes pasado</span>
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Clientes Activos
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2,350</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                            <span className="text-green-500">+180.1%</span>
                            <span className="ml-1">desde el mes pasado</span>
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Transacciones
                        </CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+12,234</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                            <span className="text-green-500">+19%</span>
                            <span className="ml-1">desde el mes pasado</span>
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Tasa de Actividad
                        </CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                            <span className="text-red-500">-4.1%</span>
                            <span className="ml-1">desde el mes pasado</span>
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Gráficos y Análisis */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Resumen de Ingresos</CardTitle>
                        <CardDescription>
                            Ingresos mensuales del último año
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <RevenueChart />
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                        <CardDescription>
                            Últimas transacciones realizadas
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            <div className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src="/avatars/01.png" alt="Avatar" />
                                    <AvatarFallback>JD</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Juan Pérez</p>
                                    <p className="text-sm text-muted-foreground">
                                        juan.perez@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$1,999.00</div>
                            </div>
                            <div className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarFallback>MG</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">María García</p>
                                    <p className="text-sm text-muted-foreground">
                                        maria.garcia@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$39.00</div>
                            </div>
                            <div className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarFallback>CR</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Carlos Rodríguez</p>
                                    <p className="text-sm text-muted-foreground">
                                        carlos.r@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$299.00</div>
                            </div>
                            <div className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarFallback>AL</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Ana López</p>
                                    <p className="text-sm text-muted-foreground">
                                        ana.lopez@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$99.00</div>
                            </div>
                            <div className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarFallback>PM</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Pedro Martínez</p>
                                    <p className="text-sm text-muted-foreground">
                                        pedro.m@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium text-green-600">+$599.00</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Sección Adicional de Análisis */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Distribución de Clientes</CardTitle>
                        <CardDescription>Por categoría de producto</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CustomersPieChart />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Tendencia de Crecimiento</CardTitle>
                        <CardDescription>Últimos 6 meses</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <GrowthAreaChart />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Productos Populares</CardTitle>
                        <CardDescription>Top 5 del mes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ProductsBarChart />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
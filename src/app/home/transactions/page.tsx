// src/app/home/transactions/page.tsx
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, MoreVertical, ArrowUpRight, ArrowDownRight, ArrowLeftRight } from "lucide-react";
import { mockTransactions, Transaction } from "@/app/lib/mock-data";
import { cn } from "@/lib/utils";

export default function TransactionsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState<string>("todas");

    const filteredTransactions = mockTransactions.filter((trx) => {
        const matchesSearch =
            trx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            trx.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === "todas" || trx.type === filterType;
        return matchesSearch && matchesType;
    });

    const getTypeIcon = (type: Transaction["type"]) => {
        switch (type) {
            case "ingreso":
                return <ArrowDownRight className="h-4 w-4 text-green-600" />;
            case "egreso":
                return <ArrowUpRight className="h-4 w-4 text-red-600" />;
            case "transferencia":
                return <ArrowLeftRight className="h-4 w-4 text-blue-600" />;
        }
    };

    const getStatusBadge = (status: Transaction["status"]) => {
        const variants = {
            completada: "default",
            pendiente: "secondary",
            rechazada: "destructive",
        } as const;

        return (
            <Badge variant={variants[status]} className="capitalize">
                {status}
            </Badge>
        );
    };

    const formatAmount = (amount: number, type: Transaction["type"]) => {
        const formatted = new Intl.NumberFormat("es-ES", {
            style: "currency",
            currency: "EUR",
        }).format(amount);

        return (
            <span
                className={cn(
                    "font-semibold",
                    type === "ingreso" && "text-green-600",
                    type === "egreso" && "text-red-600",
                    type === "transferencia" && "text-blue-600"
                )}
            >
        {type === "ingreso" ? "+" : "-"}
                {formatted}
      </span>
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString("es-ES", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Transacciones</h1>
                    <p className="text-muted-foreground mt-2">
                        Historial completo de movimientos
                    </p>
                </div>
                <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Ingresos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">€ 12,400</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            +12% vs mes anterior
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Egresos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">€ 8,650</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            -5% vs mes anterior
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Balance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">€ 3,750</div>
                        <p className="text-xs text-muted-foreground mt-1">Neto del mes</p>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Buscar por descripción o ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full sm:w-auto">
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filtrar: {filterType === "todas" ? "Todas" : filterType}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setFilterType("todas")}>
                                    Todas
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterType("ingreso")}>
                                    Ingresos
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterType("egreso")}>
                                    Egresos
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterType("transferencia")}>
                                    Transferencias
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Tipo</TableHead>
                                    <TableHead>Descripción</TableHead>
                                    <TableHead>Categoría</TableHead>
                                    <TableHead>Fecha</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead className="text-right">Monto</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredTransactions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                                            No se encontraron transacciones
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredTransactions.map((transaction) => (
                                        <TableRow key={transaction.id}>
                                            <TableCell className="font-mono text-sm">
                                                {transaction.id}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    {getTypeIcon(transaction.type)}
                                                    <span className="capitalize">{transaction.type}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{transaction.description}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{transaction.category}</Badge>
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {formatDate(transaction.date)}
                                            </TableCell>
                                            <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                                            <TableCell className="text-right">
                                                {formatAmount(transaction.amount, transaction.type)}
                                            </TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon-sm">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>Ver detalles</DropdownMenuItem>
                                                        <DropdownMenuItem>Descargar comprobante</DropdownMenuItem>
                                                        <DropdownMenuItem className="text-destructive">
                                                            Reportar problema
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
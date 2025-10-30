// src/app/home/clientes/page.tsx
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, UserPlus, Mail, Phone, Calendar, CreditCard } from "lucide-react";
import { mockClients, Client } from "@/app/lib/mock-data";
import { cn } from "@/lib/utils";

export default function CustomersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);

    const filteredClients = mockClients.filter((client) =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.accountNumber.includes(searchTerm)
    );

    const getStatusBadge = (status: Client["status"]) => {
        const config = {
            activo: { variant: "default" as const, label: "Activo" },
            inactivo: { variant: "secondary" as const, label: "Inactivo" },
            bloqueado: { variant: "destructive" as const, label: "Bloqueado" },
        };

        const { variant, label } = config[status];
        return <Badge variant={variant}>{label}</Badge>;
    };

    const formatBalance = (balance: number) => {
        return new Intl.NumberFormat("es-ES", {
            style: "currency",
            currency: "EUR",
        }).format(balance);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Clientes</h1>
                    <p className="text-muted-foreground mt-2">
                        Gestión de clientes del banco
                    </p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <UserPlus className="h-4 w-4 mr-2" />
                            Nuevo Cliente
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Agregar Nuevo Cliente</DialogTitle>
                            <DialogDescription>
                                Complete los datos del nuevo cliente
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nombre Completo</Label>
                                <Input id="name" placeholder="Juan Pérez López" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="juan@email.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Teléfono</Label>
                                <Input id="phone" placeholder="+34 612 345 678" />
                            </div>
                            <Button className="w-full">Crear Cliente</Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Clientes
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockClients.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Activos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {mockClients.filter((c) => c.status === "activo").length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Inactivos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">
                            {mockClients.filter((c) => c.status === "inactivo").length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Balance Total
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {formatBalance(
                                mockClients.reduce((sum, c) => sum + c.balance, 0)
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search and Table */}
            <Card>
                <CardHeader>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar por nombre, email o cuenta..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Cliente</TableHead>
                                    <TableHead>Contacto</TableHead>
                                    <TableHead>Número de Cuenta</TableHead>
                                    <TableHead>Balance</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Última Transacción</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredClients.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                            No se encontraron clientes
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredClients.map((client) => (
                                        <TableRow key={client.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarFallback>{getInitials(client.name)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <div className="font-medium">{client.name}</div>
                                                        <div className="text-sm text-muted-foreground">
                                                            {client.id}
                                                        </div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-1 text-sm">
                                                    <div className="flex items-center gap-2">
                                                        <Mail className="h-3 w-3 text-muted-foreground" />
                                                        {client.email}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Phone className="h-3 w-3 text-muted-foreground" />
                                                        {client.phone}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {client.accountNumber}
                                            </TableCell>
                                            <TableCell>
                        <span
                            className={cn(
                                "font-semibold",
                                client.balance > 10000 && "text-green-600",
                                client.balance === 0 && "text-muted-foreground"
                            )}
                        >
                          {formatBalance(client.balance)}
                        </span>
                                            </TableCell>
                                            <TableCell>{getStatusBadge(client.status)}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {client.lastTransaction
                                                    ? formatDate(client.lastTransaction)
                                                    : "Sin transacciones"}
                                            </TableCell>
                                            <TableCell>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => setSelectedClient(client)}
                                                        >
                                                            Ver más
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Detalles del Cliente</DialogTitle>
                                                        </DialogHeader>
                                                        {selectedClient && (
                                                            <div className="space-y-4 py-4">
                                                                <div className="flex items-center gap-4">
                                                                    <Avatar className="h-16 w-16">
                                                                        <AvatarFallback className="text-lg">
                                                                            {getInitials(selectedClient.name)}
                                                                        </AvatarFallback>
                                                                    </Avatar>
                                                                    <div>
                                                                        <h3 className="font-semibold text-lg">
                                                                            {selectedClient.name}
                                                                        </h3>
                                                                        <p className="text-sm text-muted-foreground">
                                                                            {selectedClient.id}
                                                                        </p>
                                                                    </div>
                                                                </div>

                                                                <div className="space-y-3">
                                                                    <div className="flex items-center gap-3 text-sm">
                                                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                                                        <span>{selectedClient.email}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-3 text-sm">
                                                                        <Phone className="h-4 w-4 text-muted-foreground" />
                                                                        <span>{selectedClient.phone}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-3 text-sm">
                                                                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                                                                        <span className="font-mono">
                                      {selectedClient.accountNumber}
                                    </span>
                                                                    </div>
                                                                    <div className="flex items-center gap-3 text-sm">
                                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                                        <span>
                                      Cliente desde {formatDate(selectedClient.joinDate)}
                                    </span>
                                                                    </div>
                                                                </div>

                                                                <div className="rounded-lg bg-muted p-4">
                                                                    <div className="text-sm text-muted-foreground mb-1">
                                                                        Balance Actual
                                                                    </div>
                                                                    <div className="text-2xl font-bold">
                                                                        {formatBalance(selectedClient.balance)}
                                                                    </div>
                                                                </div>

                                                                <div className="flex gap-2">
                                                                    <Button className="flex-1">Editar</Button>
                                                                    <Button variant="outline" className="flex-1">
                                                                        Ver Transacciones
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </DialogContent>
                                                </Dialog>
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
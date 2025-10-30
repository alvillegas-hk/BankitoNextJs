// src/lib/mock-data.ts
export interface Transaction {
    id: string;
    type: "ingreso" | "egreso" | "transferencia";
    amount: number;
    description: string;
    date: string;
    status: "completada" | "pendiente" | "rechazada";
    category: string;
    reference?: string;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    phone: string;
    balance: number;
    accountNumber: string;
    status: "activo" | "inactivo" | "bloqueado";
    joinDate: string;
    lastTransaction?: string;
}

export interface Report {
    id: string;
    title: string;
    type: "mensual" | "anual" | "trimestral";
    date: string;
    size: string;
    status: "generado" | "procesando" | "error";
}

export interface Statistic {
    label: string;
    value: number;
    change: number;
    trend: "up" | "down";
}

// Mock Transactions
export const mockTransactions: Transaction[] = [
    {
        id: "TRX001",
        type: "ingreso",
        amount: 5000,
        description: "Depósito de nómina",
        date: "2025-01-15T10:30:00",
        status: "completada",
        category: "Nómina",
        reference: "REF-2025-001",
    },
    {
        id: "TRX002",
        type: "egreso",
        amount: 1200,
        description: "Pago de servicios",
        date: "2025-01-14T15:45:00",
        status: "completada",
        category: "Servicios",
        reference: "REF-2025-002",
    },
    {
        id: "TRX003",
        type: "transferencia",
        amount: 3500,
        description: "Transferencia a Juan Pérez",
        date: "2025-01-14T09:20:00",
        status: "completada",
        category: "Transferencia",
        reference: "REF-2025-003",
    },
    {
        id: "TRX004",
        type: "ingreso",
        amount: 2400,
        description: "Pago de cliente",
        date: "2025-01-13T14:10:00",
        status: "completada",
        category: "Pago",
        reference: "REF-2025-004",
    },
    {
        id: "TRX005",
        type: "egreso",
        amount: 850,
        description: "Compra en supermercado",
        date: "2025-01-13T11:30:00",
        status: "pendiente",
        category: "Compras",
        reference: "REF-2025-005",
    },
    {
        id: "TRX006",
        type: "transferencia",
        amount: 1500,
        description: "Transferencia a María García",
        date: "2025-01-12T16:00:00",
        status: "completada",
        category: "Transferencia",
        reference: "REF-2025-006",
    },
];

// Mock Clients
export const mockClients: Client[] = [
    {
        id: "CLI001",
        name: "Juan Pérez López",
        email: "juan.perez@email.com",
        phone: "+34 612 345 678",
        balance: 15234.50,
        accountNumber: "ES79 2100 0813 4012 3456 7891",
        status: "activo",
        joinDate: "2023-03-15",
        lastTransaction: "2025-01-15",
    },
    {
        id: "CLI002",
        name: "María García Rodríguez",
        email: "maria.garcia@email.com",
        phone: "+34 623 456 789",
        balance: 8456.75,
        accountNumber: "ES79 2100 0813 4012 3456 7892",
        status: "activo",
        joinDate: "2023-05-20",
        lastTransaction: "2025-01-14",
    },
    {
        id: "CLI003",
        name: "Carlos Martínez Sánchez",
        email: "carlos.martinez@email.com",
        phone: "+34 634 567 890",
        balance: 23567.20,
        accountNumber: "ES79 2100 0813 4012 3456 7893",
        status: "activo",
        joinDate: "2023-01-10",
        lastTransaction: "2025-01-13",
    },
    {
        id: "CLI004",
        name: "Ana López Fernández",
        email: "ana.lopez@email.com",
        phone: "+34 645 678 901",
        balance: 5678.90,
        accountNumber: "ES79 2100 0813 4012 3456 7894",
        status: "inactivo",
        joinDate: "2023-07-22",
        lastTransaction: "2024-12-20",
    },
    {
        id: "CLI005",
        name: "Pedro González Díaz",
        email: "pedro.gonzalez@email.com",
        phone: "+34 656 789 012",
        balance: 12890.30,
        accountNumber: "ES79 2100 0813 4012 3456 7895",
        status: "activo",
        joinDate: "2023-09-05",
        lastTransaction: "2025-01-12",
    },
    {
        id: "CLI006",
        name: "Laura Ruiz Moreno",
        email: "laura.ruiz@email.com",
        phone: "+34 667 890 123",
        balance: 0,
        accountNumber: "ES79 2100 0813 4012 3456 7896",
        status: "bloqueado",
        joinDate: "2023-11-18",
        lastTransaction: "2024-11-30",
    },
];

// Mock Reports
export const mockReports: Report[] = [
    {
        id: "REP001",
        title: "Informe Mensual - Enero 2025",
        type: "mensual",
        date: "2025-01-31",
        size: "2.4 MB",
        status: "generado",
    },
    {
        id: "REP002",
        title: "Informe Anual - 2024",
        type: "anual",
        date: "2024-12-31",
        size: "15.8 MB",
        status: "generado",
    },
    {
        id: "REP003",
        title: "Informe Trimestral - Q4 2024",
        type: "trimestral",
        date: "2024-12-31",
        size: "5.2 MB",
        status: "generado",
    },
    {
        id: "REP004",
        title: "Informe Mensual - Diciembre 2024",
        type: "mensual",
        date: "2024-12-31",
        size: "2.1 MB",
        status: "generado",
    },
    {
        id: "REP005",
        title: "Informe Mensual - Noviembre 2024",
        type: "mensual",
        date: "2024-11-30",
        size: "1.9 MB",
        status: "generado",
    },
];

// Mock Statistics
export const mockStatistics: Statistic[] = [
    { label: "Transacciones Totales", value: 12234, change: 19, trend: "up" },
    { label: "Clientes Activos", value: 2350, change: 8.5, trend: "up" },
    { label: "Balance Total", value: 45231.89, change: 12.3, trend: "up" },
    { label: "Ingresos del Mes", value: 28450, change: 15.2, trend: "up" },
    { label: "Egresos del Mes", value: 18320, change: -5.4, trend: "down" },
    { label: "Transferencias", value: 8934, change: 22.1, trend: "up" },
];
"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { name: "Ahorros", sales: 4000 },
    { name: "Créditos", sales: 3000 },
    { name: "Inversiones", sales: 2000 },
    { name: "Seguros", sales: 2780 },
    { name: "Tarjetas", sales: 1890 },
];

export function ProductsBarChart() {
    return (
        <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data}>
                <XAxis
                    dataKey="name"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                    }}
                    formatter={(value: number) => [value.toLocaleString(), "Ventas"]}
                />
                <Bar
                    dataKey="sales"
                    fill="hsl(var(--primary))"
                    radius={[8, 8, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
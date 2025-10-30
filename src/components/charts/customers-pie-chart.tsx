"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const data = [
    { name: "Premium", value: 400, color: "hsl(var(--chart-1))" },
    { name: "Estándar", value: 300, color: "hsl(var(--chart-2))" },
    { name: "Básico", value: 200, color: "hsl(var(--chart-3))" },
    { name: "Nuevo", value: 100, color: "hsl(var(--chart-4))" },
];

export function CustomersPieChart() {
    return (
        <ResponsiveContainer width="100%" height={200}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={2}
                    dataKey="value"
                    label={(entry) => entry.name}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}
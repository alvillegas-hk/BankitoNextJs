"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const data = [
    { name: "Jun", growth: 40 },
    { name: "Jul", growth: 55 },
    { name: "Ago", growth: 45 },
    { name: "Sep", growth: 70 },
    { name: "Oct", growth: 65 },
    { name: "Nov", growth: 85 },
];

export function GrowthAreaChart() {
    return (
        <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis
                    dataKey="name"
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
                    formatter={(value: number) => [`${value}%`, "Crecimiento"]}
                />
                <Area
                    type="monotone"
                    dataKey="growth"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    fill="url(#colorGrowth)"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}
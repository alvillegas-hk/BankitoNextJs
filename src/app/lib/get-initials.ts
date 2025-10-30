// src/lib/get-initials.ts
export function getInitials(name?: string) {
    if (!name) return "U";
    return name
        .trim()
        .split(/\s+/)
        .map(n => n[0]!)
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

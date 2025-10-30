// src/lib/mock-auth.ts
export type MockUser = { id: string; name: string; email: string };

const MOCK_USER: MockUser = {
    id: "u_1",
    name: "Demo User",
    email: "test@demo.com",
};

export const TOKEN_KEY = "bf_token";
export const USER_KEY  = "bf_user";

// Helpers seguros para SSR
const isBrowser = () => typeof window !== "undefined" && !!window.localStorage;

const lsGet = (k: string) => {
    if (!isBrowser()) return null;
    try { return window.localStorage.getItem(k); } catch { return null; }
};

const lsSet = (k: string, v: string) => {
    if (!isBrowser()) return;
    try { window.localStorage.setItem(k, v); } catch {}
};

const lsRemove = (k: string) => {
    if (!isBrowser()) return;
    try { window.localStorage.removeItem(k); } catch {}
};

// API mock
export function mockLogin(email: string, password: string) {
    const ok = email === "test@demo.com" && password === "123456";
    if (!ok) return { ok: false, message: "Credenciales inválidas" };

    lsSet(TOKEN_KEY, "mock_token_demo");
    lsSet(USER_KEY, JSON.stringify(MOCK_USER));
    return { ok: true };
}

export function mockRegister(name: string, email: string, password: string) {
    return { ok: true, message: "Cuenta creada. Iniciá sesión." };
}

export function mockLogout() {
    lsRemove(TOKEN_KEY);
    lsRemove(USER_KEY);
}

export function isAuthenticated() {
    return Boolean(lsGet(TOKEN_KEY));
}

export function getCurrentUser(): MockUser | null {
    const raw = lsGet(USER_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw) as MockUser; } catch { return null; }
}

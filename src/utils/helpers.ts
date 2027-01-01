export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path = '') {
    const cleanPath = String(path).replace(/^\/+/, '');
    return cleanPath ? `${BASE}/${cleanPath}` : `${BASE}/`;
}

export const compose = <T extends object>(
    defaults: T,
    overrides: Partial<T> = {},
): T => ({
    ...defaults,
    ...overrides,
});
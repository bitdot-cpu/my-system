// src/config.js
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path = '') {
    const cleanPath = String(path).replace(/^\/+/, '');
    return cleanPath ? `${BASE}/${cleanPath}` : `${BASE}/`;
}
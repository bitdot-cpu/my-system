// Global variables src/env.d.ts
export { };

declare global {
    interface HTMLElementEventMap {
        'lcars:entry': CustomEvent<{ dataset: DOMStringMap }>;
    }
    interface DocumentEventMap {
        'lcars:entry': CustomEvent<{ dataset: DOMStringMap }>;
    }
}
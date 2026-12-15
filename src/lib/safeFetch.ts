// Safe fetch shim untuk lingkungan sandbox (Google AI Studio)
// di mana window.fetch bersifat getter-only dan tidak boleh di-assign ulang.

export const fetch: typeof globalThis.fetch = (...args) => globalThis.fetch(...args);
export const Headers = globalThis.Headers;
export const Request = globalThis.Request;
export const Response = globalThis.Response;

export default fetch;

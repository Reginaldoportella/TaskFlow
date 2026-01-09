// Jest setup file
process.env.DATABASE_URL =
  "postgresql://test:test@localhost:5432/taskflow_test";
process.env.JWT_SECRET = "test-secret-key";

// Minimal polyfills so Next.js server web imports work in Jest (Node env)
if (typeof globalThis.Headers === "undefined") {
  class SimpleHeaders {
    constructor(init = {}) {
      this.map = new Map();
      if (init instanceof SimpleHeaders) {
        for (const [k, v] of init.map) this.map.set(k, v);
      } else if (typeof init === "object") {
        for (const key of Object.keys(init))
          this.map.set(key.toLowerCase(), String(init[key]));
      }
    }
    get(key) {
      return this.map.get(key.toLowerCase()) || null;
    }
    has(key) {
      return this.map.has(key.toLowerCase());
    }
  }
  globalThis.Headers = SimpleHeaders;
}

if (typeof globalThis.Request === "undefined") {
  class SimpleRequest {
    constructor(input, init = {}) {
      if (input && input.url) this.url = String(input.url);
      else this.url = String(input || "http://localhost");
      this.method = init.method || "GET";
      this._body = init.body;
      this.headers = new globalThis.Headers(init.headers || {});
    }
    async json() {
      if (!this._body) return {};
      if (typeof this._body === "string") return JSON.parse(this._body);
      if (this._body instanceof Uint8Array)
        return JSON.parse(Buffer.from(this._body).toString());
      return this._body;
    }
  }
  globalThis.Request = SimpleRequest;
}

// Minimal Response / NextResponse polyfills used by Next internals
if (typeof globalThis.Response === "undefined") {
  class SimpleResponse {
    constructor(body, init = {}) {
      this._body = body;
      this.status = init.status || 200;
      this.headers = new globalThis.Headers(init.headers || {});
    }
    async json() {
      if (this._body === undefined || this._body === null) return null;
      if (typeof this._body === "string") return JSON.parse(this._body);
      return this._body;
    }
    text() {
      if (typeof this._body === "string") return this._body;
      return JSON.stringify(this._body);
    }
    static json(body, init = {}) {
      return new SimpleResponse(body, init);
    }
  }
  globalThis.Response = SimpleResponse;
}

if (typeof globalThis.NextResponse === "undefined") {
  globalThis.NextResponse = {
    json(body, init) {
      return new globalThis.Response(body, init || {});
    },
  };
}

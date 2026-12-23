export type ExpressHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface MockExpressRequest {
  method: ExpressHttpMethod;
  path: string;
  headers?: Record<string, string>;
  body?: unknown;
}

export interface MockExpressResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
  rawBody: string;
  durationMs: number;
  error?: string;
}

export interface MockExpressRunResult {
  ok: boolean;
  responses: MockExpressResponse[];
  logs: string[];
  durationMs: number;
  friendlyMessage: string;
  friendlyError?: string;
}

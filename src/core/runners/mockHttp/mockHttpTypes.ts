export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export const SUPPORTED_HTTP_METHODS: readonly HttpMethod[] = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
] as const;

export interface MockHttpRequest {
  method: HttpMethod | string;
  path: string;
  headers?: Record<string, string>;
  body?: string;
}

export interface MockHttpResponse {
  status: number;
  statusText: string;
  ok: boolean;
  headers: Record<string, string>;
  body: unknown;
  rawBody: string;
  durationMs: number;
  friendlyMessage: string;
  friendlyError?: string;
}

export interface MockProduct {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

export interface MockOrder {
  id: number;
  productoId: number;
  productoNombre: string;
  cantidad: number;
  total: number;
  estado: 'confirmado';
}

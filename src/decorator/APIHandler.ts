/**
 * Component Interface
 * Base interface for API handlers
 */

export interface Request {
  path: string;
  method: string;
  headers: Record<string, string>;
  body?: any;
}

export interface Response {
  statusCode: number;
  body: any;
  headers?: Record<string, string>;
}

export interface APIHandler {
  handle(request: Request): Promise<Response>;
}

/**
 * Decorator Pattern Implementation
 * Adds authentication checks to API handlers
 */

import { APIHandler, Request, Response } from './APIHandler';

export class AuthenticationDecorator implements APIHandler {
  private wrappedHandler: APIHandler;
  private validTokens: Set<string>;

  constructor(handler: APIHandler, validTokens: string[] = []) {
    this.wrappedHandler = handler;
    this.validTokens = new Set(validTokens);
  }

  /**
   * Handles the request with authentication check
   * Decorates the original handler with auth logic
   */
  async handle(request: Request): Promise<Response> {
    // Check for authentication token
    const authHeader = request.headers['authorization'];
    
    if (!authHeader) {
      return this.unauthorizedResponse('Missing authorization header');
    }

    // Extract token (assuming "Bearer <token>" format)
    const token = this.extractToken(authHeader);
    
    if (!token) {
      return this.unauthorizedResponse('Invalid authorization format');
    }

    // Validate token
    if (!this.isValidToken(token)) {
      return this.unauthorizedResponse('Invalid or expired token');
    }

    // Authentication successful, proceed with original handler
    console.log(`✓ Authentication successful for token: ${token.substring(0, 8)}...`);
    return this.wrappedHandler.handle(request);
  }

  /**
   * Extracts token from Authorization header
   */
  private extractToken(authHeader: string): string | null {
    const parts = authHeader.split(' ');
    if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
      return parts[1];
    }
    return null;
  }

  /**
   * Validates the token
   */
  private isValidToken(token: string): boolean {
    return this.validTokens.has(token);
  }

  /**
   * Creates an unauthorized response
   */
  private unauthorizedResponse(message: string): Response {
    return {
      statusCode: 401,
      body: {
        success: false,
        error: message
      },
      headers: {
        'WWW-Authenticate': 'Bearer'
      }
    };
  }

  /**
   * Adds a valid token to the authentication system
   */
  addValidToken(token: string): void {
    this.validTokens.add(token);
  }

  /**
   * Removes a token from the authentication system
   */
  revokeToken(token: string): void {
    this.validTokens.delete(token);
  }
}

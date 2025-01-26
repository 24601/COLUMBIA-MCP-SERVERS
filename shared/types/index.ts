/**
 * Common types shared across all MCP servers
 */

export interface McpServerConfig {
  name: string;
  version: string;
  capabilities?: {
    tools?: Record<string, McpTool>;
    resources?: Record<string, McpResource>;
  };
}

export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export interface McpResource {
  uri: string;
  name: string;
  description?: string;
  mimeType?: string;
}

export interface McpResponse<T = unknown> {
  content: Array<{
    type: 'text' | 'binary' | 'error';
    text?: string;
    data?: Buffer;
    error?: string;
  }>;
  metadata?: T;
}

export interface McpError {
  code: number;
  message: string;
  data?: unknown;
}

export interface McpRequest<T = unknown> {
  name: string;
  params: T;
}

export type McpHandler<T = unknown, R = unknown> = (
  request: McpRequest<T>
) => Promise<R>;

export interface McpServerOptions {
  port?: number;
  host?: string;
  env?: Record<string, string>;
}
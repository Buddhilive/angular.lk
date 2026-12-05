export type RegistryErrorCode =
  | 'REGISTRY_NOT_FOUND'
  | 'ITEM_NOT_FOUND'
  | 'INVALID_SCHEMA'
  | 'UNSAFE_TARGET'
  | 'CIRCULAR_DEPENDENCY'
  | 'NETWORK_ERROR'
  | 'CONFIG_NOT_FOUND'
  | 'INVALID_PACKAGE_NAME'
  | 'WORKSPACE_ERROR';

export class RegistryError extends Error {
  readonly code: RegistryErrorCode;
  readonly suggestion?: string;
  override readonly cause?: unknown;

  constructor(
    message: string,
    options: {
      code: RegistryErrorCode;
      suggestion?: string;
      cause?: unknown;
    }
  ) {
    super(message);
    this.name = 'RegistryError';
    this.code = options.code;
    this.suggestion = options.suggestion;
    this.cause = options.cause;
  }
}

export declare const SIGSTORE_PACKAGE: 'sigstore'
export declare const SIGSTORE_VERIFICATION_BOUNDARY: string
export declare const DEFAULT_TLOG_THRESHOLD: number
export declare const DEFAULT_CT_LOG_THRESHOLD: number

export declare class SigstoreUnavailableError extends Error {
  readonly code: 'SIGSTORE_NOT_INSTALLED'
  constructor(message?: string, cause?: unknown)
}

export interface SigstoreVerifyOptions {
  certificateIdentityURI: string | RegExp
  certificateIssuer: string
  tlogThreshold?: number
  ctLogThreshold?: number
  sigstore?: unknown
}

export interface SigstoreVerificationResult {
  ok: boolean
  fatal?: boolean
  reasons: string[]
  warnings: string[]
  error?: { code?: string; message: string }
}

export declare function loadSigstore(options?: { importer?: (specifier: string) => Promise<unknown> }): Promise<unknown>
export declare function selectProvenanceBundle(
  document: unknown,
  options?: { predicateType?: string },
): unknown
export declare function verifyBundle(
  bundle: unknown,
  options: SigstoreVerifyOptions,
): Promise<SigstoreVerificationResult>
export declare function verifyNpmAttestation(
  document: unknown,
  options: SigstoreVerifyOptions & { predicateType?: string },
): Promise<SigstoreVerificationResult>

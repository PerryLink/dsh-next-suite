export declare const DEFAULT_REGISTRY: string
export declare const VERIFICATION_BOUNDARY: string

export declare class ProvenanceError extends Error {
  readonly code: string
  constructor(code: string, message: string)
}

export interface ProvenanceSubject {
  name: string
  digest: Record<string, string>
}

export interface FetchedAttestation {
  name: string
  version: string
  url: string | null
  predicateType: string | null
  subject: ProvenanceSubject[]
  tarballSha512: string | null
  tarballDigestSource?: string
  raw?: unknown
}

export interface ProvenanceOptions {
  registry?: string
  repo?: string
  commit?: string
  tarballSha512?: string
  fetch?: typeof globalThis.fetch
}

export interface ProvenanceVerificationResult {
  ok: boolean
  reasons: string[]
  warnings: string[]
  cryptoVerified: false
  boundary: string
  attestation: FetchedAttestation
}

export declare function fetchAttestation(
  name: string,
  version: string,
  options?: ProvenanceOptions,
): Promise<FetchedAttestation>

export declare function verifyProvenance(
  attestation: FetchedAttestation,
  options?: Omit<ProvenanceOptions, 'registry' | 'fetch'>,
): ProvenanceVerificationResult

export declare function verifyPackage(
  name: string,
  version: string,
  options?: ProvenanceOptions,
): Promise<ProvenanceVerificationResult>

export declare function normalizeSha512(value: string): string
export declare function normalizeRepo(value: string): string

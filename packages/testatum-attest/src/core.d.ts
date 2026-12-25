export declare const SCHEMA = 'testatum/v1'
export declare const REVOCATION_SCHEMA = 'testatum/revocation/v1'
export declare const ALG_HMAC = 'hmac-sha256'
export declare const ALG_ED25519 = 'ed25519'
export declare const ALG = 'hmac-sha256'

export interface FileInput {
  path: string
  content?: string | Uint8Array
  sha256?: string
  size?: number | null
}

export interface ManifestEntry {
  path: string
  sha256: string
  size: number | null
}

export interface Manifest {
  files: ManifestEntry[]
  rootHash: string
}

export interface Signature {
  alg: 'hmac-sha256' | 'ed25519'
  sig: string
  keyId?: string
}

export interface Card {
  schema: 'testatum/v1'
  name: string
  version: string
  files: ManifestEntry[]
  rootHash: string
  createdAt: string
  signature?: Signature
}

export interface Revocation {
  schema: 'testatum/revocation/v1'
  name: string
  version: string
  rootHash: string
  reason: string
  revokedAt: string
}

export interface VerificationResult {
  ok: boolean
  reasons: string[]
}

export interface SignCardOptions {
  secret?: string | Uint8Array
  privateKey?: string | Uint8Array
  keyId?: string
}

export interface VerifyCardOptions {
  secret?: string | Uint8Array
  publicKey?: string | Uint8Array
  revocations?: unknown
  files?: FileInput[]
}

export declare function isPlainObject(value: unknown): value is Record<string, unknown>
export declare function canonicalJson(value: unknown): string
export declare function compareCodeUnits(a: string, b: string): number
export declare function sha256Hex(data: string | Uint8Array): string
export declare function normalizeManifestPath(filePath: string, field?: string): string
export declare function hashFiles(entries: FileInput[]): Manifest
export declare function createCard(input?: {
  name: string
  version: string
  files?: FileInput[]
  createdAt?: string
}): Card
export declare function signaturePayload(card: Card | Record<string, unknown>): string
export declare function generateEd25519KeyPair(): { publicKey: string; privateKey: string }
export declare function isDeprecatedSignatureAlg(card: unknown): boolean
export declare function signCardEd25519(
  card: Card | Record<string, unknown>,
  privateKeyOrOptions: string | Uint8Array | { privateKey: string | Uint8Array; keyId?: string },
): Signature
export declare function signCard(
  card: Card | Record<string, unknown>,
  secretOrOptions: string | Uint8Array | SignCardOptions,
): Signature
export declare function attachSignature(
  card: Card | Record<string, unknown>,
  signature: Signature,
): Card
export declare function verifyCardIntegrity(card: unknown): VerificationResult
export declare function verifyFiles(card: unknown, entries: FileInput[]): VerificationResult
export declare function verifyCard(
  card: unknown,
  secretOrOptions?: string | Uint8Array | VerifyCardOptions,
): VerificationResult
export declare function revokeCard(
  card: Card | Record<string, unknown>,
  input: { reason: string; revokedAt?: string },
): Revocation
export declare function isRevoked(card: unknown, list: unknown): boolean

import { SignJWT, jwtVerify, decodeJwt } from 'jose';
import { createAppLogger } from '@aap/logger';

const log = createAppLogger('auth');

// ─── JWT Helpers ──────────────────────────────────────────────────────────────

function getJwtSecret(): Uint8Array {
  const secret = process.env['JWT_SECRET'];
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET must be set and at least 32 characters');
  }
  return new TextEncoder().encode(secret);
}

export async function signJwt(
  payload: Record<string, unknown>,
  expiresIn = '1h',
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getJwtSecret());
}

export async function verifyJwt<T = Record<string, unknown>>(token: string): Promise<T> {
  const { payload } = await jwtVerify(token, getJwtSecret());
  return payload as T;
}

// ─── Shopify Session Token Verification ──────────────────────────────────────
/**
 * Verifies Shopify App Bridge session tokens (JWT issued by Shopify).
 * Used for embedded app authentication — replaces cookie-based auth.
 *
 * Shopify compliance: session tokens expire after 60s, must be re-fetched
 * by App Bridge. Never cache session tokens server-side.
 *
 * Docs: https://shopify.dev/docs/apps/auth/session-tokens
 */
export async function verifyShopifySessionToken(
  token: string,
  apiKey: string,
  apiSecret: string,
): Promise<{ shop: string; userId: string; dest: string }> {
  const secret = new TextEncoder().encode(apiSecret);
  const { payload } = await jwtVerify(token, secret, {
    issuer: `https://admin.shopify.com/store/`,
    audience: apiKey,
  });

  const shop = (payload['dest'] as string).replace('https://', '');
  const userId = payload['sub'] as string;
  const dest = payload['dest'] as string;

  log.debug({ shop, userId }, 'Session token verified');
  return { shop, userId, dest };
}

export { decodeJwt };

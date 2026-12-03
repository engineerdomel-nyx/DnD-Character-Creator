import { auth } from '../firebase';
import { resolveApiUrl } from './platformRuntime';

/**
 * Returns the current signed-in user's Firebase ID token, or null if signed out.
 */
export async function getCurrentIdToken(forceRefresh = false): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    return await user.getIdToken(forceRefresh);
  } catch {
    return null;
  }
}

/**
 * Drop-in wrapper around fetch() that automatically attaches the authenticated
 * user's Firebase ID token in the Authorization: Bearer header and resolves
 * `/api/...` paths cleanly across web and native mobile shells.
 */
export async function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = await getCurrentIdToken();
  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  const resolvedInput = typeof input === 'string' ? resolveApiUrl(input) : input;
  return fetch(resolvedInput, {
    ...init,
    headers,
  });
}

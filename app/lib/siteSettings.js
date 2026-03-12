const SETTINGS_API_URL =
  process.env.SETTINGS_API_URL ?? 'https://localhost:5000/api/vivecms/v1/settings';

/**
 * Fetches navbar and footer settings from the Optimizely CMS API.
 * Results are cached and revalidated every hour via Next.js fetch cache.
 *
 * For local development with a self-signed certificate, add the following
 * to your .env.local file (never in production):
 *   NODE_TLS_REJECT_UNAUTHORIZED=0
 */
export async function getSiteSettings() {
  try {
    const res = await fetch(SETTINGS_API_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`Settings API responded with status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error('[getSiteSettings] Failed to fetch site settings:', err.message);
    return null;
  }
}

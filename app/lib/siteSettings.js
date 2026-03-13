const SETTINGS_API_URL =
  process.env.SETTINGS_API_URL ?? 'https://localhost:5000/api/vivecms/v1/settings';

const CMS_BASE_URL = process.env.CMS_BASE_URL ?? 'https://localhost:5000';

/**
 * Prepends CMS_BASE_URL to any relative image path (starting with /).
 * Navigation URL fields (item.url, sub.url, etc.) are intentionally left unchanged.
 */
function prefixImageUrls(data) {
  const p = (url) => (url?.startsWith('/') ? `${CMS_BASE_URL}${url}` : (url ?? ''));

  return {
    ...data,
    navbar: data.navbar
      ? {
          ...data.navbar,
          logoImageUrl: p(data.navbar.logoImageUrl),
          items: data.navbar.items?.map((item) => ({
            ...item,
            megaMenuPreviews: item.megaMenuPreviews?.map((preview) => ({
              ...preview,
              previewImageUrl: p(preview.previewImageUrl),
            })) ?? [],
          })) ?? [],
        }
      : null,
    footer: data.footer
      ? {
          ...data.footer,
          logoImageUrl: p(data.footer.logoImageUrl),
        }
      : null,
  };
}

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

    const data = await res.json();
    return prefixImageUrls(data);
  } catch (err) {
    console.error('[getSiteSettings] Failed to fetch site settings:', err.message);
    return null;
  }
}

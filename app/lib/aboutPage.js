const ABOUT_API_URL =
  process.env.ABOUT_API_URL ?? 'https://localhost:5000/api/vivecms/v1/about';

const CMS_BASE_URL = process.env.CMS_BASE_URL ?? 'https://localhost:5000';

/**
 * Prepends CMS_BASE_URL to any relative image path (starting with /).
 */
function prefixImageUrls(data) {
  const p = (url) => (url?.startsWith('/') ? `${CMS_BASE_URL}${url}` : (url ?? ''));

  return {
    ...data,
    headerSection: data.headerSection
      ? { ...data.headerSection, backgroundImageUrl: p(data.headerSection.backgroundImageUrl) }
      : null,
    checkoutSection: data.checkoutSection
      ? { ...data.checkoutSection, imageUrl: p(data.checkoutSection.imageUrl) }
      : null,
    processSection: data.processSection
      ? { ...data.processSection, imageUrl: p(data.processSection.imageUrl) }
      : null,
    scheduleSection: data.scheduleSection
      ? { ...data.scheduleSection, imageUrl: p(data.scheduleSection.imageUrl) }
      : null,
    viveTrainerSection: data.viveTrainerSection
      ? {
          ...data.viveTrainerSection,
          galleryItems: data.viveTrainerSection.galleryItems?.map((item) => ({
            ...item,
            imageUrl: p(item.imageUrl),
            thumbnailUrl: p(item.thumbnailUrl),
          })) ?? [],
        }
      : null,
  };
}

/**
 * Fetches about page data from the Optimizely CMS API.
 * Results are cached and revalidated every hour via Next.js fetch cache.
 */
export async function getAboutPage() {
  try {
    const res = await fetch(ABOUT_API_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`About API responded with status ${res.status}`);
    }

    const data = await res.json();
    return prefixImageUrls(data);
  } catch (err) {
    console.error('[getAboutPage] Failed to fetch about page data:', err.message);
    return null;
  }
}

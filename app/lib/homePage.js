const HOME_API_URL =
  process.env.HOME_API_URL ?? 'https://localhost:5000/api/vivecms/v1/home';

const CMS_BASE_URL = process.env.CMS_BASE_URL ?? 'https://localhost:5000';

/**
 * Prepends CMS_BASE_URL to any relative image path (starting with /).
 */
function prefixImageUrls(data) {
  const p = (url) => (url?.startsWith('/') ? `${CMS_BASE_URL}${url}` : (url ?? ''));

  return {
    ...data,
    headingSection: data.headingSection
      ? {
          ...data.headingSection,
          leftImageUrl: p(data.headingSection.leftImageUrl),
          rightImageUrl: p(data.headingSection.rightImageUrl),
        }
      : null,
    servicesSection: data.servicesSection
      ? {
          ...data.servicesSection,
          items: data.servicesSection.items?.map((item) => ({
            ...item,
            backgroundImageUrl: p(item.backgroundImageUrl),
          })) ?? [],
        }
      : null,
    ourCustomersSection: data.ourCustomersSection
      ? {
          ...data.ourCustomersSection,
          leftImageUrl: p(data.ourCustomersSection.leftImageUrl),
          testimonials: data.ourCustomersSection.testimonials?.map((t) => ({
            ...t,
            thumbImageUrl: p(t.thumbImageUrl),
          })) ?? [],
        }
      : null,
    pricingSection: data.pricingSection
      ? {
          ...data.pricingSection,
          sectionIconUrl: p(data.pricingSection.sectionIconUrl),
        }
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
 * Fetches home page data from the Optimizely CMS API.
 * Results are cached and revalidated every hour via Next.js fetch cache.
 */
export async function getHomePage() {
  try {
    const res = await fetch(HOME_API_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`Home API responded with status ${res.status}`);
    }

    const data = await res.json();
    return prefixImageUrls(data);
  } catch (err) {
    console.error('[getHomePage] Failed to fetch home page data:', err.message);
    return null;
  }
}

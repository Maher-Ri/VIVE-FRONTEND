import { getHomePage } from './lib/homePage';
import HomeContent from './HomeContent';

export async function generateMetadata() {
  const data = await getHomePage();
  return {
    title: data?.seo?.metaTitle ?? 'Home – Vive | Fitness & Gym',
    description: data?.seo?.metaDescription ?? '',
    keywords: data?.seo?.metaKeywords ?? '',
  };
}

export default async function HomePage() {
  const data = await getHomePage();
  return (
    <HomeContent
      headingSection={data?.headingSection ?? null}
      ourClassesSection={data?.ourClassesSection ?? null}
      servicesSection={data?.servicesSection ?? null}
      ourCustomersSection={data?.ourCustomersSection ?? null}
      pricingSection={data?.pricingSection ?? null}
      scheduleSection={data?.scheduleSection ?? null}
      viveTrainerSection={data?.viveTrainerSection ?? null}
    />
  );
}

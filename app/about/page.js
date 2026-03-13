import { getAboutPage } from '../lib/aboutPage';
import AboutContent from './AboutContent';

export async function generateMetadata() {
  const data = await getAboutPage();
  return {
    title: data?.seo?.metaTitle ?? 'About Us – Vive | Fitness & Gym',
    description: data?.seo?.metaDescription ?? '',
    keywords: data?.seo?.metaKeywords ?? '',
  };
}

export default async function AboutPage() {
  const data = await getAboutPage();
  return (
    <AboutContent
      headerSection={data?.headerSection ?? null}
      checkoutSection={data?.checkoutSection ?? null}
      processSection={data?.processSection ?? null}
      scheduleSection={data?.scheduleSection ?? null}
      viveTrainerSection={data?.viveTrainerSection ?? null}
    />
  );
}

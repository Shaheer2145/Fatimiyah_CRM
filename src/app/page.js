import Hero from './components/Hero/Hero';
import AboutUs from './components/About/AboutUs';
import MedicalDepartments from './components/Medical/MedicalDepartments';
import Services247 from './components/Services/Services247';
import FAQ from './components/FAQ/FAQ';
import Stats from './components/Statistics/stats';
import Documentaries from './components/Documentaries/Documentaries';
import ScrollReveal from './components/ScrollReveal';
import { getPageById } from '../lib/cms/client';
import { pageIds } from '../lib/cms/pageIds';
import { getCmsPageMetadata } from '../lib/cms/metadata';

export async function generateMetadata() {
  return getCmsPageMetadata(pageIds.home);
}

function findBlock(layout, blockName, blockType) {
  return layout?.find(
    (block) => block.blockName === blockName && block.blockType === blockType,
  ) ?? null;
}

export default async function Home() {
  const data = await getPageById(pageIds.home);

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--page-background)] px-6 text-center">
        <p role="alert" className="max-w-xl text-base leading-7 text-[#555]">
          Homepage content is temporarily unavailable. Please try again shortly.
        </p>
      </main>
    );
  }

  const layout = data.layout ?? [];

  return (
    <main className="flex min-h-screen flex-col bg-[var(--page-background)]">
      <Hero data={data.hero ?? null} />
      <ScrollReveal><AboutUs data={findBlock(layout, 'about', 'content')} /></ScrollReveal>
      <ScrollReveal>
        <MedicalDepartments data={findBlock(layout, 'medical', 'archive')} />
      </ScrollReveal>
      <ScrollReveal>
      <Services247
        data={findBlock(layout, 'services', 'content')}
        useCmsMedia
        thumbnailImageOverride="/images/service-pharmacist-thumbnail.jpg"
      />
      </ScrollReveal>
      <ScrollReveal><Stats data={findBlock(layout, 'stats', 'archive')} /></ScrollReveal>
      <ScrollReveal><Documentaries data={findBlock(layout, 'documentaries', 'archive')} /></ScrollReveal>
      <ScrollReveal><FAQ data={findBlock(layout, 'faq', 'content')} useCmsMedia /></ScrollReveal>
    </main>
  );
}

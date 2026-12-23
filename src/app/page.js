import homepageFallback from '../data/homepage.json';
import { getPageById } from '../lib/cms/client';
import { pageIds } from '../lib/cms/pageIds';

import Hero from './components/Hero/Hero';
import AboutUs from './components/About/AboutUs';
import MedicalDepartments from './components/Medical/MedicalDepartments';
import Services247 from './components/Services/Services247';
import FAQ from './components/FAQ/FAQ';
import Stats from './components/Statistics/stats';
import Documentaries from './components/Documentaries/Documentaries';
import ScrollReveal from './components/ScrollReveal';

export const metadata = {
  title: 'Fatimiyah Hospital Karachi',
  description: 'Explore healthcare services, medical departments and specialists at Fatimiyah Hospital Karachi.',
};

function findBlock(layout, blockName, blockType) {
  return layout?.find(
    (block) => block.blockName === blockName && block.blockType === blockType,
  ) ?? null;
}

export default async function Home() {
  const cmsPage = await getPageById(pageIds.home);
  const isCmsPage = cmsPage?.id === pageIds.home;
  const data = isCmsPage ? cmsPage : homepageFallback;
  const layout = data.layout ?? [];

  return (
    <main className="flex min-h-screen flex-col bg-[var(--page-background)]">
      <Hero data={data.hero ?? null} />

      <ScrollReveal>
        <AboutUs data={findBlock(layout, 'about', 'content')} />
      </ScrollReveal>

      <ScrollReveal>
        <MedicalDepartments
          data={findBlock(layout, 'medical', 'archive')}
          useCmsMedia={isCmsPage}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Services247
          data={findBlock(layout, 'services', 'content')}
          useCmsMedia={isCmsPage}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Stats data={findBlock(layout, 'stats', 'archive')} />
      </ScrollReveal>

      <ScrollReveal>
        <Documentaries data={findBlock(layout, 'documentaries', 'archive')} />
      </ScrollReveal>

      <ScrollReveal>
        <FAQ data={findBlock(layout, 'faq', 'content')} />
      </ScrollReveal>
    </main>
  );
}

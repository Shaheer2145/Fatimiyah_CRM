
// import Hero from './components/Hero/Hero';
// import AboutUs from './components/About/AboutUs';
// import MedicalDepartments from './components/Medical/MedicalDepartments';
// import Services247 from './components/Services/Services247';
// import FAQ from './components/FAQ/FAQ';
// import Stats from './components/Statistics/stats';
// import Documentaries from './components/Documentaries/Documentaries';
// import ScrollReveal from './components/ScrollReveal';



// export const metadata = { title: 'Fatimiyah Hospital Karachi', description: 'Explore healthcare services, medical departments and specialists at Fatimiyah Hospital Karachi.' };

// export default async function Home() {
//   let heroData = null;
//   let aboutData = null;
//   let medicalData = null;
//   let serviceData = null;
//   let statsData = null;
//   let faqData = null;

//   const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
//   const res = await fetch(
//     `${baseUrl}/api/pages/699ec8f9ab2a9047c20669f3?depth=3&draft=false&locale=undefined&trash=false`,
//     { cache: 'no-store' }
//   );

//   if (res.ok) {

//     const data = await res.json();


//     heroData = data.hero || null;

//     const contentBlock = data.layout?.find((block) => block.blockType === 'content' && block.blockName === 'about');
//     aboutData = contentBlock || null;




//     const cardBlock = data.layout?.find((block) => block.blockType === 'archive');
//     medicalData = cardBlock || null;


//     const serviceBlock = data.layout?.find((block) => block.blockType === 'content' && block.blockName === 'services');
//     serviceData = serviceBlock || null;

//     const faqBlock = data.layout?.find((block) => block.blockType === 'content' && block.blockName === 'faq');
//     faqData = faqBlock || null;


//     const statsBlock = data.layout?.find((block) => block.blockType == 'archive' && block.blockName === 'stats');
//     statsData = statsBlock || null;




//   }


//   return (
//     <main className="flex min-h-screen flex-col bg-[var(--page-background)]">
//       <Hero data={heroData} />
//       <ScrollReveal><AboutUs data={aboutData} /></ScrollReveal>
//       <ScrollReveal><MedicalDepartments data={medicalData} /></ScrollReveal>
//       <ScrollReveal><Services247 data={serviceData} /></ScrollReveal>
//       <ScrollReveal><Stats data={statsData} /></ScrollReveal>
//       <ScrollReveal><Documentaries /></ScrollReveal>
//       <ScrollReveal><FAQ data={faqData} /></ScrollReveal>

//     </main>
//   );
// }



import homepageData from '../data/homepage.json';

import Hero from './components/Hero/Hero';
import AboutUs from './components/About/AboutUs';
import MedicalDepartments from './components/Medical/MedicalDepartments';
import Services247 from './components/Services/Services247';
import FAQ from './components/FAQ/FAQ';
import Stats from './components/Statistics/stats';
import Documentaries from './components/Documentaries/Documentaries';
import ScrollReveal from './components/ScrollReveal';

export default function HomepageStatic() {
  const data = homepageData;

  const heroData = data.hero || null;

  const aboutData =
    data.layout?.find(
      (block) =>
        block.blockType === 'content' &&
        block.blockName === 'about'
    ) || null;

  const medicalData =
    data.layout?.find(
      (block) =>
        block.blockType === 'archive' &&
        block.blockName === 'medical'
    ) || null;

  const serviceData =
    data.layout?.find(
      (block) =>
        block.blockType === 'content' &&
        block.blockName === 'services'
    ) || null;

  const faqData =
    data.layout?.find(
      (block) =>
        block.blockType === 'content' &&
        block.blockName === 'faq'
    ) || null;

  const statsData =
    data.layout?.find(
      (block) =>
        block.blockType === 'archive' &&
        block.blockName === 'stats'
    ) || null;

  return (
    <main className="flex min-h-screen flex-col bg-[var(--page-background)]">
      <Hero data={heroData} />

      <ScrollReveal>
        <AboutUs data={aboutData} />
      </ScrollReveal>

      <ScrollReveal>
        <MedicalDepartments data={medicalData} />
      </ScrollReveal>

      <ScrollReveal>
        <Services247 data={serviceData} />
      </ScrollReveal>

      <ScrollReveal>
        <Stats data={statsData} />
      </ScrollReveal>

      <ScrollReveal>
        <Documentaries />
      </ScrollReveal>

      <ScrollReveal>
        <FAQ data={faqData} />
      </ScrollReveal>
    </main>
  );
}
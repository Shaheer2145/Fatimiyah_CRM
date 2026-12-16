import Image from '../components/SiteImage';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import HeartbeatIcon from '../components/HeartbeatIcon';
import InfoCard from '../components/InfoCard/InfoCard';
import NewsSubscribe from './subscribe';

export const metadata = { title: 'News & Events | Fatimiyah Hospital', description: 'Read hospital news, community updates and health articles from Fatimiyah Hospital.' };

const articleCards = [
  { category: 'Cardiology', date: '10 July 2025', title: 'Understanding Blood Pressure and Heart Health', description: 'You might ignore the symptoms of high blood pressure, but it might lead to chronic heart diseases.', image: '/news/blood-pressure.png' },
  { category: 'Diabetes Care', date: '5 July 2025', title: 'Why Regular Screenings are Important', description: 'A condition caught early is almost always easier to treat. That is the entire purpose behind routine screening.', image: '/news/screening.png' },
  { category: 'Preventive Care', date: '28 June 2025', title: 'Managing Diabetes Through Diet and Lifestyle', description: 'Blood sugar responds to small, steady changes. Diet and daily activity often matter more than any single decision.', image: '/news/wellness.png' },
];

const newsCards = [
  { category: 'Inauguration', date: 'JUL 2025', title: 'Pediatric Health Screening Camp Highlights Key Child Health Concerns', description: "Discover key findings from Fatimiyah Hospital's pediatric health screening camp promoting early child healthcare.", image: '/news/pediatric-camp.png' },
  { category: 'Community', date: 'JUN 2025', title: 'Free Health Screening Camp Held Under Sehatmand Jamaat', description: 'The free health screening camp gave community members a chance to identify potential health concerns early.', image: '/news/community-camp.png' },
  { category: 'Achievement', date: 'MAY 2025', title: 'KPSIAJ and Fatimiyah Hospital Conduct Free Lab Testing Camp', description: 'In partnership with KPSIAJ, Fatimiyah Hospital ran a free lab camp at Kharadar, making essential tests accessible to the Jamaat.', image: '/news/lab-camp.png' },
];

const campaignCards = [
  { title: 'Breast Cancer Awareness Month', description: 'Early detection changes outcomes. This month, we focus on screening, self-checks, and open conversation.', image: '/news/breast-cancer.png' },
  { title: 'World Diabetes Day Screening Drive', description: 'Diabetes often develops unnoticed for years. Our screening drive aims to catch it before complications set in.', image: '/news/diabetes-day.png' },
  { title: 'Hepatitis Awareness & Vaccination Week', description: 'A short vaccination window this week, aimed at reducing hepatitis cases within the community we serve.', image: '/news/vaccination-week.png' },
];

const wellness = [
  { iconName: 'handHeart', title: 'Hand Hygiene & Infection Control', description: 'Something as simple as regular handwashing still ranks among the most effective ways to prevent illness.' },
  { iconName: 'syringe', title: 'Vaccination & Immunization', description: 'Vaccination not only protects you from the disease, but it also helps protect the community as well.' },
  { iconName: 'apple', title: 'Balanced Nutrition Habits', description: 'No supplement replaces a well-balanced diet. Immunity, energy, and health trace back to what is eaten daily.' },
  { iconName: 'clipboardCheck', title: 'Routine Health Checkups', description: 'Risk factors are far easier to manage when caught before symptoms appear. That is what an annual checkup is for.' },
];

function SectionHeading({ eyebrow, children, description, light = false }) {
  return <header className="mx-auto mb-14 max-w-[1792px] px-8 text-center sm:px-10 lg:px-16">
    <p className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">{eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
    <h2 className={`text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-[#2b2b2b]'}`}>{children}</h2>
    {description && <p className="mx-auto mt-3 max-w-3xl text-sm text-[#555] sm:text-base">{description}</p>}
  </header>;
}

function StoryCard({ item, variant = 'article' }) {
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_#0000000d] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_#00000018] motion-reduce:transform-none motion-reduce:transition-none">
    <div className={`${variant === 'campaign' ? 'h-[280px]' : 'h-[220px]'} relative w-full overflow-hidden`}>
      <Image src={item.image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />
    </div>
    <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
      {variant !== 'campaign' && <div className="mb-4 flex items-center gap-3 text-xs sm:text-sm"><span className="font-bold uppercase text-[#d0474f]">{item.category}</span><time className="text-[#555]">{item.date}</time></div>}
      <h3 className="mb-3 text-xl font-medium leading-snug text-[#2b2b2b] sm:text-2xl">{item.title}</h3>
      <p className="text-sm leading-6 text-[#555] sm:text-base">{item.description}</p>
      <Link href="/contact" className="mt-auto pt-5 text-sm font-semibold text-[#d0474f] transition-colors hover:text-[#ae343c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0474f]">{variant === 'campaign' ? 'Learn More' : 'Read More'} <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}

export default function NewsAndEventsPage() {
 return <main className="bg-[#fbfbfb] text-[#2b2b2b]">
  <PageHero title="Fatimiyah News & Events" description="Hospital updates, Health Camps, and Community News" image="/news/news-hero-background.png" breadcrumb={['News & Events']} variant="news" />
  <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="featured-story">
    <div className="mx-auto max-w-[1792px] px-5 sm:px-10 lg:px-16">
      <p id="featured-story" className="mb-12 flex items-center justify-center gap-2 text-center text-base font-semibold uppercase tracking-wide text-[#d0474f]">Featured Story <HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
      <article className="grid overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_#00000014] lg:min-h-[480px] lg:grid-cols-[1.49fr_1fr]">
       <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-full"><Image src="/news/featured-story-large.png" alt="Fatimiyah Hospital team at a community health event" fill priority sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover" /></div>
       <div className="flex flex-col items-start justify-center gap-6 p-6 sm:p-10 lg:p-12">
        <div className="flex items-center gap-3 text-sm"><span className="rounded bg-[#d0474f] px-3 py-1 font-bold uppercase text-white">Hospital News</span><time dateTime="2025-07-15" className="text-[#555]">15 July 2025</time></div>
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Trusted Clinical Partnerships to Support Community Health</h2>
        <p className="text-base leading-[1.65] text-[#555]">Fatimiyah Hospital regularly serves as the healthcare partner for community medical initiatives, providing clinical expertise, diagnostics, and specialist services to support better health outcomes.</p>
        <Link href="/contact" className="rounded-full bg-[#d0474f] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#b83c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">Read Full Story <span aria-hidden="true">→</span></Link>
       </div>
      </article>
    </div>
  </section>
  <section className="bg-[#f8fafc] py-16 sm:py-20 lg:py-[100px]" aria-labelledby="health-articles">
   <SectionHeading eyebrow="Health Articles">Health Insights &amp; Wellness Tips</SectionHeading>
   <div id="health-articles" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{articleCards.map(item => <StoryCard key={item.title} item={item}/>)}</div>
  </section>
  <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="wellness-heading">
   <SectionHeading eyebrow="Wellness Tips" description="Small habits, practiced consistently, protect health over the long run.">Preventive Care for Everyday Health</SectionHeading>
   <div className="mx-auto grid max-w-[1792px] grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-6 lg:px-16">{wellness.map(item => <InfoCard key={item.title} {...item} href="/contact" variant="wellness" actionLabel="Learn More" />)}</div>
  </section>
  <section className="bg-[#f8fafc] py-16 sm:py-20 lg:py-[100px]" aria-labelledby="latest-news"><SectionHeading eyebrow="Hospital Updates">Latest News From Fatimiyah Hospital</SectionHeading><div id="latest-news" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{newsCards.map(item=><StoryCard key={item.title} item={item}/>)}</div></section>
  <section className="bg-[#174c63] py-16 text-white sm:py-20 lg:py-[100px]" aria-labelledby="upcoming-events"><SectionHeading eyebrow="Mark Your Calendar" light>Upcoming Events</SectionHeading><article id="upcoming-events" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 rounded-2xl bg-white/10 p-6 sm:p-8 md:grid-cols-[100px_1fr_auto] md:items-center lg:px-8"><time dateTime="2026-08-16" className="flex w-fit flex-col items-center rounded-xl bg-white px-5 py-3 text-[#174c63]"><span className="text-4xl font-bold leading-none">16</span><span className="mt-1 font-semibold">Aug</span></time><div><h3 className="text-xl font-semibold sm:text-2xl">Sehatmand Jamaat: Neurosurgery Camp</h3><p className="mt-2 flex items-center gap-2 text-sm text-white/80"><MapPin aria-hidden="true" size={16}/>Fatimiyah Hospital</p><p className="mt-3 text-sm leading-6 text-white/85">A specialised neurosurgery camp under Sehatmand Jamaat, scheduled for 16th August 2026 at Fatimiyah Hospital.</p></div><Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#174c63] transition hover:bg-[#f3f6f8]">Register Now <span aria-hidden="true">→</span></Link></article></section>
  <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="campaigns"><SectionHeading eyebrow="Awareness Campaigns">Health Awareness Campaigns</SectionHeading><div id="campaigns" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{campaignCards.map(item=><StoryCard key={item.title} item={item} variant="campaign"/>)}</div></section>
  <NewsSubscribe/>
 </main>
}

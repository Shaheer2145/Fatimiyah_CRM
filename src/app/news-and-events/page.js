import Image from '../components/SiteImage';
import Link from 'next/link';
import PageHero from '../components/PageHero/PageHero';
import HeartbeatIcon from '../components/HeartbeatIcon';
import InfoCard from '../components/InfoCard/InfoCard';
import NewsSubscribe from './subscribe';
import { MapPin } from 'lucide-react';
import { getPageById } from '../../lib/cms/client';
import { pageIds } from '../../lib/cms/pageIds';
import { getCmsPageMetadata } from '../../lib/cms/metadata';

function richTextBlocks(value) {
  const readText = (node) => {
    if (!node || typeof node !== 'object') return '';
    if (Array.isArray(node)) return node.map(readText).join('');
    return `${typeof node.text === 'string' ? node.text : ''}${readText(node.children)}`;
  };

  return (value?.root?.children || [])
    .map((block) => ({ tag: block.tag || block.type, text: readText(block).trim() }))
    .filter(({ text }) => text);
}

function getPageLink(link) {
  if (link?.type === 'custom' && typeof link.url === 'string') return link.url;
  const slug = link?.reference?.value?.slug;
  return typeof slug === 'string' && slug ? `/${slug.replace(/^\/+/u, '')}` : null;
}

function formatDateOnly(value) {
  if (!value) return null;
  const timestamp = new Date(value);
  if (Number.isNaN(timestamp.getTime())) return null;
  return new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  }).format(timestamp);
}

function formatEventDate(value) {
  if (!value) return null;
  const timestamp = new Date(value);
  if (Number.isNaN(timestamp.getTime())) return null;

  const formatterOptions = { timeZone: 'Asia/Karachi' };
  return {
    day: new Intl.DateTimeFormat('en-PK', { ...formatterOptions, day: 'numeric' }).format(timestamp),
    month: new Intl.DateTimeFormat('en-PK', { ...formatterOptions, month: 'short' }).format(timestamp),
  };
}

function archiveItems(block) {
  return (block?.selectedDocs || []).flatMap(({ value }) => {
    if (!value?.title) return [];
    const itemLink = value.links?.[0]?.link || value.profileLink;
    const eventDate = value.eventDate;
    const hasEditorialDate = typeof value.date === 'string' && value.date.trim();
    const dateTime = value.publishedAt || eventDate || (!hasEditorialDate ? value.createdAt : null);
    return [{
      id: value.id || value.title,
      title: value.title,
      category: value.category,
      date: hasEditorialDate ? value.date.trim() : formatDateOnly(dateTime),
      dateTime,
      eventDateTime: eventDate,
      eventDateParts: formatEventDate(eventDate),
      location: value.location,
      description: value.description,
      image: value.icon?.url,
      imageAlt: value.icon?.alt || value.title,
      actionLabel: itemLink?.label,
      href: getPageLink(itemLink),
      newTab: itemLink?.newTab,
    }];
  });
}

function contentSection(block) {
  const arrayColumn = block?.columns?.find(({ type }) => type === 'array');
  const section = arrayColumn?.arraySection?.[0];
  return {
    headings: richTextBlocks(section?.mainBox),
    items: (section?.features || []).filter((item) => item?.title),
  };
}

function sectionTitle(headings, tag) {
  return headings.find((item) => item.tag === tag)?.text;
}

export async function generateMetadata() {
  return getCmsPageMetadata(pageIds.newsAndEvents);
}

function SectionHeading({ eyebrow, children, description, light = false, id }) {
  return <header className="mx-auto mb-14 max-w-[1792px] px-8 text-center sm:px-10 lg:px-16">
    <p className="mb-3 flex items-center justify-center text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">{eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
    <h2 id={id} className={`text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-[#2b2b2b]'}`}>{children}</h2>
    {description && <p className="mx-auto mt-3 max-w-3xl text-sm text-[#555] sm:text-base">{description}</p>}
  </header>;
}

function StoryCard({ item, variant = 'article', showAction = true }) {
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_#0000000d] transition-shadow duration-300 hover:shadow-[0_16px_36px_#00000018]">
    <div className={`${variant === 'campaign' ? 'h-[280px]' : 'h-[220px]'} relative w-full overflow-hidden`}>
      {item.image && <Image src={item.image} alt={item.imageAlt || ''} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />}
    </div>
    <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
      {variant !== 'campaign' && (item.category || item.date) && <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">{item.category && <span className="font-bold uppercase text-[#d0474f]">{item.category}</span>}{item.date && <time dateTime={item.dateTime || undefined} className="text-[#555]">{item.date}</time>}</div>}
      <h3 className="mb-3 text-xl font-medium leading-snug text-[#2b2b2b] sm:text-2xl">{item.title}</h3>
      <p className="text-sm leading-6 text-[#555] sm:text-base">{item.description}</p>
      {showAction && item.href && item.actionLabel && <Link href={item.href} target={item.newTab ? '_blank' : undefined} rel={item.newTab ? 'noreferrer' : undefined} className="mt-auto pt-5 text-sm font-semibold text-[#d0474f] transition-colors hover:text-[#ae343c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0474f]">{item.actionLabel} <span aria-hidden="true">→</span></Link>}
    </div>
  </article>;
}

export default async function NewsAndEventsPage() {
 const page = await getPageById(pageIds.newsAndEvents);
 if (!page) return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center"><p role="alert">News and events are temporarily unavailable. Please try again shortly.</p></main>;

 const layout = Array.isArray(page.layout) ? page.layout : [];
 const heroBlocks = richTextBlocks(page.hero?.richText);
 const hero = {
   title: sectionTitle(heroBlocks, 'h1') || page.title,
   description: heroBlocks.find(({ tag }) => tag === 'paragraph')?.text,
   image: page.hero?.media?.url,
 };
 const featuredBlock = layout.find(({ blockName }) => blockName === 'featuredStory');
 const featuredHeading = richTextBlocks(featuredBlock?.introContent).find(({ tag }) => tag === 'h4')?.text;
 const featuredStory = archiveItems(featuredBlock)[0];
 const articlesBlock = layout.find(({ blockName }) => blockName === 'healthArtifacts');
 const articleHeadings = richTextBlocks(articlesBlock?.introContent);
 const wellnessBlock = layout.find(({ blockName }) => blockName === 'wellnessTips');
 const wellnessSection = contentSection(wellnessBlock);
 const updatesBlock = layout.find(({ blockName }) => blockName === 'hospitalUpdates');
 const updatesHeadings = richTextBlocks(updatesBlock?.introContent);
 const eventsBlock = layout.find(({ blockName }) => blockName === 'eevnts');
 const eventsHeadings = richTextBlocks(eventsBlock?.introContent);
 const events = archiveItems(eventsBlock);
 const campaignBlock = layout.find(({ blockName }) => blockName === 'awarenessCampaign');
 const campaigns = contentSection(campaignBlock);
 const subscribeBlock = layout.find(({ blockType }) => blockType === 'cta');
 const subscribeContent = richTextBlocks(subscribeBlock?.richText);
 const subscribeLink = subscribeBlock?.links?.[0]?.link;

 return <main className="bg-[#fbfbfb] text-[#2b2b2b]">
  <PageHero title={hero.title} description={hero.description} image={hero.image} breadcrumb={['News & Events']} variant="news" />
  {featuredStory && <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="featured-story">
    <div className="mx-auto max-w-[1792px] px-5 sm:px-10 lg:px-16">
      {featuredHeading && <p id="featured-story" className="mb-12 flex items-center justify-center gap-2 text-center text-base font-semibold uppercase tracking-wide text-[#d0474f]">{featuredHeading}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>}
      <article className="grid overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_#00000014] lg:min-h-[480px] lg:grid-cols-[1.49fr_1fr]">
       {featuredStory.image && <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-full"><Image src={featuredStory.image} alt={featuredStory.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover" /></div>}
       <div className="flex flex-col items-start justify-center gap-6 p-6 sm:p-10 lg:p-12">
        {(featuredStory.category || featuredStory.date) && <div className="flex flex-wrap items-center gap-3 text-sm">{featuredStory.category && <span className="rounded bg-[#d0474f] px-3 py-1 font-bold uppercase text-white">{featuredStory.category}</span>}{featuredStory.date && <time dateTime={featuredStory.dateTime || undefined} className="text-[#555]">{featuredStory.date}</time>}</div>}
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{featuredStory.title}</h2>
        {featuredStory.description && <p className="text-base leading-[1.65] text-[#555]">{featuredStory.description}</p>}
        {featuredStory.href && featuredStory.actionLabel && <Link href={featuredStory.href} target={featuredStory.newTab ? '_blank' : undefined} rel={featuredStory.newTab ? 'noreferrer' : undefined} className="rounded-full bg-[#d0474f] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#b83c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">{featuredStory.actionLabel} <span aria-hidden="true">→</span></Link>}
       </div>
      </article>
    </div>
  </section>}
  {archiveItems(articlesBlock).length > 0 && <section className="bg-[#f8fafc] py-16 sm:py-20 lg:py-[100px]" aria-labelledby="health-articles">
   <SectionHeading eyebrow={sectionTitle(articleHeadings, 'h4')}>{sectionTitle(articleHeadings, 'h1')}</SectionHeading>
   <div id="health-articles" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{archiveItems(articlesBlock).map(item => <StoryCard key={item.id} item={item} showAction={false} />)}</div>
  </section>}
  {wellnessSection.items.length > 0 && <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="wellness-heading">
   <SectionHeading eyebrow={sectionTitle(wellnessSection.headings, 'h4')} description={sectionTitle(wellnessSection.headings, 'paragraph')}>{sectionTitle(wellnessSection.headings, 'h2')}</SectionHeading>
   <div className="mx-auto grid max-w-[1792px] grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-6 lg:px-16">{wellnessSection.items.map((item, index) => <InfoCard key={item.id || item.title} title={item.title} description={item.description} icon={item.icon?.url} href={getPageLink(item.link?.link)} variant="wellness" actionLabel={item.link?.link?.label || 'Learn More'} index={index} />)}</div>
  </section>}
  {archiveItems(updatesBlock).length > 0 && <section className="bg-[#f8fafc] py-16 sm:py-20 lg:py-[100px]" aria-labelledby="latest-news"><SectionHeading eyebrow={sectionTitle(updatesHeadings, 'h4')}>{sectionTitle(updatesHeadings, 'h1')}</SectionHeading><div id="latest-news" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{archiveItems(updatesBlock).map(item=><StoryCard key={item.id} item={item} showAction={false} />)}</div></section>}
  {events.length > 0 && <section id="upcoming-events" className="bg-[#174c63] py-16 text-white sm:py-20 lg:py-[100px]" aria-labelledby="upcoming-events-title">
    <SectionHeading id="upcoming-events-title" eyebrow={sectionTitle(eventsHeadings, 'h4')} light>{sectionTitle(eventsHeadings, 'h2')}</SectionHeading>
    <div className="mx-auto grid max-w-[1792px] gap-4 px-5 sm:px-10 lg:px-16">
      {events.map((event) => <article key={event.id} className="rounded-[10px] border border-white/10 bg-white/10 px-4 py-5 sm:px-[18px] sm:py-6">
        <div>
          {event.eventDateParts && <time dateTime={event.eventDateTime || event.dateTime || undefined} className="mb-4 inline-flex flex-col items-start text-left">
            <span className="text-[28px] font-bold leading-none">{event.eventDateParts.day}</span>
            <span className="mt-2 text-[9px] font-semibold uppercase leading-none tracking-wide text-[#d0474f]">{event.eventDateParts.month}</span>
          </time>}
          {!event.eventDateParts && event.date && <time dateTime={event.dateTime || undefined} className="mb-3 block text-sm font-semibold text-white/85">{event.date}</time>}
          <h3 className="text-[16px] font-semibold leading-[1.4]">{event.title}</h3>
          {event.location && <p className="mt-1 flex items-center gap-1 text-[10px] leading-[1.4] text-white/90">
            <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" strokeWidth={2} />
            <span>{event.location}</span>
          </p>}
          {event.description && <p className="mt-2 text-[10px] leading-[1.4] text-white/85">{event.description}</p>}
        </div>
        {event.href && event.actionLabel && <Link href={event.href} target={event.newTab ? '_blank' : undefined} rel={event.newTab ? 'noreferrer' : undefined} className="mt-4 inline-flex min-h-[30px] w-fit items-center justify-center gap-1 rounded-full bg-white px-5 py-1.5 text-[10px] font-semibold leading-none text-[#174c63] transition-colors hover:bg-[#f3f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {event.actionLabel}<span aria-hidden="true">→</span>
        </Link>}
      </article>)}
    </div>
  </section>}
  {campaigns.items.length > 0 && <section className="bg-white py-16 sm:py-20 lg:py-[100px]" aria-labelledby="campaigns"><SectionHeading eyebrow={sectionTitle(campaigns.headings, 'h4')}>{sectionTitle(campaigns.headings, 'h2')}</SectionHeading><div id="campaigns" className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8 lg:px-16">{campaigns.items.map((item) => { const link = item.link?.link; const href = getPageLink(link); return <StoryCard key={item.id || item.title} item={{title:item.title,description:item.description,image:item.icon?.url,imageAlt:item.icon?.alt || item.title,href,actionLabel:href ? link?.label || 'Learn More' : undefined,newTab:link?.newTab}} variant="campaign"/>; })}</div></section>}
  {subscribeBlock && <NewsSubscribe eyebrow={sectionTitle(subscribeContent, 'h4')} title={sectionTitle(subscribeContent, 'h1')} description={sectionTitle(subscribeContent, 'paragraph')} actionLabel={subscribeLink?.label} />}
 </main>
}

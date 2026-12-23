'use client';

import { useState } from 'react';
import Image from '../SiteImage';
import { Play } from 'lucide-react';
import heroImage from '../../assets/HeroImageORg.png';
import aboutImage from '../../assets/AboutSectionImage.png';
import screeningImage from '../../assets/articlemain.jpg';
import labImage from '../../assets/serviceImageORg.png';
import doctorImage from '../../assets/faqdoct.png';
import HeartbeatIcon from '../HeartbeatIcon';
import ScrollReveal from '../ScrollReveal';

const sampleVideo = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const featured = {
    category: 'Featured',
    title: 'Trusted Clinical Partnerships to Support Community Health',
    description: 'Fatimiyah Hospital regularly serves as the Healthcare Partner for Community Medical Initiatives, providing Clinical Expertise, Diagnostics, and Specialist Services to support better health outcomes.',
    image: heroImage,
};
const stories = [
    { category: 'Patient Stories', title: 'Sehatmand Jamaat — Pediatric Camp', description: 'Early Screening Can Make a Lasting Difference in a Child’s Health and Well-Being.', image: aboutImage },
    { category: 'Community', title: 'Sehatmand Jamaat — Health Screening Camp', description: 'Promoting Preventive Care Through Free Health Screening', image: screeningImage },
    { category: 'Innovation', title: 'Sehatmand Jamaat — Free Lab Tests', description: 'KPSIAJ Conducted Sehatmand Jamaat Lab Camp with Fatimiyah Hospital', image: labImage },
    { category: 'Specialist Insights', title: 'Sehatmand Jamaat — Neurosurgery Camp', description: 'Specialized Neurosurgery Camp Under Sehatmand Jamaat on 16th August 2026.', image: doctorImage },
];

function VideoPreview({ story, active, onPlay, featuredVideo = false }) {
    return (
        <div className={`relative min-w-0 overflow-hidden bg-[#d9e3e9] ${featuredVideo ? 'min-h-[clamp(360px,25vw,420px)] max-[768px]:min-h-0 max-[768px]:aspect-[1.84]' : 'aspect-[1.84]'}`}>
            {active ? (
                <video className="absolute inset-0 block h-full w-full bg-[#111] object-contain" controls autoPlay playsInline preload="none" aria-label={`Sample video: ${story.title}`}>
                    <source src={story.videoUrl || sampleVideo} type="video/mp4" />
                    Your browser does not support video playback.
                </video>
            ) : (
                <button
                    type="button"
                    className="group absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:outline-offset-[-4px] focus-visible:outline-[#174c63]"
                    onClick={onPlay}
                    aria-label={`Play sample video for ${story.title}`}
                >
                    <Image
                        src={story.image}
                        alt=""
                        fill
                        unoptimized={typeof story.image === 'string' && /^https?:\/\//.test(story.image)}
                        sizes={featuredVideo ? '(max-width: 768px) 90vw, 60vw' : '(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw'}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span aria-hidden="true" className={`absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white pl-[3px] text-[#d0474f] shadow-[0_4px_18px_rgba(0,0,0,.14)] transition-colors duration-200 group-hover:bg-[#d0474f] group-hover:text-white ${featuredVideo ? 'h-16 w-16' : 'h-[50px] w-[50px]'} motion-reduce:transition-none`}>
                        <Play size={featuredVideo ? 22 : 18} />
                    </span>
                </button>
            )}
        </div>
    );
}

function getMediaUrl(media) {
    if (!media?.url) return null;
    if (/^(https?:)?\/\//.test(media.url)) return media.url;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    return baseUrl ? new URL(media.url, baseUrl).toString() : media.url;
}

function getIntroText(data, index, fallback) {
    const children = data?.introContent?.root?.children;
    const text = children?.[index]?.children?.map((child) => child.text).filter(Boolean).join(' ');
    return text || fallback;
}

export default function Documentaries({ data }) {
    const [activeVideo, setActiveVideo] = useState(null);
    const apiStories = (data?.populatedData?.docs || data?.selectedDocs || [])
        .map((entry) => entry?.value || entry)
        .filter((story) => story?.title);
    const featuredStory = apiStories.find((story) => story.isFeatured) || apiStories[0];
    const featuredContent = featuredStory
        ? {
            category: featuredStory.category || 'Featured',
            title: featuredStory.title,
            description: featuredStory.description || '',
            image: getMediaUrl(featuredStory.icon) || heroImage,
            videoUrl: featuredStory.videoUrl,
        }
        : featured;
    const cardStories = featuredStory
        ? apiStories.filter((story) => story.id !== featuredStory.id).map((story) => ({
            category: story.category || 'Documentary',
            title: story.title,
            description: story.description || '',
            image: getMediaUrl(story.icon) || aboutImage,
            videoUrl: story.videoUrl,
        }))
        : stories;

    return (
        <section className="px-16 py-12 max-[1024px]:px-8 max-[1024px]:py-10 max-[768px]:px-5 max-[768px]:py-8 max-[520px]:px-4 max-[520px]:py-6" aria-labelledby="documentaries-heading">
            <div className="mx-auto max-w-[1792px] rounded-[24px] bg-[#e6f0fd] p-12 max-[1024px]:p-9 max-[768px]:rounded-[18px] max-[768px]:p-7 max-[520px]:px-5 max-[520px]:py-6">
                <p className="mb-[14px] flex items-center text-[16px] font-semibold leading-[1.5] text-[#d0474f]">{getIntroText(data, 0, 'Our Documentaries')}<HeartbeatIcon /></p>
                <h2 id="documentaries-heading" className="mb-[52px] text-[clamp(32px,2.7vw,48px)] font-semibold leading-[1.2] text-[#292929] max-[768px]:mb-7 max-[520px]:text-[28px]">{getIntroText(data, 1, 'Stories That Inspire & Educate')}</h2>
                <ScrollReveal as="article" className="grid grid-cols-[minmax(0,1.73fr)_minmax(0,1fr)] overflow-hidden rounded-[14px] bg-white shadow-[0_8px_24px_rgba(20,57,78,.08)] max-[768px]:grid-cols-1">
                    <VideoPreview story={featuredContent} featuredVideo active={activeVideo === 'featured'} onPlay={() => setActiveVideo('featured')} />
                    <div className="flex flex-col items-start justify-center gap-[18px] p-10 max-[1024px]:p-7 max-[520px]:gap-[14px] max-[520px]:p-6">
                        <span className="inline-flex w-fit items-center rounded-full bg-[#d0474f] px-3 py-[5px] text-[11px] font-semibold uppercase leading-[1.25] text-white">{featuredContent.category}</span>
                        <h3 className="text-[clamp(20px,1.5vw,26px)] font-medium leading-[1.4] text-[#292929]">{featuredContent.title}</h3>
                        <p className="text-[15px] leading-[1.55] text-[#555]">{featuredContent.description}</p>
                        <button type="button" className="min-h-[46px] font-[family-name:var(--font-poppins)] cursor-pointer rounded-[6px] border-0 bg-[#d0474f] px-7 py-[10px] text-[14px] font-semibold leading-[1.4] text-white hover:bg-[#b7353e] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#174c63]" onClick={() => setActiveVideo('featured')}>Watch Now <span aria-hidden="true">→</span></button>
                    </div>
                </ScrollReveal>
                <div className="mt-12 grid grid-cols-4 gap-6 max-[1024px]:mt-8 max-[1024px]:grid-cols-2 max-[1024px]:gap-5 max-[520px]:mt-6 max-[520px]:grid-cols-1 max-[520px]:gap-[18px]">
                    {cardStories.map((story, index) => (
                        <ScrollReveal as="article" className="min-w-0 overflow-hidden rounded-[14px] bg-white shadow-[0_8px_24px_rgba(20,57,78,.08)]" key={story.title}>
                            <VideoPreview story={story} active={activeVideo === index} onPlay={() => setActiveVideo(index)} />
                            <div className="flex flex-col items-start gap-[10px] p-5">
                                <span className="inline-flex w-fit items-center rounded-full bg-[#d0474f] px-3 py-[5px] text-[11px] font-semibold uppercase leading-[1.25] text-white">{story.category}</span>
                                <h3 className="text-[clamp(18px,1.3vw,24px)] font-medium leading-[1.4] text-[#292929]">{story.title}</h3>
                                <p className="text-[13px] leading-[1.55] text-[#555]">{story.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}


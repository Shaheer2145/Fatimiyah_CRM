'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import heroImage from '../../assets/HeroImageORg.png';
import aboutImage from '../../assets/AboutSectionImage.png';
import screeningImage from '../../assets/articlemain.jpg';
import labImage from '../../assets/serviceImageORg.png';
import doctorImage from '../../assets/faqdoct.png';
import styles from './Documentaries.module.css';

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
        <div className={`${styles.media} ${featuredVideo ? styles.featuredMedia : ''}`}>
            {active ? (
                <video className={styles.video} controls autoPlay playsInline preload="none" aria-label={`Sample video: ${story.title}`}>
                    <source src={sampleVideo} type="video/mp4" />
                    Your browser does not support video playback.
                </video>
            ) : (
                <>
                    <Image src={story.image} alt="" fill sizes={featuredVideo ? '(max-width: 768px) 90vw, 60vw' : '(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw'} className={styles.image} />
                    <button type="button" className={styles.play} onClick={onPlay} aria-label={`Play sample video for ${story.title}`}><Play size={featuredVideo ? 22 : 18} aria-hidden="true" /></button>
                </>
            )}
        </div>
    );
}

export default function Documentaries() {
    const [activeVideo, setActiveVideo] = useState(null);
    return (
        <section className={styles.section} aria-labelledby="documentaries-heading">
            <div className={styles.container}>
                <p className={styles.eyebrow}>Our Documentaries <span aria-hidden="true">⌁</span></p>
                <h2 id="documentaries-heading" className={styles.heading}>Stories That Inspire &amp; Educate</h2>
                <article className={styles.featured}>
                    <VideoPreview story={featured} featuredVideo active={activeVideo === 'featured'} onPlay={() => setActiveVideo('featured')} />
                    <div className={styles.featuredContent}>
                        <span className={styles.badge}>{featured.category}</span>
                        <h3 className={styles.featuredTitle}>{featured.title}</h3>
                        <p className={styles.description}>{featured.description}</p>
                        <button type="button" className={styles.watch} onClick={() => setActiveVideo('featured')}>Watch Now <span aria-hidden="true">→</span></button>
                    </div>
                </article>
                <div className={styles.grid}>
                    {stories.map((story, index) => (
                        <article className={styles.card} key={story.title}>
                            <VideoPreview story={story} active={activeVideo === index} onPlay={() => setActiveVideo(index)} />
                            <div className={styles.cardContent}>
                                <span className={styles.badge}>{story.category}</span>
                                <h3 className={styles.cardTitle}>{story.title}</h3>
                                <p className={styles.cardDescription}>{story.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

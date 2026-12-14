'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const styles = {
    newsSection: 'mx-auto w-full rounded-[24px] bg-white px-16 py-20 max-[768px]:px-6 max-[768px]:py-[60px] max-[425px]:px-4 max-[425px]:py-10',
    newsWrapper: 'mx-auto w-full max-w-[1792px] rounded-[24px] bg-[#f2ecec] p-[60px] max-[1440px]:p-12 max-[768px]:p-8 max-[425px]:p-6',
    headerRow: 'mb-12 flex flex-col items-start gap-2 max-[768px]:items-center max-[768px]:text-center',
    subHead: 'flex items-center text-[18px] font-semibold leading-[1.4] text-[#d0474f] max-[768px]:text-[16px]',
    sectionTitle: 'text-[56px] font-semibold leading-[1.1] text-black max-[1600px]:text-[48px] max-[1440px]:text-[42px] max-[768px]:text-[36px] max-[425px]:text-[30px] max-[375px]:text-[26px] max-[320px]:text-[24px]',
    contentGrid: 'flex items-start justify-between gap-10 max-[1024px]:flex-col max-[1024px]:gap-[60px]',
    featuredArticle: 'flex w-full flex-[1.2] flex-col items-start gap-6 max-[1024px]:max-w-full',
    featuredImagePlaceholder: 'relative aspect-[667/500] h-[500px] w-full overflow-hidden rounded-[16px] bg-cover bg-center bg-no-repeat shadow-[0_10px_30px_rgba(0,0,0,.05)] max-[1024px]:h-[450px] max-[768px]:h-[350px] max-[425px]:h-[240px] max-[375px]:h-[200px] max-[320px]:h-[180px]',
    featuredContent: 'flex w-full flex-col gap-3',
    featuredTitle: 'text-[28px] font-semibold leading-[1.3] tracking-[-.01em] text-black max-[425px]:text-[22px]',
    excerpt: 'w-full max-w-[724px] text-[16px] font-normal leading-[1.6] text-[#444] max-[425px]:text-[15px]',
    readMore: 'flex items-center gap-2 text-[16px] font-semibold leading-[1.6] text-[#d0474f] transition-[gap] duration-300 hover:gap-3 max-[1024px]:text-[12px]',
    newsList: 'flex w-full flex-1 flex-col gap-8 max-[1024px]:grid max-[1024px]:grid-cols-2 max-[1024px]:gap-6 max-[850px]:grid-cols-1',
    newsItem: 'flex items-start gap-5 rounded-[16px] bg-transparent p-4 transition-[background,transform,opacity] duration-300 hover:scale-[1.02] hover:bg-white/50 max-[1024px]:flex-col max-[1024px]:p-0 max-[850px]:flex-row max-[850px]:items-center max-[768px]:gap-4 max-[425px]:flex-col max-[425px]:items-start max-[425px]:gap-3 motion-reduce:transition-none',
    thumbnail: 'relative h-[200px] w-[280px] shrink-0 overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat shadow-[0_4px_12px_rgba(0,0,0,.05)] max-[1440px]:h-[130px] max-[1440px]:w-[180px] max-[1024px]:h-[200px] max-[1024px]:w-full max-[850px]:h-[130px] max-[850px]:w-[180px] max-[768px]:h-[100px] max-[768px]:w-[140px] max-[425px]:h-[180px] max-[425px]:w-full max-[375px]:h-[160px] max-[320px]:h-[140px]',
    coverImage: 'absolute inset-0 h-full w-full object-cover',
    itemContent: 'flex w-full flex-col gap-2 max-[1024px]:gap-[6px] max-[768px]:gap-0.5',
    readtime: 'flex items-center justify-between gap-3',
    itemTitle: 'text-[24px] font-semibold leading-[1.3] text-black max-[1024px]:text-[18px] max-[768px]:text-[16px] max-[425px]:text-[17px]',
    itemDate: 'whitespace-nowrap text-[14px] font-normal text-[#8b8b8b] max-[1024px]:text-[12px]',
    itemExcerpt: 'line-clamp-2 text-[16px] font-normal leading-[1.5] text-[#141414] max-[1024px]:text-[12px] max-[320px]:line-clamp-3',
};



const NewsRoom = ({ data }) => {
    const newsRef = useRef(null);
    const newsVisible = useInView(newsRef, { once: true });
    if (data) {
        console.log("News Room has got the connection", data);
    } else {
        console.error("News Room not found", null);
    }
    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

    const introContent = data?.introContent || data?.mainBox;



    const newsItems = data?.populatedData?.docs || data?.selectedDocs || [];


    const displayNews = newsItems.map((item) => {
        const doc = item.value ? item.value : item;
        return {
            title: doc.title,
            excerpt: doc.excerpt || "Read More...",
            readtime: doc.readtime || "2 min ago",
            image: doc.image,
            slug: doc.slug,
            desc: doc.description,
        };
    });


    const finalData = displayNews.length > 0 && displayNews[0].title !== undefined
        ? displayNews
        : "no dept";
    const mainNews = newsItems[0];
    // console.log(mainNews, "mainNews");
    const sideNews = newsItems.slice(1, 4);
    // console.log(sideNews, "sideNews");

    // console.log("--- Debugging Medical Block ---");
    // console.log("Block Type:", data.blockType); // Should be "archive"
    // console.log("Populated Docs Count:", displayNews.length);




    const renderContent = (content, typeToRender) => {
        if (!content?.root?.children) return null;
        return content?.root?.children
            .filter((block) => block.type === typeToRender)
            .map((block, i) => {
                if (block.type === 'heading') {
                    return (
                        <div key={i} className={styles.sectionTitle}>
                            {block.children?.map((child, j) => child.text)}
                        </div>
                    )
                }
                if (block.type === 'paragraph') {
                    return (
                        <div key={i} className={styles.subHead}>
                            {block.children?.map((child, j) => child.text)}
                        </div>
                    )
                }

            })
    }
    return (
        <section className={styles.newsSection}>
            <div className={styles.newsWrapper}>
                <div className={styles.headerRow}>
                    <p className={styles.subHead}>{renderContent(introContent, 'paragraph')}
                        <svg xmlns="http://www.w3.org/2000/svg" width="45" height="16" viewBox="0 0 45 16" fill="none" className={styles.svgSetting}>
                            <path d="M0.5 7.3505C2.96533 7.3505 7.41736 7.3505 9.78826 6.93199C13.5507 6.26785 13.5669 3.52892 13.8021 3.02344C14.0581 2.4733 14.4679 4.24637 14.76 4.97228C15.0937 5.80166 15.1319 6.58232 15.3665 7.22731C15.6034 7.87853 15.7959 8.71535 15.9337 9.38147C16.0638 10.0103 16.5772 10.5682 16.6968 11.1141C16.8817 11.9578 16.9314 8.96658 17.2036 8.13801C17.4483 7.39308 18.3369 6.83114 18.7093 6.12516C19.1231 5.3409 19.51 4.45654 19.7657 3.62918C19.8745 3.27715 20.059 2.96366 20.215 2.88152C21.1168 2.40683 20.723 4.93001 21.0169 5.67705C21.3145 6.43371 21.5442 7.34567 21.682 8.29321C21.8033 9.12698 22.2856 9.64297 22.776 10.2668C22.9032 10.4286 22.9519 10.6479 23.0306 10.5911C23.8745 9.9816 23.6159 8.28295 24.6113 6.85227C25.3581 5.77892 25.8848 4.85753 26.1593 4.07244C26.4473 3.24861 26.4338 2.68223 26.4532 2.45999C26.5551 1.28927 27.8767 7.00989 28.407 9.09643C28.7116 10.2948 29.2071 11.3315 29.5807 12.1184C30.0374 13.0802 30.3814 14.1494 30.7521 15.0541C30.9134 15.4478 31.0841 15.6797 31.1832 15.3246C31.5372 14.0566 31.4771 12.3497 31.8273 10.8049C32.2678 8.86136 33.001 6.79732 33.4303 5.02784C33.8526 3.28769 34.2914 2.44429 34.6252 0.854179C34.6973 0.510729 34.7231 0.308843 34.8205 0.764195C35.6102 4.45716 35.3871 7.18382 35.5056 7.95201C35.531 8.11663 35.6218 8.27329 35.7971 8.29563C36.795 8.42277 37.2641 7.0727 37.6354 6.60587C37.9298 6.23583 38.2812 7.38915 38.5346 7.59086C39.0734 8.01972 39.6104 6.82751 39.8837 6.84684C40.172 6.86722 40.4304 7.3493 40.9765 7.51054C42.3051 7.47129 43.5592 7.43143 44.0079 7.37104C44.2243 7.3505 44.4179 7.3505 44.5 7.47129" stroke="#D0474F" strokeLinecap="round" />
                        </svg>
                    </p>

                    <h2 className={styles.sectionTitle}>{renderContent(introContent, 'heading')}</h2>
                </div>

                <div ref={newsRef} className={styles.contentGrid}>
                    {/* Featured Article (Left) */}
                    {mainNews && (
                        <div className={`${styles.featuredArticle} transition-[opacity,transform] duration-[600ms] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${newsVisible ? 'translate-x-0 opacity-100' : '-translate-x-[50px] opacity-0'}`}>

                            <div className={styles.featuredImagePlaceholder}>
                                {(mainNews.value.icon?.url || mainNews.value.image?.url) && <img className={styles.coverImage} src={`${PAYLOAD_URL}${mainNews.value.icon?.url || mainNews.value.image?.url}`} alt="" />}
                            </div>
                            <div className={styles.featuredContent}>
                                <h3 className={styles.featuredTitle}>{mainNews.value.title}</h3>
                                <p className={styles.excerpt}>
                                    {mainNews.value.description || mainNews.value.desc || mainNews.value.excerpt}
                                </p>
                                <Link href="/" className={styles.readMore}>{mainNews.value.readtime || "Read More.."}</Link>
                            </div>

                        </div>
                    )}

                    {/* News List (Right) */}
                    <div className={styles.newsList}>
                        {sideNews.map((item, index) => {
                            const imageUrl = item.value.icon?.url || item.value.image?.url;
                            return (
                                <div
                                    key={item}
                                    className={`${styles.newsItem} motion-reduce:transform-none motion-reduce:opacity-100 ${newsVisible ? 'translate-x-0 opacity-100' : 'translate-x-[50px] opacity-0'}`}
                                >
                                    <div className={styles.thumbnail}>
                                        {imageUrl && <img className={styles.coverImage} src={`${PAYLOAD_URL}${imageUrl}`} alt="" />}
                                    </div>
                                    <div className={styles.itemContent}>
                                        <div className={styles.readtime}>
                                            <h4 className={styles.itemTitle}>{item.value.title}</h4>
                                            <span className={styles.itemDate}>{item.value.readtime || "2 min ago"}</span>
                                        </div>
                                        <p className={styles.itemExcerpt}>
                                            {item.value.description || item.value.desc || item.value.excerpt}
                                        </p>
                                        <Link href={`/`} className={styles.readMore}>{item.value.excerpt || "Read More..."}</Link>

                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section >
    );
};

export default NewsRoom;

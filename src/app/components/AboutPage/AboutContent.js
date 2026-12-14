'use client';

import Image from '../SiteImage';
const styles = {
    heroSection: 'relative mt-6 w-full px-16 max-[1440px]:px-10 max-[768px]:px-6',
    heroFrame: 'relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-[20px]',
    heroImageWrapper: 'relative flex h-[480px] w-full items-center justify-center bg-cover bg-center max-[1024px]:h-[400px] max-[768px]:h-[320px] max-[425px]:h-[280px]',
    heroBackgroundImage: 'absolute inset-0 h-full w-full object-cover',
    heroContent: 'relative z-[2] max-w-[800px] p-5 text-white',
    heroHeadline: 'mb-4 text-[56px] font-bold leading-[1.2] text-shadow-[0_4px_10px_rgba(0,0,0,.1)] max-[1024px]:text-[42px] max-[768px]:text-[32px] max-[425px]:text-[28px]',
    heroSubhead: 'text-[20px] font-normal opacity-90 max-[768px]:text-[16px]',
    vm_section: 'overflow-hidden bg-white py-[100px] max-[768px]:py-[60px]',
    vm_container: 'mx-auto flex max-w-[1600px] items-center justify-between gap-20 px-16 max-[1440px]:gap-10 max-[1440px]:px-10 max-[1024px]:flex-col max-[768px]:px-6',
    vm_leftContent: 'flex max-w-[700px] flex-1 flex-col gap-16 max-[1024px]:max-w-full max-[1024px]:gap-10',
    vm_textBlock: 'flex flex-col gap-4',
    vm_title: 'text-[40px] font-semibold leading-[1.3] tracking-[.72px] text-black max-[1440px]:text-[36px] max-[768px]:text-[28px] max-[425px]:text-[24px]',
    vm_desc: 'text-[16px] font-normal leading-7 tracking-[.24px] text-[#141414] max-[425px]:text-[14px] max-[425px]:leading-[1.6]',
    vm_rightContent: 'relative flex flex-1 justify-end max-[1024px]:mt-10 max-[1024px]:w-full max-[1024px]:justify-center',
    cv_section: 'bg-[#f4f9ff] px-16 py-[100px] max-[768px]:px-0 max-[768px]:py-[60px]',
    cv_gridContainer: 'mx-auto grid w-full grid-cols-4 gap-8 max-[1280px]:grid-cols-2 max-[1280px]:gap-6 max-[640px]:grid-cols-1',
    cv_card: 'flex flex-col items-center rounded-[32px] bg-white px-8 py-10 text-center shadow-[0_8px_30px_rgba(0,0,0,.04)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[5px] hover:shadow-[0_12px_40px_rgba(0,0,0,.08)] max-[640px]:rounded-[24px] max-[640px]:px-6 max-[640px]:py-8 motion-reduce:transition-none',
    cv_statValue: 'mb-2 text-[48px] font-bold leading-[1.2] text-[#168ed7] max-[1280px]:text-[42px]',
    cv_statTitle: 'text-[18px] font-medium text-[#141414] opacity-80',
    cv_SectionTitle: 'mt-10 mb-5 text-center text-[16px] font-light tracking-[.72px] text-black',
    cv_SectionSubTitle: 'mt-4 mb-14 text-center text-[32px] font-semibold leading-7 tracking-[.24px] text-[#141414]',
};
import placeholderImg from '../../assets/ServiceLayout.png';

// 1. Helper to extract text from Payload/Lexical JSON
const extractText = (richText) => {
    if (!richText?.root?.children) return "";
    return richText.root.children
        .map(node => node.children?.map(child => child.text).join(''))
        .filter(Boolean)
        .join('\n\n');
};

const AboutContent = ({ data }) => {
    if (!data || !data.layout) return null;

    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const layout = data?.layout;


    // 2. Data Extraction
    const excellenceBlock = layout?.find(b => b.blockName === 'excellence' && b.blockType === 'content');


    const statsData = (excellenceBlock?.columns?.[0]?.arraySection?.[0]?.features || []).map((f, index) => ({
        id: f.id || `stat-${index}`,
        title: f.description || "No Title",
        value: f.title || "0",
        iconUrl: f.icon?.url ? `${PAYLOAD_URL}${f.icon.url}` : null
    }));

    const visionBlock = layout?.find(b => b.blockName === 'vision' && b.blockType === 'content');


    const fullText = visionBlock?.columns?.[0]?.text;


    const visionTitle = "Our Vision"; // Hardcoded or extracted from JSON
    const visionDesc = extractText(fullText).split('Our Mission')[0];
    const missionDesc = extractText(fullText).split('Our Mission')[1];


    const visionImage = visionBlock?.columns?.[1]?.media;

    const renderContent = (content, typeToRender) => {
        if (!content?.root?.children) return null;
        return content?.root?.children
            .filter((block) => block.type === typeToRender)
            .map((block, i) => {
                if (block.type === 'heading') {
                    return (
                        <p key={i} className={styles.sectionTitle}>
                            {block.children?.map((child, j) => child.text)}
                        </p>
                    )
                }
                if (block.type === 'paragraph') {
                    return (
                        <p key={i} className={styles.subHead}>
                            {block.children?.map((child, j) => child.text)}
                        </p>
                    )
                }

            })
    }
    const impactBlock = excellenceBlock?.columns?.[0]?.arraySection?.[0]?.mainBox;

    console.log("Impact Block Data:", impactBlock);
    const paragraph = renderContent(impactBlock, 'paragraph');
    const heading = renderContent(impactBlock, 'heading');

    const heroBlock = data?.hero?.richText?.root;
    console.log("Hero Block Data:", heroBlock);
    const heroTitle = heroBlock?.children?.[0]?.children?.[0]?.text;
    const heroSubTitle = heroBlock?.children?.[1]?.children?.[0]?.text;
    console.log(heroSubTitle);


    return (
        <main>

            <section className={styles.heroSection}>
                <div className={styles.heroFrame}>
                    <div className={styles.heroImageWrapper}>
                        {data.hero?.media?.url && <img className={styles.heroBackgroundImage} src={`${PAYLOAD_URL}${data.hero.media.url}`} alt="" />}
                        <div className={styles.heroContent}>
                            <h1 className={styles.heroHeadline}>{heroTitle}</h1>
                            <p className={styles.heroSubhead}>{heroSubTitle}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Vision & Mission Section --- */}
            <section className={styles.vm_section}>
                <div className={styles.vm_container}>
                    <div className={styles.vm_leftContent}>
                        <div className={styles.vm_textBlock}>
                            <h2 className={styles.vm_title}>Our Vision</h2>
                            <p className={styles.vm_desc}>{visionDesc}</p>
                        </div>
                        <div className={styles.vm_textBlock}>
                            <h2 className={styles.vm_title}>Our Mission</h2>
                            <p className={styles.vm_desc}>{missionDesc}</p>
                        </div>
                    </div>
                    <div className={styles.vm_rightContent}>
                        <Image
                            src={visionImage?.url ? `${PAYLOAD_URL}${visionImage.url}` : placeholderImg}
                            alt="Hospital Team" width={540} height={600} unoptimized
                        />
                    </div>
                </div>
            </section>

            {/* --- Impact Section --- */}
            <section className={styles.cv_section}>
                <h1 className={styles.cv_SectionTitle} >{paragraph}</h1>
                <p className={styles.cv_SectionSubTitle}>{heading}</p>
                <div className={styles.cv_gridContainer}>

                    {statsData.map((stat) => (
                        <div key={stat.id} className={styles.cv_card}>
                            {stat.iconUrl && (
                                <img src={stat.iconUrl} alt={stat.title} width={40} height={40} />
                            )}
                            <h3 className={styles.cv_statValue}>{stat.value}</h3>
                            <p className={styles.cv_statTitle}>{stat.title}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default AboutContent;

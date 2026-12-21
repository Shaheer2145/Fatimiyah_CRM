// 'use client';
// import effects from './Services247.module.css';

// import { useRef } from 'react';
// import { useInView } from 'framer-motion';

// import Image from '../SiteImage';
// import Link from 'next/link';
// import HeartbeatIcon from '../HeartbeatIcon';
// import serviceImage2 from "../../assets/ServiceLayout.png";

// const styles = {
//     serviceSection: 'flex items-center justify-between self-stretch px-12 pt-24 max-[1440px]:pt-20 max-[1440px]:pb-5 max-[768px]:px-6 max-[768px]:pt-[72px] max-[768px]:pb-[60px] max-[426px]:px-4 max-[426px]:pt-14 max-[426px]:pb-10',
//     content: 'mx-auto flex max-w-[1792px] items-center justify-between gap-[100px] px-16 max-[1600px]:gap-20 max-[1600px]:px-12 max-[1440px]:gap-[60px] max-[1024px]:gap-10 max-[1024px]:px-8 max-[768px]:flex-col max-[768px]:gap-[60px] max-[768px]:px-0 max-[768px]:text-center',
//     leftContent: 'flex max-w-[650px] flex-1 flex-col items-start justify-center gap-12 max-[1600px]:gap-7 max-[1024px]:gap-5 max-[768px]:max-w-full max-[768px]:items-center',
//     header: 'flex flex-col items-start gap-3 max-[768px]:items-center',
//     subHead: 'flex items-center text-[18px] font-semibold leading-[1.4] text-[#d0474f] max-[426px]:text-[16px]',
//     heading: 'text-[56px] font-semibold leading-[1.1] text-black max-[1600px]:text-[48px] max-[1440px]:text-[42px] max-[1024px]:text-[36px] max-[426px]:text-[30px] max-[376px]:text-[26px] max-[320px]:text-[24px]',
//     features: 'flex w-full flex-col items-start gap-10 max-[1024px]:gap-5 max-[768px]:items-center max-[426px]:gap-7',
//     featureItem: 'flex items-start gap-6 [&_p]:text-[15px] [&_p]:leading-[1.6] [&_p]:text-[#141414] max-[1440px]:[&_p]:text-[12px] max-[1024px]:[&_p]:text-[11px] max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-4 max-[768px]:text-center',
//     icon: 'h-[60px] w-[60px] shrink-0',
//     leftContentBox: 'flex flex-col gap-2',
//     serviceheading: 'text-[24px] font-medium leading-[1.2] text-black max-[1600px]:text-[22px] max-[1440px]:text-[20px] max-[1024px]:text-[18px] max-[376px]:text-[16px]',
//     viewAll: 'inline-block text-[18px] leading-[1.5] text-[#292929] underline underline-offset-[3px] hover:text-[#d0474f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]',
//     rightContent: 'relative flex min-h-[650px] max-w-[700px] flex-1 items-center justify-center max-[1440px]:min-h-[550px] max-[1440px]:max-w-[600px] max-[1024px]:min-h-[480px] max-[1024px]:max-w-[450px] max-[768px]:mt-[10px] max-[768px]:min-h-[500px] max-[768px]:w-full max-[426px]:h-[400px] max-[426px]:min-h-[400px] max-[376px]:h-[360px] max-[376px]:min-h-[360px] max-[320px]:h-[320px] max-[320px]:min-h-[320px]',
//     layoutEffectContainer: 'absolute top-[45%] left-[60%] z-[1] -translate-x-[30%] -translate-y-1/2 rotate-[15deg] max-[1600px]:top-[44%] max-[1600px]:left-[55%] max-[1440px]:top-[45%] max-[1440px]:left-[60%] max-[1024px]:left-[53%] max-[768px]:left-[62%] max-[426px]:left-[52%] max-[376px]:top-[40%] max-[376px]:left-1/2',
//     layoutEffect: 'h-[572px] w-[406px] rounded-[20px] bg-[#fbedee] object-cover max-[1600px]:h-[500px] max-[1600px]:w-[380px] max-[1600px]:-rotate-3 max-[1440px]:h-[450px] max-[1440px]:w-[340px] max-[1440px]:rotate-[2deg] max-[1024px]:h-[380px] max-[1024px]:w-[280px] max-[768px]:h-[410px] max-[768px]:w-[320px] max-[426px]:h-[280px] max-[426px]:w-[220px] max-[426px]:-rotate-[4deg] max-[376px]:h-[290px] max-[376px]:w-[210px] max-[376px]:-rotate-2 max-[320px]:h-[250px] max-[320px]:w-[180px] max-[320px]:rotate-[2deg]',
//     Image: 'relative z-[5] h-[594px] w-[558px] rounded-[20px] bg-cover bg-no-repeat shadow-[0_25px_50px_-12px_rgba(0,0,0,.15)] max-[1600px]:h-[540px] max-[1600px]:w-[500px] max-[1440px]:h-[500px] max-[1440px]:w-[460px] max-[1024px]:h-[400px] max-[1024px]:w-[300px] max-[768px]:h-[450px] max-[768px]:w-[420px] max-[426px]:h-[300px] max-[426px]:w-[260px] max-[376px]:h-[280px] max-[376px]:w-[240px] max-[320px]:h-[250px] max-[320px]:w-[220px]',
//     mainImage: 'block h-full w-full rounded-[inherit] object-cover',
//     Box: `${effects.box} absolute bottom-[8%] left-[-15%] z-10 h-[200px] w-[259px] rounded-[20px] border-[5px] border-white shadow-[0_20px_40px_rgba(0,0,0,.2)] max-[1600px]:bottom-[10%] max-[1600px]:left-[-6%] max-[1600px]:h-[180px] max-[1600px]:w-[220px] max-[1440px]:left-[-10%] max-[1440px]:h-[160px] max-[1440px]:w-[200px] max-[1024px]:left-[-13%] max-[1024px]:h-[120px] max-[1024px]:w-[160px] max-[768px]:left-[-25%] max-[768px]:h-[160px] max-[768px]:w-[220px] max-[426px]:bottom-[15%] max-[426px]:left-0 max-[426px]:h-[100px] max-[426px]:w-[140px] max-[426px]:border-[6px] max-[376px]:left-[-2%] max-[376px]:w-[100px] max-[320px]:h-[80px]`,
// };

// const Services247 = ({ data }) => {
//     const featuresRef = useRef(null);
//     const featuresVisible = useInView(featuresRef, { once: true });
//     const mediaRef = useRef(null);
//     const mediaVisible = useInView(mediaRef, { once: true, margin: '-80px' });
//     if (!data) return null;



//     const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

//     const textGroup = data?.columns?.[0];
//     // console.log("col1", textGroup);

//     const mediaGroup = data?.columns?.[1];
//     // console.log("col2", mediaGroup);


//     const title = textGroup?.text;


//     const renderContent = (content, typeToRender) => {
//         if (!content?.root?.children) return null;
//         return content?.root?.children
//             .filter((block) => block.type === typeToRender)
//             .map((block, i) => {
//                 if (block.type === 'paragraph') {
//                     return (
//                         <p key={i} className={styles.paragraph}>
//                             {block.children?.map((child, j) => child.text)}
//                         </p>
//                     )
//                 }
//                 if (block.type === 'heading') {
//                     return (
//                         <div key={i} className={styles.title}>
//                             {block.children?.map((child, j) => child.text)}
//                         </div>
//                     )
//                 }
//                 return null;
//             })

//     }
//     // console.log("Features Array:", data?.serviceSection?.[1]?.features);

//     return (

//         <section id="services" className={styles.serviceSection}>

//             <div className={`container ${styles.content}`}>
//                 <div className={styles.leftContent}>
//                     <div className={styles.header}>
//                         <div className={styles.subHead}>Services
//                             <HeartbeatIcon />
//                         </div>
//                         <h2 className={styles.heading}>{renderContent(title, 'heading')}</h2>
//                     </div>

//                     <div ref={featuresRef} className={styles.features}>
//                         {textGroup?.arraySection?.[0]?.features?.map((feature, index) => (

//                             <div className={`${styles.featureItem} transition-[opacity,transform] duration-500 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${featuresVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`} key={feature.id || index}>
//                                 <div className={styles.icon} >
//                                     {feature.icon?.url && (
//                                         <Image
//                                             src={`${PAYLOAD_URL}${feature.icon.url}`}
//                                             alt={feature.icon.alt || ''}
//                                             width={feature.icon.width || 60}
//                                             height={feature.icon.height || 60}
//                                             onError={(e) => {
//                                                 console.error("Failed loading Service Image ", e.message)
//                                             }}
//                                         />
//                                     )}
//                                 </div>
//                                 <div className={styles.leftContentBox} >
//                                     <h3 className={styles.serviceheading}>{feature.title}</h3>
//                                     <p>
//                                         {feature.description || feature.desc}
//                                     </p>
//                                 </div>

//                             </div>
//                         ))}

//                     </div>
//                     <Link href="/services" className={styles.viewAll}>View All</Link>
//                 </div>
//                 <div ref={mediaRef} className={styles.rightContent}>
//                     <div className={styles.layoutEffectContainer}>
//                         <Image
//                             src={serviceImage2}
//                             alt="service"
//                             unoptimized={true}
//                             className={`${styles.layoutEffect} ${effects.backdropHidden} ${mediaVisible ? effects.backdropVisible : ''}`}
//                             width={560}
//                             height={600}
//                         />
//                     </div>
//                     <div className={`${styles.Box} ${effects.thumbnailReveal} ${mediaVisible ? effects.thumbnailVisible : ''}`}></div>
//                     <div className={`${styles.Image} ${effects.mainImageReveal} ${mediaVisible ? effects.mainImageVisible : ''}`}>
//                         {(mediaGroup?.media?.url || mediaGroup?.icon?.url) && (
//                             <Image src={`${PAYLOAD_URL}${mediaGroup?.media?.url || mediaGroup?.icon?.url}`} alt={mediaGroup?.media?.alt || ''} width={558} height={594} unoptimized className={styles.mainImage} />
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Services247;














'use client';

import effects from './Services247.module.css';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

import Image from '../SiteImage';
import Link from 'next/link';
import HeartbeatIcon from '../HeartbeatIcon';
import serviceImage2 from '../../assets/ServiceLayout.png';
import ServiceImage from '../../assets/ServiceImage.png';
import Xray from "../../assets/X-ray.svg";
import Pharmacy from "../../assets/Pharmacy.svg";
import Laboratory from "../../assets/Laboratory.svg";

const SERVICE_ICONS = {
    'X-ray.svg': Xray,
    'Pharmacy.svg': Pharmacy,
    'Laboratory.svg': Laboratory,
    'ServiceImage.png': ServiceImage,

};

const styles = {
    serviceSection: 'flex items-center justify-between self-stretch px-12 pt-24 max-[1440px]:pt-20 max-[1440px]:pb-5 max-[768px]:px-6 max-[768px]:pt-[72px] max-[768px]:pb-[60px] max-[426px]:px-4 max-[426px]:pt-14 max-[426px]:pb-10',
    content: 'mx-auto flex max-w-[1792px] items-center justify-between gap-[100px] px-16 max-[1600px]:gap-20 max-[1600px]:px-12 max-[1440px]:gap-[60px] max-[1024px]:gap-10 max-[1024px]:px-8 max-[768px]:flex-col max-[768px]:gap-[60px] max-[768px]:px-0 max-[768px]:text-center',
    leftContent: 'flex max-w-[650px] flex-1 flex-col items-start justify-center gap-12 max-[1600px]:gap-7 max-[1024px]:gap-5 max-[768px]:max-w-full max-[768px]:items-center',
    header: 'flex flex-col items-start gap-3 max-[768px]:items-center',
    subHead: 'flex items-center text-[18px] font-semibold leading-[1.4] text-[#d0474f] max-[426px]:text-[16px]',
    heading: 'text-[56px] font-semibold leading-[1.1] text-black max-[1600px]:text-[48px] max-[1440px]:text-[42px] max-[1024px]:text-[36px] max-[426px]:text-[30px] max-[376px]:text-[26px] max-[320px]:text-[24px]',
    features: 'flex w-full flex-col items-start gap-10 max-[1024px]:gap-5 max-[768px]:items-center max-[426px]:gap-7',
    featureItem: 'flex items-start gap-6 [&_p]:text-[15px] [&_p]:leading-[1.6] [&_p]:text-[#141414] max-[1440px]:[&_p]:text-[12px] max-[1024px]:[&_p]:text-[11px] max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-4 max-[768px]:text-center',
    icon: 'h-[60px] w-[60px] shrink-0',
    leftContentBox: 'flex flex-col gap-2',
    serviceheading: 'text-[24px] font-medium leading-[1.2] text-black max-[1600px]:text-[22px] max-[1440px]:text-[20px] max-[1024px]:text-[18px] max-[376px]:text-[16px]',
    viewAll: 'inline-block text-[18px] leading-[1.5] text-[#292929] underline underline-offset-[3px] hover:text-[#d0474f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]',
    rightContent: 'relative flex min-h-[650px] max-w-[700px] flex-1 items-center justify-center max-[1440px]:min-h-[550px] max-[1440px]:max-w-[600px] max-[1024px]:min-h-[480px] max-[1024px]:max-w-[450px] max-[768px]:mt-[10px] max-[768px]:min-h-[500px] max-[768px]:w-full max-[426px]:h-[400px] max-[426px]:min-h-[400px] max-[376px]:h-[360px] max-[376px]:min-h-[360px] max-[320px]:h-[320px] max-[320px]:min-h-[320px]',
    layoutEffectContainer: 'absolute top-[45%] left-[60%] z-[1] -translate-x-[30%] -translate-y-1/2 rotate-[15deg] max-[1600px]:top-[44%] max-[1600px]:left-[55%] max-[1440px]:top-[45%] max-[1440px]:left-[60%] max-[1024px]:left-[53%] max-[768px]:left-[62%] max-[426px]:left-[52%] max-[376px]:top-[40%] max-[376px]:left-1/2',
    layoutEffect: 'h-[572px] w-[406px] rounded-[20px] bg-[#fbedee] object-cover max-[1600px]:h-[500px] max-[1600px]:w-[380px] max-[1600px]:-rotate-3 max-[1440px]:h-[450px] max-[1440px]:w-[340px] max-[1440px]:rotate-[2deg] max-[1024px]:h-[380px] max-[1024px]:w-[280px] max-[768px]:h-[410px] max-[768px]:w-[320px] max-[426px]:h-[280px] max-[426px]:w-[220px] max-[426px]:-rotate-[4deg] max-[376px]:h-[290px] max-[376px]:w-[210px] max-[376px]:-rotate-2 max-[320px]:h-[250px] max-[320px]:w-[180px] max-[320px]:rotate-[2deg]',
    Image: 'relative z-[5] h-[594px] w-[558px] rounded-[20px] bg-cover bg-no-repeat shadow-[0_25px_50px_-12px_rgba(0,0,0,.15)] max-[1600px]:h-[540px] max-[1600px]:w-[500px] max-[1440px]:h-[500px] max-[1440px]:w-[460px] max-[1024px]:h-[400px] max-[1024px]:w-[300px] max-[768px]:h-[450px] max-[768px]:w-[420px] max-[426px]:h-[300px] max-[426px]:w-[260px] max-[376px]:h-[280px] max-[376px]:w-[240px] max-[320px]:h-[250px] max-[320px]:w-[220px]',
    mainImage: 'block h-full w-full rounded-[inherit] object-cover',
    Box: `${effects.box} absolute bottom-[8%] left-[-15%] z-10 h-[200px] w-[259px] rounded-[20px] border-[5px] border-white shadow-[0_20px_40px_rgba(0,0,0,.2)] max-[1600px]:bottom-[10%] max-[1600px]:left-[-6%] max-[1600px]:h-[180px] max-[1600px]:w-[220px] max-[1440px]:left-[-10%] max-[1440px]:h-[160px] max-[1440px]:w-[200px] max-[1024px]:left-[-13%] max-[1024px]:h-[120px] max-[1024px]:w-[160px] max-[768px]:left-[-25%] max-[768px]:h-[160px] max-[768px]:w-[220px] max-[426px]:bottom-[15%] max-[426px]:left-0 max-[426px]:h-[100px] max-[426px]:w-[140px] max-[426px]:border-[6px] max-[376px]:left-[-2%] max-[376px]:w-[100px] max-[320px]:h-[80px]`,
};

const getLocalPath = (asset) => {
    if (typeof asset === 'string') return null;

    const filename = asset?.filename || asset?.url?.split('/').pop();

    return SERVICE_ICONS[filename] || null;
};

const getRichText = (content, typeToRender) => {
    if (!content?.root?.children) return null;

    return content.root.children
        .filter((block) => block.type === typeToRender)
        .map((block, index) => {
            const text = block.children
                ?.map((child) => child.text || '')
                .join('');

            if (typeToRender === 'heading') {
                return <span key={index}>{text}</span>;
            }

            return null;
        });
};

const Services247 = ({ data }) => {
    const featuresRef = useRef(null);
    const featuresVisible = useInView(featuresRef, { once: true });

    const mediaRef = useRef(null);
    const mediaVisible = useInView(mediaRef, {
        once: true,
        margin: '-80px',
    });

    if (!data) return null;

    const textGroup = data?.columns?.[0];
    const mediaGroup = data?.columns?.[1];

    const title = textGroup?.text;
    const features = textGroup?.arraySection?.[0]?.features || [];

    // const mainImage = getLocalPath(
    //     mediaGroup?.media || mediaGroup?.icon
    // );
    const mainImage = ServiceImage;

    return (
        <section id="services" className={styles.serviceSection}>
            <div className={`container ${styles.content}`}>
                <div className={styles.leftContent}>
                    <div className={styles.header}>
                        <div className={styles.subHead}>
                            Services
                            <HeartbeatIcon />
                        </div>

                        <h2 className={styles.heading}>
                            {getRichText(title, 'heading')}
                        </h2>
                    </div>

                    <div ref={featuresRef} className={styles.features}>
                        {features.map((feature, index) => {
                            const iconPath = getLocalPath(feature.icon);

                            return (
                                <div
                                    className={`${styles.featureItem} transition-[opacity,transform] duration-500 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${featuresVisible
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-5 opacity-0'
                                        }`}
                                    key={feature.id || index}
                                >
                                    <div className={styles.icon}>
                                        {iconPath && (
                                            <Image
                                                src={iconPath}
                                                alt={feature.icon?.alt || ''}
                                                width={60}
                                                height={60}
                                            />
                                        )}
                                    </div>

                                    <div className={styles.leftContentBox}>
                                        <h3 className={styles.serviceheading}>
                                            {feature.title}
                                        </h3>

                                        <p>
                                            {feature.description || feature.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <Link href="/services" className={styles.viewAll}>
                        View All
                    </Link>
                </div>

                <div ref={mediaRef} className={styles.rightContent}>
                    <div className={styles.layoutEffectContainer}>
                        <Image
                            src={serviceImage2}
                            alt="Healthcare services"
                            className={`${styles.layoutEffect} ${effects.backdropHidden} ${mediaVisible ? effects.backdropVisible : ''
                                }`}
                            width={560}
                            height={600}
                        />
                    </div>

                    <div
                        className={`${styles.Box} ${effects.thumbnailReveal} ${mediaVisible ? effects.thumbnailVisible : ''
                            }`}
                    />

                    <div
                        className={`${styles.Image} ${effects.mainImageReveal} ${mediaVisible ? effects.mainImageVisible : ''
                            }`}
                    >
                        {mainImage && (
                            <Image
                                src={mainImage}
                                alt={mediaGroup?.media?.alt || 'Hospital services'}
                                width={558}
                                height={594}
                                className={styles.mainImage}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services247;


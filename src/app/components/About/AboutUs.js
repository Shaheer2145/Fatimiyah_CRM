// 'use client';
// import React, { useRef } from 'react';
// import Image from '../SiteImage';
// import animationStyles from './AboutUs.module.css';

// import { useInView } from 'framer-motion';
// import aboutImg from "../../assets/AboutImage.png";

// const styles = {
//     section: 'relative w-full overflow-hidden px-16 py-[60px] max-[768px]:px-6 max-[768px]:py-10 max-[425px]:px-0',
//     container: 'relative z-10 mx-auto flex max-w-[1600px] items-center justify-center px-6 max-[1600px]:max-w-[1440px] max-[1440px]:max-w-[1120px] max-[1024px]:max-w-[960px] max-[1024px]:px-10 max-[425px]:px-6 max-[320px]:px-4',
//     contentWrapper: 'flex flex-row items-center gap-[140px] max-[1600px]:max-w-[1220px] max-[1600px]:gap-[100px] max-[1440px]:w-[1100px] max-[1440px]:gap-[60px] max-[1280px]:gap-10 max-[1024px]:gap-[30px] max-[768px]:flex-col max-[768px]:gap-[50px] max-[425px]:gap-10 max-[375px]:gap-[30px]',
//     textContent: 'flex max-w-[887px] flex-1 flex-col items-start gap-6 max-[1600px]:max-w-[680px] max-[1600px]:gap-8 max-[1440px]:w-[680px] max-[1024px]:w-[360px] max-[1024px]:gap-4 max-[768px]:w-[350px] max-[768px]:items-center max-[768px]:text-center max-[425px]:w-full max-[425px]:max-w-full max-[425px]:px-5',
//     imageWrapper: 'relative z-[1] flex h-[593px] w-[460px] shrink-0 items-center justify-center max-[1280px]:h-[520px] max-[1280px]:w-[400px] max-[1024px]:h-[450px] max-[1024px]:w-[350px] max-[425px]:h-[380px] max-[425px]:w-[300px] max-[375px]:h-[350px] max-[375px]:w-[280px] max-[320px]:h-[320px] max-[320px]:w-[250px]',
//     rect1: 'absolute top-0 right-0 -z-10 h-[287px] w-[267px] rounded-tr-[18px] bg-[#fbedee] max-[1600px]:top-[15px] max-[1600px]:right-[15px] max-[1440px]:h-[257px] max-[1440px]:w-[257px] max-[1280px]:top-[10px] max-[1280px]:right-[10px] max-[1024px]:top-5 max-[1024px]:right-3 max-[1024px]:h-[220px] max-[1024px]:w-[180px] max-[425px]:h-[190px] max-[425px]:w-[170px] max-[320px]:h-[160px] max-[320px]:w-[140px]',
//     rect2: 'absolute bottom-0 left-0 -z-10 h-[287px] w-[267px] rounded-bl-[18px] bg-[#e6f0fd] max-[1600px]:bottom-[15px] max-[1600px]:left-[15px] max-[1440px]:h-[257px] max-[1440px]:w-[257px] max-[1280px]:bottom-[10px] max-[1280px]:left-[10px] max-[1024px]:bottom-5 max-[1024px]:left-3 max-[1024px]:h-[220px] max-[1024px]:w-[180px] max-[425px]:h-[190px] max-[425px]:w-[170px] max-[320px]:h-[160px] max-[320px]:w-[140px]',
//     image: 'z-[2] h-[555px] w-[432px] bg-[#f8f9fa] object-cover max-[1600px]:h-[520px] max-[1600px]:w-[400px] max-[1280px]:h-[485px] max-[1280px]:w-[375px] max-[1024px]:h-[380px] max-[1024px]:w-[300px] max-[425px]:h-[355px] max-[425px]:w-[280px] max-[375px]:h-[325px] max-[375px]:w-[260px] max-[320px]:h-[295px] max-[320px]:w-[230px]',
//     accentTitle: 'font-bold text-black',
//     badgeWrapper: 'flex h-[34px] w-[200.05px] items-center gap-1 max-[768px]:w-[30%]',
//     badge: 'shrink-0 font-[family-name:sans-serif] text-[16px] font-semibold leading-[26px] tracking-[.24px] text-[#d0474f] [&_svg]:aspect-[44/15] [&_svg]:h-[15px] [&_svg]:w-11',
//     titleContainer: 'flex flex-col max-[768px]:w-[30%] max-[768px]:items-center',
//     title: 'text-[48px] font-semibold leading-[1.3] tracking-[.72px] text-black max-[1600px]:text-[35px] max-[1440px]:w-[560px] max-[1440px]:text-[32px] max-[1280px]:text-[36px] max-[1024px]:w-[430px] max-[1024px]:text-[24px] max-[768px]:w-[320px] max-[425px]:text-[28px] max-[375px]:text-[26px] max-[320px]:w-[200%] max-[320px]:text-[24px]',
//     desc: 'max-w-[861px] text-[16px] font-normal leading-[26px] tracking-[.24px] text-[#141414] max-[1600px]:w-[640px] max-[1600px]:text-[14px] max-[1600px]:leading-[1.6] max-[1440px]:w-[560px] max-[1024px]:w-[400px] max-[1024px]:text-[10px] max-[1024px]:leading-[18px] max-[768px]:w-[320px] max-[768px]:text-center max-[425px]:w-full max-[425px]:text-[14px] max-[425px]:leading-[1.5] max-[375px]:text-[13px]',
//     checkbox: 'flex w-[586px] flex-wrap content-start items-start gap-x-[111px] gap-y-[38px] max-[1600px]:w-full max-[1024px]:gap-x-[60px] max-[1024px]:gap-y-[10px] max-[768px]:flex-row max-[768px]:items-center max-[768px]:justify-center max-[768px]:gap-5 max-[425px]:w-full max-[425px]:gap-3 max-[320px]:gap-[10px]',
//     box: 'flex w-[200.75px] shrink-0 items-center gap-3 max-[1024px]:w-[120px] max-[425px]:w-full max-[425px]:max-w-[240px] max-[425px]:justify-start',
//     tickBox: 'flex aspect-square h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f0fd] max-[1024px]:h-7 max-[1024px]:w-7',
//     checkDesc: 'text-[16px] font-normal leading-[26px] tracking-[.24px] text-black max-[1024px]:text-[12px] max-[320px]:text-[14px]',
// };

// // Mock avatar images (can be replaced with real assets if available)


// const AboutUs = ({ data }) => {
//     const imageRef = useRef(null);
//     const contentRef = useRef(null);
//     const imageVisible = useInView(imageRef, { once: true, amount: 0.25 });
//     const contentVisible = useInView(contentRef, { once: true });

//     const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
//     const textCol = data?.columns?.find(col => col.type === 'group' || col.contentType === 'text')?.groupSection;
//     const mediaCol = data?.columns?.find(col => col.type === 'Image' || col.contentType === 'media')?.mediaGroup;
//     // console.log("textCol", textCol);
//     // console.log("mediaCol", mediaCol);

//     const renderContent = (content) => {
//         if (!content?.root?.children) return "content not found in the CMS";

//         return content.root?.children?.map((block, i) => {
//             if (block.type === 'paragraph') {
//                 return (
//                     <p key={i} className={styles.paragraph}>
//                         {block.children?.map((child, j) => {
//                             if (child.type === 'text') {
//                                 return <span key={j}>{child.text}</span>
//                             }
//                             return null;
//                         })}
//                     </p>
//                 )
//             }
//             if (block.type === 'list') {
//                 return (
//                     <ul key={i}>
//                         {block.children?.map((listItem, k) => (
//                             <li key={k}>
//                                 {listItem.children?.map(child => child.text).join('')}
//                             </li>
//                         ))}
//                     </ul>
//                 )
//             }
//             return null;
//         });
//     };
//     return (
//         <section className={styles.section}>
//             <div className={styles.container}>
//                 <div className={styles.contentWrapper}>
//                     <div ref={imageRef} className={styles.imageWrapper}>
//                         <div className={`${styles.rect1} ${animationStyles.decoration} ${animationStyles.topDecoration} ${imageVisible ? animationStyles.decorationVisible : ''}`} aria-hidden="true"></div>
//                         <div className={`${styles.rect2} ${animationStyles.decoration} ${animationStyles.bottomDecoration} ${imageVisible ? animationStyles.decorationVisible : ''}`} aria-hidden="true"></div>
//                         <Image
//                             src={mediaCol?.image?.url ? `${PAYLOAD_URL}${mediaCol.image.url}` : aboutImg}
//                             alt={mediaCol?.image?.alt || "About Fatimiyah"}
//                             className={`${styles.image} ${animationStyles.imageReveal} ${imageVisible ? animationStyles.imageVisible : ''}`}
//                             priority
//                             unoptimized={true}
//                             width={mediaCol?.image?.width || 1920}
//                             height={mediaCol?.image?.height || 1080}
//                             onError={(e) => {
//                                 console.error("Failed loading About Image ", e.message)
//                             }}
//                         />
//                     </div>



//                     <div ref={contentRef} className={`${styles.textContent} transition-[opacity,transform] duration-[800ms] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${contentVisible ? 'translate-x-0 opacity-100' : 'translate-x-[50px] opacity-0'}`}>
//                         <div className={styles.badgeWrapper}>
//                             <span className={styles.badge}>{textCol?.badgeText}
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="45" height="16" viewBox="0 0 45 16" fill="none">
//                                     <path d="M0.5 7.35063C2.96533 7.35063 7.41736 7.35063 9.78826 6.93211C13.5507 6.26797 13.5669 3.52904 13.8021 3.02356C14.0581 2.47342 14.4679 4.2465 14.76 4.9724C15.0937 5.80178 15.1319 6.58244 15.3665 7.22743C15.6034 7.87865 15.7959 8.71547 15.9337 9.38159C16.0638 10.0104 16.5772 10.5683 16.6968 11.1142C16.8817 11.9579 16.9314 8.9667 17.2036 8.13813C17.4483 7.3932 18.3369 6.83126 18.7093 6.12528C19.1231 5.34102 19.51 4.45666 19.7657 3.6293C19.8745 3.27728 20.059 2.96378 20.215 2.88165C21.1168 2.40695 20.723 4.93013 21.0169 5.67717C21.3145 6.43383 21.5442 7.34579 21.682 8.29333C21.8033 9.1271 22.2856 9.64309 22.776 10.2669C22.9032 10.4288 22.9519 10.648 23.0306 10.5912C23.8745 9.98172 23.6159 8.28307 24.6113 6.8524C25.3581 5.77904 25.8848 4.85766 26.1593 4.07256C26.4473 3.24873 26.4338 2.68235 26.4532 2.46011C26.5551 1.28939 27.8767 7.01002 28.407 9.09655C28.7116 10.295 29.2071 11.3316 29.5807 12.1185C30.0374 13.0803 30.3814 14.1495 30.7521 15.0542C30.9134 15.4479 31.0841 15.6798 31.1832 15.3247C31.5372 14.0567 31.4771 12.3498 31.8273 10.805C32.2678 8.86149 33.001 6.79744 33.4303 5.02796C33.8526 3.28781 34.2914 2.44441 34.6252 0.854301C34.6973 0.510851 34.7231 0.308965 34.8205 0.764317C35.6102 4.45728 35.3871 7.18395 35.5056 7.95213C35.531 8.11675 35.6218 8.27341 35.7971 8.29576C36.795 8.42289 37.2641 7.07282 37.6354 6.606C37.9298 6.23595 38.2812 7.38928 38.5346 7.59098C39.0734 8.01984 39.6104 6.82763 39.8837 6.84696C40.172 6.86734 40.4304 7.34942 40.9765 7.51066C42.3051 7.47141 43.5592 7.43155 44.0079 7.37116C44.2243 7.35063 44.4179 7.35063 44.5 7.47141" stroke="#D0474F" strokeLinecap="round" />
//                                 </svg>
//                             </span>
//                         </div>

//                         <div className={styles.titleContainer}>
//                             <h2 className={styles.title}>
//                                 {textCol?.mainTitle || "Fatimiyah Hospital Karachi "} <br />
//                                 {/* <span className={styles.accentTitle}>Excellence with Quality  at its Best!</span> */}
//                             </h2>
//                             {/* <div className={styles.titleLine}></div> */}
//                         </div>

//                         <div className={styles.desc}>
//                             {renderContent(textCol?.description)}
//                         </div>

//                         {/* <div className={styles.checkbox}>
//                             {textCol?.features?.slice(0, 4).map((feature, index) => (
//                                 <div className={styles.box} key={index}>
//                                     <div className={styles.tickBox} >
//                                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="8" viewBox="0 0 18 8" fill="none">
//                                             <path d="M10.6208 1.02876L3.90084 7.62876C3.78862 7.73914 3.63751 7.80101 3.48009 7.80101C3.32267 7.80101 3.17156 7.73914 3.05934 7.62876L0.17934 4.80051C0.12315 4.74525 0.0783942 4.67947 0.0476267 4.60692C0.0168592 4.53437 0.00068277 4.45647 2.11514e-05 4.37767C-0.000640467 4.29887 0.0142256 4.22071 0.0437706 4.14765C0.0733156 4.07459 0.116961 4.00807 0.172215 3.95188C0.227468 3.89569 0.293248 3.85093 0.365799 3.82017C0.438349 3.7894 0.516249 3.77322 0.595051 3.77256C0.673854 3.7719 0.752014 3.78677 0.825071 3.81631C0.898128 3.84586 0.96465 3.8895 1.02084 3.94475L3.48009 6.35975L9.78009 0.172255C9.89367 0.0606654 10.0469 -0.00123491 10.2061 0.000171613C10.285 0.000868053 10.3629 0.0170856 10.4355 0.0478986C10.508 0.0787116 10.5738 0.123517 10.6291 0.179755C10.6843 0.235994 10.728 0.302565 10.7575 0.375667C10.787 0.448769 10.8019 0.526971 10.8012 0.605808C10.8005 0.684645 10.7843 0.762573 10.7534 0.835142C10.7226 0.907712 10.6778 0.973501 10.6216 1.02876H10.6208ZM17.8283 0.179755C17.7731 0.123474 17.7073 0.078632 17.6348 0.0477922C17.5622 0.0169524 17.4842 0.000719968 17.4054 2.34122e-05C17.3265 -0.000673144 17.2483 0.0141795 17.1752 0.0437324C17.1021 0.0732853 17.0356 0.116959 16.9793 0.172255L10.6793 6.35975L9.26709 4.97225C9.15351 4.86076 9.00029 4.79896 8.84115 4.80044C8.682 4.80191 8.52995 4.86655 8.41846 4.98013C8.30697 5.09371 8.24517 5.24693 8.24665 5.40607C8.24812 5.56522 8.31276 5.71727 8.42634 5.82876L10.2586 7.62876C10.3708 7.73914 10.5219 7.80101 10.6793 7.80101C10.8368 7.80101 10.9879 7.73914 11.1001 7.62876L17.8201 1.02876C17.8764 0.973575 17.9213 0.907833 17.9522 0.835287C17.9831 0.762741 17.9994 0.684815 18.0002 0.605965C18.001 0.527115 17.9862 0.448887 17.9567 0.375754C17.9272 0.302622 17.8836 0.236019 17.8283 0.179755Z" fill="#D0474F" />
//                                         </svg>
//                                     </div>

//                                     <p className={styles.checkDesc}>{feature.FeatureText}</p>
//                                 </div>
//                             ))}
//                         </div> */}
//                         <div className={styles.checkbox}>
//                             {/* Array.from creates exactly 4 slots */}
//                             {Array.from({ length: 4 }).map((_, index) => {

//                                 const feature = textCol?.features?.[index];
//                                 // console.log('feature', feature);

//                                 const displayValue = feature?.featureText || feature?.FeatureText || "Premium Care";
//                                 // console.log('display value', displayValue)

//                                 return (
//                                     <div className={styles.box} key={index}>
//                                         <div className={styles.tickBox}>
//                                             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="8" viewBox="0 0 18 8" fill="none">
//                                                 <path d="M10.6208 1.02876L3.90084 7.62876C3.78862 7.73914 3.63751 7.80101 3.48009 7.80101C3.32267 7.80101 3.17156 7.73914 3.05934 7.62876L0.17934 4.80051C0.12315 4.74525 0.0783942 4.67947 0.0476267 4.60692C0.0168592 4.53437 0.00068277 4.45647 2.11514e-05 4.37767C-0.000640467 4.29887 0.0142256 4.22071 0.0437706 4.14765C0.0733156 4.07459 0.116961 4.00807 0.172215 3.95188C0.227468 3.89569 0.293248 3.85093 0.365799 3.82017C0.438349 3.7894 0.516249 3.77322 0.595051 3.77256C0.673854 3.7719 0.752014 3.78677 0.825071 3.81631C0.898128 3.84586 0.96465 3.8895 1.02084 3.94475L3.48009 6.35975L9.78009 0.172255C9.89367 0.0606654 10.0469 -0.00123491 10.2061 0.000171613C10.285 0.000868053 10.3629 0.0170856 10.4355 0.0478986C10.508 0.0787116 10.5738 0.123517 10.6291 0.179755C10.6843 0.235994 10.728 0.302565 10.7575 0.375667C10.787 0.448769 10.8019 0.526971 10.8012 0.605808C10.8005 0.684645 10.7843 0.762573 10.7534 0.835142C10.7226 0.907712 10.6778 0.973501 10.6216 1.02876H10.6208ZM17.8283 0.179755C17.7731 0.123474 17.7073 0.078632 17.6348 0.0477922C17.5622 0.0169524 17.4842 0.000719968 17.4054 2.34122e-05C17.3265 -0.000673144 17.2483 0.0141795 17.1752 0.0437324C17.1021 0.0732853 17.0356 0.116959 16.9793 0.172255L10.6793 6.35975L9.26709 4.97225C9.15351 4.86076 9.00029 4.79896 8.84115 4.80044C8.682 4.80191 8.52995 4.86655 8.41846 4.98013C8.30697 5.09371 8.24517 5.24693 8.24665 5.40607C8.24812 5.56522 8.31276 5.71727 8.42634 5.82876L10.2586 7.62876C10.3708 7.73914 10.5219 7.80101 10.6793 7.80101C10.8368 7.80101 10.9879 7.73914 11.1001 7.62876L17.8201 1.02876C17.8764 0.973575 17.9213 0.907833 17.9522 0.835287C17.9831 0.762741 17.9994 0.684815 18.0002 0.605965C18.001 0.527115 17.9862 0.448887 17.9567 0.375754C17.9272 0.302622 17.8836 0.236019 17.8283 0.179755Z" fill="#D0474F" />
//                                             </svg>
//                                         </div>
//                                         <p className={styles.checkDesc}>{displayValue}</p>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default AboutUs;




'use client';

import React, { useRef } from 'react';
import Image from '../SiteImage';
import animationStyles from './AboutUs.module.css';
import { useInView } from 'framer-motion';
import aboutImg from '../../assets/AboutImage.png';

const styles = {
    section: 'relative w-full overflow-hidden px-16 py-[60px] max-[768px]:px-6 max-[768px]:py-10 max-[425px]:px-0',
    container: 'relative z-10 mx-auto flex max-w-[1600px] items-center justify-center px-6 max-[1600px]:max-w-[1440px] max-[1440px]:max-w-[1120px] max-[1024px]:max-w-[960px] max-[1024px]:px-10 max-[425px]:px-6 max-[320px]:px-4',
    contentWrapper: 'flex flex-row items-center gap-[140px] max-[1600px]:max-w-[1220px] max-[1600px]:gap-[100px] max-[1440px]:w-[1100px] max-[1440px]:gap-[60px] max-[1280px]:gap-10 max-[1024px]:gap-[30px] max-[768px]:flex-col max-[768px]:gap-[50px] max-[425px]:gap-10 max-[375px]:gap-[30px]',
    textContent: 'flex max-w-[887px] flex-1 flex-col items-start gap-6 max-[1600px]:max-w-[680px] max-[1600px]:gap-8 max-[1440px]:w-[680px] max-[1024px]:w-[360px] max-[1024px]:gap-4 max-[768px]:w-[350px] max-[768px]:items-center max-[768px]:text-center max-[425px]:w-full max-[425px]:max-w-full max-[425px]:px-5',
    imageWrapper: 'relative z-[1] flex h-[593px] w-[460px] shrink-0 items-center justify-center max-[1280px]:h-[520px] max-[1280px]:w-[400px] max-[1024px]:h-[450px] max-[1024px]:w-[350px] max-[425px]:h-[380px] max-[425px]:w-[300px] max-[375px]:h-[350px] max-[375px]:w-[280px] max-[320px]:h-[320px] max-[320px]:w-[250px]',
    rect1: 'absolute top-0 right-0 -z-10 h-[287px] w-[267px] rounded-tr-[18px] bg-[#fbedee] max-[1600px]:top-[15px] max-[1600px]:right-[15px] max-[1440px]:h-[257px] max-[1440px]:w-[257px] max-[1280px]:top-[10px] max-[1280px]:right-[10px] max-[1024px]:top-5 max-[1024px]:right-3 max-[1024px]:h-[220px] max-[1024px]:w-[180px] max-[425px]:h-[190px] max-[425px]:w-[170px] max-[320px]:h-[160px] max-[320px]:w-[140px]',
    rect2: 'absolute bottom-0 left-0 -z-10 h-[287px] w-[267px] rounded-bl-[18px] bg-[#e6f0fd] max-[1600px]:bottom-[15px] max-[1600px]:left-[15px] max-[1440px]:h-[257px] max-[1440px]:w-[257px] max-[1280px]:bottom-[10px] max-[1280px]:left-[10px] max-[1024px]:bottom-5 max-[1024px]:left-3 max-[1024px]:h-[220px] max-[1024px]:w-[180px] max-[425px]:h-[190px] max-[425px]:w-[170px] max-[320px]:h-[160px] max-[320px]:w-[140px]',
    image: 'z-[2] h-[555px] w-[432px] bg-[#f8f9fa] object-cover max-[1600px]:h-[520px] max-[1600px]:w-[400px] max-[1280px]:h-[485px] max-[1280px]:w-[375px] max-[1024px]:h-[380px] max-[1024px]:w-[300px] max-[425px]:h-[355px] max-[425px]:w-[280px] max-[375px]:h-[325px] max-[375px]:w-[260px] max-[320px]:h-[295px] max-[320px]:w-[230px]',
    accentTitle: 'font-bold text-black',
    badgeWrapper: 'flex h-[34px] w-[200.05px] items-center gap-1 max-[768px]:w-[30%]',
    badge: 'shrink-0 font-[family-name:sans-serif] text-[16px] font-semibold leading-[26px] tracking-[.24px] text-[#d0474f] [&_svg]:aspect-[44/15] [&_svg]:h-[15px] [&_svg]:w-11',
    titleContainer: 'flex flex-col max-[768px]:w-[30%] max-[768px]:items-center',
    title: 'text-[48px] font-semibold leading-[1.3] tracking-[.72px] text-black max-[1600px]:text-[35px] max-[1440px]:w-[560px] max-[1440px]:text-[32px] max-[1280px]:text-[36px] max-[1024px]:w-[430px] max-[1024px]:text-[24px] max-[768px]:w-[320px] max-[425px]:text-[28px] max-[375px]:text-[26px] max-[320px]:w-[200%] max-[320px]:text-[24px]',
    desc: 'max-w-[861px] text-[16px] font-normal leading-[26px] tracking-[.24px] text-[#141414] max-[1600px]:w-[640px] max-[1600px]:text-[14px] max-[1600px]:leading-[1.6] max-[1440px]:w-[560px] max-[1024px]:w-[400px] max-[1024px]:text-[10px] max-[1024px]:leading-[18px] max-[768px]:w-[320px] max-[768px]:text-center max-[425px]:w-full max-[425px]:text-[14px] max-[425px]:leading-[1.5] max-[375px]:text-[13px]',
    checkbox: 'flex w-[586px] flex-wrap content-start items-start gap-x-[111px] gap-y-[38px] max-[1600px]:w-full max-[1024px]:gap-x-[60px] max-[1024px]:gap-y-[10px] max-[768px]:flex-row max-[768px]:items-center max-[768px]:justify-center max-[768px]:gap-5 max-[425px]:w-full max-[425px]:gap-3 max-[320px]:gap-[10px]',
    box: 'flex w-[200.75px] shrink-0 items-center gap-3 max-[1024px]:w-[120px] max-[425px]:w-full max-[425px]:max-w-[240px] max-[425px]:justify-start',
    tickBox: 'flex aspect-square h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f0fd] max-[1024px]:h-7 max-[1024px]:w-7',
    checkDesc: 'text-[16px] font-normal leading-[26px] tracking-[.24px] text-black max-[1024px]:text-[12px] max-[320px]:text-[14px]',
};

// Static content renderer for Lexical JSON
const getText = (node) => {
    if (!node) return '';

    if (typeof node === 'string') return node;

    if (node.type === 'text') return node.text || '';

    if (Array.isArray(node)) {
        return node.map(getText).join('');
    }

    return getText(node.children || node.root?.children);
};

const renderContent = (content) => {
    const blocks = content?.root?.children;

    if (!Array.isArray(blocks)) return null;

    return blocks.map((block, index) => {
        if (block.type === 'paragraph') {
            return <p key={index}>{getText(block.children)}</p>;
        }

        if (block.type === 'list') {
            return (
                <ul key={index}>
                    {block.children?.map((item, itemIndex) => (
                        <li key={itemIndex}>
                            {getText(item.children)}
                        </li>
                    ))}
                </ul>
            );
        }

        return null;
    });
};

const AboutUs = ({ data }) => {
    const imageRef = useRef(null);
    const contentRef = useRef(null);

    const imageVisible = useInView(imageRef, {
        once: true,
        amount: 0.25,
    });

    const contentVisible = useInView(contentRef, {
        once: true,
    });

    // Static JSON data — no Payload API dependency
    const textCol =
        data?.columns?.find(
            col => col.type === 'group' || col.contentType === 'text'
        )?.groupSection ||
        data?.groupSection ||
        {};

    const features =
        textCol?.features ||
        textCol?.arraySection?.[0]?.features ||
        [];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.contentWrapper}>

                    {/* Local static image */}
                    <div ref={imageRef} className={styles.imageWrapper}>
                        <div
                            className={`${styles.rect1} ${animationStyles.decoration} ${animationStyles.topDecoration} ${imageVisible ? animationStyles.decorationVisible : ''}`}
                            aria-hidden="true"
                        />

                        <div
                            className={`${styles.rect2} ${animationStyles.decoration} ${animationStyles.bottomDecoration} ${imageVisible ? animationStyles.decorationVisible : ''}`}
                            aria-hidden="true"
                        />

                        <Image
                            src={aboutImg}
                            alt="About Fatimiyah Hospital"
                            className={`${styles.image} ${animationStyles.imageReveal} ${imageVisible ? animationStyles.imageVisible : ''}`}
                            priority
                            width={1920}
                            height={1080}
                        />
                    </div>

                    <div
                        ref={contentRef}
                        className={`${styles.textContent} transition-[opacity,transform] duration-[800ms] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${contentVisible ? 'translate-x-0 opacity-100' : 'translate-x-[50px] opacity-0'}`}
                    >
                        <div className={styles.badgeWrapper}>
                            <span className={styles.badge}>
                                {textCol?.badgeText || 'About Us'}

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="45"
                                    height="16"
                                    viewBox="0 0 45 16"
                                    fill="none"
                                >
                                    <path
                                        d="M0.5 7.35063C2.96533 7.35063 7.41736 7.35063 9.78826 6.93211C13.5507 6.26797 13.5669 3.52904 13.8021 3.02356C14.0581 2.47342 14.4679 4.2465 14.76 4.9724C15.0937 5.80178 15.1319 6.58244 15.3665 7.22743C15.6034 7.87865 15.7959 8.71547 15.9337 9.38159C16.0638 10.0104 16.5772 10.5683 16.6968 11.1142C16.8817 11.9579 16.9314 8.9667 17.2036 8.13813C17.4483 7.3932 18.3369 6.83126 18.7093 6.12528C19.1231 5.34102 19.51 4.45666 19.7657 3.6293C19.8745 3.27728 20.059 2.96378 20.215 2.88165C21.1168 2.40695 20.723 4.93013 21.0169 5.67717C21.3145 6.43383 21.5442 7.34579 21.682 8.29333C21.8033 9.1271 22.2856 9.64309 22.776 10.2669C22.9033 10.4285 22.9519 10.648 23.0306 10.5912C23.8745 9.98172 23.6159 8.28307 24.6113 6.8524C25.3581 5.77904 25.8848 4.85766 26.1593 4.07256C26.4474 3.24873 26.4338 2.68235 26.4532 2.46011C26.5551 1.28939 27.8767 7.01002 28.407 9.09655C28.7116 10.295 29.2071 11.3316 29.5807 12.1185C30.0374 13.0803 30.3814 14.1495 30.7521 15.0542C30.9134 15.4479 31.0841 15.6798 31.1832 15.3247C31.5372 14.0567 31.4771 12.3498 31.8273 10.805C32.2678 8.86149 33.001 6.79744 33.4303 5.02796C33.8526 3.28781 34.2914 2.44441 34.6252 0.854301C34.6973 0.510851 34.7231 0.308965 34.8205 0.764317C35.6102 4.45728 35.3871 7.18395 35.5056 7.95213C35.531 8.11675 35.6218 8.27341 35.7971 8.29576C36.795 8.42289 37.2641 7.07282 37.6354 6.606C37.9298 6.23595 38.2812 7.38928 38.5346 7.59098C39.0734 8.01984 39.6104 6.82763 39.8837 6.84696C40.172 6.86734 40.4304 7.34942 40.9765 7.51066C42.3051 7.47141 43.5592 7.43155 44.0079 7.37116C44.2243 7.35063 44.4179 7.35063 44.5 7.47141"
                                        stroke="#D0474F"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </div>

                        <div className={styles.titleContainer}>
                            <h2 className={styles.title}>
                                {textCol?.mainTitle || 'Fatimiyah Hospital Karachi'}
                            </h2>
                        </div>

                        <div className={styles.desc}>
                            {renderContent(textCol?.description)}
                        </div>

                        {/* Static features from homepage.json */}
                        {features.length > 0 && (
                            <div className={styles.checkbox}>
                                {features.slice(0, 4).map((feature, index) => {
                                    const displayValue =
                                        feature?.featureText ||
                                        feature?.FeatureText;

                                    if (!displayValue) return null;

                                    return (
                                        <div className={styles.box} key={index}>
                                            <div className={styles.tickBox}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="8"
                                                    viewBox="0 0 18 8"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M10.6208 1.02876L3.90084 7.62876C3.78862 7.73914 3.63751 7.80101 3.48009 7.80101C3.32267 7.80101 3.17156 7.73914 3.05934 7.62876L0.17934 4.80051C0.12315 4.74525 0.0783942 4.67947 0.0476267 4.60692C0.0168592 4.53437 0.00068277 4.45647 2.11514e-05 4.37767C-0.000640467 4.29887 0.0142256 4.22071 0.0437706 4.14765C0.0733156 4.07459 0.116961 4.00807 0.172215 3.95188C0.227468 3.89569 0.293248 3.85093 0.365799 3.82017C0.438349 3.7894 0.516249 3.77322 0.595051 3.77256C0.673854 3.7719 0.752014 3.78677 0.825071 3.81631C0.898128 3.84586 0.96465 3.8895 1.02084 3.94475L3.48009 6.35975L9.78009 0.172255C9.89367 0.060665 10.0469 -0.00123491 10.2061 0.000171613C10.285 0.000868 10.3629 0.017085 10.4355 0.047898C10.508 0.078711 10.5738 0.123517 10.6291 0.179755C10.6843 0.235994 10.728 0.302565 10.7575 0.375667C10.787 0.448769 10.8019 0.526971 10.8012 0.605808C10.8005 0.684645 10.7843 0.762573 10.7534 0.835142C10.7226 0.907712 10.6778 0.973501 10.6216 1.02876H10.6208ZM17.8283 0.179755C17.7731 0.123474 17.7073 0.078632 17.6348 0.047792C17.5622 0.016952 17.4842 0.000719 17.4054 0.000023C17.3265 -0.000673 17.2483 0.014179 17.1752 0.043732C17.1021 0.073285 17.0356 0.116959 16.9793 0.172255C16.923 0.227511 16.8782 0.293248 16.8473 0.365799C16.8164 0.438349 16.8002 0.516249 16.7995 0.595051C16.7988 0.673854 16.8137 0.752014 16.8432 0.825071C16.8728 0.898128 16.9164 0.96465 16.9717 1.02084L3.48009 6.35975L9.78009 0.172255C9.89367 0.060665 10.0469 -0.00123491 10.2061 0.000171613C10.285 0.000868 10.3629 0.017085 10.4355 0.047898C10.508 0.078711 10.5738 0.123517 10.6291 0.179755C10.6843 0.235994 10.728 0.302565 10.7575 0.375667C10.787 0.448769 10.8019 0.526971 10.8012 0.605808C10.8005 0.684645 10.7843 0.762573 10.7534 0.835142C10.7226 0.907712 10.6778 0.973501 10.6216 1.02876H10.6208Z"
                                                        fill="#D0474F"
                                                    />
                                                </svg>
                                            </div>
                                            <p className={styles.checkDesc}>
                                                {displayValue}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;

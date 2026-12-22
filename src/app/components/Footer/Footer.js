
'use client';

import Link from 'next/link';
import Image from '../SiteImage';
import footerData from '../../../data/footer.json';

const styles = {
    footer: 'flex w-full flex-col items-center gap-10 border-t border-white/10 bg-[#174c63] max-[768px]:pb-0',

    container: 'mx-auto flex w-full max-w-[1600px] items-start justify-between gap-12 pt-12 min-[1921px]:max-w-[1920px] min-[1921px]:gap-20 min-[1921px]:px-[100px] min-[1921px]:pt-20 max-[1600px]:max-w-[1440px] max-[1600px]:gap-10 max-[1600px]:px-12 max-[1600px]:pt-[60px] max-[1600px]:pb-5 max-[1440px]:max-w-[1340px] max-[1280px]:gap-6 max-[1280px]:px-8 max-[1280px]:pt-[50px] max-[1280px]:pb-0 max-[1024px]:max-w-[780px] max-[1024px]:flex-wrap max-[1024px]:gap-10 max-[1024px]:pt-12 max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:pt-10 max-[768px]:text-center max-[375px]:px-4 max-[375px]:py-10',

    info: 'max-w-[400px] flex-[1.5] min-[1921px]:max-w-[500px] max-[1024px]:max-w-full max-[1024px]:flex-[1_1_100%] max-[1024px]:text-center',

    col: 'flex min-w-0 flex-1 flex-col max-[1024px]:flex-[1_1_30%] max-[768px]:w-full max-[768px]:items-center',

    logo: 'mb-6 max-[1024px]:flex max-[1024px]:justify-center',

    logoImg: 'aspect-[86/45] h-[90px] w-[172px] shrink-0',

    brandText: 'mb-6 text-[16px] font-normal leading-normal tracking-[.24px] text-white min-[1921px]:text-[18px] max-[1440px]:text-[14px] max-[425px]:text-[13px] max-[320px]:text-[12px]',

    socials: 'flex gap-4 max-[1024px]:justify-center [&_div]:inline-block [&_a]:flex [&_a]:h-9 [&_a]:w-9 [&_a]:items-center [&_a]:justify-center [&_a]:rounded-full [&_a]:bg-white [&_a]:text-white [&_a]:transition-all [&_a]:duration-300 [&_a:hover]:-translate-y-[3px] [&_a:hover]:text-[#174c63]',

    colTitle: 'relative mb-6 text-[16px] font-semibold leading-[26px] text-white min-[1921px]:text-[20px] max-[1440px]:text-[18px] max-[425px]:text-[17px]',

    links: 'flex list-none flex-col gap-[5px] p-0 [&_a]:inline-block [&_a]:text-[16px] [&_a]:font-normal [&_a]:leading-[30px] [&_a]:text-[#c8c8c8] [&_a]:no-underline [&_a]:transition-all [&_a]:duration-200 [&_a:hover]:translate-x-[5px] [&_a:hover]:text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-white [&_span]:inline-block [&_span]:text-[16px] [&_span]:leading-[30px] [&_span]:text-[#c8c8c8] min-[1921px]:[&_a]:text-[18px] min-[1921px]:[&_span]:text-[18px] max-[1440px]:[&_a]:text-[14px] max-[1440px]:[&_span]:text-[14px]',

    contactInfo: 'flex w-full flex-col justify-center gap-[19px] [&_p]:m-0 [&_p]:flex [&_p]:w-auto [&_p]:items-start [&_p]:gap-3 [&_p]:text-[16px] [&_p]:leading-normal [&_p]:tracking-[.24px] [&_p]:text-white [&_svg]:shrink-0 min-[1921px]:[&_p]:text-[18px] max-[1440px]:text-[14px] max-[768px]:items-center max-[768px]:[&_li]:w-full max-[768px]:[&_li]:justify-center',

    mapImg: 'block h-auto w-[283px] max-w-full max-[1440px]:w-[193px] max-[768px]:w-full',

    copyright: 'flex w-full items-center justify-center bg-[#cc2b30] px-6 py-5 max-[1024px]:py-4 max-[768px]:px-2 max-[768px]:py-3',

    copyrightContent: 'whitespace-nowrap text-center text-[16px] font-light leading-[26px] text-white max-[425px]:text-[14px] max-[320px]:text-[12px]',
};

// Use local images from public/images instead of Payload URLs
const getLocalImage = (media) => {
    if (!media?.filename) return null;

    return `/images/${media.filename}`;
};

const Footer = () => {
    const logo = footerData?.logo;
    const address = footerData?.address;

    const footerColumns = footerData?.columns || [];
    const socialItems = footerData?.socialBlock || [];

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                {/* Logo and Description */}
                <div className={styles.info}>
                    <div className={styles.logo}>
                        {logo && (
                            <Image
                                src={getLocalImage(logo)}
                                alt={logo.alt || 'Fatimiyah Hospital'}
                                width={logo.width || 172}
                                height={logo.height || 90}
                                unoptimized
                                className={styles.logoImg}
                            />
                        )}
                    </div>

                    <p className={styles.brandText}>
                        {footerData?.description}
                    </p>

                    {/* Social Icons */}
                    <div className={styles.socials}>
                        {socialItems.map((item) => {
                            const media = item?.testimonials;
                            const imagePath = getLocalImage(media);

                            if (!imagePath) return null;

                            return (
                                <div key={item.id}>
                                    <Image
                                        src={imagePath}
                                        alt={media?.alt || 'Social Icon'}
                                        width={media?.width || 32}
                                        height={media?.height || 32}
                                        unoptimized
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Navigation Columns */}
                {footerColumns.map((column) => (
                    <nav
                        className={styles.col}
                        aria-label={column.label}
                        key={column.id}
                    >
                        <h3 className={styles.colTitle}>
                            {column.label}
                        </h3>

                        <ul className={styles.links}>
                            {column.navItems?.map((navItem) => {
                                const link = navItem?.link;
                                const slug =
                                    link?.reference?.value?.slug;

                                const href = slug ? `/${slug}` : null;

                                return (
                                    <li key={navItem.id}>
                                        {href ? (
                                            <Link href={href}>
                                                {link?.label || link?.reference?.value?.title}
                                            </Link>
                                        ) : (
                                            <span>
                                                {link?.label || ''}
                                            </span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                ))}

                {/* Contact Information */}
                <div className={styles.col}>
                    <ul className={styles.contactInfo}>

                        {/* Email */}
                        <li className="flex items-center gap-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 32 32"
                                fill="none"
                            >
                                <path
                                    d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16Z"
                                    fill="white"
                                />
                                <path
                                    d="M25 8.5H7C6.80109 8.5 6.61032 8.57902 6.46967 8.71967C6.32902 8.86032 6.25 9.05109 6.25 9.25V22C6.25 22.3978 6.40804 22.7794 6.68934 23.0607C6.97064 23.342 7.35218 23.5 7.75 23.5H24.25C24.6478 23.5 25.0294 23.342 25.3107 23.0607C25.592 22.7794 25.75 22.3978 25.75 22V9.25C25.75 9.05109 25.671 8.86032 25.5303 8.71967C25.3897 8.57902 25.1989 8.5 25 8.5ZM23.0716 10L16 16.4828L8.92844 10H23.0716ZM24.25 22H7.75V10.9553L15.4928 18.0531C15.6312 18.1801 15.8122 18.2506 16 18.2506C16.1872 18.2506 16.3688 18.1801 16.5072 18.0531L24.25 10.9553V22Z"
                                    fill="#D0474F"
                                />
                            </svg>

                            <a
                                href={`mailto:${address?.email || ''}`}
                                className="text-white"
                            >
                                {address?.email}
                            </a>
                        </li>

                        {/* Phone */}
                        <li className="flex items-center gap-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 32 32"
                                fill="none"
                            >
                                <path
                                    d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16Z"
                                    fill="white"
                                />
                                <path
                                    d="M24.8472 18.8554L20.4306 16.8764L20.4184 16.8707C20.1892 16.7727 19.939 16.7333 19.6907 16.7562C19.4424 16.7792 19.2037 16.8636 18.9963 17.002C18.9718 17.0181 18.9484 17.0357 18.9259 17.0545L16.6441 18.9998C15.1984 18.2976 13.7059 16.8164 13.0038 15.3895L14.9519 13.0729C14.9706 13.0495 14.9879 13.0261 15.0053 13.0007C15.1407 12.7938 15.2229 12.5567 15.2445 12.3103C15.2661 12.064 15.2264 11.8162 15.1291 11.5889V11.5776L13.1444 7.15356C13.0157 6.85662 12.7944 6.60926 12.5136 6.44841C12.2328 6.28756 11.9075 6.22184 11.5863 6.26106C10.3159 6.42822 9.14986 7.05209 8.30588 8.01615C7.4619 8.98021 6.99771 10.2185 7.00001 11.4998C7.00001 18.9436 13.0563 24.9998 20.5 24.9998C21.7813 25.0021 23.0196 24.5379 23.9837 23.6939C24.9477 22.85 25.5716 21.6839 25.7388 20.4136C25.7781 20.0924 25.7125 19.7672 25.5518 19.4864C25.3911 19.2056 25.144 18.9843 24.8472 18.8554ZM20.5 23.4998C17.3185 23.4963 14.2682 22.2309 12.0186 19.9813C9.76888 17.7316 8.50348 14.6813 8.50001 11.4998C8.49648 10.5843 8.82631 9.69887 9.42789 9.00879C10.0295 8.3187 10.8617 7.87118 11.7691 7.74981C11.7687 7.75355 11.7691 7.75732 11.7691 7.76106L13.7378 12.1673L11.8 14.4867C11.7803 14.5093 11.7625 14.5335 11.7466 14.5589C11.6055 14.7754 11.5227 15.0246 11.5063 15.2825C11.4899 15.5404 11.5403 15.7981 11.6528 16.0307C12.5022 17.7679 14.2525 19.5051 16.0084 20.3536C16.2428 20.465 16.502 20.5137 16.7608 20.495C17.0196 20.4762 17.2692 20.3907 17.485 20.2467L19.8334 18.2498L24.2397 20.2232C24.1301 21.1319 23.6833 21.9658 22.9931 22.5689C22.3028 23.172 21.4166 23.5029 20.5 23.4998Z"
                                    fill="#D0474F"
                                />
                            </svg>

                            <a
                                href={`tel:${address?.phone || ''}`}
                                className="text-white"
                            >
                                {address?.phone}
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Address and Map */}
                <div className={styles.col}>
                    <h3 className={styles.colTitle}>
                        Address
                    </h3>

                    <ul className={styles.contactInfo}>
                        <li>
                            <Link
                                href="https://www.google.com/maps/place/Fatimiyah+Hospital/@24.8780215,67.0315823,887m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3eb33e4340000001:0xe1b798a8bc2cf067!8m2!3d24.8780215!4d67.0341626!16s%2Fg%2F1tfjtrlx?entry=ttu"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full max-[768px]:mx-auto max-[768px]:max-w-[340px]"
                            >
                                {address?.mapImage && (
                                    <Image
                                        src={getLocalImage(address.mapImage)}
                                        alt={
                                            address.mapImage.alt ||
                                            'Map showing Fatimiyah Hospital'
                                        }
                                        width={address.mapImage.width || 205}
                                        height={address.mapImage.height || 157}
                                        unoptimized
                                        className={styles.mapImg}
                                    />
                                )}
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className={styles.copyright}>
                <div className="w-full px-2 text-center">
                    <p className={styles.copyrightContent}>
                        {footerData?.copyright || `© ${new Date().getFullYear()}`}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

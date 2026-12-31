'use client';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from '../SiteImage';
import Letter from "../../assets/Letter.png";
import phone from "../../assets/phone.png";
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getCmsLinkHref } from '../../../lib/cms/routes';

const styles = {
    header: 'relative z-[1100] w-full bg-white',
    topBar: 'relative mx-auto w-full max-w-[1920px] bg-white px-10 py-2 text-[14px] max-[1600px]:py-1 max-[1024px]:pr-10 max-[1024px]:pb-0 max-[1024px]:pl-1 max-[800px]:flex max-[800px]:flex-col max-[800px]:justify-center max-[426px]:flex-nowrap max-[426px]:px-3 max-[426px]:py-0',
    topBarContent: 'box-border flex items-center justify-end gap-6 px-8 max-[1600px]:py-2 max-[1024px]:px-6 max-[1024px]:py-0 max-[426px]:w-full max-[426px]:gap-2 max-[426px]:px-0 max-[426px]:py-[6px] max-[376px]:py-[10px] max-[320px]:py-0',
    topLinks: 'flex items-center gap-[15px] font-medium text-[#666] max-[426px]:min-w-0 max-[426px]:gap-2 max-[426px]:p-0',
    linkItem: 'flex items-center gap-2 max-[426px]:min-w-0 max-[426px]:gap-1',
    letter: 'text-[16px] font-normal underline max-[426px]:text-[11px] max-[426px]:whitespace-nowrap',
    phone: 'text-[16px] font-normal underline max-[426px]:text-[11px] max-[426px]:whitespace-nowrap',
    navText: 'inline max-[376px]:hidden',
    letterImage: 'h-6 w-6 max-[426px]:h-4 max-[426px]:w-4',
    phoneImage: 'h-6 w-6 max-[426px]:h-4 max-[426px]:w-4',
    donateButton: 'fixed z-[1200] flex h-[33px] w-[102px] items-center justify-center rounded border-0 bg-[#09b200] px-5 py-[6px] font-[family-name:var(--font-poppins)] text-[16px] font-medium text-white transition-[top,right,rotate] duration-500 ease-[cubic-bezier(.39,-.16,.4,1.21)] hover:bg-[#10164f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none max-[1600px]:h-[30px] max-[1600px]:w-[90px] max-[1600px]:text-[14px] max-[1024px]:h-5 max-[1024px]:w-[60px] max-[1024px]:text-xs max-[800px]:h-[26px] max-[800px]:w-[58px] max-[800px]:px-[5px] max-[800px]:py-0 max-[800px]:text-[11px]',
    donateButtonTop: 'right-[72px] top-2 max-[1600px]:right-[72px] max-[1600px]:top-3 max-[1024px]:right-16 max-[800px]:right-16 max-[800px]:top-[6px] max-[426px]:right-3',
    donateButtonDocked: 'right-[-28px] top-[98px] -rotate-90 max-[1600px]:right-[-23px] max-[1600px]:top-[94px] max-[1024px]:right-[-13px] max-[1024px]:top-[84px] max-[800px]:right-[-9px]',
    donateSlot: 'ml-2 h-[33px] w-[114px] shrink-0 max-[1600px]:h-[30px] max-[1600px]:w-[102px] max-[1024px]:h-5 max-[1024px]:w-[72px] max-[800px]:h-[26px] max-[800px]:w-[70px] max-[426px]:ml-1 max-[800px]:flex-[0_0_70px]',
    navbar: 'sticky mb-8 flex h-[131px] items-center justify-center px-16 max-[1600px]:mb-7 max-[1600px]:h-[110px] max-[1440px]:mb-6 max-[1440px]:h-[100px] max-[1024px]:mb-5 max-[1024px]:h-20 max-[800px]:mb-[14px] max-[800px]:h-auto max-[800px]:px-6 max-[800px]:py-[15px] max-[426px]:px-5 max-[426px]:py-3 max-[376px]:px-4 max-[376px]:py-[10px] max-[320px]:px-3 max-[320px]:py-2',
    navContent: 'mx-auto flex w-full max-w-[1920px] items-center justify-between min-[1921px]:max-[2560px]:px-[60px] min-[1921px]:max-[2560px]:py-5 max-[1600px]:max-w-[1440px] max-[1440px]:max-w-[1280px]',
    logo: 'aspect-[203/107] transition-all duration-300 max-[1600px]:h-[90px] max-[1600px]:w-[180px] max-[1440px]:h-20 max-[1440px]:w-40 max-[1024px]:h-[60px] max-[1024px]:w-[120px] max-[800px]:mt-0 max-[800px]:h-auto max-[800px]:w-[120px] max-[426px]:w-[110px] max-[376px]:w-[100px] max-[320px]:w-[90px]',
    image: 'block h-[107px] w-[203px] max-[1600px]:h-[90px] max-[1600px]:w-[180px] max-[1440px]:h-20 max-[1440px]:w-40 max-[1024px]:h-[60px] max-[1024px]:w-[120px] max-[800px]:h-auto max-[800px]:w-full',
    mobileToggle: 'z-[1100] hidden cursor-pointer border-0 bg-transparent p-0 outline-none max-[800px]:block',
    desktopOnlyContact: 'flex items-center gap-3 max-[800px]:hidden',
    nav: 'flex items-center justify-center max-[800px]:fixed max-[800px]:top-0 max-[800px]:z-[1000] max-[800px]:h-dvh max-[800px]:w-full max-[800px]:max-w-[320px] max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:justify-start max-[800px]:gap-0 max-[800px]:overflow-y-auto max-[800px]:border-l max-[800px]:border-[#f0f0f0] max-[800px]:bg-white max-[800px]:px-6 max-[800px]:py-6 max-[800px]:shadow-[-10px_0_30px_rgba(0,0,0,.1)] max-[800px]:transition-[right] max-[800px]:duration-[400ms] max-[426px]:w-[280px] max-[426px]:px-6 max-[426px]:py-6 max-[376px]:w-[250px] max-[320px]:w-full motion-reduce:transition-none',
    mobileNavOpen: 'max-[800px]:right-0',
    mobileNavBrand: 'hidden max-[800px]:mb-5 max-[800px]:flex max-[800px]:w-full max-[800px]:shrink-0 max-[800px]:items-center max-[800px]:justify-between max-[800px]:border-b max-[800px]:border-[#e8eef1] max-[800px]:pb-4',
    mobileNavLogo: 'block h-auto w-[136px] max-[426px]:w-[124px] max-[376px]:w-[112px] max-[320px]:w-[100px]',
    navLinks: 'flex items-center gap-7 max-[1600px]:gap-8 max-[1440px]:gap-6 max-[1024px]:gap-5 [&>li>a]:relative [&>li>a]:flex [&>li>a]:items-center [&>li>a]:whitespace-nowrap [&>li>a]:text-[16px] [&>li>a]:font-normal [&>li>a]:leading-[26px] [&>li>a]:text-[#222] [&>li>a]:no-underline [&>li>a:focus-visible]:rounded-sm [&>li>a:focus-visible]:outline-2 [&>li>a:focus-visible]:outline-offset-4 [&>li>a:focus-visible]:outline-[#174c63] max-[1600px]:[&>li>a]:text-[15px] max-[1024px]:[&>li>a]:text-[13px] max-[800px]:gap-2 max-[800px]:[&>li>a]:min-h-11 max-[800px]:[&>li>a]:rounded-lg max-[800px]:[&>li>a]:px-3 max-[800px]:[&>li>a]:text-[15px] max-[800px]:[&>li>a]:font-medium max-[800px]:[&>li>a]:leading-6 max-[800px]:[&>li>a:hover]:bg-[#f7f9fa]',
    navLabel: 'grid [&>span]:col-start-1 [&>span]:row-start-1 [&>span]:whitespace-nowrap after:invisible after:pointer-events-none after:col-start-1 after:row-start-1 after:whitespace-nowrap after:font-bold after:content-[attr(data-label)]',
    navUnderline: 'after:pointer-events-none after:absolute after:-bottom-[15px] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#d0474f] after:transition-transform after:duration-300 after:ease-out after:content-[\'\'] hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none max-[800px]:after:hidden',
    active: '!font-bold after:!scale-x-100 max-[800px]:!bg-[#fff1f2] max-[800px]:!text-[#d0474f]',
    dropdownContainer: 'group relative',
    dropdownOpen: 'is-open',
    dropdownTrigger: 'relative flex cursor-pointer items-center gap-[5px] whitespace-nowrap border-0 bg-transparent p-0 font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26px] text-[#222] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] max-[1600px]:text-[15px] max-[1024px]:text-[13px] max-[800px]:min-h-11 max-[800px]:w-full max-[800px]:justify-between max-[800px]:rounded-lg max-[800px]:px-3 max-[800px]:text-[15px] max-[800px]:leading-6',
    dropdownMenu: 'absolute top-full left-1/2 z-20 m-0 min-w-[160px] -translate-x-1/2 translate-y-[6px] list-none rounded-md border border-[#e8e8e8] bg-white p-2 opacity-0 invisible pointer-events-none shadow-[0_8px_24px_rgba(0,0,0,.12)] transition-[opacity,transform,visibility] duration-[160ms] min-[801px]:group-hover:visible min-[801px]:group-hover:pointer-events-auto min-[801px]:group-hover:translate-y-0 min-[801px]:group-hover:opacity-100 min-[801px]:group-focus-within:visible min-[801px]:group-focus-within:pointer-events-auto min-[801px]:group-focus-within:translate-y-0 min-[801px]:group-focus-within:opacity-100 max-[800px]:visible max-[800px]:static max-[800px]:mt-0 max-[800px]:max-h-0 max-[800px]:w-full max-[800px]:min-w-0 max-[800px]:translate-x-0 max-[800px]:translate-y-0 max-[800px]:overflow-hidden max-[800px]:rounded-none max-[800px]:border-0 max-[800px]:bg-[#f9f9f9] max-[800px]:py-0 max-[800px]:pr-0 max-[800px]:pl-3 max-[800px]:shadow-none max-[800px]:opacity-0 max-[800px]:pointer-events-none max-[800px]:transition-[max-height,margin,opacity] max-[800px]:duration-300 max-[800px]:ease-in-out [&_a]:block [&_a]:whitespace-nowrap [&_a]:rounded [&_a]:px-3 [&_a]:py-2 [&_a]:text-[14px] [&_a]:font-normal [&_a]:leading-[22px] [&_a]:text-[#222] [&_a:hover]:bg-[#f5f7f8] [&_a:hover]:text-[#174c63] [&_a:focus-visible]:bg-[#f5f7f8] [&_a:focus-visible]:text-[#174c63] motion-reduce:transition-none',
    mobileActions: 'hidden max-[800px]:mt-5 max-[800px]:flex max-[800px]:flex-col max-[800px]:gap-3 max-[800px]:border-t max-[800px]:border-[#e8eef1] max-[800px]:pt-4 max-[800px]:[&_a]:h-11 max-[800px]:[&_a]:min-h-11 max-[800px]:[&_a]:w-full max-[800px]:[&_a]:!text-[14px]',
    contactBtnNav: 'inline-flex box-border h-12 min-h-12 items-center justify-center gap-[10px] rounded-md border-0 bg-[#174c63] px-9 py-[15px] font-[family-name:var(--font-poppins)] text-[16px] !font-bold !text-white outline-none transition-[background-color,box-shadow] duration-300 hover:bg-[#123c4f] hover:shadow-[0_4px_12px_rgba(23,76,99,.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] max-[1600px]:px-7 max-[1600px]:py-3 max-[1600px]:text-[15px] max-[1024px]:px-5 max-[1024px]:py-[10px] max-[1024px]:text-[12px] motion-reduce:transition-none',
    findDoctorBtn: 'inline-flex box-border h-12 min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-[#174c63] bg-white px-6 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#174c63] transition-colors duration-200 hover:bg-[#174c63] hover:text-white focus-visible:bg-[#174c63] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none',
};

const Header = ({ data: headerData, contactData }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const [isDonateVertical, setIsDonateVertical] = useState(false);
    const donateSlotRef = useRef(null);
    const pathname = usePathname();

    useEffect(() => {
        if (!isMobileMenuOpen) return undefined;

        const root = document.documentElement;
        root.classList.add('mobile-nav-open');
        document.body.classList.add('mobile-nav-open');

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsMobileMenuOpen(false);
                setIsServicesOpen(false);
            }
        };
        const handleResize = () => {
            if (window.innerWidth > 800) {
                setIsMobileMenuOpen(false);
                setIsServicesOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('resize', handleResize);

        return () => {
            root.classList.remove('mobile-nav-open');
            document.body.classList.remove('mobile-nav-open');
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('resize', handleResize);
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const donateSlot = donateSlotRef.current;
        if (!donateSlot) return;

        const updateDonateOrientation = () => {
            const shouldBeVertical = donateSlot.getBoundingClientRect().bottom <= 0;
            setIsDonateVertical((isVertical) => (
                isVertical === shouldBeVertical ? isVertical : shouldBeVertical
            ));
        };

        updateDonateOrientation();
        window.addEventListener('scroll', updateDonateOrientation, { passive: true });
        window.addEventListener('resize', updateDonateOrientation);

        return () => {
            window.removeEventListener('scroll', updateDonateOrientation);
            window.removeEventListener('resize', updateDonateOrientation);
        };
    }, []);

    const closeNavigation = () => {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
    };

    const homeIsActive = pathname === '/';
    const aboutIsActive = pathname === '/about';
    const departmentsAreActive = pathname.startsWith('/departments');
    const servicesAreActive = pathname === '/diagnostic-services' || pathname === '/laboratory-services' || pathname === '/services';
    const apiNavItems = headerData?.navItems || [];
    const getNavItem = (labels) => apiNavItems.find((item) => labels.includes(item?.link?.label?.trim().toLowerCase()));
    const homeItem = getNavItem(['home']);
    const aboutItem = getNavItem(['about', 'about us']);
    const departmentsItem = getNavItem(['departments']);
    const scheduleItem = getNavItem(['schedule', 'find a doctor']);
    const headerLogo = headerData?.media?.url;
    const email = contactData?.email;
    const phoneNumber = contactData?.phone;
    const getNavHref = (item, fallback) => getCmsLinkHref(item?.link) || fallback;

    // const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

    return (
        <header className={styles.header}>
            {/* Top Bar */}
            <div className={`${styles.topBar} border-b border-[#e5e5e5]`}>
                <div className={styles.topBarContent}>
                    <div className={styles.topLinks}>

                        <div className={styles.linkItem}>
                            <Image src={Letter} alt='' className={styles.letterImage} />
                            {email && <a className={styles.letter} href={`mailto:${email}`}><span className={styles.navText}>{email}</span></a>}
                        </div>

                        <div className={styles.linkItem}>
                            <Image src={phone} alt='' className={styles.phoneImage} />
                            {phoneNumber && <a className={styles.phone} href={`tel:${phoneNumber.replace(/[^+\d]/g, '')}`}><span className={styles.navText}>{phoneNumber}</span></a>}
                        </div>

                        <span ref={donateSlotRef} className={styles.donateSlot} aria-hidden="true" />
                    </div>
                </div>
            </div>

            <Link
                href="/donate"
                className={`${styles.donateButton} ${isDonateVertical ? styles.donateButtonDocked : styles.donateButtonTop} ${isMobileMenuOpen ? 'pointer-events-none opacity-0' : ''}`}
                aria-label="Donate to Fatimiyah Hospital"
                aria-hidden={isMobileMenuOpen}
                tabIndex={isMobileMenuOpen ? -1 : undefined}
            >
                <span className="whitespace-nowrap">Donate</span>
            </Link>


            <div className={`${styles.navbar} mt-[16px] max-[800px]:mt-[12px]`}>
                <div className={styles.navContent}>

                    <div className={styles.logo}>
                        <Link href="/">

                            {headerLogo && <Image src={headerLogo} alt={headerData?.media?.alt || 'Fatimiyah Hospital'} className={styles.image} width={headerData.media.width || 203} height={headerData.media.height || 107} unoptimized />}

                        </Link>
                    </div>


                    <button
                        type="button"
                        className={`${styles.mobileToggle} ${isMobileMenuOpen ? 'max-[800px]:hidden' : ''}`}
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={28} color="#000" /> : <Menu size={28} color="#000" />}
                    </button>


                    {isMobileMenuOpen && (
                        <button
                            type="button"
                            aria-label="Close navigation menu"
                            className="fixed inset-0 z-[950] cursor-default border-0 bg-[#101820]/20 p-0 backdrop-blur-[3px] min-[801px]:hidden"
                            onClick={closeNavigation}
                        />
                    )}

                    <nav aria-label="Main navigation" className={`${styles.nav} ${isMobileMenuOpen ? styles.mobileNavOpen : 'max-[800px]:-right-full'}`}>
                        <div className={styles.mobileNavBrand}>
                            <Link href="/" onClick={closeNavigation} aria-label="Fatimiyah Hospital home">
                                {headerLogo && <Image src={headerLogo} alt={headerData?.media?.alt || 'Fatimiyah Hospital'} className={styles.mobileNavLogo} width={headerData.media.width || 203} height={headerData.media.height || 107} unoptimized />}
                            </Link>
                            <button
                                type="button"
                                aria-label="Close navigation menu"
                                className="flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[#222]"
                                onClick={closeNavigation}
                            >
                                <X size={28} aria-hidden="true" />
                            </button>
                        </div>
                        <ul className={`${styles.navLinks} ${isMobileMenuOpen ? 'max-[800px]:flex max-[800px]:w-full max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-6 max-[426px]:gap-5 max-[320px]:gap-4 max-[800px]:[&>li]:w-full max-[800px]:[&>li>a]:min-h-7' : 'max-[800px]:hidden'}`}>
                            <li>
                                <Link
                                    href={getNavHref(homeItem, '/')}
                                    className={`${styles.navUnderline} ${homeIsActive ? styles.active : ''}`}
                                    aria-current={homeIsActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label={homeItem?.link?.label || 'Home'}><span>{homeItem?.link?.label || 'Home'}</span></span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={getNavHref(aboutItem, '/about')}
                                    className={`${styles.navUnderline} ${aboutIsActive ? styles.active : ''}`}
                                    aria-current={aboutIsActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label={aboutItem?.link?.label || 'About Us'}><span>{aboutItem?.link?.label || 'About Us'}</span></span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={getNavHref(departmentsItem, '/departments')}
                                    className={`${styles.navUnderline} ${departmentsAreActive ? styles.active : ''}`}
                                    aria-current={departmentsAreActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label={departmentsItem?.link?.label || 'Departments'}><span>{departmentsItem?.link?.label || 'Departments'}</span></span>
                                </Link>
                            </li>
                            <li
                                className={`${styles.dropdownContainer} ${isServicesOpen ? styles.dropdownOpen : ''}`}
                                onMouseLeave={() => {
                                    if (window.innerWidth > 800) setIsServicesOpen(false);
                                }}
                            >
                                <button
                                    type="button"
                                    className={`${styles.dropdownTrigger} ${styles.navUnderline} ${servicesAreActive ? styles.active : ''}`}
                                    aria-expanded={isServicesOpen}
                                    aria-haspopup="true"
                                    aria-controls="services-menu"
                                    onClick={() => setIsServicesOpen((open) => !open)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Escape') setIsServicesOpen(false);
                                    }}
                                >
                                    <span className={styles.navLabel} data-label="Services"><span>Services</span></span>
                                    <ChevronDown size={16} strokeWidth={2} aria-hidden="true" className={`transition-transform duration-300 ease-in-out motion-reduce:transition-none ${isServicesOpen ? 'rotate-180' : 'rotate-0'}`} />
                                </button>
                                <ul id="services-menu" aria-hidden={isMobileMenuOpen && !isServicesOpen} inert={isMobileMenuOpen && !isServicesOpen} className={`${styles.dropdownMenu} ${isServicesOpen ? 'visible pointer-events-auto translate-y-0 opacity-100 max-[800px]:mt-2 max-[800px]:!max-h-[240px] max-[800px]:opacity-100 max-[800px]:pointer-events-auto' : ''}`}>
                                    <li><Link href="/diagnostic-services" onClick={closeNavigation}>Diagnostic Services</Link></li>
                                    <li><Link href="/#services" onClick={closeNavigation}>Option 1</Link></li>
                                    <li><Link href="/laboratory-services" onClick={closeNavigation}>Laboratory Services</Link></li>
                                    <li><Link href="/#services" onClick={closeNavigation}>Option 3</Link></li>
                                </ul>
                            </li>
                            <li className={styles.mobileActions}>
                                <Link href="/schedule" className={styles.findDoctorBtn} onClick={closeNavigation}>Find A Doctor</Link>
                                <Link href="/contact" className={styles.contactBtnNav} onClick={closeNavigation}>Contact Us</Link>
                            </li>
                        </ul>
                    </nav>
                    <div className={styles.desktopOnlyContact}>
                        <Link href={getNavHref(scheduleItem, '/schedule')} className={styles.findDoctorBtn}>Find A Doctor</Link>
                        <Link href="/contact" className={styles.contactBtnNav}>Contact Us</Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;






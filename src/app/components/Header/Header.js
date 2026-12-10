'use client';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import styles from './Header.module.css';
import Image from "next/image";
import Letter from "../../assets/Letter.png";
import phone from "../../assets/phone.png";
import { useState } from 'react';
import { usePathname } from 'next/navigation';





const Header = ({ headerData }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const pathname = usePathname();

    // const { user, logout } = useAuth(); // Commented out to resolve build error (missing provider)
    const user = null; // Stubbed for build


    const closeNavigation = () => {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
    };

    const homeIsActive = pathname === '/';
    const aboutIsActive = pathname === '/about';
    const departmentsAreActive = pathname.startsWith('/departments');

    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const logo = headerData?.media?.url ? `${PAYLOAD_URL}${headerData?.media?.url}` : null;
    console.log(logo, "logo");

    return (
        <header className={styles.header}>
            {/* Top Bar */}
            <div className={`${styles.topBar} border-b border-[#e5e5e5]`}>
                <div className={styles.topBarContent}>
                    <div className={styles.topLinks}>

                        <div className={styles.linkItem}>
                            <Image src={Letter} alt='' className={styles.letterImage} />
                            <Link className={styles.letter} href="/"><span className={styles.navText}>contact@fh.org.pk</span></Link>
                        </div>

                        <div className={styles.linkItem}>
                            <Image src={phone} alt='' className={styles.phoneImage} />
                            <Link className={styles.phone} href="/"><span className={styles.navText}>021 111 012 014</span></Link>
                        </div>

                        <Link href="/" className={styles.donateBtn}>Donate</Link>
                    </div>
                </div>
            </div>


            <div className={`${styles.navbar} mt-[16px] max-[768px]:mt-[12px]`}>
                <div className={styles.navContent}>

                    <div className={styles.logo}>
                        <Link href="/">
                            {headerData?.media?.url && (
                                <Image
                                    src={headerData?.media?.url ? `${PAYLOAD_URL}${headerData?.media?.url}` : 'no image'}
                                    alt={headerData?.media.alt}
                                    className={styles.image}
                                    width={headerData?.media.width || 203}
                                    height={headerData?.media.height || 107}
                                    unoptimized
                                />
                            )}
                        </Link>
                    </div>


                    <button
                        type="button"
                        className={styles.mobileToggle}
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={28} color="#000" /> : <Menu size={28} color="#000" />}
                    </button>


                    <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.mobileNavOpen : ''}`}>
                        <ul className={styles.navLinks}>
                            <li>
                                <Link
                                    href="/"
                                    className={homeIsActive ? styles.active : ''}
                                    aria-current={homeIsActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label="Home"><span>Home</span></span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className={aboutIsActive ? styles.active : ''}
                                    aria-current={aboutIsActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label="About Us"><span>About Us</span></span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#departments"
                                    className={departmentsAreActive ? styles.active : ''}
                                    aria-current={departmentsAreActive ? 'page' : undefined}
                                    onClick={closeNavigation}
                                >
                                    <span className={styles.navLabel} data-label="Departments"><span>Departments</span></span>
                                </Link>
                            </li>
                            <li
                                className={`${styles.dropdownContainer} ${isServicesOpen ? styles.dropdownOpen : ''}`}
                                onMouseLeave={() => setIsServicesOpen(false)}
                            >
                                <button
                                    type="button"
                                    className={styles.dropdownTrigger}
                                    aria-expanded={isServicesOpen}
                                    aria-haspopup="true"
                                    aria-controls="services-menu"
                                    onClick={() => setIsServicesOpen((open) => !open)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Escape') setIsServicesOpen(false);
                                    }}
                                >
                                    <span className={styles.navLabel} data-label="Services"><span>Services</span></span>
                                    <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                                </button>
                                <ul id="services-menu" className={styles.dropdownMenu}>
                                    {[1, 2, 3].map((option) => (
                                        <li key={option}>
                                            <Link href="/#services" onClick={closeNavigation}>Option {option}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                            <li className={styles.mobileActions}>
                                <Link href="/schedule" className={styles.findDoctorBtn} onClick={closeNavigation}>Find A Doctor</Link>
                                <Link href="/contact" className={styles.contactBtnNav} onClick={closeNavigation}>Contact Us</Link>
                            </li>
                        </ul>
                    </nav>
                    <div className={styles.desktopOnlyContact}>
                        <Link href="/schedule" className={styles.findDoctorBtn}>Find A Doctor</Link>
                        <Link href="/contact" className={styles.contactBtnNav}>Contact Us</Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

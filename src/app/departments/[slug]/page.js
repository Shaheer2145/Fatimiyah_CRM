'use client';

import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
const styles = {
    dermatologyPage: 'min-h-screen bg-[#f9f9f9]',
    heroSection: 'relative flex h-[80vh] w-full items-center overflow-hidden max-[768px]:h-auto max-[768px]:py-24',
    heroBackground: 'absolute top-0 left-0 z-[1] h-full w-full',
    heroOverlay: 'absolute top-0 left-0 z-[2] h-full w-full bg-[linear-gradient(90deg,rgba(255,255,255,.9)_0%,rgba(255,255,255,.6)_50%,rgba(255,255,255,.2)_100%)]',
    heroContent: 'relative z-[3] mx-auto w-full max-w-[1400px] px-6',
    headline: 'mb-4 text-[3.5rem] font-bold leading-[1.2] text-[#2c3e50] max-[768px]:text-[2.5rem]',
    subHeadline: 'mb-8 max-w-[600px] text-[1.5rem] leading-[1.5] text-[#6d767e]',
    ctaButton: 'inline-block rounded-[50px] bg-[#d0474f] px-8 py-4 font-semibold text-white no-underline shadow-[0_4px_15px_rgba(208,71,79,.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b03a42] hover:shadow-[0_6px_20px_rgba(208,71,79,.4)]',
    section: 'mx-auto max-w-[1400px] px-6 py-20',
    sectionTitle: 'relative mb-12 text-center text-[2.5rem] text-[#2c3e50] after:mx-auto after:mt-4 after:block after:h-1 after:w-[60px] after:rounded-sm after:bg-[#d0474f] after:content-[\'\']',
    conditionsGrid: 'grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8',
    conditionCard: 'rounded-[16px] border border-[#eee] bg-white p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,.05)] transition-all duration-300',
    conditionIcon: 'mb-6 text-[#d0474f]',
    conditionTitle: 'mb-4 text-[1.25rem] font-semibold text-[#333]',
    conditionList: 'list-none p-0 text-[.95rem] text-[#666] [&_li]:mb-2',
    servicesGrid: 'grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8',
    serviceCard: 'relative overflow-hidden rounded-[20px] bg-white p-10 shadow-[0_10px_30px_rgba(0,0,0,.05)] before:absolute before:top-0 before:left-0 before:h-full before:w-1 before:bg-[#d0474f] before:transition-[height] before:duration-300 before:content-[\'\']',
    serviceTitle: 'mb-4 text-[1.5rem] text-[#2c3e50]',
    serviceDescription: 'leading-[1.6] text-[#666]',
    infoSection: 'flex flex-col items-center gap-8 rounded-[24px] bg-[linear-gradient(135deg,#fff_0%,#fefefe_100%)] p-16 text-center shadow-[0_10px_40px_rgba(0,0,0,.05)] max-[768px]:p-8',
    infoBlock: '[&_h3]:mb-4 [&_h3]:text-[1.8rem] [&_h3]:text-[#2c3e50] [&_p]:mx-auto [&_p]:mb-8 [&_p]:max-w-[600px] [&_p]:text-[#666]',
    outlineButton: 'inline-block rounded-[50px] border-2 border-[#d0474f] px-8 py-4 font-semibold text-[#d0474f] no-underline transition-all duration-300 hover:bg-[#d0474f] hover:text-white',
    testimonialsGrid: 'grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8',
    testimonialCard: 'rounded-[16px] border-l-4 border-[#d0474f] bg-white p-8 shadow-[0_4px_15px_rgba(0,0,0,.05)]',
    testimonialContent: 'mb-6 leading-[1.6] text-[#555] italic',
    marketName: 'font-bold text-[#2c3e50]',
    marketRole: 'text-[.9rem] text-[#888]',
};
import Image from '../../components/SiteImage';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Reveal from '../../components/Reveal';

import { FileText } from 'lucide-react';

// import { ScheduleModal } from '../../app/components/DoctorList/DoctorModals';
const DepartmentPage = () => {
    const params = useParams();
    const { slug } = params;

    // const department = departments[slug];

    if (!department) {
        return (
            <main className={styles.dermatologyPage}>
                <Header />
                <div className="p-[100px] text-center">
                    <h2>Department Not Found</h2>
                    <p>The requested department could not be found.</p>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className={styles.dermatologyPage}>
            <Header />

            {/* 1. Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroBackground}>
                    {/* Using department specific hero image if available, otherwise fallback could be added */}
                    {department.herobgImage && (
                        <Image src={department.herobgImage} alt={department.title} fill className="object-cover" priority />
                    )}
                </div>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <Reveal>
                        <h1 className={styles.headline}>
                            {department.title}
                        </h1>
                        <p className={styles.subHeadline}>
                            {department.subtitle}
                        </p>
                        <div>
                            <Link href="/openSchedule(doc)" className={styles.ctaButton} onClick={() => openSchedule(doc)}>
                                Book Consultation
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 2. Conditions We Treat */}
            {department.conditions && (
                <section className={styles.section}>
                    <Reveal as="h2" className={styles.sectionTitle} onView>
                        Conditions We Treat
                    </Reveal>
                    <Reveal className={styles.conditionsGrid} onView>
                        {department.conditions.map((cond, index) => (
                            <div key={index} className={`${styles.conditionCard} hover:-translate-y-[5px]`}>
                                <div className={styles.conditionIcon}>
                                    {cond.icon && (typeof cond.icon === 'string' ? <Image src={cond.icon} width={40} height={40} alt="" /> : <cond.icon size={40} />)}
                                </div>
                                <h3 className={styles.conditionTitle}>{cond.title}</h3>
                                {cond.items && (
                                    <ul className={styles.conditionList}>
                                        {cond.items.map((subItem, i) => (
                                            <li key={i}>{subItem}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </Reveal>
                </section>
            )}

            {/* 3. Services & Technology */}
            {department.services && (
                <section className={`${styles.section} bg-white`}>
                    <Reveal as="h2" className={styles.sectionTitle} onView>
                        Services & Technology
                    </Reveal>
                    <Reveal className={styles.servicesGrid} onView>
                        {department.services.map((service, index) => (
                            <div key={index} className={`${styles.serviceCard} transition-transform duration-300 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none`}>
                                <div className="mb-4 text-[#D0474F]">
                                    {service.icon && <service.icon size={32} />}
                                </div>
                                <h3 className={styles.serviceTitle}>{service.title}</h3>
                                <p className={styles.serviceDescription}>{service.desc}</p>
                            </div>
                        ))}
                    </Reveal>
                </section>
            )}

            {/* 4. Patient Information & Online Reports */}
            {department.info && (
                <section className={styles.section}>
                    <Reveal className={styles.infoSection} onView>
                        {department.info.map((infoBlock, index) => (
                            <div key={index} className={styles.infoBlock}>
                                <h3>{infoBlock.title}</h3>
                                <p>{infoBlock.text}</p>
                                {/* Specific logic for Online Reports button if title matches */}
                                {infoBlock.title === "Online Reports" && (
                                    <Link href="/reports" className={styles.outlineButton}>
                                        <FileText size={18} className="mr-2 inline align-middle" />
                                        View My Reports
                                    </Link>
                                )}
                            </div>
                        ))}
                    </Reveal>
                </section>
            )}

            {/* 5. Testimonials */}
            {department.testimonials && (
                <section className={styles.section}>
                    <Reveal as="h2" className={styles.sectionTitle} onView>
                        Testimonials
                    </Reveal>
                    <Reveal className={styles.testimonialsGrid} onView>
                        {department.testimonials.map((testi, index) => (
                            <div key={index} className={styles.testimonialCard}>
                                        <p className={styles.testimonialContent}>&ldquo;{testi.text}&rdquo;</p>
                                <div>
                                    <div className={styles.marketName}>{testi.name}</div>
                                    <div className={styles.marketRole}>{testi.role}</div>
                                </div>
                            </div>
                        ))}
                    </Reveal>
                </section>
            )}

            <Footer />
        </main>
    );
};

export default DepartmentPage;

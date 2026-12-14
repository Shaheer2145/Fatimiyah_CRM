'use client';

import React, { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Image from '../SiteImage';
const styles = {
    schedulePage: 'min-h-screen bg-[#f8fafc]',
    container: 'mx-auto w-full max-w-[1440px] px-12 max-[1024px]:px-8',
    heroSection: 'relative overflow-hidden bg-[#002147] pt-[120px] pb-[100px] text-white',
    heroBg: 'absolute top-0 left-0 z-[1] h-full w-full opacity-40',
    heroContent: 'relative z-[5] flex items-center justify-between gap-[60px] max-[1024px]:flex-col max-[1024px]:gap-10 max-[1024px]:text-center',
    heroLeft: 'flex-[1.2] [&_h1]:mb-6 [&_h1]:font-[family-name:var(--font-inter)] [&_h1]:text-[64px] [&_h1]:font-extrabold [&_h1]:leading-[1.1] [&_h1]:tracking-[-2px] [&_p]:max-w-[600px] [&_p]:text-[18px] [&_p]:leading-[1.6] [&_p]:text-white/80 max-[1200px]:[&_h1]:text-[52px] max-[1024px]:[&_p]:mx-auto max-[768px]:[&_h1]:text-[36px]',
    heroBadge: 'mb-6 inline-flex items-center rounded-full border border-[#d0474f33] bg-[#d0474f1a] px-4 py-2 text-[14px] font-semibold text-[#d0474f]',
    heroRight: 'flex-[.8]',
    appointmentCard: 'rounded-[24px] bg-white p-10 text-[#333] shadow-[0_25px_50px_-12px_rgba(0,0,0,.25)] max-[1024px]:mx-auto max-[1024px]:max-w-[500px]',
    cardTitle: 'mb-2 text-[24px] font-bold text-[#002147]',
    cardSubtitle: 'mb-6 text-[14px] text-[#666]',
    formGrid: 'flex flex-col gap-4',
    inputGroup: 'flex flex-col gap-2 [&_label]:text-[14px] [&_label]:font-semibold [&_label]:text-[#444]',
    inputField: 'rounded-lg border border-[#e2e8f0] px-4 py-3 text-[15px] outline-none transition-all duration-200 focus:border-[#d0474f] focus:shadow-[0_0_0_3px_rgba(208,71,79,.1)]',
    selectField: 'rounded-lg border border-[#e2e8f0] px-4 py-3 text-[15px] outline-none transition-all duration-200 focus:border-[#d0474f] focus:shadow-[0_0_0_3px_rgba(208,71,79,.1)]',
    submitBtn: 'mt-[10px] cursor-pointer rounded-lg border-0 bg-[#d0474f] p-4 text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b23a41] hover:shadow-[0_10px_15px_-3px_rgba(208,71,79,.3)]',
    searchBarSection: 'relative z-10 -mt-[50px]',
    searchBarWrapper: 'flex items-center gap-6 rounded-[16px] bg-white px-8 py-6 shadow-[0_10px_40px_rgba(0,0,0,.08)] max-[768px]:flex-col',
    searchGroup: 'flex flex-1 items-center gap-3 rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] px-4 py-1',
    searchIcon: 'text-[#94a3b8]',
    searchInput: 'w-full border-0 bg-transparent py-3 text-[16px] outline-none',
    filterSelect: 'min-w-[250px] rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] p-4 text-[16px] max-[768px]:w-full',
    scheduleGridSection: 'py-20',
    gridHeader: 'mb-[60px] text-center [&_h2]:mb-4 [&_h2]:text-[40px] [&_h2]:font-bold [&_h2]:text-[#002147] [&_p]:mx-auto [&_p]:max-w-[700px] [&_p]:text-[#666]',
    doctorGrid: 'grid grid-cols-3 gap-8 max-[1200px]:grid-cols-2 max-[768px]:grid-cols-1',
    doctorCard: 'flex flex-col rounded-[16px] border border-[#f1f5f9] bg-white p-8 transition-all duration-[400ms] hover:-translate-y-[10px] hover:shadow-[0_20px_40px_rgba(0,0,0,.05)]',
    cardHeader: 'mb-5',
    drName: 'mb-1 text-[20px] font-bold text-[#002147]',
    drTitle: 'text-[14px] font-medium text-[#666]',
    specialtyBadge: 'my-3 inline-block rounded border-l-[3px] border-[#d0474f] bg-[#0021470d] px-3 py-1 text-[12px] font-semibold text-[#002147]',
    scheduleTable: 'my-5 w-full border-collapse [&_td]:py-2 [&_td]:text-[14px] [&_td]:text-[#444]',
    dayCell: 'w-[40%] font-semibold text-[#666]',
    timeCell: 'text-right font-medium text-[#002147]',
    bookNowBtn: 'mt-auto rounded-lg bg-[#d0474f] p-3 text-center text-[15px] font-bold text-white no-underline transition-all duration-200 hover:scale-[1.02] hover:bg-[#b23a41]',
};

// Existing assets
import herobgImage from "../../assets/HeroImageORg.png";

const Schedule = ({ scheduleData, appointmentData, heroData }) => {
    const gridRef = useRef(null);
    const gridVisible = useInView(gridRef, { once: true, margin: '-100px' });
    if (scheduleData) {
        console.log("schedule data has been connected", scheduleData);
    }
    else {
        console.log("No connection", null);

    }
    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const heroNodes = heroData?.richText?.root?.children;
    console.log("heroNodes", heroNodes);



    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');



    const introContent = scheduleData?.introContent?.root?.children?.[0]?.children?.[0]?.text;
    const subHead = scheduleData?.introContent?.root?.children?.[1]?.children?.[0]?.text;



    const scheduleCards = scheduleData?.selectedDocs?.map((item) => {
        const card = item.value ? item?.value : item;
        return {
            name: card.name,
            title: card.title,
            department: card.department,
            specialty: card.specialty,
            schedule: card.schedule,
            id: card.id
        };
    });



    const departments = ['All', 'Cardiology', 'Gynecology', 'Pediatrics', 'Dermatology', 'Urology', 'ENT', 'Neurology'];

    const filteredDoctors = scheduleCards.filter(dr => {
        const matchesSearch = dr.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDept = selectedDept === 'All' || dr.department === selectedDept;
        return matchesSearch && matchesDept;
    });

    if (appointmentData) {
        console.log("appointment data has been connected", appointmentData);
    }
    else {
        console.log("No connection", null);
    }
    const appointmentTitle = appointmentData?.form?.title;
    const appointmentSubtitle = appointmentData?.introContent?.root?.children?.[0]?.children?.[0]?.text;
    const submitLabel = appointmentData?.form?.submitButtonLabel;




    return (
        <div className={styles.schedulePage}>
            {/* --- Hero Section --- */}
            <section className={styles.heroSection}>
                <div className={styles.heroBg}>
                    <Image
                        src={herobgImage}
                        alt="Fatimiyah Hospital"
                        fill
                        className={styles.bgImg}
                        unoptimized
                    />
                </div>
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <div className={styles.heroLeft}>
                            <span className={`${styles.heroBadge} motion-safe:animate-[scheduleBadgeIn_.5s_ease_both]`}>
                                {heroNodes[0]?.children[0]?.text}
                            </span>
                            <h1 className="motion-safe:animate-[heroTextIn_.6s_ease_.2s_both]">
                                {heroNodes[1]?.children[0]?.text}
                            </h1>
                            <p className="motion-safe:animate-[heroTextIn_.6s_ease_.4s_both]">
                                {heroNodes[2]?.children[0]?.text}
                            </p>
                        </div>

                        <div className={`${styles.heroRight} motion-safe:animate-[heroImageIn_.6s_ease_.5s_both]`}>

                            <div className={styles.appointmentCard}>
                                <h2 className={styles.cardTitle}>{appointmentTitle}</h2>
                                <p className={styles.cardSubtitle}>{appointmentSubtitle}</p>
                                {appointmentData?.form?.fields ? (
                                    <form className={styles.formGrid} onSubmit={(e) => e.preventDefault()}>
                                        {appointmentData?.form?.fields?.map((field, index) => {
                                            // return (
                                            //     <>
                                            //         <div className={styles.inputGroup} key={index}>
                                            //             <label>{field.label}</label>
                                            //             <input type="text" placeholder="Enter your name" className={styles.inputField} />
                                            //         </div>
                                            //         <div className={styles.inputGroup} key={index}>
                                            //             <label>{field.label}</label>
                                            //             <input type="tel" placeholder="+92 XXX XXXXXXX" className={styles.inputField} />
                                            //         </div>
                                            //         <div className={styles.inputGroup} key={index}>
                                            //             <label>{field.label}</label>
                                            //             <select className={styles.selectField}>
                                            //                 {field?.options?.map(dept => (
                                            //                     <option key={dept} value={dept}>{dept}</option>
                                            //                 ))}
                                            //             </select>
                                            //         </div>
                                            //         <div className={styles.inputGroup} key={index}>
                                            //             <label>{field.label}</label>
                                            //             <input type="date" className={styles.inputField} />
                                            //         </div>

                                            //     </>
                                            // )
                                            switch (field.blockType) {
                                                case 'text':
                                                    return (
                                                        <div key={field.id} className={styles.inputGroup}>
                                                            <label>{field.label}</label>
                                                            <input type="text" placeholder={field.label} className={styles.inputField} required={field.required} />
                                                        </div>
                                                    );
                                                case 'number':
                                                    return (
                                                        <div key={field.id} className={styles.inputGroup}>
                                                            <label>{field.label}</label>
                                                            <input type="tel" placeholder={field.label} className={styles.inputField} required={field.required} />
                                                        </div>
                                                    );
                                                case 'select':
                                                    return (
                                                        <div key={field.id} className={styles.inputGroup}>
                                                            <label>{field.label}</label>
                                                            <select className={styles.selectField} required={field.required}>
                                                                <option value="">Select...</option>
                                                                {field.options?.map((opt) => (
                                                                    <option key={opt.id} value={opt.value}>{opt.label}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    );
                                                default:
                                                    return null;
                                            }
                                        })}
                                        <button type="submit" className={styles.submitBtn} >{submitLabel}</button>
                                    </form>
                                ) : (
                                    <p>Loading form.............</p>
                                )}

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* --- Search & Filter Bar --- */}
            <section className={styles.searchBarSection}>
                <div className={styles.container}>
                    <div className={styles.searchBarWrapper}>
                        <div className={styles.searchGroup}>
                            <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <input
                                type="text"
                                placeholder="Search by Doctor's Name..."
                                className={styles.searchInput}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <select
                            className={styles.filterSelect}
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                        >
                            {departments.map(dept => (
                                <option key={dept} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </section>

            {/* --- Schedule Grid --- */}
            <section className={styles.scheduleGridSection}>
                <div className={styles.container}>
                    <div className={styles.gridHeader}>
                        <h2>{introContent}</h2>
                        <p>{subHead}</p>
                    </div>

                    <div ref={gridRef} className={styles.doctorGrid}>
                        {scheduleCards.map((card) => (
                            <div key={card.id} className={`${styles.doctorCard} ${gridVisible ? 'opacity-100' : 'opacity-0'} motion-reduce:opacity-100`}>
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.drName}>{card.name}</h3>
                                    <span className={styles.drTitle}>{card.title}</span>
                                </div>
                                <div className={styles.specialtyBadge}>{card.specialty}</div>

                                <table className={styles.scheduleTable}>
                                    <tbody>
                                        {card.schedule.map((slot, idx) => (
                                            <tr key={idx}>
                                                <td className={styles.dayCell}>{slot.days}</td>
                                                <td className={styles.timeCell}>{slot.time}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <a href="#" className={styles.bookNowBtn} onClick={(e) => {
                                    e.preventDefault();
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}>
                                    Book Consultation
                                </a>
                            </div>
                        ))}

                        {filteredDoctors.length === 0 && (
                            <div className={styles.noResults}>
                                <p>No doctors found matching your search criteria.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Schedule;

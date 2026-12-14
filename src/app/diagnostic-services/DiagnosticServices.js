'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import HeartbeatIcon from '../components/HeartbeatIcon';
import InfoCard from '../components/InfoCard/InfoCard';
import ServicePopup from '../components/ServicePopup/ServicePopup';
import VisitCTA from '../components/VisitCTA/VisitCTA';

const asset = '/diagnostic-assets/';
const services = [
    { title: 'Fatimiyah Labs', icon: 'e4dcb319adc9398c.svg', description: 'Fatimiyah Labs provides reliable laboratory testing, with Home Sample Collection available for added convenience.', eyebrow: 'Heart Health', popupTitle: 'Listen to What Your Heart is Telling You', popupDescription: 'An ECG (Electrocardiogram) records the electrical signals of your heart to check how well it is beating. Small sticky pads are placed on your chest, arms, and legs for just a few minutes. There is no electricity going into your body — only readings being taken. It detects irregular heartbeats, early signs of a heart attack, and other heart conditions simply and painlessly.', image: `${asset}758cdaff0edb45ef.png`, stats: [['10 min', 'Full Procedure'], ['Pain-Free', 'No Injections']] },
    { title: 'Home Sample Collection', icon: '3f4f6fcaa97d8791.svg', description: 'Lab testing is now hassle-free; our trained phlebotomist collects your sample at your doorstep.', eyebrow: "Children's Heart Care", popupTitle: 'Gentle Heart Scans Designed for Children', popupDescription: "Children's hearts require specialised care. Our pediatric echocardiography uses safe ultrasound technology to examine your child's heart — looking for abnormalities present from birth or conditions that develop over time. The procedure is gentle, painless, and designed to keep children calm and comfortable throughout. Our specialist team has years of experience caring for young patients.", image: `${asset}edac7a60e29044fd.png`, stats: [['From Birth', 'Suitable for'], ['Pain-Free', 'Procedure']] },
    { title: 'Radiology & Imaging', icon: '49665e5bd94d05d4.svg', description: 'Fatimiyah Hospital provides 24/7 Radiology and Imaging Services, including X-ray, Ultrasound, CT Scan, OPG, and Interventional Radiology. MRI services are coming soon.', eyebrow: 'Advanced Cardiac Test', popupTitle: 'Finding Heart Problems That Hide at Rest', popupDescription: 'Some heart conditions only show themselves when the heart is under stress. A Stress Echocardiogram captures ultrasound images of your heart before and after exercise — or after a medication that safely mimics exercise. By comparing the two, your doctor can identify areas of your heart not receiving enough blood, catching serious problems before they become emergencies.', image: `${asset}680cb8416cffafdf.png`, stats: [['Detects', 'Hidden Disease'], ['Specialist', 'Supervised']] },
    { title: 'CT Scan Imaging', icon: 'df0a3fd15124864b.svg', description: 'We offer advanced cross-sectional imaging to evaluate organs, bones, blood vessels, and soft tissues.', eyebrow: 'Advanced Imaging', popupTitle: 'Detailed Images From Every Angle', popupDescription: 'A CT scan takes multiple X-ray images from different angles and combines them into detailed cross-sectional pictures of your body. Your doctor can see inside your organs, bones, and blood vessels.', image: `${asset}2a53091fc5ffc7a3.png`, stats: [['360°', 'Body Imaging'], ['30 min', 'Full Scan']] },
    { title: 'Ultrasound Imaging', icon: '4bf06cd0aaa3cd33.svg', description: 'Our Ultrasound and Doppler Imaging Services use sound waves to produce clear, real-time images for a wide range of diagnostic needs. These non-invasive examinations support the assessment of internal organs, soft tissues, blood flow, pregnancy, fetal development, and other clinical conditions.', eyebrow: 'Safe Imaging', popupTitle: 'A Painless Window Into Your Body', popupDescription: 'An ultrasound uses sound waves to create live images of your organs, muscles, and blood vessels. A small handheld probe is gently pressed on your skin and images appear on a screen.', image: `${asset}baf070302905b5fc.png`, stats: [['Zero', 'Radiation Used'], ['All Ages', 'Including Newborns']] },
    { title: 'Digital X-Ray', icon: 'f054b615e5f527a1.svg', description: 'We offer prompt digital imaging for bones, joints, and chest conditions, with clear results.', eyebrow: 'How It Works', popupTitle: 'See Inside Your Body — Safely and Instantly', popupDescription: 'A digital X-ray produces images of the inside of your body. It helps your doctor assess broken bones, lung conditions, and other concerns.', image: `${asset}d2a76f61299b6f1e.png` },
    { title: 'Echocardiography', icon: '18597e08e965185b.svg', description: 'Echocardiography uses ultrasound imaging to examine the heart.', eyebrow: 'Cardiac Care', popupTitle: "A Complete Picture of Your Heart's Health", popupDescription: 'An echocardiogram uses ultrasound to create moving images of your heart as it beats. Your doctor can assess its size, shape, pumping function, and heart valves.', image: `${asset}fdb3ac37dc60ff47.png`, stats: [['No Radiation', 'Used'], ['Real-Time', 'Heart Imaging']] },
    { title: 'Fatimiyah Meds', icon: 'c920ee30be9a30ff.svg', description: 'We are delivering medicines at your doorstep on time, without any delay or hassle.', eyebrow: 'Cardiac Stress Test', popupTitle: 'How Well Does Your Heart Perform Under Pressure?', popupDescription: 'An Exercise Tolerance Test monitors your heart while you walk on a treadmill at gradually increasing speeds. Sensors on your chest track your heart rate, blood pressure, and ECG in real time. This shows your doctor how your heart responds to physical effort — helping detect blocked arteries or dangerous irregular rhythms that may only appear during exercise.', image: `${asset}08be0544c90fef0b.png`, stats: [['~30 min', 'Test Duration'], ['Cardiologist', 'Supervised']] },
];

export default function DiagnosticServices() {
    const [selected, setSelected] = useState(null);
    const dialogRef = useRef(null);
    return <>
        <section className="bg-[#fbfcfd] px-16 py-20 max-[768px]:px-6 max-[768px]:py-12 max-[580px]:px-4 max-[580px]:py-10" aria-labelledby="specialties-title">
            <div className="mx-auto max-w-[1792px]">
                <div className="mb-12 flex flex-col items-center gap-3 text-center max-[768px]:mb-8">
                    <p className="flex items-center gap-1 text-[20px] font-semibold uppercase leading-[1.5] text-[#d0474f] max-[768px]:text-[16px]">Our Departments <HeartbeatIcon /></p>
                    <h2 id="specialties-title" className="text-[clamp(30px,2.5vw,48px)] font-semibold leading-[1.25] text-[#2b2b2b]">Our Specialties &amp; Services</h2>
                    <p className="max-w-[800px] text-[16px] leading-[1.5] text-[#555]">From routine blood work to advanced imaging, our diagnostic services deliver timely and accurate results you can trust.</p>
                </div>
                <div className="grid grid-cols-3 gap-8 max-[1100px]:grid-cols-2 max-[1100px]:gap-6 max-[580px]:grid-cols-1 max-[580px]:gap-4">{services.map((service) => <InfoCard key={service.title} title={service.title} description={service.description} icon={`${asset}${service.icon}`} variant="service" onAction={() => { setSelected(service); dialogRef.current?.showModal(); }} />)}</div>
            </div>
        </section>
        <VisitCTA />
        <ServicePopup dialogRef={dialogRef} service={selected} />
    </>;
}

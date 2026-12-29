import labImage from '../assets/LabPhoto.png';
import sampleImage from '../assets/serviceImageORg.png';
import radiologyImage from '../assets/radiologyandImaging.png';
import pharmacyImage from '../assets/aboutUsImages/pharmacy.png';

// Temporary popup details keyed by CMS service ID until the CMS supplies these fields.
export const servicePopupData = {
    '6b24d1729f903ff21a5eaaef': {
        eyebrow: 'Laboratory Services', popupTitle: 'Reliable Laboratory Testing',
        popupDescription: 'Fatimiyah Labs provides laboratory testing to support diagnosis and ongoing care. Home sample collection is also available for added convenience.',
        image: labImage, stats: [['Laboratory', 'Testing'], ['Home', 'Sample Collection']],
    },
    '6b24d1ca9f903ff21a5eab9f': {
        eyebrow: 'Home Sample Collection', popupTitle: 'Sample Collection at Your Doorstep',
        popupDescription: 'A trained phlebotomist collects your sample at home, making laboratory testing more convenient.',
        image: sampleImage, stats: [['At Home', 'Sample Collection'], ['Trained', 'Phlebotomist']],
    },
    '6b24d1f39f903ff21a5eac46': {
        eyebrow: 'Radiology & Imaging', popupTitle: 'Imaging Services for Your Care',
        popupDescription: 'Our radiology and imaging services include X-ray, ultrasound, CT scan, OPG and interventional radiology to support diagnosis and care.',
        image: radiologyImage, stats: [['24/7', 'Imaging Services'], ['Multiple', 'Imaging Options']],
    },
    '6b24d21c9f903ff21a5eaced': {
        eyebrow: 'Advanced Imaging', popupTitle: 'Detailed Images From Every Angle',
        popupDescription: 'A CT scan takes multiple X-ray images from different angles and combines them into detailed cross-sectional pictures of your body. Your doctor can see inside your organs, bones, and blood vessels.',
        image: '/diagnostic-assets/2a53091fc5ffc7a3.png', stats: [['360°', 'Body Imaging'], ['30 min', 'Full Scan']],
    },
    '6b24d2a59f903ff21a5ead94': {
        eyebrow: 'Safe Imaging', popupTitle: 'A Painless Window Into Your Body',
        popupDescription: 'An ultrasound uses harmless sound waves — not radiation — to create live images of your organs, muscles, and blood vessels. A small handheld probe is gently pressed on your skin and images appear instantly on a screen. Completely safe for all ages, including pregnant women and newborns, it checks your heart, liver, kidneys, and baby’s development.',
        image: '/diagnostic-assets/baf070302905b5fc.png', stats: [['Zero', 'Radiation Used'], ['All Ages', 'Including Newborns']],
    },
    '6b24d30c9f903ff21a5eae3c': {
        eyebrow: 'How It Works', popupTitle: 'See Inside Your Body — Safely and Instantly',
        popupDescription: 'A digital X-ray produces images of the inside of your body. It helps your doctor assess broken bones, lung conditions, and other concerns.',
        image: '/diagnostic-assets/d2a76f61299b6f1e.png',
    },
    '6b24d3319f903ff21a5eaee3': {
        eyebrow: 'Cardiac Care', popupTitle: 'A Complete Picture of Your Heart’s Health',
        popupDescription: 'An echocardiogram uses ultrasound to create moving images of your heart as it beats. Your doctor can see the size and shape of your heart, how strongly it pumps blood, and whether your heart valves are opening and closing properly — all without needles or radiation. It is one of the most important tools for diagnosing and monitoring heart conditions.',
        image: '/diagnostic-assets/fdb3ac37dc60ff47.png', stats: [['No Radiation', 'Used'], ['Real-Time', 'Heart Imaging']],
    },
    '6b24d3b19f903ff21a5eaf8b': {
        eyebrow: 'Fatimiyah Meds', popupTitle: 'Medicines Delivered to Your Doorstep',
        popupDescription: 'Fatimiyah Meds provides medicine delivery for patients who need a convenient way to receive their medicines.',
        image: pharmacyImage, stats: [['Medicine', 'Delivery'], ['Convenient', 'Support']],
    },
};

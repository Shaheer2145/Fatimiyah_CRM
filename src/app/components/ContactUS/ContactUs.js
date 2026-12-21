// 'use client'
// import { useState } from 'react';
// import effects from './Contact.module.css';
// import contactCover from '../../assets/contactCover.png';
// import Image from 'next/image';

// const styles = {
//     // 1920px pe spacious, laptop pe comfortable, mobile pe tight
//     section:
//         'mx-auto w-full max-w-[1320px] px-8 py-12 max-[1440px]:max-w-[1140px] max-[1280px]:px-6 max-[1280px]:py-9 max-[576px]:px-4 max-[576px]:py-6 font-sans text-[#0f172a]',

//     grid:
//         'grid grid-cols-[1.15fr_1fr] items-stretch gap-7 max-[1280px]:gap-5 max-[900px]:grid-cols-1 max-[900px]:gap-6',

//     // Left Form Card
//     formCard:
//         'flex flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white p-9 max-[1440px]:p-7 max-[1280px]:p-6 max-[576px]:rounded-xl max-[576px]:p-4',

//     eyebrow:
//         'mb-2 flex items-center gap-2 text-[20px] font-bold tracking-[0.08em] text-[#e04f4e] uppercase max-[1280px]:text-[10.5px]',

//     heading:
//         'mb-2.5 text-[38px] leading-[1.15] font-bold tracking-[-0.025em] text-[#0f172a] max-[1440px]:text-[48px] max-[1280px]:text-[28px] max-[576px]:text-[23px]',

//     subtitle:
//         'mb-6 max-w-[540px] text-[14px] leading-[1.6] text-[#64748b] max-[1280px]:mb-5 max-[1280px]:text-[13px] max-[576px]:text-[12.5px]',

//     formGrid:
//         'grid grid-cols-2 gap-x-4 gap-y-4 max-[1280px]:gap-x-3.5 max-[1280px]:gap-y-3.5 max-[576px]:grid-cols-1',

//     fieldGroup: 'flex flex-col min-w-0',

//     fullWidth: 'col-span-2 max-[576px]:col-span-1',

//     label:
//         'mb-1.5 text-[12px] font-semibold text-[#1e293b] max-[1280px]:text-[11.5px]',

//     input:
//         'h-[42px] w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 text-[13px] text-[#0f172a] placeholder-[#9ca3af] outline-none transition-colors duration-150 focus:border-[#64748b] max-[1280px]:h-[38px] max-[1280px]:px-3 max-[1280px]:text-[12.5px]',

//     textarea:
//         'h-[116px] w-full resize-none rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#0f172a] placeholder-[#9ca3af] outline-none transition-colors duration-150 focus:border-[#64748b] max-[1280px]:h-[96px] max-[1280px]:px-3 max-[1280px]:py-2 max-[1280px]:text-[12.5px]',

//     submitBtn:
//         'mt-5 inline-flex w-fit cursor-pointer items-center justify-center rounded-lg border-0 bg-[#d94948] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#c23b3a] disabled:cursor-not-allowed disabled:opacity-60 max-[1280px]:mt-4 max-[1280px]:px-4 max-[1280px]:py-2 max-[1280px]:text-[12.5px] max-[576px]:w-full',

//     errorText:
//         'mb-4 rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-[12.5px] font-medium text-[#b91c1c]',

//     successText: `${effects.successAnimation} mt-4 rounded-lg border border-[#10b981] bg-[#d1fae5] px-4 py-3 text-[13px] font-medium text-[#065f46]`,

//     // Right Image Card
//     imageCard:
//         'overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f1f5f9] min-h-[480px] max-[1440px]:min-h-[430px] max-[1280px]:min-h-[380px] max-[900px]:min-h-[320px] max-[576px]:min-h-[240px] max-[576px]:rounded-xl',

//     doctorImage: 'block h-full w-full object-cover object-top',
// };
// const defaultFields = [
//     { id: 'fullName', blockName: 'fullName', label: 'Full Name', placeholder: 'e.g. Muhammad Ali', blockType: 'text', required: true, halfWidth: true },
//     { id: 'email', blockName: 'email', label: 'Email Address', placeholder: 'e.g. ali@example.com', blockType: 'email', required: true, halfWidth: true },
//     { id: 'phone', blockName: 'phone', label: 'Phone Number', placeholder: 'e.g. +92 300 XXXXXXX', blockType: 'text', required: false, halfWidth: true },
//     { id: 'subject', blockName: 'subject', label: 'Subject / Topic', placeholder: 'e.g. Outpatient Inquiry, Dental Clinic', blockType: 'text', required: false, halfWidth: true },
//     { id: 'message', blockName: 'message', label: 'Detailed Message', placeholder: 'Please type your health inquiry, feedback, or appointment requirement here...', blockType: 'textarea', required: true, halfWidth: false },
// ];

// function ContactUs({ contactData }) {
//     const formBlock = contactData?.layout?.find(b => b.blockType === 'formBlock');
//     const cmsFields = formBlock?.form?.fields;
//     const formFields = cmsFields && cmsFields.length > 0 ? cmsFields : defaultFields;

//     const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
//     const doctorImgSrc = contactData?.hero?.media?.url
//         ? `${PAYLOAD_URL}${contactData.hero.media.url}`
//         : null;

//     const initialState = {
//         fullName: '',
//         email: '',
//         phone: '',
//         subject: '',
//         message: '',
//     };

//     const [formData, setFormData] = useState(initialState);
//     const [successMsg, setSuccessMsg] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     const validateForm = () => {
//         if (!formData.fullName.trim()) {
//             return 'Please provide your full name.';
//         }
//         if (!formData.email.includes('@')) {
//             return 'Please enter a valid email address.';
//         }
//         return null;
//     };

//     const handleSubmitForm = async (e) => {
//         e.preventDefault();

//         const validationError = validateForm();
//         if (validationError) {
//             setError(validationError);
//             return;
//         }

//         setLoading(true);
//         setError('');
//         setSuccessMsg(false);

//         try {
//             const res = await fetch('/api/contact', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(formData),
//             });

//             if (!res.ok) {
//                 throw new Error('Your message could not be sent. Please call or email the hospital.');
//             }

//             setFormData(initialState);
//             setSuccessMsg(true);
//         } catch (err) {
//             setError(err.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <section class="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="inquiry-heading">
//             <div className={styles.grid}>
//                 {/* Left Column: Inquiry Form */}
//                 <div className={styles.formCard}>
//                     <p className={styles.eyebrow}>SEND US A MESSAGE
//                         <span>
//                             <svg width="46" height="14" viewBox="0 0 46 14" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                 <path d="M1 6.4804C3.46533 6.4804 7.91736 6.4804 10.2883 6.14559C14.0507 5.61428 14.0669 3.42314 14.3021 3.01875C14.5581 2.57864 14.9679 3.9971 15.26 4.57783C15.5937 5.24133 15.6319 5.86586 15.8665 6.38184C16.1034 6.90283 16.2959 7.57228 16.4337 8.10518C16.5638 8.60821 17.0772 9.05453 17.1968 9.49128C17.3817 10.1662 17.4314 7.77326 17.7036 7.11041C17.9483 6.51446 18.8369 6.06491 19.2093 5.50013C19.6231 4.87272 20.01 4.16523 20.2657 3.50334C20.3745 3.22172 20.559 2.97093 20.715 2.90522C21.6168 2.52546 21.223 4.544 21.5169 5.14164C21.8145 5.74697 22.0442 6.47654 22.182 7.23457C22.3033 7.90158 22.7856 8.31438 23.276 8.81345C23.4032 8.94291 23.452 9.11831 23.5306 9.0729C24.3745 8.58528 24.1159 7.22636 25.1113 6.08182C25.8581 5.22313 26.3848 4.48603 26.6593 3.85795C26.9473 3.19889 26.9338 2.74578 26.9532 2.56799C27.0551 1.63142 28.3767 6.20792 28.907 7.87714C29.2079 8.82431 29.6952 9.64519 30.0672 10.2719L30.0807 10.2947C30.5374 11.0642 30.8814 11.9195 31.2521 12.6432C31.4135 12.9583 31.5841 13.1438 31.6832 12.8597C32.0372 11.8453 31.9771 10.4798 32.3273 9.24392C32.7678 7.68909 33.501 6.03785 33.9304 4.62227C34.3526 3.23015 34.7914 2.55543 35.1252 1.28334C35.1973 1.00858 35.2231 0.847074 35.3205 1.21136C36.1102 4.16573 35.8871 6.34706 36.0056 6.9616C36.031 7.0933 36.1217 7.21863 36.2971 7.23651C37.295 7.33822 37.7641 6.25816 38.1354 5.8847C38.4298 5.58866 38.7812 6.51132 39.0346 6.67269C39.5734 7.01578 40.1104 6.06201 40.3837 6.07747C40.672 6.09377 40.9304 6.47944 41.4765 6.60843C42.8051 6.57703 44.0592 6.54514 44.5079 6.49683C44.7243 6.4804 44.9179 6.4804 45 6.57703" stroke-width="2" stroke-linecap="round" stroke="#D0474F" />
//                             </svg>

//                         </span>
//                     </p>
//                     <h2 id="inquiry-heading" className={styles.heading}>
//                         Submit Your Inquiry
//                     </h2>
//                     <p className={styles.subtitle}>
//                         Have questions or feedback? Fill out the form below and our customer care team will get back to you promptly.
//                     </p>

//                     {error && (
//                         <div className={styles.errorText} role="alert">
//                             {error}
//                         </div>
//                     )}

//                     <form onSubmit={handleSubmitForm} noValidate>
//                         <div className={styles.formGrid}>
//                             {formFields.map((field) => {
//                                 const fieldName = field.blockName || field.name || field.id;
//                                 const isTextarea = field.blockType === 'textarea';
//                                 const spansFullRow = isTextarea || field.halfWidth === false;

//                                 return (
//                                     <div
//                                         key={field.id || fieldName}
//                                         className={`${styles.fieldGroup} ${spansFullRow ? styles.fullWidth : ''}`}
//                                     >
//                                         <label htmlFor={fieldName} className={styles.label}>
//                                             {field.label}
//                                         </label>

//                                         {isTextarea ? (
//                                             <textarea
//                                                 id={fieldName}
//                                                 name={fieldName}
//                                                 placeholder={field.placeholder || field.label}
//                                                 value={formData[fieldName] || ''}
//                                                 onChange={handleChange}
//                                                 required={field.required}
//                                                 className={styles.textarea}
//                                             />
//                                         ) : (
//                                             <input
//                                                 id={fieldName}
//                                                 name={fieldName}
//                                                 type={field.blockType === 'email' ? 'email' : 'text'}
//                                                 placeholder={field.placeholder || field.label}
//                                                 value={formData[fieldName] || ''}
//                                                 onChange={handleChange}
//                                                 required={field.required}
//                                                 className={styles.input}
//                                             />
//                                         )}
//                                     </div>
//                                 );
//                             })}
//                         </div>

//                         <button
//                             type="submit"
//                             disabled={loading}
//                             className={styles.submitBtn}
//                         >
//                             {loading ? 'Sending...' : (formBlock?.form?.submitButtonLabel || 'Send Message')}
//                         </button>

//                         {successMsg && (
//                             <p className={styles.successText}>
//                                 Thanks for your response. Our team will get back to you shortly.
//                             </p>
//                         )}
//                     </form>
//                 </div>

//                 {/* Right Column: Doctor Image */}
//                 <div className={styles.imageCard}>
//                     {doctorImgSrc ? (
//                         <Image
//                             src={contactCover}
//                             alt="Fatimiyah Hospital Doctor"
//                             className={styles.doctorImage}
//                         />
//                     ) : (
//                         <Image
//                             src="/images/doctor-inquiry.jpg"
//                             alt="Fatimiyah Hospital Doctor"
//                             className={styles.doctorImage}
//                         />
//                     )}
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default ContactUs;
















'use client';

import { useState } from 'react';
import effects from './Contact.module.css';
import contactCover from '../../assets/contactCover.png';
import Image from 'next/image';

const styles = {
    section:
        'mx-auto w-full max-w-[1320px] px-8 py-12 max-[1440px]:max-w-[1140px] max-[1280px]:px-6 max-[1280px]:py-9 max-[576px]:px-4 max-[576px]:py-6 font-sans text-[#0f172a]',

    grid:
        'grid grid-cols-[1.15fr_1fr] items-stretch gap-7 max-[1280px]:gap-5 max-[900px]:grid-cols-1 max-[900px]:gap-6',

    formCard:
        'flex flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white p-9 max-[1440px]:p-7 max-[1280px]:p-6 max-[576px]:rounded-xl max-[576px]:p-4',

    eyebrow:
        'mb-2 flex items-center gap-2 text-[20px] font-bold tracking-[0.08em] text-[#e04f4e] uppercase max-[1280px]:text-[10.5px]',

    heading:
        'mb-2.5 text-[38px] leading-[1.15] font-bold tracking-[-0.025em] text-[#0f172a] max-[1440px]:text-[48px] max-[1280px]:text-[28px] max-[576px]:text-[23px]',

    subtitle:
        'mb-6 max-w-[540px] text-[14px] leading-[1.6] text-[#64748b] max-[1280px]:mb-5 max-[1280px]:text-[13px] max-[576px]:text-[12.5px]',

    formGrid:
        'grid grid-cols-2 gap-x-4 gap-y-4 max-[1280px]:gap-x-3.5 max-[1280px]:gap-y-3.5 max-[576px]:grid-cols-1',

    fieldGroup: 'flex flex-col min-w-0',

    fullWidth: 'col-span-2 max-[576px]:col-span-1',

    label:
        'mb-1.5 text-[12px] font-semibold text-[#1e293b] max-[1280px]:text-[11.5px]',

    input:
        'h-[42px] w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 text-[13px] text-[#0f172a] placeholder-[#9ca3af] outline-none transition-colors duration-150 focus:border-[#64748b] max-[1280px]:h-[38px] max-[1280px]:px-3 max-[1280px]:text-[12.5px]',

    textarea:
        'h-[116px] w-full resize-none rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#0f172a] placeholder-[#9ca3af] outline-none transition-colors duration-150 focus:border-[#64748b] max-[1280px]:h-[96px] max-[1280px]:px-3 max-[1280px]:py-2 max-[1280px]:text-[12.5px]',

    submitBtn:
        'mt-5 inline-flex w-fit cursor-pointer items-center justify-center rounded-lg border-0 bg-[#d94948] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#c23b3a] disabled:cursor-not-allowed disabled:opacity-60 max-[1280px]:mt-4 max-[1280px]:px-4 max-[1280px]:py-2 max-[1280px]:text-[12.5px] max-[576px]:w-full',

    errorText:
        'mb-4 rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-[12.5px] font-medium text-[#b91c1c]',

    successText: `${effects.successAnimation} mt-4 rounded-lg border border-[#10b981] bg-[#d1fae5] px-4 py-3 text-[13px] font-medium text-[#065f46]`,

    imageCard:
        'overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f1f5f9] min-h-[480px] max-[1440px]:min-h-[430px] max-[1280px]:min-h-[380px] max-[900px]:min-h-[320px] max-[576px]:min-h-[240px] max-[576px]:rounded-xl',

    doctorImage: 'block h-full w-full object-cover object-top',
};

const defaultFields = [
    {
        id: 'fullName',
        blockName: 'fullName',
        label: 'Full Name',
        placeholder: 'e.g. Muhammad Ali',
        blockType: 'text',
        required: true,
        halfWidth: true,
    },
    {
        id: 'email',
        blockName: 'email',
        label: 'Email Address',
        placeholder: 'e.g. ali@example.com',
        blockType: 'email',
        required: true,
        halfWidth: true,
    },
    {
        id: 'phone',
        blockName: 'phone',
        label: 'Phone Number',
        placeholder: 'e.g. +92 300 XXXXXXX',
        blockType: 'text',
        required: false,
        halfWidth: true,
    },
    {
        id: 'subject',
        blockName: 'subject',
        label: 'Subject / Topic',
        placeholder: 'e.g. Outpatient Inquiry, Dental Clinic',
        blockType: 'text',
        required: false,
        halfWidth: true,
    },
    {
        id: 'message',
        blockName: 'message',
        label: 'Detailed Message',
        placeholder: 'Please type your health inquiry, feedback, or appointment requirement here...',
        blockType: 'textarea',
        required: true,
        halfWidth: false,
    },
];

const initialState = {
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
};

function ContactUs() {
    const [formData, setFormData] = useState(initialState);
    const [successMsg, setSuccessMsg] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Static form fields
    const formFields = defaultFields;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const validateForm = () => {
        if (!formData.fullName.trim()) {
            return 'Please provide your full name.';
        }

        if (!formData.email.includes('@')) {
            return 'Please enter a valid email address.';
        }

        if (!formData.message.trim()) {
            return 'Please enter your message.';
        }

        return null;
    };

    const handleSubmitForm = async (e) => {
        e.preventDefault();

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setError('');
        setSuccessMsg(false);

        // No backend endpoint is configured for this static form.
        setError(
            'Online message submission is not configured yet. Please contact the hospital by phone or email.'
        );
    };

    return (
        <section
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
            aria-labelledby="inquiry-heading"
        >
            <div className={styles.section}>
                <div className={styles.grid}>
                    {/* Left Column: Inquiry Form */}
                    <div className={styles.formCard}>
                        <p className={styles.eyebrow}>
                            SEND US A MESSAGE
                            <span>
                                <svg
                                    width="46"
                                    height="14"
                                    viewBox="0 0 46 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 6.4804C3.46533 6.4804 7.91736 6.4804 10.2883 6.14559C14.0507 5.61428 14.0669 3.42314 14.3021 3.01875C14.5581 2.57864 14.9679 3.9971 15.26 4.57783C15.5937 5.24133 15.6319 5.86586 15.8665 6.38184C16.1034 6.90283 16.2959 7.57228 16.4337 8.10518C16.5638 8.60821 17.0772 9.05453 17.1968 9.49128C17.3817 10.1662 17.4314 7.77326 17.7036 7.11041C17.9483 6.51446 18.8369 6.06491 19.2093 5.50013C19.6231 4.87272 20.01 4.16523 20.2657 3.50334C20.3745 3.22172 20.559 2.97093 20.715 2.90522C21.6168 2.52546 21.223 4.544 21.5169 5.14164C21.8145 5.74697 22.0442 6.47654 22.182 7.23457C22.3033 7.90158 22.7856 8.31438 23.276 8.81345C23.4032 8.94291 23.452 9.11831 23.5306 9.0729C24.3745 8.58528 24.1159 7.22636 25.1113 6.08182C25.8581 5.22313 26.3848 4.48603 26.6593 3.85795C26.9473 3.19889 26.9338 2.74578 26.9532 2.56799C27.0551 1.63142 28.3767 6.20792 28.907 7.87714C29.2079 8.82431 29.6952 9.64519 30.0672 10.2719L30.0807 10.2947C30.5374 11.0642 30.8814 11.9195 31.2521 12.6432C31.4135 12.9583 31.5841 13.1438 31.6832 12.8597C32.0372 11.8453 31.9771 10.4798 32.3273 9.24392C32.7678 7.68909 33.501 6.03785 33.9304 4.62227C34.3526 3.23015 34.7914 2.55543 35.1252 1.28334C35.1973 1.00858 35.2231 0.847074 35.3205 1.21136C36.1102 4.16573 35.8871 6.34706 36.0056 6.9616C36.031 7.0933 36.1217 7.21863 36.2971 7.23651C37.295 7.33822 37.7641 6.25816 38.1354 5.8847C38.4298 5.58866 38.7812 6.51132 39.0346 6.67269C39.5734 7.01578 40.1104 6.06201 40.3837 6.07747C40.672 6.09377 40.9304 6.47944 41.4765 6.60843C42.8051 6.57703 44.0592 6.54514 44.5079 6.49683C44.7243 6.4804 44.9179 6.4804 45 6.57703"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        stroke="#D0474F"
                                    />
                                </svg>
                            </span>
                        </p>

                        <h2 id="inquiry-heading" className={styles.heading}>
                            Submit Your Inquiry
                        </h2>

                        <p className={styles.subtitle}>
                            Have questions or feedback? Fill out the form below
                            and our customer care team will get back to you promptly.
                        </p>

                        {error && (
                            <div className={styles.errorText} role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmitForm} noValidate>
                            <div className={styles.formGrid}>
                                {formFields.map((field) => {
                                    const fieldName = field.blockName;
                                    const isTextarea = field.blockType === 'textarea';
                                    const spansFullRow =
                                        isTextarea || field.halfWidth === false;

                                    return (
                                        <div
                                            key={field.id}
                                            className={`${styles.fieldGroup} ${spansFullRow ? styles.fullWidth : ''
                                                }`}
                                        >
                                            <label
                                                htmlFor={fieldName}
                                                className={styles.label}
                                            >
                                                {field.label}
                                            </label>

                                            {isTextarea ? (
                                                <textarea
                                                    id={fieldName}
                                                    name={fieldName}
                                                    placeholder={field.placeholder}
                                                    value={formData[fieldName]}
                                                    onChange={handleChange}
                                                    required={field.required}
                                                    className={styles.textarea}
                                                />
                                            ) : (
                                                <input
                                                    id={fieldName}
                                                    name={fieldName}
                                                    type={
                                                        field.blockType === 'email'
                                                            ? 'email'
                                                            : 'text'
                                                    }
                                                    placeholder={field.placeholder}
                                                    value={formData[fieldName]}
                                                    onChange={handleChange}
                                                    required={field.required}
                                                    className={styles.input}
                                                />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={styles.submitBtn}
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Right Column: Local Doctor Image */}
                    <div className={styles.imageCard}>
                        <Image
                            src={contactCover}
                            alt="Fatimiyah Hospital Doctor"
                            className={styles.doctorImage}
                            priority
                            sizes="(max-width: 900px) 100vw, 50vw"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactUs;

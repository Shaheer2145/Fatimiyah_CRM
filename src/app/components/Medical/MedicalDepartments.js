// 'use client';
// import React from 'react';
// import { useRef, useState } from 'react';
// import Link from 'next/link';
// import InfoCard from '../InfoCard/InfoCard';
// import DepartmentPopup from '../DepartmentPopup/DepartmentPopup';


// const MedicalDepartments = ({ data }) => {
//     const dialogRef = useRef(null);
//     const [selectedDepartment, setSelectedDepartment] = useState(null);

//     if (!data) return null;

//     const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

//     const introContent = data?.introContent || "";


//     const rawDocs = data?.populatedData?.docs || data?.selectedDocs || [];

//     const displayDept = rawDocs.map((item) => {
//         const doc = item.value ? item.value : item;

//         return {
//             title: doc.title || doc.name,
//             description: doc.description || doc.desc,
//             icon: doc.icon,
//         };
//     });

//     const renderContent = (content, typeToRender) => {
//         if (!content?.root?.children) return null;
//         return content?.root?.children
//             .filter((block) => block.type === typeToRender)
//             .map((block, i) => {
//                 if (block.type === 'heading') {
//                     return (
//                         <div key={i}>
//                             {block.children?.map((child, j) => child.text)}
//                         </div>
//                     )
//                 }
//                 if (block.type === 'paragraph') {
//                     return (
//                         <div key={i}>
//                             {block.children?.map((child, j) => child.text)}
//                         </div>
//                     )
//                 }

//             })
//     }

//     return (
//         <section id="departments" className="w-full px-16 py-[60px] max-[768px]:px-6 max-[768px]:py-10 max-[580px]:px-4 max-[580px]:py-[30px]">
//             <div className="mx-auto max-w-[1792px] rounded-[24px] bg-[#e6f0fd] p-[52px] max-[1200px]:p-10 max-[768px]:rounded-[18px] max-[768px]:p-7 max-[580px]:px-5 max-[580px]:py-6">
//                 <div className="mb-9 w-full max-[580px]:mb-6">
//                     <div className="flex items-center text-[16px] font-semibold leading-6 text-[#d0474f]">{renderContent(introContent, 'paragraph')}
//                         <svg xmlns="http://www.w3.org/2000/svg" width="45" height="16" viewBox="0 0 45 16" fill="none">
//                             <path d="M0.5 7.35063C2.96533 7.35063 7.41736 7.35063 9.78826 6.93211C13.5507 6.26797 13.5669 3.52904 13.8021 3.02356C14.0581 2.47342 14.4679 4.2465 14.76 4.9724C15.0937 5.80178 15.1319 6.58244 15.3665 7.22743C15.6034 7.87865 15.7959 8.71547 15.9337 9.38159C16.0638 10.0104 16.5772 10.5683 16.6968 11.1142C16.8817 11.9579 16.9314 8.9667 17.2036 8.13813C17.4483 7.3932 18.3369 6.83126 18.7093 6.12528C19.1231 5.34102 19.51 4.45666 19.7657 3.6293C19.8745 3.27728 20.059 2.96378 20.215 2.88165C21.1168 2.40695 20.723 4.93013 21.0169 5.67717C21.3145 6.43383 21.5442 7.34579 21.682 8.29333C21.8033 9.1271 22.2856 9.64309 22.776 10.2669C22.9032 10.4288 22.9519 10.648 23.0306 10.5912C23.8745 9.98172 23.6159 8.28307 24.6113 6.8524C25.3581 5.77904 25.8848 4.85766 26.1593 4.07256C26.4473 3.24873 26.4338 2.68235 26.4532 2.46011C26.5551 1.28939 27.8767 7.01002 28.407 9.09655C28.7116 10.295 29.2071 11.3316 29.5807 12.1185C30.0374 13.0803 30.3814 14.1495 30.7521 15.0542C30.9134 15.4479 31.0841 15.6798 31.1832 15.3247C31.5372 14.0567 31.4771 12.3498 31.8273 10.805C32.2678 8.86149 33.001 6.79744 33.4303 5.02796C33.8526 3.28781 34.2914 2.44441 34.6252 0.854301C34.6973 0.510851 34.7231 0.308965 34.8205 0.764317C35.6102 4.45728 35.3871 7.18395 35.5056 7.95213C35.531 8.11675 35.6218 8.27341 35.7971 8.29576C36.795 8.42289 37.2641 7.07282 37.6354 6.606C37.9298 6.23595 38.2812 7.38928 38.5346 7.59098C39.0734 8.01984 39.6104 6.82763 39.8837 6.84696C40.172 6.86734 40.4304 7.34942 40.9765 7.51066C42.3051 7.47141 43.5592 7.43155 44.0079 7.37116C44.2243 7.35063 44.4179 7.35063 44.5 7.47141" stroke="#D0474F" strokeLinecap="round" />
//                         </svg>
//                     </div>
//                     <div className="mt-3 flex items-baseline justify-between gap-5">
//                         <h2 className="text-[48px] font-semibold leading-[1.2] text-[#292929] max-[768px]:text-[32px] max-[580px]:text-[26px]">{renderContent(introContent, 'heading')}</h2>
//                         <Link href="/departments" className="shrink-0 text-[20px] leading-[1.5] text-[#292929] underline max-[768px]:text-[16px]">View All</Link>
//                     </div>

//                 </div>

//                 <div className="grid w-full grid-cols-4 gap-6 max-[1200px]:grid-cols-2 max-[768px]:gap-4 max-[580px]:grid-cols-1">
//                     {displayDept.map((dept, index) => {
//                         const icon = dept.icon?.url
//                             ? `${PAYLOAD_URL}${dept.icon.url}`
//                             : dept.icon;

//                         return (
//                             <InfoCard
//                                 key={`${dept.title || 'department'}-${index}`}
//                                 index={index}
//                                 title={dept.title}
//                                 description={dept.description}
//                                 icon={icon}
//                                 onAction={() => {
//                                     setSelectedDepartment({
//                                         title: dept.title,
//                                         description: dept.description,
//                                     });
//                                     dialogRef.current?.showModal();
//                                 }}
//                                 actionLabel="Learn More"
//                                 variant="home"
//                             />
//                         )
//                     })}
//                 </div>
//             </div>
//             <DepartmentPopup dialogRef={dialogRef} selectedDepartment={selectedDepartment} />
//         </section>
//     );
// };

// export default MedicalDepartments;





'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import InfoCard from '../InfoCard/InfoCard';
import DepartmentPopup from '../DepartmentPopup/DepartmentPopup';

const departmentIconAssets = {
    'Adult & Pediatric Emergency': {
        mediaFile: 'stethoscope.svg',
        fallbackSrc: '/departments/stethoscope.svg',
    },
    'General Medicine': {
        mediaFile: 'baby.svg',
        fallbackSrc: '/departments/baby.svg',
    },
    'General Surgery': {
        mediaFile: 'cardio.svg',
        fallbackSrc: '/departments/cardio.svg',
    },
    'Orthopaedics': {
        mediaFile: 'heart-pulse.svg',
        fallbackSrc: '/departments/heart-pulse.svg',
    },
    'Gynaecology & Obstetrics': {
        mediaFile: 'heart-pulse.svg',
        fallbackSrc: '/departments/heart-pulse.svg',
    },
    Paediatrics: {
        mediaFile: 'gyne.svg',
        fallbackSrc: '/departments/gyne.svg',
    },
    Dental: {
        mediaFile: 'house.svg',
        fallbackSrc: '/departments/house.svg',
    },
    'Laboratory Services': {
        mediaFile: 'plasticSurgery.svg',
        fallbackSrc: '/departments/plasticSurgery.svg',
    },
};

const getDepartmentIconSource = (icon, title, useCmsMedia) => {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
    const mediaUrl = typeof icon === 'string'
        ? (/^https?:\/\//i.test(icon) || icon.startsWith('/api/media/file/') ? icon : null)
        : icon?.url || icon?.src || null;

    if (mediaUrl) {
        return apiBaseUrl && mediaUrl.startsWith('/')
            ? new URL(mediaUrl, apiBaseUrl).toString()
            : mediaUrl;
    }

    const iconAsset = departmentIconAssets[title];
    if (!iconAsset) return null;

    if (useCmsMedia && apiBaseUrl) {
        return new URL(
            `/api/media/file/${encodeURIComponent(iconAsset.mediaFile)}`,
            apiBaseUrl,
        ).toString();
    }

    return iconAsset.fallbackSrc;
};


const MedicalDepartmentsStatic = ({ data, useCmsMedia = false }) => {
    const dialogRef = useRef(null);
    const [selectedDepartment, setSelectedDepartment] = useState(null);

    if (!data) return null;

    const introContent = data?.introContent || '';

    const rawDocs =
        data?.populatedData?.docs ||
        data?.selectedDocs ||
        [];

    const displayDept = rawDocs.map((item) => {
        const doc = item?.value || item;

        return {
            title: doc?.title || doc?.name,
            description: doc?.description || doc?.desc,
            icon: doc?.icon,
        };
    });

    const renderContent = (content, typeToRender) => {
        if (!content?.root?.children) return null;

        return content.root.children
            .filter((block) => block.type === typeToRender)
            .map((block, i) => (
                <div key={i}>
                    {block.children?.map((child, j) => (
                        <React.Fragment key={j}>
                            {child.text}
                        </React.Fragment>
                    ))}
                </div>
            ));
    };

    return (
        <section
            id="departments"
            className="w-full px-16 py-[60px] max-[768px]:px-6 max-[768px]:py-10 max-[580px]:px-4 max-[580px]:py-[30px]"
        >
            <div className="mx-auto max-w-[1792px] rounded-[24px] bg-[#e6f0fd] p-[52px] max-[1200px]:p-10 max-[768px]:rounded-[18px] max-[768px]:p-7 max-[580px]:px-5 max-[580px]:py-6">

                <div className="mb-9 w-full max-[580px]:mb-6">
                    <div className="flex items-center text-[16px] font-semibold leading-6 text-[#d0474f]">{renderContent(introContent, 'paragraph')}
                        <svg xmlns="http://www.w3.org/2000/svg" width="45" height="16" viewBox="0 0 45 16" fill="none">
                            <path d="M0.5 7.35063C2.96533 7.35063 7.41736 7.35063 9.78826 6.93211C13.5507 6.26797 13.5669 3.52904 13.8021 3.02356C14.0581 2.47342 14.4679 4.2465 14.76 4.9724C15.0937 5.80178 15.1319 6.58244 15.3665 7.22743C15.6034 7.87865 15.7959 8.71547 15.9337 9.38159C16.0638 10.0104 16.5772 10.5683 16.6968 11.1142C16.8817 11.9579 16.9314 8.9667 17.2036 8.13813C17.4483 7.3932 18.3369 6.83126 18.7093 6.12528C19.1231 5.34102 19.51 4.45666 19.7657 3.6293C19.8745 3.27728 20.059 2.96378 20.215 2.88165C21.1168 2.40695 20.723 4.93013 21.0169 5.67717C21.3145 6.43383 21.5442 7.34579 21.682 8.29333C21.8033 9.1271 22.2856 9.64309 22.776 10.2669C22.9032 10.4288 22.9519 10.648 23.0306 10.5912C23.8745 9.98172 23.6159 8.28307 24.6113 6.8524C25.3581 5.77904 25.8848 4.85766 26.1593 4.07256C26.4473 3.24873 26.4338 2.68235 26.4532 2.46011C26.5551 1.28939 27.8767 7.01002 28.407 9.09655C28.7116 10.295 29.2071 11.3316 29.5807 12.1185C30.0374 13.0803 30.3814 14.1495 30.7521 15.0542C30.9134 15.4479 31.0841 15.6798 31.1832 15.3247C31.5372 14.0567 31.4771 12.3498 31.8273 10.805C32.2678 8.86149 33.001 6.79744 33.4303 5.02796C33.8526 3.28781 34.2914 2.44441 34.6252 0.854301C34.6973 0.510851 34.7231 0.308965 34.8205 0.764317C35.6102 4.45728 35.3871 7.18395 35.5056 7.95213C35.531 8.11675 35.6218 8.27341 35.7971 8.29576C36.795 8.42289 37.2641 7.07282 37.6354 6.606C37.9298 6.23595 38.2812 7.38928 38.5346 7.59098C39.0734 8.01984 39.6104 6.82763 39.8837 6.84696C40.172 6.86734 40.4304 7.34942 40.9765 7.51066C42.3051 7.47141 43.5592 7.43155 44.0079 7.37116C44.2243 7.35063 44.4179 7.35063 44.5 7.47141" stroke="#D0474F" strokeLinecap="round" />
                        </svg>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-5">
                        <h2 className="min-w-0 text-[48px] font-semibold leading-[1.2] text-[#292929] max-[768px]:text-[32px] max-[580px]:text-[26px]">
                            {renderContent(introContent, 'heading')}
                        </h2>

                        <Link
                            href="/departments"
                            className="shrink-0 text-[20px] leading-[1.5] text-[#292929] underline max-[768px]:text-[16px]"
                        >
                            View All
                        </Link>
                    </div>
                </div>

                <div className="grid w-full grid-cols-4 gap-6 max-[1200px]:grid-cols-2 max-[768px]:gap-4 max-[580px]:grid-cols-1">
                    {displayDept.map((dept, index) => {
                        const icon = getDepartmentIconSource(
                            dept.icon,
                            dept.title,
                            useCmsMedia,
                        );

                        return (
                            <InfoCard
                                key={`${dept.title || 'department'}-${index}`}
                                index={index}
                                title={dept.title}
                                description={dept.description}
                                icon={icon}
                                onAction={() => {
                                    setSelectedDepartment({
                                        title: dept.title,
                                        description: dept.description,
                                    });

                                    dialogRef.current?.showModal();
                                }}
                                actionLabel="Learn More"
                                variant="home"
                            />
                        );
                    })}
                </div>
            </div>

            <DepartmentPopup
                dialogRef={dialogRef}
                selectedDepartment={selectedDepartment}
            />
        </section>
    );
};

export default MedicalDepartmentsStatic;








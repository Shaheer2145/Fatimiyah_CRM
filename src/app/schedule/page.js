// import Schedule from '../components/Schedule/Schedule';

// export const metadata = {
//     title: 'Our Doctors | Fatimiyah Hospital',
//     description: 'Find Fatimiyah Hospital doctors by name, specialty, department, and consultation availability. View clinician profiles and book an appointment.',
// };

// async function getPageData() {
//     const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
//     try {
//         const response = await fetch(`${baseUrl}/api/pages/69a003867668294512a0c30b?depth=3&draft=false&locale=undefined&trash=false`, {
//             next: { revalidate: 60 },
//             signal: AbortSignal.timeout(5000),
//         });
//         if (!response.ok) return null;
//         return await response.json();
//     } catch (error) {
//         console.error('Doctor directory data is unavailable:', error);
//         return null;
//     }
// }

// export default async function SchedulePage() {
//     const data = await getPageData();
//     const scheduleData = data?.layout?.find((block) => block.blockType === 'archive') || null;

//     return <Schedule scheduleData={scheduleData} />;
// }



import Schedule from '../components/Schedule/Schedule';

export const metadata = {
    title: 'Our Doctors | Fatimiyah Hospital',
    description:
        'Find Fatimiyah Hospital doctors by name, specialty, department, and consultation availability. View clinician profiles and book an appointment.',
};

export default function SchedulePage() {
    return <Schedule />;
}

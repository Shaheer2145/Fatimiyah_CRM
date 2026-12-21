// import PageHero from '../PageHero/PageHero';
// import DoctorsDirectory from './DoctorsDirectory';
// import { DOCTOR_DIRECTORY } from './doctorDirectoryData';
// import doctorHeroImage from '../../assets/departments-hero.png';
// import doctorPortrait from '../../assets/dr-pyar-ali-fazil.png';

// function getImageUrl(value, baseUrl) {
//     const image = value?.image?.url || value?.photo?.url || value?.profileImage?.url || value?.avatar?.url || value?.image || value?.photo || value?.profileImage || value?.avatar;
//     const imageUrl = typeof image === 'string' ? image : image?.url;
//     if (!imageUrl) return null;
//     return imageUrl.startsWith('http') ? imageUrl : `${baseUrl}${imageUrl}`;
// }

// function normalizeDoctor(item, baseUrl, index) {
//     const doctor = item?.value || item;
//     const schedule = Array.isArray(doctor?.schedule) ? doctor.schedule : [];
//     const services = Array.isArray(doctor?.services)
//         ? doctor.services.map((service) => typeof service === 'string' ? service : service?.name || service?.title).filter(Boolean)
//         : [doctor?.specialty || doctor?.department].filter(Boolean);

//     return {
//         id: doctor?.id || doctor?._id || `doctor-${index}`,
//         name: doctor?.name || doctor?.fullName || doctor?.title || 'Consultant',
//         title: doctor?.designation || doctor?.title || doctor?.qualification || '',
//         department: doctor?.department?.title || doctor?.department?.name || doctor?.department || doctor?.specialty || 'Consultants',
//         specialty: doctor?.specialty?.title || doctor?.specialty?.name || doctor?.specialty || doctor?.department?.title || doctor?.department || '',
//         services,
//         schedule: schedule.map((slot) => ({
//             days: slot?.days || slot?.day || '',
//             time: slot?.time || slot?.timing || '',
//             clinic: slot?.clinic?.title || slot?.clinic?.name || slot?.clinic || slot?.location || '',
//         })).filter((slot) => slot.days || slot.time),
//         image: getImageUrl(doctor, baseUrl),
//         qualifications: doctor?.qualifications || doctor?.qualification || '',
//         experience: doctor?.experience || '',
//         biography: doctor?.biography || doctor?.bio || doctor?.description || '',
//         notice: doctor?.notice || '',
//         availability: doctor?.availability || '',
//         reviews: Array.isArray(doctor?.reviews) ? doctor.reviews : [],
//         rating: doctor?.rating || '',
//         reviewCount: doctor?.reviewCount || '',
//         profileImageAlt: doctor?.image?.alt || doctor?.photo?.alt || `${doctor?.name || 'Consultant'} portrait`,
//     };
// }

// export default function Schedule({ scheduleData }) {
//     const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
//     const sourceDoctors = scheduleData?.populatedData?.docs || scheduleData?.selectedDocs || [];
//     const apiDoctors = sourceDoctors.map((item, index) => normalizeDoctor(item, baseUrl, index));
//     const apiDoctorsByName = new Map(apiDoctors.map((doctor) => [doctor.name.trim().toLocaleLowerCase(), doctor]));
//     const directoryNames = new Set(DOCTOR_DIRECTORY.map((doctor) => doctor.name.toLocaleLowerCase()));
//     const displayDoctors = [
//         ...DOCTOR_DIRECTORY.map((directoryDoctor) => {
//             const liveDoctor = apiDoctorsByName.get(directoryDoctor.name.toLocaleLowerCase());
//             return {
//                 ...directoryDoctor,
//                 ...liveDoctor,
//                 id: directoryDoctor.id,
//                 department: directoryDoctor.department,
//                 specialty: directoryDoctor.specialty,
//                 image: doctorPortrait,
//                 profileImageAlt: 'Temporary shared portrait used across the doctors directory',
//             };
//         }),
//         ...apiDoctors.filter((doctor) => !directoryNames.has(doctor.name.trim().toLocaleLowerCase())).map((doctor) => ({
//             ...doctor,
//             image: doctorPortrait,
//             profileImageAlt: 'Temporary shared portrait used across the doctors directory',
//         })),
//     ];

//     return (
//         <main className="min-h-screen bg-[#fbfbfb]">
//             <PageHero
//                 title="Our Doctors"
//                 description="Our team of experienced consultants and specialists is dedicated to delivering exceptional healthcare with compassion and expertise."
//                 image={doctorHeroImage}
//                 breadcrumb="Doctors"
//                 variant="doctors"
//             />
//             <DoctorsDirectory doctors={displayDoctors} />
//         </main>
//     );
// }




import PageHero from '../PageHero/PageHero';
import DoctorsDirectory from './DoctorsDirectory';
import { DOCTOR_DIRECTORY } from './doctorDirectoryData';
import doctorHeroImage from '../../assets/departments-hero.png';
import doctorPortrait from '../../assets/dr-pyar-ali-fazil.png';

const displayDoctors = DOCTOR_DIRECTORY.map((doctor) => ({
    ...doctor,
    image: doctorPortrait,
    profileImageAlt: `${doctor.name} portrait`,
}));

export default function Schedule() {
    return (
        <main className="min-h-screen bg-[#fbfbfb]">
            <PageHero
                title="Our Doctors"
                description="Our team of experienced consultants and specialists is dedicated to delivering exceptional healthcare with compassion and expertise."
                image={doctorHeroImage}
                breadcrumb="Doctors"
                variant="doctors"
            />
            <DoctorsDirectory doctors={displayDoctors} />
        </main>
    );
}

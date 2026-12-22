// Clinician names come from the supplied directory. Profile details below are
// transcribed from the Internal Medicine designs shared for this page.
const directoryGroups = [
    ['Internal Medicine', ['Dr. Pyar Ali', 'Dr. Arjan Kumar', 'Dr. Tahira Naqvi', 'Dr. Huda Naim']],
    ['Chest Specialists', ['Dr. Syed Ali Abbas', 'Dr. Muhammad Umair', 'Dr. Ashfaque Ahmed']],
    ['Adult Cardiologists', ['Dr. Syed Hasnain Mujtaba', 'Dr. Mubashir Hussain', 'Dr. Zair Hussain']],
    ['Paediatric Cardiologist', ['Dr. Amber Kamran']],
    ['Adult Echocardiography', ['Ms. Faryal Amjad Ali']],
    ['Child Specialists', ['Dr. Insiyah Agha', 'Dr. Amin Ali', 'Dr. Sohail Sundrani', 'Dr. Samar Hassan Kazmi', 'Dr. Hasnain Lokhandwala', 'Dr. Mohd Hanif', 'Dr. Gulab Rai']],
    ['Paediatric Surgeons', ['Dr. S. Mohd Raees Hussain', 'Dr. Fatima Majid']],
    ['Family Physicians', ['Dr. Syed Rais Haider', 'Dr. Kamal Ahmed', 'Dr. Syed Ahmed Zamin Rizvi']],
    ['Gynaecologists', ['Dr. Farah Naz', 'Dr. Syeda Rahila Mohsin', 'Dr. Shahida Abbas', 'Dr. Tahira Shah', 'Dr. Kaneez Fatima', 'Dr. Zeba Abbas']],
    ['General Surgeons', ['Dr. Mohd Tayyab', 'Dr. Asad Ali Kerawala', 'Dr. Atia Hussain', 'Dr. Hina Khan', 'Prof. Dr. Zia-ul-Islam']],
    ['Orthopaedic Surgeons', ['Dr. Ghulam Abbas Jaffri', 'Prof. Dr. Mehtab Ahmed Pirwani', 'Dr. Ghazanfar Ali Shah', 'Dr. Muhammad Kazim Rahim', 'Dr. Syed Muhammad Sibtain', 'Dr. Rehan Ali', 'Dr. Mohd Farhan Sozera']],
    ['Diabetologist / Endocrinologists', ['Dr. Ali Asghar', 'Dr. Asad Abbas', 'Dr. Sabiha Banu']],
    ['Gastroenterologists', ['Dr. Kanwal Butani', 'Dr. Ghulamullah Lail', 'Dr. Imran Khan', 'Dr. Tanveer Khalid', 'Dr. Farheen Taufiq']],
    ['Psychiatrists', ['Prof. Dr. Syed Zafar Haider', 'Dr. Mohd Ilyas', 'Dr. Tooba']],
    ['Clinical Psychology', ['Ms. Sadia Jawaid']],
    ['Neuro Physician', ['Dr. Teerth Das', 'Dr. Sanjay Kumar']],
    ['Clinical Remedial Therapist', ['Ms. Shabana Jawaid']],
    ['Neuro Surgeons', ['Dr. Ghulam Mohd Brohi', 'Dr. Zeeshan Mughal', 'Dr. Syed Mohd Hussain']],
    ['Nephrologists', ['Dr. Ali Mohsin Raza', 'Dr. Mehdi Husain Nayani']],
    ['Clinical Hematology', ['Dr. Anjly Aujha']],
    ['Oncologist', ['Dr. Furrukh Ashraf']],
    ['Skin Specialists', ['Dr. Jawed Ahmed Memon', 'Dr. Aqsa Asghar Ali', 'Dr. Kanwal Koukab']],
    ['Eye Specialists', ['Dr. Maqbool Hussain', 'Dr. Mohd Asghar Rajani', 'Dr. Narain Das']],
    ['Filter Eye Clinic', ['Dr. Tahira Zulfiqar']],
    ['ENT Specialists', ['Dr. Anis A. Allana', 'Dr. Shahid Raza Syed', 'Dr. Maisam Abbas', 'Dr. Maheen Pyar Ali', 'Dr. Syeda Amna Bukhari']],
    ['Urologists', ['Dr. Sunil Kumar', 'Dr. Ali Raza', 'Dr. Yasir Murtaza']],
    ['Plastic Surgeons', ['Dr. Erum Naz']],
    ['Dentists', ['Dr. Mahwish Zehra', 'Dr. Urooj Fatima', 'Dr. Fatima Raza', 'Dr. Muhammad Shayan']],
    ['Facio-Maxillary Surgeons', ['Dr. Zia Abbas', 'Dr. Raza Ali', 'Dr. Abdullah Salman', 'Dr. Maria Shabbir']],
    ['Radiologist / Sonologists', ['Dr. Hassan Abbas', 'Dr. Ghulam Abbas Lilani', 'Dr. Atia Fareen', 'Dr. Zakia Baloch', 'Dr. Zahida Parveen', 'Dr. Nasrin Haque', 'Dr. Shama Zehra', 'Dr. Uzma Raza Maheen']],
    ['Radiologist (CT / Scan)', ['Dr. Kailash']],
    ['Anaesthesia Clinic', ['Dr. Sibte Arif Naqvi']],
    ['Physiotherapy', ['Ms. Asma Batool', 'Ms. Eraj Fatima', 'Ms. Syeda Noor Fatima', 'Mr. Syed Aun Asghar']],
];

export const DOCTOR_COUNT = directoryGroups.reduce((count, [, names]) => count + names.length, 0);
export const SPECIALTY_COUNT = directoryGroups.length;

const doctorProfiles = {
    'Dr. Pyar Ali': {
        title: 'FCPS Consultant Physician (Internal Medicine)',
        services: ['OPD'],
        qualifications: ['FCPS'],
        experience: [
            'Expert in diagnosing and managing adult medical conditions',
            'General Internal Medicine',
            'Management of chronic conditions',
            'Prevention and Acute Adult Care',
        ],
        schedule: [
            { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], cardDays: 'Mon through Fri', time: '12:00 Noon – 02:00 pm', clinic: 'Clinic 13' },
        ],
    },
    'Dr. Arjan Kumar': {
        title: 'FCPS Consultant Physician (Internal Medicine)',
        services: ['OPD'],
        qualifications: ['FCPS'],
        experience: [
            'Expert in diagnosing and managing adult medical conditions',
            'General Internal Medicine',
            'Management of chronic conditions',
            'Prevention and Acute Adult Care',
        ],
        schedule: [
            { days: ['Tuesday', 'Thursday', 'Saturday'], cardDays: 'Tues, Thurs & Sat', time: '04:00 pm – 06:00 pm', clinic: 'Clinic 2' },
            { days: ['Wednesday', 'Friday'], cardDays: 'Wed, Fri', time: '08:00 pm – 09:30 pm', clinic: 'Clinic 13' },
        ],
    },
    'Dr. Tahira Naqvi': {
        title: 'FCPS Consultant Physician (Internal Medicine)',
        services: ['OPD'],
        qualifications: ['FCPS'],
        experience: [
            'Expert in diagnosing and managing adult medical conditions',
            'General Internal Medicine',
            'Management of chronic conditions',
            'Prevention and Acute Adult Care',
        ],
        schedule: [
            { days: ['Monday', 'Tuesday', 'Thursday', 'Saturday'], cardDays: 'Mon, Tues, Thurs & Sat', time: '02:00 pm – 04:00 pm', clinic: 'Clinic 12 / 5' },
        ],
        notice: 'Confirm clinic allocation with the hospital.',
    },
    'Dr. Huda Naim': {
        title: 'Consultant Physician, Internal Medicine; Faculty Member in Internal Medicine',
        services: ['OPD · Internal Medicine · Chronic Disease Management'],
        qualifications: [],
        experience: [
            'Expert in Adult Medical Conditions and Chronic Disease Management',
            'Accurate Diagnosis and Personalized Treatment',
            'Long-Term Disease Management',
            'Medical Education and Clinical Research',
            'Committed to patient-centered, evidence-based care and improving patient outcomes through the latest advances in medical care',
        ],
        schedule: [
            { days: ['Monday', 'Wednesday', 'Thursday', 'Friday'], cardDays: 'Mon, Wed, Thurs & Fri', time: '06:00 pm – 08:00 pm', clinic: 'Clinic 4' },
        ],
        notice: 'Qualifications pending.',
    },
    'Dr. Kanwal Butani': {
        title: 'MBBS, FCPS (Gastroenterology) Consultant Gastroenterologist, Hepatologist and Endoscopist',
        services: ['OPD', 'Endoscopy', 'Hepatology Clinic'],
        qualifications: [
            'MBBS – Dow University of Health Sciences, 2001',
            'FCPS (Cardiology) – CPSP, 2006',
            'Fellowship Interventional Cardiology – London, 2009',
        ],
        experience: [
            '22+ Years of Clinical Excellence',
            'Formerly Senior Cardiologist at Aga Khan University Hospital',
            'Expert in Cardiac Catheterization & Preventive Care',
        ],
        schedule: [
            { days: ['Monday', 'Tuesday', 'Thursday', 'Saturday'], cardDays: 'Mon, Tues, Thurs & Sat', time: '02:00 PM – 04:00 PM', clinic: 'Clinic 12 / 5' },
        ],
        rating: '4.9/5',
        reviewCount: '450+',
        reviews: [
            { id: 'saleem-k', comment: 'Very professional doctor, highly recommended for cardiac issues.', author: 'Saleem K.' },
            { id: 'amina-t', comment: 'Detailed checkup and extremely polite behavior.', author: 'Amina T.' },
            { id: 'faraz-a', comment: 'Best cardiologist in Karachi, truly life-saving treatment.', author: 'Faraz A.' },
        ],
    },
};

export const DOCTOR_DIRECTORY = directoryGroups.flatMap(([department, names]) => names.map((name) => ({
    id: `${department}-${name}`.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    name,
    title: '',
    department,
    specialty: department,
    services: [],
    schedule: [],
    qualifications: '',
    experience: '',
    biography: '',
    notice: '',
    availability: '',
    reviews: [],
    rating: '',
    reviewCount: '',
    ...doctorProfiles[name],
})));

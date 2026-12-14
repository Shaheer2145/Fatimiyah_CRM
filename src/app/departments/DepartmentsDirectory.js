'use client';

import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import InfoCard from '../components/InfoCard/InfoCard';
import HeartbeatIcon from '../components/HeartbeatIcon';
import DepartmentPopup from '../components/DepartmentPopup/DepartmentPopup';

const departments = [
    ['Internal Medicine', 'Medical', '650bc3d6ab0f37ed'],
    ['Pediatrics & Neonatology', 'Medical', 'c9de1ca940e832f1'],
    ['Cardiology (Adult & Pediatric)', 'Medical', '25363b046c1da9c4'],
    ['Adult Cardiology', 'Medical', '9bb516f863be8d78'],
    ['Pediatric Cardiology', 'Medical', '9bb516f863be8d78'],
    ['Gynecology & Obstetrics', 'Medical', 'e6f4417b257d1613'],
    ['Physiotherapy & Rehabilitation', 'Rehabilitation', '77a37460c7d4730e'],
    ['Plastic Surgery', 'Surgical', 'f648bcd9213b91db'],
    ['Facio-Maxillary Surgery', 'Surgical', '5725f9ef2975d327'],
    ['Gastroenterology', 'Medical', '37eff89961fb9091'],
    ['Neurology & Neurosurgery', 'Surgical', '7341c5c5263ff31e'],
    ['Child Psychology & Therapy', 'Rehabilitation', '9351d363b2608021'],
    ['Adult Psychology & Counselling', 'Medical', 'e099dd45eda82420'],
    ['Special Education & Remedial Support Therapy', 'Rehabilitation', '1e8f47cb4316f88d'],
    ['Nephrology', 'Medical', 'ce5db5976506b377'],
    ['Dermatology', 'Medical', '65d93dd3410d1e01'],
    ['ENT (Ear, Nose & Throat)', 'Medical', '2c83030437ccbd45'],
    ['Ophthalmology', 'Medical', '92f488de195c5091'],
    ['Dental Care', 'Medical', 'ce5db5976506b377'],
    ['Nutrition & Dietetics', 'Rehabilitation', 'ca2868ab860d8573'],
    ['Oncology', 'Medical', 'e0a6249399fcf3bf'],
    ['Pulmonology', 'Medical', 'ac87bcef72e77845'],
    ['Anesthesia Clinic', 'Medical', 'ce5db5976506b377'],
    ['General Surgery', 'Surgical', 'ca2868ab860d8573'],
];
const filters = ['All', 'Medical', 'Surgical', 'Rehabilitation'];

export default function DepartmentsDirectory() {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState('');
    const dialogRef = useRef(null);
    const filtered = departments.filter(([title, category]) => (filter === 'All' || filter === category) && title.toLowerCase().includes(search.trim().toLowerCase()));
    return <>
        <section className="bg-white shadow-[0_4px_10px_#00000008]" aria-label="Filter departments">
            <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-6 px-16 py-6 max-[1100px]:flex-wrap max-[768px]:px-6 max-[580px]:px-4 max-[580px]:py-5">
                <div className="flex flex-wrap gap-3" aria-label="Department categories">
                    {filters.map((name) => <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)} className={`font-[family-name:var(--font-poppins)] cursor-pointer rounded-[40px] border px-8 py-[14px] text-[16px] font-semibold leading-[1.4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0474f] max-[768px]:px-[18px] max-[768px]:py-[10px] max-[768px]:text-[14px] ${filter === name ? 'border-[#174c63] bg-[#174c63] text-white' : 'border-[#e0e0e0] bg-[#eef4f7] text-[#555]'}`}>{name}</button>)}
                </div>
                <label className="flex w-[min(440px,100%)] items-center gap-3 rounded-[40px] border border-[#e0e0e0] px-6 py-[14px] text-[#555] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#d0474f]"><Search size={20} aria-hidden="true" /><span className="sr-only">Search departments</span><input className="font-[family-name:var(--font-poppins)] w-full min-w-0 border-0 bg-transparent p-0 text-[16px] leading-[1.4] outline-0" type="search" placeholder="Search Departments..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            </div>
        </section>
        <section className="px-16 py-20 max-[768px]:px-6 max-[768px]:py-12 max-[580px]:px-4 max-[580px]:py-10" aria-labelledby="departments-title">
            <div className="mx-auto max-w-[1792px]">
                <p className="flex items-center text-[20px] font-semibold uppercase leading-[1.4] text-[#d0474f] max-[768px]:text-[15px]">Our Specialties &amp; Services <HeartbeatIcon /></p>
                <h2 id="departments-title" className="mt-3 mb-10 text-[clamp(30px,3vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b]">Your Partner in Health</h2>
                {filtered.length ? <div className="grid grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">{filtered.map(([title, , icon]) => <InfoCard key={title} title={title} description="Department information will be available soon." icon={`/department-icons/${icon}.svg`} variant="directory" onAction={() => { setSelected(title); dialogRef.current?.showModal(); }} />)}</div> : <p className="py-8 text-[#555]" role="status">No departments found. Try a different search or category.</p>}
            </div>
        </section>
        <DepartmentPopup dialogRef={dialogRef} selectedDepartment={selected} />
    </>;
}



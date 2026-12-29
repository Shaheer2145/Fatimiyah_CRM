'use client';

import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import InfoCard from '../components/InfoCard/InfoCard';
import HeartbeatIcon from '../components/HeartbeatIcon';
import DepartmentPopup from '../components/DepartmentPopup/DepartmentPopup';

const categoriesByTitle = new Map([
    ['Physiotherapy & Rehabilitation', 'Rehabilitation'], ['Plastic Surgery', 'Surgical'],
    ['Facio-Maxillary Surgery', 'Surgical'], ['Neurology & Neurosurgery', 'Surgical'],
    ['Child Psychology & Therapy', 'Rehabilitation'], ['Special Education & Remedial Support Therapy', 'Rehabilitation'],
    ['Nutrition & Dietetics', 'Rehabilitation'], ['General Surgery', 'Surgical'],
]);
const filters = ['All', 'Medical', 'Surgical', 'Rehabilitation'];

function richTextLines(value) {
    return (value?.root?.children || []).map((block) => ({
        type: block.type,
        text: (block.children || []).map((child) => child.text || '').join(' ').trim(),
    })).filter((block) => block.text);
}

export default function DepartmentsDirectory({ departments = [], introContent }) {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState('');
    const dialogRef = useRef(null);
    const intro = richTextLines(introContent);
    const filtered = departments.filter((department) => (filter === 'All' || (categoriesByTitle.get(department.title) || 'Medical') === filter) && department.title.toLowerCase().includes(search.trim().toLowerCase()));
    return <>
        <section className="bg-white shadow-[0_4px_10px_#00000008]" aria-label="Filter departments">
            <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-6 px-16 py-6 max-[1100px]:flex-wrap max-[768px]:px-6 max-[580px]:px-4 max-[580px]:py-5">
                <div className="flex flex-wrap gap-3" aria-label="Department categories">
                    {filters.map((name) => <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)} className={`font-[family-name:var(--font-poppins)] cursor-pointer rounded-[40px] border transition-colors duration-300 ease-out hover:border-[#174c63] motion-reduce:transition-none px-8 py-[14px] text-[16px] font-semibold leading-[1.4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0474f] max-[768px]:px-[18px] max-[768px]:py-[10px] max-[768px]:text-[14px] ${filter === name ? 'border-[#174c63] bg-[#174c63] text-white' : 'border-[#e0e0e0] bg-[#eef4f7] text-[#555]'}`}>{name}</button>)}
                </div>
                <label className="flex w-[min(440px,100%)] items-center gap-3 rounded-[40px] border border-[#e0e0e0] px-6 py-[14px] text-[#555] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#d0474f]"><Search size={20} aria-hidden="true" /><span className="sr-only">Search departments</span><input className="font-[family-name:var(--font-poppins)] w-full min-w-0 border-0 bg-transparent p-0 text-[16px] leading-[1.4] outline-0" type="search" placeholder="Search Departments..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            </div>
        </section>
        <section className="px-16 py-20 max-[768px]:px-6 max-[768px]:py-12 max-[580px]:px-4 max-[580px]:py-10" aria-labelledby="departments-title">
            <div className="mx-auto max-w-[1792px]">
                <p className="flex items-center text-[20px] font-semibold uppercase leading-[1.4] text-[#d0474f] max-[768px]:text-[15px]">{intro.find((block) => block.type === 'paragraph')?.text || 'Our Specialties & Services'} <HeartbeatIcon /></p>
                <h2 id="departments-title" className="mt-3 mb-10 text-[clamp(30px,3vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b]">{intro.find((block) => block.type === 'heading')?.text || 'Your Partner in Health'}</h2>
                {filtered.length ? <div className="grid grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">{filtered.map((department) => <InfoCard key={department.id || department.title} title={department.title} description={department.description} icon={department.icon} variant="directory" onAction={() => { setSelected({ title: department.title, description: department.description }); dialogRef.current?.showModal(); }} />)}</div> : <p className="py-8 text-[#555]" role="status">No departments found. Try a different search or category.</p>}
            </div>
        </section>
        <DepartmentPopup dialogRef={dialogRef} selectedDepartment={selected} />
    </>;
}



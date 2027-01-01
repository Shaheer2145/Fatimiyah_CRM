'use client';

import { useMemo, useState } from 'react';
import CareerOpportunityCard from './CareerOpportunityCard';
import CareerSectionHeading from './CareerSectionHeading';

const filterOptions = [
    { id: 'all', label: 'All Departments' },
    { id: 'fullTime', label: 'Full-Time' },
    { id: 'karachi', label: 'Karachi' },
];

export default function CareerOpeningsSection({ section }) {
    const [activeFilters, setActiveFilters] = useState([]);
    const visibleOpenings = useMemo(() => (section?.jobs || []).filter((job) => {
        const schedule = job.schedule?.replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').trim().toLowerCase();
        return (!activeFilters.includes('fullTime') || schedule === 'full-time')
            && (!activeFilters.includes('karachi') || job.location?.toLowerCase() === 'karachi');
    }), [activeFilters, section?.jobs]);

    function toggleFilter(filterId) {
        if (filterId === 'all') {
            setActiveFilters([]);
            return;
        }
        setActiveFilters((current) => current.includes(filterId)
            ? current.filter((filter) => filter !== filterId)
            : [...current, filterId]);
    }

    return (
        <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="career-openings-heading">
            <div className="mx-auto max-w-[1792px]">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <CareerSectionHeading align="left" eyebrow={section?.eyebrow} title={section?.title} id="career-openings-heading" />
                        {section?.description && <p className="mt-3 max-w-[760px] text-sm font-semibold leading-6 text-[#2b2b2b] sm:text-base">{section.description}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2 lg:justify-end" role="group" aria-label="Filter job openings">
                        {filterOptions.map((filter) => {
                            const active = filter.id === 'all' ? activeFilters.length === 0 : activeFilters.includes(filter.id);
                            return (
                                <button
                                    key={filter.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => toggleFilter(filter.id)}
                                    className={`min-h-9 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0474f] ${active ? 'border-[#174c63] bg-[#174c63] text-white' : 'border-[#e0e3e7] bg-white text-[#2b2b2b] hover:border-[#174c63]/40'} motion-reduce:transition-none`}
                                >
                                    {filter.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
                <p className="sr-only" aria-live="polite">Showing {visibleOpenings.length} job openings</p>
                <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                    {visibleOpenings.map((job) => <CareerOpportunityCard key={job.id} item={job} />)}
                    {visibleOpenings.length === 0 && <p className="rounded-lg bg-white p-6 text-sm text-[#555]" role="status">No positions match these filters.</p>}
                </div>
            </div>
        </section>
    );
}

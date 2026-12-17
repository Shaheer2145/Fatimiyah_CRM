'use client';

import { useCallback, useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import HeartbeatIcon from '../HeartbeatIcon';
import DoctorCard from './DoctorCard';
import DoctorProfileModal from './DoctorProfileModal';

const availabilityOptions = ['Any Day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function cleanValue(value) {
    return typeof value === 'string' ? value.trim() : '';
}

export default function DoctorsDirectory({ doctors }) {
    const [filters, setFilters] = useState({ name: '', specialty: '', department: '', availability: '' });
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const specialties = useMemo(() => [...new Set(doctors.map((doctor) => cleanValue(doctor.specialty)).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [doctors]);
    const departments = useMemo(() => [...new Set(doctors.map((doctor) => cleanValue(doctor.department)).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [doctors]);

    const filteredDoctors = useMemo(() => {
        const query = searchTerm.trim().toLocaleLowerCase();
        return doctors.filter((doctor) => {
            const searchText = [doctor.name, doctor.title, doctor.specialty, doctor.department, ...(doctor.services || [])].join(' ').toLocaleLowerCase();
            const scheduleText = (doctor.schedule || []).map((slot) => `${slot.days || ''} ${slot.time || ''}`).join(' ').toLocaleLowerCase();
            return (!query || searchText.includes(query))
                && (!filters.specialty || doctor.specialty === filters.specialty)
                && (!filters.department || doctor.department === filters.department)
                && (!filters.availability || filters.availability === 'Any Day' || scheduleText.includes(filters.availability.toLocaleLowerCase().slice(0, 3)));
        });
    }, [doctors, filters, searchTerm]);

    const groupedDoctors = useMemo(() => {
        const groups = new Map();
        filteredDoctors.forEach((doctor) => {
            const groupName = doctor.department || doctor.specialty || 'Consultants';
            if (!groups.has(groupName)) groups.set(groupName, []);
            groups.get(groupName).push(doctor);
        });
        return [...groups.entries()];
    }, [filteredDoctors]);

    const closeProfile = useCallback(() => setSelectedDoctor(null), []);

    function submitSearch(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setFilters({
            name: formData.get('doctor-name')?.toString() || '',
            specialty: formData.get('specialty')?.toString() || '',
            department: formData.get('department')?.toString() || '',
            availability: formData.get('availability')?.toString() || '',
        });
        setSearchTerm(formData.get('doctor-name')?.toString() || '');
    }

    return (
        <>
            <section className="relative z-10 mx-auto mt-8 w-full max-w-[1792px] px-6 pb-10 sm:mt-12 sm:px-10 lg:mt-[60px] lg:px-16" aria-labelledby="doctor-search-title">
                <form onSubmit={submitSearch} className="rounded-2xl bg-white px-5 py-8 shadow-[0_12px_40px_rgba(19,58,75,0.07)] sm:px-8 sm:py-10 lg:px-10 lg:py-11">
                    <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.06em] text-[#d0474f] sm:text-base">Find a Doctor <span className="text-lg leading-none" aria-hidden="true">〰</span></p>
                    <h2 id="doctor-search-title" className="mt-2 text-3xl font-semibold leading-tight text-[#292929] sm:text-4xl lg:text-[48px]">Search Our Specialists</h2>

                    <div className="mt-7 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-[1.15fr_1.15fr_1.15fr_1.15fr_auto]">
                        <label className="block min-w-0 text-xs font-semibold text-[#6b6b6b]">
                            Doctor Name
                            <span className="relative mt-1.5 block">
                                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6b6b]" aria-hidden="true" />
                                <input name="doctor-name" type="search" placeholder="Search by doctor name..." defaultValue={filters.name} className="h-12 w-full rounded-lg border border-[#dbe4e9] bg-[#fbfbfb] pl-9 pr-3 text-sm font-normal text-[#292929] outline-none transition-colors placeholder:text-[#79838b] focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" />
                            </span>
                        </label>
                        <label className="block min-w-0 text-xs font-semibold text-[#6b6b6b]">
                            Specialization
                            <span className="relative mt-1.5 block">
                                <select name="specialty" defaultValue={filters.specialty} className="h-12 w-full appearance-none rounded-lg border border-[#dbe4e9] bg-[#fbfbfb] py-0 pl-3 pr-10 text-sm font-normal text-[#292929] outline-none transition-colors focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15">
                                    <option value="">All Specialties</option>
                                    {specialties.map((specialty) => <option key={specialty} value={specialty}>{specialty}</option>)}
                                </select>
                                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#292929]" aria-hidden="true" />
                            </span>
                        </label>
                        <label className="block min-w-0 text-xs font-semibold text-[#6b6b6b]">
                            Department
                            <span className="relative mt-1.5 block">
                                <select name="department" defaultValue={filters.department} className="h-12 w-full appearance-none rounded-lg border border-[#dbe4e9] bg-[#fbfbfb] py-0 pl-3 pr-10 text-sm font-normal text-[#292929] outline-none transition-colors focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15">
                                    <option value="">All Departments</option>
                                    {departments.map((department) => <option key={department} value={department}>{department}</option>)}
                                </select>
                                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#292929]" aria-hidden="true" />
                            </span>
                        </label>
                        <label className="block min-w-0 text-xs font-semibold text-[#6b6b6b]">
                            Availability
                            <span className="relative mt-1.5 block">
                                <select name="availability" defaultValue={filters.availability} className="h-12 w-full appearance-none rounded-lg border border-[#dbe4e9] bg-[#fbfbfb] py-0 pl-3 pr-10 text-sm font-normal text-[#292929] outline-none transition-colors focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15">
                                    <option value="">Any Day</option>
                                    {availabilityOptions.slice(1).map((day) => <option key={day} value={day}>{day}</option>)}
                                </select>
                                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#292929]" aria-hidden="true" />
                            </span>
                        </label>
                        <button type="submit" className="inline-flex h-12 items-center justify-center rounded-lg border-0 bg-[#d0474f] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#bd3c45] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#174c63]">Search</button>
                    </div>
                </form>
            </section>

            <section className="mx-auto w-full max-w-[1792px] px-6 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-14 lg:px-16 lg:pt-36" aria-labelledby="clinical-team-title">
                <header className="mb-10 text-center sm:mb-14">
                    <p className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">Our Consultants <HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
                    <h2 id="clinical-team-title" className="text-3xl font-semibold leading-tight text-[#2b2b2b] sm:text-4xl lg:text-5xl">Meet Our Clinical Team</h2>
                </header>
                <div className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
                    {groupedDoctors.map(([department, groupDoctors]) => (
                        <section key={department} aria-label={department}>
                            <h3 className="mb-5 text-2xl font-semibold leading-tight text-[#174c63] sm:mb-6 sm:text-[28px]">{department}</h3>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
                                {groupDoctors.map((doctor) => (
                                    <DoctorCard key={doctor.id} doctor={doctor} onViewProfile={setSelectedDoctor} />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
                {!filteredDoctors.length && <p className="rounded-xl border border-[#dbe4e9] bg-white px-5 py-8 text-center text-sm text-[#65727e]">No doctors match these filters. Try changing your search.</p>}
            </section>

            <DoctorProfileModal key={selectedDoctor?.id || 'closed-profile'} doctor={selectedDoctor} onClose={closeProfile} />
        </>
    );
}

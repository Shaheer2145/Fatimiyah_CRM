'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import DonorStoryCard from '../components/Donate/DonorStoryCard';

const recognitionTiers = [
    {
        name: 'Platinum',
        description: 'A lasting legacy of compassion.',
        entries: [
            { initials: 'FK', category: 'With gratitude', donorName: 'Fatima Khan', message: 'For a community where care comes first.' },
            { initials: 'RF', category: 'A family tribute', donorName: 'The Rahman Family', message: 'Together in the spirit of giving.' },
            { category: 'Forever remembered', donorName: 'In memory of a loving mother', message: 'A life of kindness, a legacy of care.', tribute: true },
        ],
    },
    {
        name: 'Gold',
        description: 'Generosity that brings us together.',
        entries: [
            { initials: 'AR', category: 'In support of care', donorName: 'Ahmed Raza', message: 'With hope for every patient and family.' },
            { category: 'In honour of loved ones', donorName: 'A tribute to our parents', message: 'Honouring the care you have always given.', tribute: true },
            { initials: 'MH', category: 'Giving together', donorName: 'Maryam & Hassan', message: 'A shared commitment to compassion.' },
        ],
    },
    {
        name: 'Silver',
        description: 'Every act of kindness belongs.',
        entries: [
            { initials: 'AH', category: 'With heartfelt thanks', donorName: 'Ali Hassan', message: 'A small gesture, given with a full heart.' },
            { initials: 'NF', category: 'In honour of our family', donorName: 'The Noor Family', message: 'May kindness continue for generations.' },
            { category: 'An anonymous tribute', donorName: 'A friend of the hospital', message: 'Given quietly, with compassion.', tribute: true },
        ],
    },
];

const filters = ['All tributes', 'Platinum', 'Gold', 'Silver'];

export default function WallOfHonourDirectory() {
    const [activeFilter, setActiveFilter] = useState('All tributes');
    const [query, setQuery] = useState('');
    const normalizedQuery = query.trim().toLowerCase();

    const visibleTiers = recognitionTiers
        .filter((tier) => activeFilter === 'All tributes' || tier.name === activeFilter)
        .map((tier) => ({
            ...tier,
            entries: tier.entries.filter((entry) => !normalizedQuery || [entry.category, entry.donorName, entry.message, tier.name].some((value) => value.toLowerCase().includes(normalizedQuery))),
        }))
        .filter((tier) => tier.entries.length > 0);
    const visibleCount = visibleTiers.reduce((count, tier) => count + tier.entries.length, 0);

    return (
        <section id="wall-directory" className="scroll-mt-6 bg-[#174c63] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-16 lg:py-20" aria-labelledby="wall-directory-heading">
            <div className="mx-auto max-w-[1792px]">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <header>
                        <p className="text-xs font-semibold uppercase tracking-[.12em] text-white/80">A Community of Compassion</p>
                        <h2 id="wall-directory-heading" className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">Every name tells a story of giving.</h2>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">Explore individual, family and remembrance tributes across our recognition categories.</p>
                    </header>
                    <p className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/90">Illustrative wall <span className="px-2" aria-hidden="true">·</span> Not a donor directory</p>
                </div>

                <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap gap-2" aria-label="Filter tributes by recognition level">
                        {filters.map((filter) => {
                            const selected = activeFilter === filter;
                            return <button key={filter} type="button" aria-pressed={selected} onClick={() => setActiveFilter(filter)} className={`min-h-10 rounded-md border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${selected ? 'border-white bg-white text-[#174c63]' : 'border-white/30 bg-transparent text-white hover:bg-white/10'}`}>{filter}</button>;
                        })}
                    </div>
                    <label className="flex min-h-11 w-full items-center gap-3 rounded-md border border-[#dce6ea] bg-white px-4 text-[#174c63] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white md:max-w-[440px]">
                        <Search size={17} aria-hidden="true" />
                        <span className="sr-only">Search a name or tribute</span>
                        <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search a name or tribute" className="min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-sm text-[#24343c] shadow-none outline-none ring-0 placeholder:text-[#7b898f] focus:border-0 focus:shadow-none focus:outline-none focus:ring-0 focus-visible:outline-none" />
                    </label>
                </div>

                <p className="sr-only" role="status">Showing {visibleCount} illustrative {visibleCount === 1 ? 'tribute' : 'tributes'}</p>
                <div className="mt-8 space-y-9">
                    {visibleTiers.map((tier) => (
                        <section key={tier.name} aria-labelledby={`tier-${tier.name.toLowerCase()}-heading`}>
                            <div className="mb-4 flex items-center gap-3">
                                <h3 id={`tier-${tier.name.toLowerCase()}-heading`} className="shrink-0 text-lg font-semibold">{tier.name}</h3>
                                <span className="h-px w-10 bg-white/40" aria-hidden="true" />
                                <p className="text-xs text-white/75">{tier.description}</p>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {tier.entries.map((entry) => <DonorStoryCard key={`${tier.name}-${entry.donorName}`} {...entry} recognition={tier.name} variant="directory" metaLabel="Illustrative example" />)}
                            </div>
                        </section>
                    ))}
                    {visibleCount === 0 && <p className="rounded-lg border border-white/20 bg-white/5 px-5 py-8 text-center text-sm text-white/85">No tributes match that search. Try another name or tribute.</p>}
                </div>

                <div className="mt-7 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs leading-5 text-white/75 sm:flex-row sm:items-start sm:justify-between">
                    <p className="max-w-4xl">All names, monograms and messages shown are illustrative examples, not actual hospital donors or endorsements. They demonstrate how recognition and personal tributes could appear.</p>
                    <p className="shrink-0">Showing {visibleCount} illustrative {visibleCount === 1 ? 'tribute' : 'tributes'}</p>
                </div>
            </div>
        </section>
    );
}

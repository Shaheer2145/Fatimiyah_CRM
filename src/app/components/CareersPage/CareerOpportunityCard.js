import { Clock3, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { applicationEmail } from './careerData';

function getApplicationHref(title) {
    return `mailto:${applicationEmail}?subject=${encodeURIComponent(`Application - ${title}`)}`;
}

function OpeningCard({ item }) {
    const tags = [item.department, item.schedule, item.location, item.experience, item.credential].filter(Boolean);

    return (
        <article className="group flex h-full flex-col rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_14px_#0000000d] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#174c63]/25 hover:shadow-[0_12px_28px_#174c6318] focus-within:-translate-y-1 focus-within:shadow-[0_12px_28px_#174c6318] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
            <h3 className="text-base font-semibold leading-snug text-[#2b2b2b] sm:text-lg">{item.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Position details">
                {tags.map((tag) => <li className="rounded-full bg-[#f1f3f5] px-2.5 py-1 text-xs leading-none text-[#52606b]" key={tag}>{tag}</li>)}
            </ul>
            <p className="mt-4 text-sm leading-6 text-[#555]">{item.description}</p>
            <Link
                href={getApplicationHref(item.title)}
                className="mt-auto inline-flex min-h-9 self-end items-center justify-center gap-1 rounded-md bg-[#d0474f] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b83c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none"
                aria-label={`Apply for ${item.title}`}
            >
                Apply Now <span aria-hidden="true">→</span>
            </Link>
        </article>
    );
}

function InternshipCard({ item }) {
    return (
        <article className="group flex h-full flex-col rounded-xl bg-white p-5 shadow-[0_4px_14px_#0000000d] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_#174c6318] focus-within:-translate-y-1 focus-within:shadow-[0_12px_28px_#174c6318] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
            <h3 className="text-lg font-semibold leading-snug text-[#2b2b2b]">{item.title}</h3>
            <span className="mt-3 w-fit rounded bg-[#e8f1f6] px-2.5 py-1 text-xs font-medium text-[#174c63]">{item.field}</span>
            <ul className="mt-4 grid gap-2 text-sm text-[#555]">
                <li className="flex items-center gap-2"><Clock3 aria-hidden="true" size={15} className="shrink-0 text-[#174c63]" />{item.duration}</li>
                <li className="flex items-start gap-2"><GraduationCap aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-[#174c63]" /><span>{item.eligibility}</span></li>
            </ul>
            <Link
                href={getApplicationHref(item.title)}
                className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-semibold text-[#d0474f] transition-colors hover:text-[#b83c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]"
                aria-label={`Apply for ${item.title}`}
            >
                Apply Now <span aria-hidden="true">→</span>
            </Link>
        </article>
    );
}

export default function CareerOpportunityCard({ item, variant = 'opening' }) {
    return variant === 'internship' ? <InternshipCard item={item} /> : <OpeningCard item={item} />;
}

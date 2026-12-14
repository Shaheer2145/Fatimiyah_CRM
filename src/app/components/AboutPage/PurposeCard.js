import { Compass, Eye } from 'lucide-react';

const icons = { mission: Compass, vision: Eye };

export default function PurposeCard({ kind, title, statements }) {
    const Icon = icons[kind];

    return (
        <article className="rounded-xl bg-white p-6 shadow-[0_8px_22px_#0000000b] sm:p-8">
            <div className="mb-4 flex items-center gap-3">
                <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-[#d0474f]" strokeWidth={1.6} />
                <h3 className="text-xl font-semibold text-[#2b2b2b] sm:text-2xl">{title}</h3>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#555]">
                {statements.map((statement) => <li key={statement}>{statement}</li>)}
            </ul>
        </article>
    );
}

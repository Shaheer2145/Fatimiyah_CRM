import Image from '../SiteImage';

export default function PurposeCard({ title, statements, icon }) {
    return (
        <article className="rounded-xl bg-white p-6 shadow-[0_8px_22px_#0000000b] sm:p-8">
            <div className="mb-4 flex items-center gap-3">
                {icon?.url && <Image src={icon.url} alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" />}
                <h3 className="text-xl font-semibold text-[#2b2b2b] sm:text-2xl">{title}</h3>
            </div>
            {statements.length > 0 && <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#555]">
                {statements.map((statement, index) => <li key={`${statement}-${index}`}>{statement}</li>)}
            </ul>}
        </article>
    );
}

export default function MilestoneTimeline({ milestones }) {
    return (
        <ol className="mt-8 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Fatimiyah Hospital milestones">
            {milestones.map(({ year, description }) => (
                <li key={year} className="min-h-[112px] rounded-lg border-l-4 border-l-[#174c63] bg-white px-5 py-4 shadow-[0_4px_14px_#0000000a]">
                    <h3 className="text-lg font-bold leading-tight text-[#174c63]">{year}</h3>
                    <p className="mt-2 text-sm leading-5 text-[#555]">{description}</p>
                </li>
            ))}
        </ol>
    );
}

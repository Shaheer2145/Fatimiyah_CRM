const tierMarker = {
    Silver: 'bg-[#8899a3]',
    Gold: 'bg-[#c49a59]',
    Platinum: 'bg-[#5a8396]',
};

export default function DonationCategoryCard({ name, amount, description, layout = 'centered' }) {
    const horizontal = layout === 'horizontal';

    return (
        <article className={`rounded-lg border border-[#e5ebef] bg-white p-5 shadow-[0_3px_12px_rgba(23,76,99,.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(23,76,99,.09)] motion-reduce:transform-none motion-reduce:transition-none ${horizontal ? 'text-left' : 'text-center'}`}>
            <div className={horizontal ? 'flex items-center justify-between gap-4' : ''}>
                <h3 className={`font-semibold text-[#174c63] ${horizontal ? 'flex min-w-0 items-center gap-2 text-sm' : 'text-base'}`}>
                    {horizontal && <span className={`h-4 w-1 shrink-0 rounded-full ${tierMarker[name] || tierMarker.Platinum}`} aria-hidden="true" />}
                    {name}
                </h3>
                <p className={`font-semibold text-[#d0474f] ${horizontal ? 'shrink-0 text-xs sm:text-sm' : 'mt-1 text-xs'}`}>
                    PKR {amount}{!horizontal && <span className="font-normal"> / Amount</span>}
                </p>
            </div>
            <p className={`${horizontal ? 'mt-3 text-xs leading-5' : 'mt-3 text-sm leading-6'} text-[#59666d]`}>{description}</p>
        </article>
    );
}

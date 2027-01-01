import Image from '../SiteImage';

export default function LeadershipCard({ person }) {
    return (
        <article className="group overflow-hidden rounded-xl bg-white shadow-[0_5px_18px_#00000010] transition-shadow duration-300 hover:shadow-[0_12px_28px_#00000018] motion-reduce:transition-none">
            <div className="relative aspect-[3/2] overflow-hidden bg-[#eef2f5]">
                <Image
                    src={person.image}
                    alt={person.imageAlt || person.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                />
            </div>
            <div className="p-4 sm:p-5">
                <h3 className="text-lg font-semibold leading-snug text-[#2b2b2b]">{person.name}</h3>
                <p className="mt-1 text-sm text-[#555]">{person.role}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-[#d0474f]">{person.department}</p>
            </div>
        </article>
    );
}

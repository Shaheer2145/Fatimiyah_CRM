import Image from '../SiteImage';

export default function FacilityCard({ facility }) {
    return (
        <article className="group overflow-hidden rounded-xl bg-white shadow-[0_5px_18px_#00000010] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_#00000018] motion-reduce:transform-none motion-reduce:transition-none">
            <div className="relative aspect-[1.85] overflow-hidden bg-[#eef2f5]">
                <Image src={facility.image} alt={facility.imageAlt || facility.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />
            </div>
            <div className="p-4 sm:p-5">
                <h3 className="text-lg font-semibold leading-snug text-[#2b2b2b]">{facility.title}</h3>
                <p className="mt-2 text-sm leading-5 text-[#555]">{facility.description}</p>
            </div>
        </article>
    );
}

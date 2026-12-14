import Image from '../SiteImage';
import Link from 'next/link';

export default function HealthPackageCard({ title, description, icon, tests }) {
    return <article className="flex min-w-0 min-h-[555px] flex-col items-start rounded-[16px] bg-white px-6 py-8 shadow-[0_4px_24px_#00000014] transition-[transform,box-shadow] duration-200 hover:-translate-y-[5px] hover:shadow-[0_12px_28px_#174c631f] focus-within:-translate-y-[5px] focus-within:shadow-[0_12px_28px_#174c631f] max-[768px]:min-h-0 motion-reduce:transform-none motion-reduce:transition-none">
        <Image src={icon} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
        <h3 className="mt-4 text-[28px] font-medium leading-[1.3] text-[#2b2b2b] max-[768px]:text-[24px]">{title}</h3>
        <p className="mt-3 text-[16px] leading-normal text-[#555]">{description}</p>
        <div className="mt-5 w-full border-t border-[#e5ebf0] pt-4">
            <h4 className="mb-[14px] text-[16px] font-semibold text-[#555]">Includes:</h4>
            <ul className="grid gap-[14px] pl-[30px]">{tests.map((test) => <li className="text-[16px] leading-[1.4] text-[#555] max-[768px]:text-[15px]" key={test}>{test}</li>)}</ul>
        </div>
        <Link href="/schedule" className="mt-auto flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#174c63] px-4 py-[10px] text-[14px] font-semibold text-white no-underline transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#123d50] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#d0474f] motion-reduce:transform-none motion-reduce:transition-none">Book a Test Now</Link>
    </article>;
}

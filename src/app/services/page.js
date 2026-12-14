import Link from 'next/link';

export const metadata = {
    title: '24/7 Services | Fatimiyah Hospital',
    description: 'Learn about the services available at Fatimiyah Hospital.',
};

export default function ServicesPage() {
    return (
        <main className="mx-auto max-w-[960px] px-[24px] py-[80px]">
            <h1 className="text-[36px] font-semibold text-[#174c63]">24/7 Services</h1>
            <p className="mt-[16px] text-[16px]">More information about our services is coming soon.</p>
            <Link href="/contact" className="mt-[24px] inline-block text-[#174c63] underline">Contact Us</Link>
        </main>
    );
}

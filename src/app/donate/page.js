
export const metadata = {
    title: 'Donate | Fatmiyah Hospital',
    description: 'Support our cause by donating to Fatmiyah Hospital.',
};

export default function DonatePage() {
    return (
        <main className="mx-auto max-w-[960px] px-[24px] py-[80px]">
            <h1 className="text-[36px] font-semibold text-[#174c63]">Donate</h1>
            <p className="mt-[16px] text-[16px]">Donation information is currently unavailable. Please contact Fatimiyah Hospital for assistance.</p>
            <a href="mailto:contact@fh.org.pk" className="mt-[24px] inline-block text-[#174c63] underline">contact@fh.org.pk</a>
        </main>
    );
}

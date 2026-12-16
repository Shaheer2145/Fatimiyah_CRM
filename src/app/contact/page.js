
import ContactUs from "../components/ContactUS/ContactUs";

export const metadata = { title: 'Contact Us | Fatimiyah Hospital', description: 'Contact Fatimiyah Hospital in Karachi by phone or email, or find our address.' };

async function getPageData() {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/pages/69b27fd16d8bd98f95f20f3f?depth=3&draft=false&locale=undefined&trash=false`, {
        next: { revalidate: 60 } // Cache for 60 seconds
    });
    if (!res.ok) return null;
    return res.json();
}

export default async function contactPage() {
    const data = await getPageData();

    if (!data) return <div>Error loading page content.</div>;

    return <ContactUs contactData={data} />;
}

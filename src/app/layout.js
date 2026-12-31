import './globals.css';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import SiteScrollAnimations from './components/SiteScrollAnimations';
import { inter, poppins } from './fonts';
import { getGlobalBySlug } from '../lib/cms/client';
import { globalSlugs } from '../lib/cms/globalSlugs';

export const metadata = {
    metadataBase: new URL('https://fh.org.pk'),
    applicationName: 'Fatimiyah Hospital',
    title: 'Fatimiyah Hospital Karachi',
    description: 'Fatimiyah Hospital provides accessible healthcare, specialist services, diagnostics and community support in Karachi, Pakistan.',
    openGraph: {
        type: 'website',
        locale: 'en_PK',
        siteName: 'Fatimiyah Hospital',
    },
    robots: process.env.VERCEL_ENV === 'preview'
        ? { index: false, follow: false }
        : { index: true, follow: true },
};

export default async function RootLayout({ children }) {
    const [headerData, footerData] = await Promise.all([
        getGlobalBySlug(globalSlugs.header),
        getGlobalBySlug(globalSlugs.footer),
    ]);

    return (
        <html lang="en-PK" className={`${inter.variable} ${poppins.variable} overflow-x-clip`}>
            <body>
                <Header data={headerData} contactData={footerData?.address} />
                <SiteScrollAnimations />
                {children}
                <Footer data={footerData} />
            </body>
        </html>
    );
}

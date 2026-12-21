// import './globals.css'

// import Header from './components/Header/Header'
// import Footer from './components/Footer/Footer'
// import SiteScrollAnimations from './components/SiteScrollAnimations'
// import getGlobals from "../lib/getGlobal";
// import { inter, poppins } from './fonts'

// export const metadata = {
//     metadataBase: new URL('https://fh.org.pk'),
//     applicationName: 'Fatimiyah Hospital',
//     title: 'Fatimiyah Hospital Karachi',
//     description: 'Fatimiyah Hospital provides accessible healthcare, specialist services, diagnostics and community support in Karachi, Pakistan.',
//     openGraph: {
//         type: 'website',
//         locale: 'en_PK',
//         siteName: 'Fatimiyah Hospital',
//     },
//     robots: process.env.VERCEL_ENV === 'preview'
//         ? { index: false, follow: false }
//         : { index: true, follow: true },
// }

// export default async function RootLayout({ children }) {
//     const [headerData, footerData] = await Promise.all([
//         getGlobals('header'),
//         getGlobals('footer'),
//     ]);

//     return (
//         <html lang="en-PK" className={`${inter.variable} ${poppins.variable} overflow-x-clip`}>
//             <body>
//                 <Header />
//                 <SiteScrollAnimations />
//                 {children}
//                 <Footer />
//             </body>
//         </html>
//     )
// }
















import './globals.css';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import SiteScrollAnimations from './components/SiteScrollAnimations';
import { inter, poppins } from './fonts';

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

export default function RootLayout({ children }) {
    return (
        <html lang="en-PK" className={`${inter.variable} ${poppins.variable} overflow-x-clip`}>
            <body>
                <Header />
                <SiteScrollAnimations />
                {children}
                <Footer />
            </body>
        </html>
    );
}

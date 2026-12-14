import './globals.css'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import getGlobals from "../lib/getGlobal";
import { inter, poppins } from './fonts'





export default async function RootLayout({ children }) {
    const headerData = await getGlobals('header');
    const footerData = await getGlobals('footer');

    return (
        <html lang="en" className={`${inter.variable} ${poppins.variable} overflow-x-clip`}>
            <body>
                <Header headerData={headerData} />
                {children}
                <Footer footerData={footerData} />
            </body>
        </html>
    )
}

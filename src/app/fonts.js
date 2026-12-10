import localFont from 'next/font/local'

export const inter = localFont({
    src: '../../public/fonts/inter-latin.woff2',
    variable: '--font-inter',
    display: 'swap',
    weight: '100 900',
})

export const poppins = localFont({
    src: [
        { path: '../../public/fonts/poppins-light-latin.woff2', weight: '300', style: 'normal' },
        { path: '../../public/fonts/poppins-regular-latin.woff2', weight: '400', style: 'normal' },
        { path: '../../public/fonts/poppins-medium-latin.woff2', weight: '500', style: 'normal' },
        { path: '../../public/fonts/poppins-semibold-latin.woff2', weight: '600', style: 'normal' },
        { path: '../../public/fonts/poppins-bold-latin.woff2', weight: '700', style: 'normal' },
        { path: '../../public/fonts/poppins-extrabold-latin.woff2', weight: '800', style: 'normal' },
        { path: '../../public/fonts/poppins-black-latin.woff2', weight: '900', style: 'normal' },
    ],
    variable: '--font-poppins',
    display: 'swap',
})

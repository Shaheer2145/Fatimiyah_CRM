// /** @type {import('next').NextConfig} */
// const cmsUrl = process.env.NEXT_PUBLIC_API_URL;
// const cmsImagePattern = cmsUrl
//   ? (() => {
//       const url = new URL(cmsUrl);
//       return {
//         protocol: url.protocol.replace(':', ''),
//         hostname: url.hostname,
//         port: url.port,
//         pathname: '/api/media/file/**',
//       };
//     })()
//   : null;

// const nextConfig = {
//   /* config options here */

//   // If you are deploying to a static host (like GitHub Pages), uncomment the next line:
//   // output: 'export',

//   images: {
//     remotePatterns: [
//       {
//         protocol: 'http',
//         hostname: 'localhost',
//         port: '3000',
//         pathname: '/api/media/file/**',
//       },
//       {
//         protocol: 'http',
//         hostname: '127.0.0.1',
//         port: '3000',
//         pathname: '/api/media/file/**',
//       },
//       ...(cmsImagePattern ? [cmsImagePattern] : []),
//     ],
//   },
// };


// export default nextConfig;















/** @type {import('next').NextConfig} */

const cmsUrl = process.env.CMS_API_URL;

const cmsImagePattern = cmsUrl
  ? (() => {
    const normalizedUrl = cmsUrl.startsWith('http')
      ? cmsUrl
      : `https://${cmsUrl}`;

    const url = new URL(normalizedUrl);

    return {
      protocol: url.protocol.replace(':', ''),
      hostname: url.hostname,
      port: url.port,
      pathname: '/api/media/file/**',
    };
  })()
  : null;

const cmsBaseUrl = cmsUrl
  ? new URL(cmsUrl.startsWith('http') ? cmsUrl : `https://${cmsUrl}`).origin
  : null;

const nextConfig = {
  async rewrites() {
    if (!cmsBaseUrl) return [];

    return [
      {
        source: '/cms-media/:path*',
        destination: `${cmsBaseUrl}/api/media/file/:path*`,
      },
    ];
  },
  images: {
    localPatterns: [
      { pathname: '/cms-media/**' },
      { pathname: '/**', search: '' },
    ],
    remotePatterns: [
      ...(cmsImagePattern ? [cmsImagePattern] : []),
    ],
  },
};

export default nextConfig;


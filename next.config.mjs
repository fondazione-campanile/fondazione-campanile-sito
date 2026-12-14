/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/donazioni.html', destination: '/donazioni', permanent: true },
      { source: '/carta-servizi.html', destination: '/carta-servizi', permanent: true },
      { source: '/informativa-privacy.html', destination: '/informativa-privacy', permanent: true },
      { source: '/in-costruzione.html', destination: '/', permanent: true },
      { source: '/404.html', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
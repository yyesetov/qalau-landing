/** @type {import('next').NextConfig} */

import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  basePath: '/about',
  output: 'standalone',
  
  images: {
    // unoptimized: true,
  },
};

export default withNextIntl(nextConfig);

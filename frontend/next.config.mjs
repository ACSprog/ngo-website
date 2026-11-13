/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // static site for Firebase Hosting
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;

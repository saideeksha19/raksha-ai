/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep bundle stable for Vercel; service worker is served from /public/sw.js
};
export default nextConfig;

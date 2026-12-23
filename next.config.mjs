/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The homepage is the Google Docs-style portfolio, a static page in public/portfolio/.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/portfolio/index.html' }],
    }
  },
}

export default nextConfig

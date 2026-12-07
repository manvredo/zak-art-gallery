/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // The old vita page is gone, its content lives on /about
  async redirects() {
    return [{ source: '/vita', destination: '/about', permanent: true }]
  },
  outputFileTracingRoot: __dirname,
  // Fonts and logo are read from disk when the webhook builds the invoice PDF
  outputFileTracingIncludes: {
    '/api/webhook': ['./app/lib/invoice/fonts/*', './app/lib/invoice/logo.png'],
  },
}

module.exports = nextConfig
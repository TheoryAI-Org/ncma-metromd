/**
 * Where ncmametromd.org/donate sends visitors: the chapter's PayPal donation
 * campaign. Change it here to switch campaigns; the Donate Now button on
 * /sponsors links to /donate, so it follows automatically.
 */
const DONATE_DESTINATION = 'https://www.paypal.com/donate?campaign_id=4DE8PKGEV23TJ'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.evbuc.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // The redesign folds "Why join NCMA" into the chapter page; keep old links working.
      {
        source: '/why-join',
        destination: '/about#why-join',
        permanent: true,
      },
      // Temporary (307), so browsers do not cache the campaign link and a new
      // campaign takes effect immediately.
      {
        source: '/donate',
        destination: DONATE_DESTINATION,
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig

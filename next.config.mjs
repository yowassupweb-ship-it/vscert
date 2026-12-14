/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  devIndicators: false,
  outputFileTracingRoot: process.cwd(),
  env: {
    NEXT_PUBLIC_REQUESTS_ENABLED: process.env.CERT_WEBHOOK_URL && process.env.CERT_MANAGER_EMAIL ? "1" : "0",
  },
};

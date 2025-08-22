/**** @type {import('next').NextConfig} */
const allowed = process.env.NEXT_DEV_ALLOWED_ORIGIN
  ? [process.env.NEXT_DEV_ALLOWED_ORIGIN]
  : undefined;

const nextConfig = {
  reactStrictMode: true,
  ...(allowed ? { allowedDevOrigins: allowed } : {}),
};

module.exports = nextConfig;

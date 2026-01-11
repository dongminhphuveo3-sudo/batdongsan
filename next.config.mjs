/** @type {import('next').NextConfig} */
const nextConfig = {
    // Bật logging để dễ debug server actions
    experimental: {
        serverActions: {
            bodySizeLimit: '2mb',
        },
    },
};

export default nextConfig;

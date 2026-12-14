import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["cataplasma-ui-kit"],
  experimental: {
    // Default worker pool is cores-1 (15 here). That leaves only one core free
    // and has triggered `Jest worker encountered N child process exceptions,
    // exceeding retry limit` during `next build`'s TypeScript-check/page-data
    // workers under load. Scale workers by available memory instead of a flat
    // cores-1 count.
    memoryBasedWorkersCount: true,
  },
};

export default nextConfig;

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
    // Next 16's dev-time server/client boundary validation runs in a worker
    // thread (`maxRetries: 0`, respawned on crash) that has been crashing
    // repeatedly on this machine under Turbopack, surfacing as "Jest worker
    // encountered N child process exceptions, exceeding retry limit" on
    // navigation. It's a dev-only lint-like check, not required for the app
    // to run or build, so disable it rather than chase the underlying crash.
    devValidationWorker: false,
  },
};

export default nextConfig;

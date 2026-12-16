import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["cataplasma-ui-kit"],
  // Lets the dev server be reached from another device on the LAN (e.g.
  // testing on a phone). Without this, Next.js blocks cross-origin dev
  // asset/HMR requests from any origin other than localhost, which breaks
  // client JS (menus, sliders) even though the page itself loads fine.
  allowedDevOrigins: ["192.168.1.66"],
  experimental: {
    // Default worker pool is cores-1 (15 here). That leaves only one core free
    // and has triggered `Jest worker encountered N child process exceptions,
    // exceeding retry limit` during `next build`'s TypeScript-check/page-data
    // workers under load. Scale workers by available memory instead of a flat
    // cores-1 count.
    memoryBasedWorkersCount: true,
    // Next 16's dev-time server/client boundary validation runs in a worker
    // thread; dev-only lint-like check, not required for the app to run or
    // build, so leaving it off avoids one more moving part.
    devValidationWorker: false,
    // The real source of "Jest worker encountered 2 child process exceptions,
    // exceeding retry limit": `getStaticPathsWorker` in next-dev-server.js
    // runs `generateStaticParams` (used by app/shop/[illustration]/page.tsx)
    // in a real OS child process with `maxRetries: 1` — 2 failures trips the
    // limit exactly. That child process has been getting killed on this
    // machine. Forcing it (and other dev workers) onto worker_threads instead
    // keeps it inside the parent process rather than a separately killable
    // one.
    workerThreads: true,
  },
};

export default nextConfig;

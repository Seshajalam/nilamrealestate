const pagesBuild = process.env.GITHUB_PAGES === "true";
const config = {
  ...(pagesBuild && { output: "export", trailingSlash: true }),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  experimental: { workerThreads: process.env.NEXT_BUILD_WORKER_THREADS === "1", webpackBuildWorker: false, cpus: 2 },
};
export default config;

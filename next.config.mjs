import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  output: "export",
  basePath: "/AhmedEbeedy",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: projectDirectory,
};

export default nextConfig;

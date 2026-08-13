import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exporta o site como arquivos HTML estáticos na pasta `out/`,
  // para acesso fácil sem precisar de servidor Node.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;

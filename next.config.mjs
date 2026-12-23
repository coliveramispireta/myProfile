/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Rutas del portafolio anterior.
  async redirects() {
    return [
      { source: "/resume", destination: "/#experiencia", permanent: true },
      { source: "/projects", destination: "/#proyectos", permanent: true },
      { source: "/services", destination: "/#aporte", permanent: true },
      { source: "/contact", destination: "/#contacto", permanent: true },
    ];
  },
};

export default nextConfig;

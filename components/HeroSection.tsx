// src/app/page.tsx

import ServicesSection from '../components/ServicesSection';
// Importante: Si tienes 'import HeroSection from ...', ¡bórralo!
// Estamos integrando el código del héroe directamente aquí.

// Color principal de la marca (Rojo Vino/Deep Wine) para la sombra del texto principal
const deepWine = '#5c0017';

export default function Home() {
    return (
        // Estructura principal, usa clases de Tailwind
        <main className="min-h-screen bg-[#f5f0f7]">

            {/* HEADER y NAVEGACIÓN con Tailwind (Se mantiene intacto) */}
            <header className="bg-gradient-to-r from-[#c69af6] to-[#9e64d5] p-6 shadow-xl">
                <nav className="flex justify-between items-center max-w-6xl mx-auto">
                    <div className="text-3xl font-bold tracking-wider text-white" style={{ fontFamily: 'var(--font-lora)' }}>
                        Styling by Mariely
                    </div>
                    <div className="flex gap-6 text-lg">
                        <a href="#servicios" className="text-white hover:text-white/80 transition-colors">Servicios</a>
                        <a href="#galeria" className="text-white hover:text-white/80 transition-colors">Galería</a>
                        <a href="https://wa.me/529999999999" target="_blank" className="font-bold text-white hover:text-white/90 transition-colors">WhatsApp</a>
                    </div>
                </nav>
            </header>

            {/* 🔑 HERO SECTION (Banner) - AHORA INTEGRADO Y AJUSTADO */}
            <div
                className="h-[70vh] flex items-center justify-center text-center relative overflow-hidden"
                style={{
                    // Color de fondo primario (para el efecto overlay pálido)
                    backgroundColor: '#f5f0f7',

                    // Imagen de Fondo que cubre el espacio
                    backgroundImage: "url('/img/banner.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',

                    // Efecto de opacidad/blend para que la imagen se vea sutil (pálida)
                    backgroundBlendMode: 'overlay',
                }}
            >
                {/* Título de la marca centrado con sombra para destacar */}
                <h1
                    className="text-7xl sm:text-8xl font-extrabold tracking-wider leading-none relative z-10"
                    style={{
                        fontFamily: 'var(--font-lora)',
                        color: 'white', // Texto blanco para contraste con la imagen
                        // Sombra sutil color vino para el efecto profesional
                        textShadow: `4px 4px 6px ${deepWine}`,
                    }}
                >
                    Styling by Mariely
                </h1>
            </div>

            {/* SECCIÓN DE SERVICIOS (Tu componente profesional con Grid) */}
            <ServicesSection />

        </main>
    );
}
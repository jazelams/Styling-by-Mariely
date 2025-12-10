// src/app/page.tsx

import ServicesSection from '../components/ServicesSection';
import Image from 'next/image';

// 🔑 Paleta de colores para consistencia
const deepWine = '#680606ff';
const nudeLight = '#fffdfdff';
// const perfectNudeBg = '#60001a91'; // <- No se usa, la eliminamos del header

// 🚨 Define aquí la ruta de tus imágenes de iconos. 
const ICON_SIZE = 24;

const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <span
    className="flex items-center justify-center p-2 rounded-full mr-2"
    style={{
      backgroundColor: nudeLight,
      boxShadow: '0 2px 4px rgba(199, 199, 199, 1)',
      width: ICON_SIZE + 16,
      height: ICON_SIZE + 16,
      flexShrink: 0,
    }}
  >
    {children}
  </span>
);


export default function Home() {
  return (
    <main className="min-h-screen">

      {/* ESTA ES LA NUEVA HERO SECTION - AHORA CONTIENE EL HEADER. 
              Le dimos 100vh para que cubra toda la altura visible.
            */}
      <div
        className="h-screen w-full flex flex-col justify-start relative overflow-hidden" // Cambiado a h-screen y flex-col
        style={{
          // CORRECCIÓN CLAVE: La sintaxis de template string es correcta, pero asegurémonos
          // de que la ruta de la imagen sea accesible y se mezcle con los degradados.
          backgroundImage: `
                        linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 10%), 
                        linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 20%), 
                        url(/img/banner.jpg)  
                    `, // ⬅️ NOTA: He quitado las comillas simples dentro de url() para mayor compatibilidad
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* HEADER MOVIDO AQUÍ DENTRO */}
        <header className="p-4 w-full z-20">

          <nav className="flex justify-center items-center max-w-7xl mx-auto">
            <div className="flex flex-col items-start gap-2">

              {/* 1. WhatsApp */}
              <a
                href="https://wa.me/529996453366"
                target="_blank"
                className="flex items-center transition-transform duration-300 hover:scale-105"
                title="WhatsApp: 9996 45 33 66"
              >
                <IconWrapper>
                  <Image
                    src="/img/whatsapp.jpg"
                    alt="WhatsApp Icon"
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    className="rounded-full object-cover"
                  />
                </IconWrapper>
                {/* Texto del contacto en blanco para que contraste con el degradado oscuro */}
                <span className="text-sm font-semibold text-white">9996 45 33 66</span>
              </a>

              {/* 2. Facebook */}
              <a
                href="https://www.facebook.com/mariely.reyna.90"
                target="_blank"
                className="flex items-center transition-transform duration-300 hover:scale-105"
                title="Facebook: Mariely Reyna"
              >
                <IconWrapper>
                  <Image
                    src="/img/facebook.jpg"
                    alt="Facebook Icon"
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    className="rounded-full object-cover"
                  />
                </IconWrapper>
                <span className="text-sm font-semibold text-white">Mariely Reyna</span>
              </a>

              {/* 3. Instagram */}
              <a
                href="https://www.instagram.com/reyna_maali/"
                target="_blank"
                className="flex items-center transition-transform duration-300 hover:scale-105"
                title="Instagram : reyna_maali"
              >
                <IconWrapper>
                  <Image
                    src="/img/instagram.png"
                    alt="Instagram Icon"
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    className="rounded-full object-cover"
                  />
                </IconWrapper>
                <span className="text-sm font-semibold text-white">reyna_maali</span>
              </a>

            </div>
          </nav>
        </header>
        {/* FIN DEL HEADER */}


        {/* CONTENIDO CENTRAL (Se centra automáticamente con flex-grow) */}
        <div className="flex flex-grow items-center justify-center text-center px-4">
          <h1
            className="text-7xl sm:text-8xl tracking-wider leading-none relative z-10 font-normal"
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: 'white',
              textShadow: `2px 2px 4px ${deepWine}`,
            }}
          >
            Styling by Mariely
          </h1>
        </div>

      </div>
      {/* FIN DEL HERO SECTION DE 100VH */}


      {/* SECCIÓN DE SERVICIOS */}
      <ServicesSection />

    </main>
  );
}
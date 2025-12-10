// src/components/ServicesSection.tsx
"use client";

import React, { useState } from 'react';

// Definición de tipos (Intacto)
interface Service {
    id: number;
    title: string;
    description: string;
    price: string;
    imgBefore: string;
    imgAfter: string;
    benefitsContent: string;
}

// Datos de los 5 servicios (Intacto)
const servicesData: Service[] = [
    {
        id: 1,
        title: "Nanoplastia",
        description: "Alisado orgánico progresivo que nutre profundamente. Elimina el frizz y aporta un brillo espejo duradero, libre de químicos agresivos.",
        price: "$550.00",
        imgBefore: "img/antes1.jpg",
        imgAfter: "img/despues1.jpg",
        benefitsContent: "Beneficios de Nanoplastia: Alisado 100% orgánico, brillo espejo, eliminación total del frizz, dura hasta 6 meses y sella puntas. ¡Ideal para cabellos sensibles!",
    },
    {
        id: 2,
        title: "Mechas y Balayage",
        description: "Técnicas profesionales de diseño de color para lograr aclarados naturales y modernos. Incluye tratamiento sellador para máxima protección.",
        price: "$950.00",
        imgBefore: "img/antes2.jpg",
        imgAfter: "img/despues2.jpg",
        benefitsContent: "Beneficios de Mechas/Balayage: Aclarado personalizado, look dimensional, protección de la fibra con Plex, y mantenimiento de la salud capilar. ¡Cambio sutil o dramático!",
    },
    {
        id: 3,
        title: "Alaciado Permanente",
        description: "Transformación capilar para un cabello lacio, sedoso y libre de volumen por largo tiempo. Ideal para cabello rizado y muy rebelde.",
        price: "2500.00",
        imgBefore: "img/antes3.jpg",
        imgAfter: "img/despues3.jpg",
        benefitsContent: "Beneficios de Alaciado Permanente: Lacio duradero, reduce tiempo de peinado, control total de volumen y sedosidad extrema. ¡Libertad de frizz garantizada!",
    },
    {
        id: 4,
        title: "Alaciado (Control de Frizz)",
        description: "Tratamiento intensivo diseñado para controlar el volumen y eliminar el encrespamiento, mejorando la manejabilidad y textura sin ser un alisado permanente.",
        price: "$2150.00",
        imgBefore: "img/antes4.jpg",
        imgAfter: "img/despues4.jpg",
        benefitsContent: "Beneficios del Control de Frizz: Suaviza la textura, elimina el encrespamiento por humedad, nutre e hidrata sin cambiar la estructura de tu rizo/onda.",
    },
    {
        id: 5,
        title: "Kerabotox",
        description: "Terapia de rejuvenecimiento capilar que inyecta queratina y bótox. Repara la fibra, devuelve la masa perdida y sella las puntas, otorgando vitalidad y brillo.",
        price: "$650.00",
        imgBefore: "img/antes5.jpg",
        imgAfter: "img/despues5.jpg",
        benefitsContent: "Beneficios de Kerabotox: Relleno capilar intensivo, rejuvenece la hebra dañada, aporta máximo brillo y grosor. ¡Efecto 'botox' para tu cabello!",
    },
];

// Componente de Imagen Reutilizable con Zoom (Intacto)
const ImageCard = ({ src, alt, isBefore = false }: { src: string, alt: string, isBefore?: boolean }) => {
    const filterClass = isBefore
        ? 'filter brightness-75 grayscale group-hover:brightness-100 group-hover:grayscale-0'
        : '';

    return (
        <div className="relative overflow-hidden rounded-lg group w-full border border-gray-300/50">
            <p className="font-bold mb-2 text-xs uppercase tracking-wider text-center text-gray-700">{isBefore ? 'Antes' : 'Después'}</p>
            <img
                src={`/${src}`}
                alt={alt}
                className={`w-full h-auto rounded-lg shadow-md transition duration-500 ease-in-out group-hover:scale-110 ${filterClass}`}
            />
        </div>
    );
};

// Componente de Modal - ¡MÁXIMA LEGIBILIDAD!
const BenefitsModal = ({ service, onClose }: { service: Service | null, onClose: () => void }) => {
    if (!service) return null;

    const deepWine = '#5c0017';

    return (
        // Overlay: Fondo negro semi-transparente para contrastar (Intacto: bg-black/60)
        <div
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
            onClick={onClose}
        >
            {/* Contenedor del Modal: Ahora con 90% de opacidad blanca para legibilidad */}
            <div
                // 🔑 CLAVE: Opacidad alta (bg-white/90) para el fondo. Borde blanco.
                className="bg-white/90 p-8 rounded-xl shadow-2xl max-w-lg w-full relative transform transition-all duration-300 scale-100 border border-white"
                style={{
                    // Sombra interna fuerte para simular el brillo mate del vidrio
                    boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.7), 0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Botón de Cierre */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-800 hover:text-white text-3xl font-light leading-none"
                    style={{ color: deepWine }}
                >
                    &times;
                </button>

                {/* Título */}
                <h3
                    className="text-3xl mb-4 font-bold border-b pb-2"
                    style={{ fontFamily: 'var(--font-lora)', color: deepWine }}
                >
                    Beneficios de {service.title}
                </h3>

                {/* Contenido de Beneficios */}
                <p className="text-gray-900 text-lg leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    {service.benefitsContent}
                </p>

                {/* Llamada a la acción sutil */}
                <p className="mt-6 text-sm text-gray-800">
                    Agenda tu cita hoy y experimenta el cambio.
                </p>
            </div>
        </div>
    );
};


// Componente principal de la sección de servicios (Intacto)
const ServicesSection = () => {
    // ESTADO para controlar qué servicio está abierto en el modal
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    // Paleta Rojo Vino
    const wineRed = '#800020';
    const deepWine = '#5c0017';

    const openModal = (service: Service) => {
        setSelectedService(service);
    };

    const closeModal = () => {
        setSelectedService(null);
    };

    return (
        // Fondo con la imagen de fondovino completa y vibrante
        <section
            id="servicios"
            className="py-24 px-4 relative overflow-hidden"
            style={{
                backgroundImage: `url('/img/fondovino.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className="max-w-7xl mx-auto">

                {/* Título de la Sección */}
                <h2
                    className="text-5xl text-center mb-16 font-bold tracking-tight drop-shadow-sm"
                    style={{ fontFamily: 'var(--font-lora)', color: 'white', textShadow: `2px 2px 4px ${deepWine}` }}
                >
                    Nuestros Servicios de Alta Estética
                </h2>

                {/* DIV de la cuadrícula (GRID) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {servicesData.map((service) => (

                        /* DISEÑO DE TARJETA */
                        <div
                            key={service.id}
                            // Fondo blanco para contraste, borde Rojo Vino
                            className="bg-white p-8 rounded-3xl border-2 transition-all duration-500 ease-in-out shadow-xl hover:shadow-2xl hover:-translate-y-3 transform relative overflow-hidden"
                            style={{ borderColor: wineRed, boxShadow: `0 15px 30px rgba(128, 0, 32, 0.2)` }}
                        >

                            {/* Título (h3) */}
                            <h3
                                className="text-3xl mb-3 pb-2 border-b font-bold"
                                style={{ fontFamily: 'var(--font-lora)', color: deepWine, borderColor: 'rgba(128, 0, 32, 0.3)' }}
                            >
                                {service.title}
                            </h3>

                            {/* Precio */}
                            <p
                                className="text-2xl font-semibold mb-5"
                                style={{
                                    color: wineRed,
                                    fontFamily: 'var(--font-montserrat)'
                                }}
                            >
                                Precio: {service.price}
                            </p>

                            {/* Descripción */}
                            <p className="text-gray-700 mb-7 text-base leading-relaxed" style={{ fontFamily: 'var(--font-montserrat)' }}>{service.description}</p>

                            {/* DIV del Bloque Antes y Después */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <ImageCard src={service.imgBefore} alt={`Antes ${service.title}`} isBefore={true} />
                                <ImageCard src={service.imgAfter} alt={`Después ${service.title}`} />
                            </div>

                            {/* BOTÓN QUE ABRE EL MODAL */}
                            <button
                                onClick={() => openModal(service)}
                                className="mt-4 w-full block py-3 text-center text-white font-bold uppercase tracking-wider rounded-xl transition duration-300 transform bg-gradient-to-r from-[#800020] to-[#b35a5a] hover:from-[#b35a5a] hover:to-[#800020] hover:shadow-xl shadow-lg"
                            >
                                Mira sus beneficios
                            </button>

                        </div>
                    ))}
                </div>
            </div>

            {/* RENDERIZADO DEL MODAL */}
            <BenefitsModal service={selectedService} onClose={closeModal} />
        </section>
    );
};

export default ServicesSection;
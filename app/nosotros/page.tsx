"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Image from "next/image";

export default function Nosotros() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-amber-50 to-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-amber-800 text-sm md:text-base font-semibold mb-2">Historia completa</h3>
            <h1 className="text-3xl md:text-5xl font-bold text-amber-950 mb-4">Nosotros</h1>
            <p className="text-gray-700 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Grupo Mondragón Inmobiliaria es una empresa con amplia experiencia en el mercado peruano, con más de 14 años de trayectoria en el sector, y un compromiso permanente en las dimensiones de bienes raíces a nivel nacional.
            </p>
          </div>
        </div>
      </section>

      {/* Misión Section */}
      <section className="w-full py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text Content */}
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-950 mb-6">Misión</h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
                Brindar un servicio profesional y responsable, estando en todo momento las necesidades inmobiliarias del cliente, gestionando sus procesos de compra, venta y alquiler, con el fin de asegurar el valor idóneo a su operación.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Servicio integral y responsable</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Enfoque en necesidades del cliente</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Gestión completa de operaciones</span>
                </li>
              </ul>
            </div>

            {/* Image */}
            <div className="order-1 md:order-2">
              <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/abogado-clientes.jpg"
                  alt="Equipo profesional en reunión"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visión Section */}
      <section className="w-full py-12 md:py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Image */}
            <div>
              <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/apreton-manos.jpg"
                  alt="Visión de futuro en bienes raíces"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Text Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-950 mb-6">Visión</h2>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
                Ser referente absoluto de bienes raíces en el Perú, reconocido por su profesionalismo y atención personalizada a cada necesidad inmobiliaria de nuestros clientes.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Liderazgo en el mercado peruano</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Reconocimiento de profesionalismo</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-800 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Atención personalizada</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section className="w-full py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-950 mb-4">Nuestros Valores</h2>
            <p className="text-gray-700 text-base md:text-lg max-w-2xl mx-auto">
              Los principios fundamentales que guían todas nuestras operaciones y relaciones con clientes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {/* Compromiso */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-amber-800">🤝</div>
              <h3 className="text-xl md:text-2xl font-bold text-amber-950 mb-3">Compromiso</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Con cada cliente y proyecto, dedicando nuestro máximo esfuerzo a la excelencia.
              </p>
            </div>

            {/* Integridad */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-purple-800">🎯</div>
              <h3 className="text-xl md:text-2xl font-bold text-purple-950 mb-3">Integridad</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Transparencia total en todas nuestras operaciones y comunicaciones.
              </p>
            </div>

            {/* Responsabilidad */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-blue-800">⚡</div>
              <h3 className="text-xl md:text-2xl font-bold text-blue-950 mb-3">Responsabilidad</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Asumir el compromiso total en cada una de nuestras acciones.
              </p>
            </div>

            {/* Profesionalismo */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-green-800">💼</div>
              <h3 className="text-xl md:text-2xl font-bold text-green-950 mb-3">Profesionalismo</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Estándares altos en calidad de servicio y conocimiento del mercado.
              </p>
            </div>

            {/* Confianza */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-red-800">💎</div>
              <h3 className="text-xl md:text-2xl font-bold text-red-950 mb-3">Confianza</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Construida a través de resultados consistentes y relaciones duraderas.
              </p>
            </div>

            {/* Innovación */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl md:text-5xl mb-4 text-indigo-800">🚀</div>
              <h3 className="text-xl md:text-2xl font-bold text-indigo-950 mb-3">Innovación</h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Búsqueda constante de mejores soluciones y métodos de trabajo.
              </p>
            </div>
          </div>

          
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-20 bg-gradient-to-r from-amber-900 to-amber-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">¿Listo para trabajar con nosotros?</h2>
          <p className="text-lg md:text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Contacta con nuestro equipo para conocer cómo podemos ayudarte en tu proyecto inmobiliario.
          </p>
          <button className="bg-white text-amber-900 px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-amber-50 transition transform hover:scale-105">
            Contáctanos
          </button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}

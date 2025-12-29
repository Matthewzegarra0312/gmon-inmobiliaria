"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ViewServices() {
  const services = [
    {
      id: 1,
      title: "Compra",
      description: "Encuentra El Inmueble Ideal Para Tu Proyecto",
      details: "Conseguimos las propiedades que mejor calcen con las necesidades de tu futuro proyecto y/o con actuales negocios u operaciones en tu haber.",
      image: "/images/apreton-manos.jpg",
    },
    {
      id: 2,
      title: "Venta",
      description: "Obtén El Mejor Valor Del Mercado",
      details: "Contamos con las mejores soluciones para que el proceso de venta de tu inmueble (residencial, comercial o industrial) sea más eficiente.",
      image: "/images/abogado-clientes.jpg",
    },
    {
      id: 3,
      title: "Alquiler",
      description: "Maximiza Los Ingresos De Tus Activos",
      details: "Nos encargamos de poner en operación tus activos, con el fin de obtener nuevos retornos de inversión.",
      image: "/images/almacen.jpg",
    },
  ];

  const solutions = [
    {
      id: 1,
      title: "Asesoría Legal",
      icon: "⚖️",
      description:
        "Realizamos el estudio legal del inmueble previo a la compra/venta, garantizando la transferencia de la propiedad e inscripción en Registros Públicos.",
    },
    {
      id: 2,
      title: "Valorizaciones",
      icon: "📊",
      description:
        "Analizamos el mercado a través de nuestro sistema de recopilación de información diaria, permitiéndonos estar al corriente del precio referencial por metro cuadrado.",
    },
    {
      id: 3,
      title: "Investigación y Análisis Inmobiliario",
      icon: "🔍",
      description:
        "Contamos con un área especializada en recoger y procesar información diaria de los inmuebles en oferta para atender requerimientos a medida.",
    },
  ];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section with Background Image */}
      <section
        className="relative h-72 md:h-96 bg-cover bg-center flex items-center justify-start"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(/images/casita-mano.avif)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-md">
            <h1 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4">
              Valorizamos tu
            </h1>
            <p className="text-3xl md:text-4xl font-bold text-white mb-6">
              Propiedad
            </p>
            <p className="text-amber-100 text-sm md:text-base mb-6 leading-relaxed">
              Gestionamos y facilitamos las operaciones inmobiliarias de clientes, empresas e instituciones, brindando soluciones para un proceso de venta más aficaz.
            </p>
            <button className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 rounded font-semibold transition">
              Conocer Más
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-amber-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Nuestros Servicios
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="text-center">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>
                <p className="text-amber-100 mb-3 font-semibold">
                  {service.description}
                </p>
                <p className="text-amber-50 text-sm leading-relaxed">
                  {service.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 md:py-24 bg-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amber-950">
              Soluciones Inmobiliarias
            </h2>
            <p className="text-gray-700 text-base max-w-2xl mx-auto">
              Asesoramos a clientes, empresas e instituciones que deseen comprar o
              vender una propiedad con el fin de satisfacer sus necesidades.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution) => (
              <div
                key={solution.id}
                className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-amber-900 mb-4">
                  {solution.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}

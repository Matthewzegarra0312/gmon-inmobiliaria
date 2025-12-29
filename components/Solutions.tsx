"use client";

export default function Solutions() {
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
            <div key={solution.id} className="text-center">
              <div className="text-6xl mb-4 flex justify-center">{solution.icon}</div>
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
  );
}

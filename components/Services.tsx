"use client";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Compra",
      description: "Encuentra El Inmueble Ideal Para Tu Proyecto",
      details: "Conseguimos las propiedades que mejor calcen con las necesidades de tu futuro proyecto y/o con actuales negocios u operaciones en tu haber.",
      image: "/images/apreton-manos.jpg?text=Compra",
    },
    {
      id: 2,
      title: "Venta",
      description: "Obtén El Mejor Valor Del Mercado",
      details: "Contamos con las mejores soluciones para que el proceso de venta de tu inmueble (residencial, comercial o industrial) sea más eficiente.",
      image: "/images/abogado-clientes.jpg?text=Venta",
    },
    {
      id: 3,
      title: "Alquiler",
      description: "Maximiza Los Ingresos De Tus Activos",
      details: "Nos encargamos de poner en operación tus activos, con el fin de obtener nuevos retornos de inversión.",
      image: "/images/almacen.jpg?text=Alquiler",
    },
  ];

  return (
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
  );
}

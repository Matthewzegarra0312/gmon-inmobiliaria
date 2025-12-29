"use client";

import Link from "next/link";

export default function Properties() {
  const properties = [
    {
      id: "san-miguel",
      title: "San Miguel - Av. La Paz cuad. 5",
      location: "San Miguel, Lima",
      size: "Ideal para proyecto inmobiliario.",
      image: "/images/san-miguel/img-1.avif",
    },
    {
      id: "villa-el-salvador",
      title: "Villa El Salvador | Av. El Sol con Ca. 8",
      location: "Villa El Salvador, Lima",
      size: "Av. El Sol cruce con Ca.8, Urb. Las Vertientes, hasta 20,000m2",
      image: "/images/villa-el-salvador/img-1.avif",
    },
    {
      id: "villa-el-salvador-1",
      title: "Villa El Salvador 1 | Av. El Sol con Ca. 1",
      location: "Villa El Salvador, Lima",
      size: "Cruce Av. El Sol con Ca. 1",
      image: "/images/villa-el-salvador-1/img-1.avif",
    },
  ];

  return (
    <section id="properties" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-800 text-sm font-semibold mb-2">
            El lugar perfecto para tus proyectos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amber-950">
            Últimas Propiedades
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Link
              key={property.id}
              href={`/properties/${property.id}`}
            >
              <div
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer h-full"
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-48 object-cover hover:scale-105 transition"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-950 mb-2 hover:text-amber-800">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 mb-2 text-sm">{property.location}</p>
                  <p className="text-amber-800 font-semibold text-sm">{property.size}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/allproperties"
            className="text-amber-800 text-lg font-semibold hover:text-amber-900"
          >
            Todas las Propiedades →
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useState } from "react";
import Link from "next/link";

export default function AllProperties() {
  const properties = [
    {
      id: "san-miguel",
      title: "San Miguel - Av. La Paz cuad. 5",
      location: "San Miguel, Lima",
      size: "hasta 20,000m²",
      type: "Comercial",
      image: "/images/san-miguel/img-1.avif",
    },
    {
      id: "villa-el-salvador",
      title: "Villa El Salvador | Av. El Sol con Ca. 8",
      location: "Villa El Salvador, Lima",
      size: "5,000m²",
      type: "Logístico",
      image: "/images/villa-el-salvador/img-1.avif",
    },
    {
      id: "villa-el-salvador-1",
      title: "Villa El Salvador 1 | Av. El Sol con Ca. 1",
      location: "Villa El Salvador, Lima",
      size: "3,000m²",
      type: "Industrial",
      image: "/images/villa-el-salvador-1/img-1.avif",
    },
  ];

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    mensaje: "",
    acepta: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    // Aquí puedes enviar los datos a un servidor
    setFormData({ nombre: "", apellido: "", email: "", telefono: "", mensaje: "", acepta: false });
  };

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-72 md:h-96 bg-cover bg-center flex items-center justify-start overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/casita-mano.avif)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              PROPIEDADES EN
            </h1>
            <p className="text-2xl md:text-3xl text-white font-semibold">
              VENTA | ALQUILER
            </p>
          </div>
        </div>
      </section>

      {/* Properties and Form Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Properties Grid */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-8">
                {properties.map((property) => (
                  <Link
                    key={property.id}
                    href={`/properties/${property.id}`}
                  >
                    <div
                      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer h-full"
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
                        <p className="text-gray-600 mb-1 text-sm">{property.location}</p>
                        <p className="text-amber-800 font-semibold text-sm mb-2">{property.size}</p>
                        <span className="inline-block bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full">
                          {property.type}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-1">
              <div className="bg-amber-900 text-white p-8 rounded-lg shadow-lg sticky top-20">
                <h3 className="text-xl font-bold mb-2 text-center">
                  ¡Conoce más acerca de nuestras propiedades!
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="nombre"
                      placeholder="Nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded bg-white text-gray-800 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      required
                    />
                    <input
                      type="text"
                      name="apellido"
                      placeholder="Apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded bg-white text-gray-800 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      required
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded bg-white text-gray-800 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-600"
                    required
                  />

                  <input
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded bg-white text-gray-800 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />

                  <textarea
                    name="mensaje"
                    placeholder="Mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 rounded bg-white text-gray-800 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
                  ></textarea>

                  <label className="flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="acepta"
                      checked={formData.acepta}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-orange-500"
                      required
                    />
                    <span>Acepto los términos y condiciones</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded transition"
                  >
                    Solicitar Información
                  </button>
                </form>

                {/* WhatsApp Icon */}
                <div className="mt-6 text-center">
                  <a
                    href="https://wa.me/51997515484"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full transition"
                    title="Contactar por WhatsApp"
                  >
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.519.754-2.753 1.787-3.736 3.032C2.654 10.557 2 12.236 2 14c0 1.691.469 3.301 1.357 4.687l-1.414 4.243 4.441-1.414c1.316.89 2.898 1.484 4.616 1.484 5.514 0 10-4.486 10-10S17.514 4 12 4z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Datos de las propiedades
const properties = {
  "san-miguel": {
    id: "san-miguel",
    name: "San Miguel - Av. La Paz cuad. 5",
    location: "Av. La Paz cruce con Ca. Villavicencio, a 2 cuadras de la Costa Verde",
    distance: "A 15 minutos de Plaza San Miguel, a 4 cuadras de la Av. Universitaria",
    ideal: "Ideal para proyecto inmobiliario",
    images: [
      "/images/san-miguel/img-1.avif",
      "/images/san-miguel/img-2.avif",
      "/images/san-miguel/img-3.avif",
      "/images/san-miguel/img-4.avif",
      "/images/san-miguel/img-5.avif",
      "/images/san-miguel/img-6.avif",
      "/images/san-miguel/img-7.avif",
      "/images/san-miguel/img-8.avif",
      "/images/san-miguel/img-9.avif",
      "/images/san-miguel/img-10.avif"
      
    ],
  },
  "villa-el-salvador": {
    id: "villa-el-salvador",
    name: "Villa El Salvador | Av. El Sol con Ca. 8",
    location: "Ubicado en la Av. El Sol ,Urb. las Vertientes, principal hub logístico de Lima Metropolitana",
    distance: "A un paso de la Carrera. Panamericana Sur (dirección a Chorrillos, Cercado de Lima, Callao, Surco, entre otros).",
    ideal: "Ideal para desarrollo estratégico de almacén logístico",
    images: [
      "/images/villa-el-salvador/img-1.avif",
      "/images/villa-el-salvador/img-2.avif",
      "/images/villa-el-salvador/img-3.avif",
      "/images/villa-el-salvador/img-4.avif",
      "/images/villa-el-salvador/img-5.avif",
      "/images/villa-el-salvador/img-6.avif"
    ],
  },
  "villa-el-salvador-1": {
    id: "villa-el-salvador-1",
    name: "Villa El Salvador 1 | Av. El Sol con Ca. 1",
    location: "Ubicado en la Av. El Sol ,Urb. las Vertientes, principal hub logístico de Lima Metropolitana",
    distance: "A 1 cuadra de la Carre. Panamericana Sur (dirección a Chorrillos, Cercado de Lima, Callao, Surco, entre otros).",
    ideal: "Ideal para desarrollo de industria ligera (textiles, alimentos, muebles, calzado, entre otros).",
    images: [
      "/images/villa-el-salvador-1/img-1.avif",
      "/images/villa-el-salvador-1/img-2.avif",
      "/images/villa-el-salvador-1/img-3.avif",
      "/images/villa-el-salvador-1/img-4.avif",
      "/images/villa-el-salvador-1/img-5.avif",
      "/images/villa-el-salvador-1/img-6.avif"
    ],
  },
};

interface PropertyDetailClientProps {
  property: (typeof properties)[keyof typeof properties];
}

export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  const [mainImage, setMainImage] = useState(0);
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
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    setFormData({ nombre: "", apellido: "", email: "", telefono: "", mensaje: "", acepta: false });
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/allproperties" className="text-amber-800 hover:text-amber-900 text-sm">
          ← Volver a propiedades
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Galería de imágenes */}
          <div className="lg:col-span-2">
            <div className="bg-gray-100 rounded-lg overflow-hidden mb-6">
              <div className="relative w-full aspect-video">
                <Image
                  src={property.images[mainImage]}
                  alt={property.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Imágenes en miniatura */}
            <div className="grid grid-cols-4 gap-4">
              {property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setMainImage(index)}
                  className={`relative aspect-video rounded-lg overflow-hidden border-2 transition ${
                    mainImage === index ? "border-amber-800" : "border-gray-300 hover:border-amber-800"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${property.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Información y formulario */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h1 className="text-2xl font-bold text-amber-900 mb-4">{property.name}</h1>

                {/* Detalles */}
                <div className="space-y-4 mb-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-800">
                        <svg
                          className="h-6 w-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L9.9 13.95a.75.75 0 01-1.06-1.06l5.05-5.05a7 7 0 00-9.9-9.9zM9.5 9.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{property.location}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-800">
                        <svg
                          className="h-6 w-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{property.distance}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-800">
                        <svg
                          className="h-6 w-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{property.ideal}</p>
                    </div>
                  </div>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="nombre"
                      placeholder="Nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                      required
                    />
                    <input
                      type="text"
                      name="apellido"
                      placeholder="Apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                      required
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                    required
                  />

                  <input
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                    required
                  />

                  <textarea
                    name="mensaje"
                    placeholder="Mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
                  />

                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="acepta"
                      checked={formData.acepta}
                      onChange={handleChange}
                      className="w-4 h-4"
                      required
                    />
                    <span className="text-gray-700">Acepto términos y condiciones</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-800 to-amber-900 text-white py-2 rounded-lg font-medium hover:from-amber-900 hover:to-amber-950 transition"
                  >
                    Solicitar Información
                  </button>
                </form>

                {/* WhatsApp */}
                <a
                  href={`https://api.whatsapp.com/send?phone=51997515484&text=Hola, me interesa la propiedad: ${property.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L.952 7.432a1 1 0 00-.213.986l1.493 4.98a4 4 0 004 3.04h.737a4 4 0 004-4v-.737a4 4 0 00-4-4H3.403a1 1 0 00-.4.083z" />
                  </svg>
                  Contactar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default async function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties[id as keyof typeof properties];

  if (!property) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-amber-900 mb-4">Propiedad no encontrada</h1>
            <Link href="/allproperties" className="text-amber-800 hover:text-amber-900">
              Volver a propiedades
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-white">
        <PropertyDetailClient property={property} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

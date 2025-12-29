"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    alert("¡Gracias por tu solicitud! Pronto nos comunicaremos contigo.");
    setFormData({ nombre: "", apellido: "", email: "", telefono: "" });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amber-950">
            ¡Conoce más acerca de nuestras propiedades!
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-amber-800 text-white p-8 rounded-lg max-w-md mx-auto shadow-lg"
        >
          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Nombre
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-700 rounded text-black focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Apellido
            </label>
            <input
              type="text"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-700 rounded text-black focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-700 rounded text-black focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-700 rounded text-black focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center">
              <input type="checkbox" className="mr-3" required />
              <span className="text-sm">Acepto los términos y condiciones</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-600 text-white py-2 rounded font-bold hover:bg-yellow-700 transition"
          >
            Solicitar información
          </button>
        </form>

        <div className="mt-16 text-center">
          <p className="text-gray-700 mb-8 font-semibold">O contactanos directamente:</p>
          <div className="flex flex-col md:flex-row justify-center gap-12">
            <div>
              <p className="font-semibold text-amber-900 mb-2">Teléfono</p>
              <p className="text-gray-700">+51 997 515 484</p>
            </div>
            <div>
              <p className="font-semibold text-amber-900 mb-2">Email</p>
              <p className="text-gray-700">grup_mon@outlook.com.pe</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

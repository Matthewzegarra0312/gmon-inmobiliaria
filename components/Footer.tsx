"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="w-32 h-16 mb-4 relative">
              <Image
                src="/images/logo-blanco.png"
                alt="Gmon - Grupo Mondragón Inmobiliaria"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-amber-100 text-sm">
              Grupo Mondragón Inmobiliaria
            </p>
            <p className="text-amber-100 text-xs mt-4">
              Tu socio de confianza en la gestión de tus inmuebles
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Información</h4>
            <ul className="space-y-2 text-amber-100 text-sm">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-amber-100 text-sm">
              <li>
                <a href="tel:+51997515484" className="hover:text-white">
                  +51 997 515 484
                </a>
              </li>
              <li>
                <a
                  href="mailto:grup_mon@outlook.com.pe"
                  className="hover:text-white"
                >
                  grup_mon@outlook.com.pe
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Ubicación</h4>
            <p className="text-amber-100 text-sm">
              Villa El Salvador, Lima - Perú
            </p>
          </div>
        </div>

        <div className="border-t border-amber-900 pt-8 text-center text-amber-100 text-sm">
          <p>
            © 2025 por Grupo Mondragón Inmobiliaria. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

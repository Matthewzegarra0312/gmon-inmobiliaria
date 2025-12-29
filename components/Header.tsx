"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-16 h-16 md:w-24 md:h-24 relative">
            <Image
              src="/images/logo.png"
              alt="Gmon - Grupo Mondragón Inmobiliaria"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-amber-900">Gmon</h1>
            <p className="text-xs text-gray-600">Grupo Mondragón Inmobiliaria</p>
          </div>
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-amber-900 hover:bg-amber-50"
        >
          <svg
            className="h-6 w-6"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link
            href="/"
            className="text-amber-900 hover:text-amber-700 font-medium"
          >
            Inicio
          </Link>
          <Link
            href="/nosotros"
            className="text-gray-700 hover:text-amber-700 font-medium"
          >
            Nosotros
          </Link>
          <Link
            href="/allproperties"
            className="text-gray-700 hover:text-amber-700 font-medium"
          >
            Inmuebles
          </Link>
          <Link
            href="/viewservices"
            className="text-gray-700 hover:text-amber-700 font-medium"
          >
            Servicios
          </Link>
          <Link href="/#contact" className="block">
            <button className="bg-amber-900 text-white px-6 py-2 rounded-full font-semibold hover:bg-amber-800 transition">
              Contactanos
            </button>
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 text-amber-900 hover:bg-amber-50 rounded"
            >
              Inicio
            </Link>
            <Link
              href="/nosotros"
              className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded"
            >
              Nosotros
            </Link>
            <Link
              href="/allproperties"
              className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded"
            >
              Inmuebles
            </Link>
            <Link
              href="/viewservices"
              className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded"
            >
              Servicios
            </Link>
            <Link href="/#contact" className="block w-full">
              <button className="w-full mt-2 bg-amber-900 text-white px-6 py-2 rounded-full font-semibold hover:bg-amber-800 transition">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import Image from "next/image";

export default function WhatsAppButton() {
  const whatsappLink =
    "https://api.whatsapp.com/send?phone=51997515484&text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20su%20inmueble%20de%20__________";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 hover:scale-110 transition-transform duration-300"
      title="Contactar por WhatsApp"
    >
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <Image
          src="/images/whatsapp-icon.png"
          alt="WhatsApp"
          fill
          className="object-contain"
          priority
        />
      </div>
    </a>
  );
}

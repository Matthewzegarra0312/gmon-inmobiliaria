import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grupo Mondragón Inmobiliaria",
  description: "Tu socio de confianza en la gestión de tus inmuebles",
  icons: {
    icon: [
      {
        url: "/images/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

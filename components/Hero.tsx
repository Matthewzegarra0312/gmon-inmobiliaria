"use client";

export default function Hero() {
  return (
    <section className="bg-cover bg-center py-20 md:py-32 relative" style={{backgroundImage: "url('https://via.placeholder.com/1200x500/d4a574/ffffff?text=Property+Background')"}}>
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-950">
              Tu socio de confianza en la gestión de tus inmuebles
            </h2>
            <button className="bg-amber-800 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-amber-900 transition">
              Propiedades En Venta
            </button>
          </div>
          <div className="hidden md:block h-64 md:h-96 rounded-lg overflow-hidden">
            <img
              src="/images/11062b_7612bac0954d4ada907094ad47e25b15~mv2.jpg"
              alt="Visita a la casa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

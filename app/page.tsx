import Link from 'next/link';

export default function Home() {
  const destaques = [
    {
      nome: "Bugatti Chiron",
      potencia: "1.500 cv",
      velocidade: "490 km/h",
      img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80",
    },
    {
      nome: "Lamborghini Revuelto",
      potencia: "1.015 cv",
      velocidade: "350 km/h",
      img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=600&q=80",
    },
    {
      nome: "Ferrari SF90",
      potencia: "1.000 cv",
      velocidade: "340 km/h",
      img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="space-y-16">

      {/* Hero */}
      <div className="relative w-full h-[480px] rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
          alt="Supercar hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent flex flex-col justify-center px-12 space-y-4">
          <p className="text-gray-400 text-sm tracking-widest uppercase">Bem-vindo ao</p>
          <h1 className="text-6xl font-black tracking-widest">AUTO<span className="text-gray-400">LUX</span></h1>
          <p className="text-gray-300 max-w-md text-lg">O catálogo definitivo de supercars e automóveis de luxo. Velocidade, design e potência em um só lugar.</p>
          <div className="flex gap-3 pt-2">
            <Link href="/catalogo" className="bg-white text-black font-bold px-6 py-3 rounded hover:bg-gray-200 transition">Ver Catálogo</Link>
            <Link href="/marcas" className="border border-white text-white px-6 py-3 rounded hover:bg-white hover:text-black transition">Explorar Marcas</Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        {[
          { valor: "50+", label: "Modelos no Catálogo" },
          { valor: "12", label: "Marcas de Luxo" },
          { valor: "R$ 5M+", label: "Valor médio dos carros" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <p className="text-4xl font-black text-white">{s.valor}</p>
            <p className="text-gray-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Destaques */}
      <div>
        <h2 className="text-2xl font-black tracking-wider mb-6 border-l-4 border-white pl-4">DESTAQUES</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {destaques.map((c) => (
            <div key={c.nome} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-500 transition group">
              <div className="overflow-hidden h-48">
                <img src={c.img} alt={c.nome} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-black text-lg">{c.nome}</h3>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>⚡ {c.potencia}</span>
                  <span>🏁 {c.velocidade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

import { carros } from '@/lib/data';

const marcasFiltro = ["Ferrari", "Bugatti", "Rolls-Royce", "McLaren", "Porsche", "Lamborghini"];

export default function Catalogo() {
  return (
    <div className="space-y-10">
      <div className="relative rounded-2xl overflow-hidden h-52">
        <img src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80" alt="Catálogo AutoLux" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center px-10 space-y-2">
          <p className="text-gray-400 text-xs uppercase tracking-widest">AutoLux · Exclusividade</p>
          <h1 className="text-4xl font-black tracking-widest text-white">CATÁLOGO <span className="text-gray-400">2026</span></h1>
          <p className="text-gray-400 text-sm">12 modelos · 6 marcas · Preços de mercado brasileiro</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <span className="px-4 py-1 rounded-full bg-white text-black text-xs font-bold cursor-pointer">Todas</span>
        {marcasFiltro.map((m) => (
          <span key={m} className="px-4 py-1 rounded-full border border-gray-700 text-xs text-gray-400 cursor-pointer hover:border-white hover:text-white transition">{m}</span>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {carros.map((c) => (
          <div key={c.nome} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-500 transition group">
            <div className="relative overflow-hidden h-44">
              <img src={c.img} alt={c.nome} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              {c.destaque && <span className="absolute top-2 left-2 bg-white text-black text-xs font-black px-2 py-0.5 rounded uppercase">Destaque</span>}
              <span className="absolute top-2 right-2 bg-black bg-opacity-70 text-gray-300 text-xs px-2 py-0.5 rounded">{c.tag}</span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-widest">{c.marca} · {c.ano}</p>
                <h3 className="font-black text-lg text-white mt-0.5">{c.nome}</h3>
              </div>
              <div className="grid grid-cols-3 text-center bg-black rounded-lg p-2 gap-1">
                <div>
                  <p className="text-white text-xs font-bold">{c.potencia}</p>
                  <p className="text-gray-600 text-xs">Potência</p>
                </div>
                <div className="border-x border-gray-800">
                  <p className="text-white text-xs font-bold">{c.velocidade}</p>
                  <p className="text-gray-600 text-xs">Vel. Máx.</p>
                </div>
                <div>
                  <p className="text-white text-xs font-bold truncate">{c.motor.split(" ")[0]}</p>
                  <p className="text-gray-600 text-xs">Motor</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-gray-800 pt-3">
                <p className="text-white font-black text-lg">{c.preco}</p>
                <button className="bg-gray-800 hover:bg-white hover:text-black transition text-xs font-bold px-3 py-2 rounded-lg text-white">Ver mais</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-gray-600">* Preços estimados — FIPE, Webmotors e CNN Brasil · Jun/2026.</p>
    </div>
  );
}

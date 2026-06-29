import { marcas } from '@/lib/data';

export default function Marcas() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-black tracking-wider border-l-4 border-white pl-4">MARCAS</h2>
        <p className="text-gray-400 mt-2">As lendas do automobilismo mundial — história, design e potência.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {marcas.map((m) => (
          <div key={m.nome} className={`bg-gray-900 border-l-4 ${m.cor} border-t border-r border-b border-gray-800 rounded-xl overflow-hidden transition group hover:opacity-90`}>
            <div className="overflow-hidden h-44">
              <img src={m.img} alt={m.nome} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black">{m.nome}</h3>
                <div className="text-right text-xs text-gray-500">
                  <p>{m.pais}</p>
                  <p>Desde {m.fundacao}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{m.descricao}</p>
              <div className="flex flex-wrap gap-2">
                {m.modelos.map((mod) => (
                  <span key={mod} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">{mod}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

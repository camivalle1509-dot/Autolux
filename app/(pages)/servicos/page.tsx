import { servicos } from '@/lib/data';

export default function Servicos() {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-3xl font-black tracking-wider border-l-4 border-white pl-4">SERVIÇOS</h2>
        <p className="text-gray-400 mt-2">Cuidamos do seu supercar com a excelência que ele merece.</p>
      </div>
      <div className="relative rounded-xl overflow-hidden h-48">
        <img src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1200&q=80" alt="Oficina de luxo" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center px-10">
          <div>
            <p className="text-gray-300 text-sm tracking-widest uppercase mb-1">Atendimento exclusivo</p>
            <h3 className="text-2xl font-black">Mecânicos certificados em veículos de alto desempenho</h3>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {servicos.map((s) => (
          <div key={s.titulo} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-500 transition space-y-3">
            <span className="text-4xl">{s.icon}</span>
            <h3 className="font-black text-lg">{s.titulo}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.descricao}</p>
            <div className="border-t border-gray-800 pt-3 flex justify-between text-xs text-gray-500">
              <span>{s.preco}</span>
              <span>⏱ {s.tempo}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 text-center space-y-3">
        <h3 className="text-xl font-black">Precisa de um orçamento?</h3>
        <p className="text-gray-400 text-sm">Entre em contato e um especialista retornará em até 24h.</p>
        <button className="bg-white text-black font-bold px-8 py-3 rounded hover:bg-gray-200 transition">Solicitar Orçamento</button>
      </div>
    </div>
  );
}

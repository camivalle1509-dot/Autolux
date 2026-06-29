import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black tracking-widest text-white uppercase">
          AUTO<span className="text-gray-400">LUX</span>
        </Link>
        <div className="flex gap-1 text-sm font-semibold tracking-wide">
          <Link href="/" className="px-4 py-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">Início</Link>
          <Link href="/catalogo" className="px-4 py-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">Catálogo</Link>
          <Link href="/marcas" className="px-4 py-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">Marcas</Link>
          <Link href="/servicos" className="px-4 py-2 rounded border border-white text-white hover:bg-white hover:text-black transition">Serviços</Link>
        </div>
      </nav>
    </header>
  );
}

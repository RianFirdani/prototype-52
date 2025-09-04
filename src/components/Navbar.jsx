export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white">
      <div className="text-xl font-bold">☕ Coffee Time</div>
      <ul className="hidden md:flex gap-6">
        <li><a href="#about" className="hover:text-orange-400">Tentang</a></li>
        <li><a href="#menu" className="hover:text-orange-400">Menu</a></li>
        <li><a href="#promo" className="hover:text-orange-400">Promo</a></li>
        <li><a href="#gallery" className="hover:text-orange-400">Galeri</a></li>
        <li><a href="#contact" className="hover:text-orange-400">Kontak</a></li>
      </ul>
      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Reservasi
      </button>
    </nav>
  );
}

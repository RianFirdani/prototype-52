export default function Menu() {
  return (
    <section id="menu" className="py-16 px-6 bg-black text-white">
      <h2 className="text-3xl font-bold mb-8">Menu Kami</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 border border-orange-500 rounded-lg">
          <h3 className="text-xl font-semibold">Cappuccino</h3>
          <p className="text-gray-400">Espresso + susu + foam</p>
          <span className="block mt-2 text-orange-400 font-bold">Rp 25.000</span>
        </div>
        <div className="p-4 border border-orange-500 rounded-lg">
          <h3 className="text-xl font-semibold">Croissant</h3>
          <p className="text-gray-400">Renyah & lembut isi butter</p>
          <span className="block mt-2 text-orange-400 font-bold">Rp 18.000</span>
        </div>
      </div>
    </section>
  );
}

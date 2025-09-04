export default function Hero() {
  return (
    <section className="relative h-[90vh] bg-black text-white flex flex-col justify-center items-start px-6">
      <h1 className="text-5xl md:text-7xl font-bold mb-4">Buat Harimu Lebih Nikmat dengan Kopi</h1>
      <p className="max-w-lg mb-6">
        Di kedai kami, nikmati suasana hangat dengan secangkir kopi terbaik.
      </p>
      <button className="bg-orange-500 text-white px-6 py-3 rounded-lg text-lg">
        Pesan Sekarang
      </button>
    </section>
  );
}

export default function Reservation() {
  return (
    <section id="reservation" className="py-16 px-6 bg-neutral-900 text-white">
      <h2 className="text-3xl font-bold mb-6">Reservasi Meja</h2>
      <form className="max-w-md flex flex-col gap-4">
        <input
          type="text"
          placeholder="Nama"
          className="p-3 rounded-lg bg-black border border-gray-700"
        />
        <input
          type="tel"
          placeholder="Nomor Telepon"
          className="p-3 rounded-lg bg-black border border-gray-700"
        />
        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
          Kirim
        </button>
      </form>
    </section>
  );
}

const features = [
  { icon: "☕", title: "Kopi Terbaik", desc: "Pilih varian kopi favoritmu" },
  { icon: "📶", title: "WiFi Gratis", desc: "Selesaikan kerjaanmu dengan nyaman" },
  { icon: "🍰", title: "Dessert Lezat", desc: "Teman ngopi terbaik" },
  { icon: "🥤", title: "Take Away", desc: "Bawa kopi favoritmu kemana saja" },
];

export default function Features() {
  return (
    <section className="py-12 px-6 bg-neutral-900 text-white grid md:grid-cols-4 gap-6 text-center">
      {features.map((f, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="text-4xl mb-2">{f.icon}</div>
          <h3 className="font-semibold">{f.title}</h3>
          <p className="text-sm text-gray-400">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}

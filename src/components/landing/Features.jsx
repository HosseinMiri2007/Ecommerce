export default function Features() {
  const features = [
    { title: "Fast Delivery", desc: "Get your products in record time.", icon: "🚀" },
    { title: "Best Quality", desc: "Only top-notch items.", icon: "🏆" },
    { title: "24/7 Support", desc: "We are here for you anytime.", icon: "📞" },
  ];

  return (
    <section className="bg-zinc-800 rounded-xl border-2 border-zinc-700 py-16 px-6 lg:px-20 animate-fade-in-up">
      <h2 className="text-3xl font-bold mb-12 text-center text-white">Our Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="text-center p-6 border border-zinc-700 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="text-5xl mb-4">{f.icon}</div>
            <h3 className="font-bold text-xl mb-2 text-white">{f.title}</h3>
            <p className="text-gray-300">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

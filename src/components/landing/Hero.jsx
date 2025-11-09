export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between w-full px-6 lg:px-20 py-16 bg-zinc-800 rounded-xl border-2 border-zinc-700 animate-slide-in-left">
      <div className="lg:w-1/2 mb-8 lg:mb-0">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">
          Shop Any Time With Ease
        </h1>
        <p className="text-gray-300 mb-6">
          Discover the best products, delivered straight to your door.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
          Shop Now
        </button>
      </div>
      <div className="lg:w-1/2 flex justify-center">
        <img src="/hero-image.svg" alt="hero" className="w-full max-w-md" />
      </div>
    </section>
  );
}

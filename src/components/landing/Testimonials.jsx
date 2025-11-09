import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Testimonials() {
  const reviews = [
    { name: "Alice", text: "Amazing service and fast delivery!" },
    { name: "Bob", text: "High quality products, very satisfied." },
    { name: "Charlie", text: "Customer support is top-notch." },
  ];

  return (
    <section className="bg-zinc-800 rounded-xl border-2 border-zinc-700 py-16 px-6 lg:px-20 animate-slide-in-left/">
      <h2 className="text-3xl font-bold mb-12 text-center text-white">
        Testimonials
      </h2>
      <Swiper
        spaceBetween={30}
        slidesPerView={1}
        loop
        autoplay={{ delay: 4000 }}
      >
        {reviews.map((r, i) => (
          <SwiperSlide key={i}>
            <div className="p-8 border border-zinc-700 rounded-lg shadow text-center">
              <p className="text-gray-300 mb-4">"{r.text}"</p>
              <h3 className="font-bold text-white">{r.name}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

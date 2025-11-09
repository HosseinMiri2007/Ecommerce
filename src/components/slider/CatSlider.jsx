import Product from "../Product";
import BaseSlider from "./BaseSlider";
import { SwiperSlide } from "swiper/react";

export default function CatSlider({ products=[] }) {
  return (
    <BaseSlider
      slidesPerView={5}
      breakpoints={{
        0: {
          slidesPerView: 2,
          spaceBetween: 5,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 10,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1280: {
          slidesPerView: 5,
          spaceBetween: 30,
        },
      }}
      enableNav={true}
    >
      {products.map((product, index) => {
        return (
          <SwiperSlide
            key={index}
            className="p-5 children:transition-all children:duration-500
              hover:children:ring-2 hover:children:ring-indigo-400 hover:children:ring-offset-4
            hover:children:ring-offset-slate-900"
          >
            <Product />
          </SwiperSlide>
        );
      })}
    </BaseSlider>
  );
}

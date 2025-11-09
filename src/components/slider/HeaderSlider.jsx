import MovieBox from "../movie/MovieBox";
import BaseSlider from "./BaseSlider";
import { SwiperSlide } from "swiper/react";

export default function HeaderSlider({ movies = [] }) {
  return (
    <BaseSlider
      slidesPerView={5}
      breakpoints={{
        0: {
          slidesPerView: 1,
          spaceBetween: 5,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
      }}
    >
      {movies.map((movie, index) => {
        return (
          <SwiperSlide
            key={index}
            className="p-5 children:transition-all children:duration-500
              hover:children:ring-2 hover:children:ring-indigo-400 hover:children:ring-offset-4
            hover:children:ring-offset-slate-900"
          >
            <MovieBox image={movie.poster} title={movie.title} id={movie.id} />
          </SwiperSlide>
        );
      })}
    </BaseSlider>
  );
}

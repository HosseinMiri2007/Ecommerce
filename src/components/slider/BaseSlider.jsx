import { Swiper } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

export default function BaseSlider({
  children,
  slidesPerView = 3,
  enableNav = false,
  enablePag = false,
  breakpoints,
  spaceBetween = 10,
  className = "",
}) {
  return (
    <div className="mt-5">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={breakpoints}
        navigation={{ enabled: enableNav }}
        pagination={{ enabled: enablePag }}
        className={className}
      >
        {children}
      </Swiper>
    </div>
  );
}

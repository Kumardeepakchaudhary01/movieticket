import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import MovieCard from './MovieCard';

import SkeletonCard from './SkeletonCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Carousel = ({ movies, title, autoPlay = false, isLoading = false }) => {
  if (!isLoading && (!movies || movies.length === 0)) return null;

  return (
    <div className="py-2">
      <h2 className="text-2xl font-bold text-bms-textDark mb-6">{title}</h2>
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay]}
        spaceBetween={24}
        slidesPerView={1.2}
        navigation
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={autoPlay ? { delay: 4000, disableOnInteraction: false } : false}
        breakpoints={{
          480: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4.2 },
          1280: { slidesPerView: 5.2 },
          1536: { slidesPerView: 6.2 },
          1920: { slidesPerView: 7.2 }
        }}
        className="pb-12"
      >
        {isLoading 
          ? [...Array(10)].map((_, index) => (
              <SwiperSlide key={`skeleton-${index}`} className="pb-8 h-auto">
                <SkeletonCard />
              </SwiperSlide>
            ))
          : movies.map((movie) => (
              <SwiperSlide key={movie.id} className="pb-8 h-auto">
                <MovieCard movie={movie} />
              </SwiperSlide>
            ))
        }
      </Swiper>
      <style>{`
        .swiper-button-next, .swiper-button-prev {
          background-color: rgba(28, 28, 28, 0.7);
          color: white !important;
          width: 44px !important;
          height: 44px !important;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0,0,0,0.25);
          transition: all 0.2s ease;
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 18px !important;
          font-weight: 900;
        }
        .swiper-button-next:hover, .swiper-button-prev:hover {
          background-color: #F84464;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
};

export default Carousel;

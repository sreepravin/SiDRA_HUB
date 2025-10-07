// ImageCarousel: Seamless, automatic, production-ready Swiper carousel
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import React from 'react';

const images = [
  "/Inaugration_photo.png",
  "/1.png",
  "/2.png",
  "/3.png",
  "/4.png",
  "/5.png"
];

interface ImageCarouselProps {
  className?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ className = '' }) => (
  <div className={`w-full aspect-[16/9] bg-muted rounded-lg overflow-hidden ${className}`}>
    <Swiper
      loop
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      allowTouchMove={false}
      slidesPerView={1}
      speed={800}
      modules={[Autoplay]}
      style={{ width: '100%', height: '100%' }}
    >
      {images.map((src, idx) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`Slide ${idx + 1}`}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            draggable={false}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default ImageCarousel; 
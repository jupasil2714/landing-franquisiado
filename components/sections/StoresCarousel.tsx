"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import type { Dictionary } from "@/lib/dictionaries/types";

interface StoresCarouselProps {
  dict: Dictionary;
}

export default function StoresCarousel({ dict }: StoresCarouselProps) {
  const data = dict.home.tiendas;
  return (
    <section className="bg-clean-gray py-24">
      <div className="mx-auto mb-12 max-w-[1440px] px-8">
        <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
          {data.label}
        </h2>
        <p className="max-w-[640px] font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
          {data.title}
        </p>
      </div>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={1.2}
        spaceBetween={16}
        freeMode
        loop
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.2 },
          1440: { slidesPerView: 4.2 },
        }}
        className="!px-8"
      >
        {data.slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <PhotoPlaceholder
              ratio="aspect-[3/4]"
              label={slide.label}
              src={slide.image}
              alt={slide.label}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

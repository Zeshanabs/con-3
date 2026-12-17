// Testimonials slider (Swiper). Content: src/data/testimonials.json
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import testimonials from '../data/testimonials.json';
import { prefersReducedMotion } from '../lib/motion';

export default function Testimonials() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, A11y, Keyboard]}
      spaceBetween={24}
      slidesPerView={1}
      breakpoints={{ 768: { slidesPerView: 2 } }}
      autoplay={prefersReducedMotion() ? false : { delay: 6000, disableOnInteraction: true, pauseOnMouseEnter: true }}
      pagination={{ clickable: true }}
      keyboard={{ enabled: true }}
      a11y={{ enabled: true }}
      className="!pb-14"
    >
      {testimonials.map((t, i) => (
        <SwiperSlide key={i} className="!h-auto">
          <figure className="flex h-full flex-col justify-between border border-navy/10 bg-white p-8 sm:p-10">
            <div>
              <svg viewBox="0 0 40 30" className="h-8 w-10 text-bronze" fill="currentColor" aria-hidden="true"><path d="M0 30V17C0 7 6 1 16 0v6c-5 1-8 5-8 10h8v14H0Zm24 0V17c0-10 6-16 16-17v6c-5 1-8 5-8 10h8v14H24Z" /></svg>
              <blockquote className="mt-6 text-lg leading-relaxed text-navy">{t.quote}</blockquote>
            </div>
            <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
              <span>
                <span className="block text-sm font-extrabold uppercase tracking-wide text-navy">{t.name}</span>
                <span className="block text-xs text-navy/60">{t.org}</span>
              </span>
              {t.sample && <span className="sample-tag">Sample</span>}
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

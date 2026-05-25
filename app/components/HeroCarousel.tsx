"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback,useEffect } from "react";

const slides = [
  "/products/linen-purple.jpeg",
  "/products/linen-green.jpeg",
  "/products/checks-polo.jpeg",
  "/products/checks-italia.jpeg",
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    useEffect(() => {
    if (!emblaApi) return;

    const interval = setInterval(() => {
        emblaApi.scrollNext();
    }, 3000);

    return () => clearInterval(interval);
    }, [emblaApi]);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="relative overflow-hidden rounded-[2rem]">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((src) => (
            <div key={src} className="min-w-0 flex-[0_0_100%]">
              <Image
                src={src}
                alt="JF Clothing Collection"
                width={1200}
                height={800}
                className="h-[420px] w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <button onClick={prev} className="absolute left-4 top-1/2 rounded-full bg-white/80 px-4 py-2">
        ‹
      </button>

      <button onClick={next} className="absolute right-4 top-1/2 rounded-full bg-white/80 px-4 py-2">
        ›
      </button>
    </div>
  );
}
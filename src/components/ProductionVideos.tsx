"use client";

import { useEffect, useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import { productionVideos } from "@/data/products";

// Plays a muted clip only while it is on screen, to save data and CPU.
function ProductionClip({ file, title }: { file: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={`/videos/production/${file}.mp4`}
      poster={`/videos/production/${file}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={title}
      className="w-full h-full object-cover"
    />
  );
}

export default function ProductionVideos({ className = "" }: { className?: string }) {
  return (
    <section id="production-videos" className={`py-16 sm:py-20 lg:py-24 bg-[#F8F8F8] scroll-mt-24 ${className}`}>
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" duration={600}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-[18px] h-[2px] bg-[#E51E2A]" />
            <span className="text-[12px] font-semibold text-[#777777] uppercase tracking-wider">
              ON THE SHOP FLOOR
            </span>
          </div>

          <div className="text-center max-w-[620px] mx-auto mb-10 sm:mb-12">
            <h2 className="text-[30px] sm:text-[38px] font-bold text-[#080808] tracking-tight">
              How Our Products Are Made
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#555555]">
              Real footage from our CNC machining centres as mould plates and cores take shape.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 max-w-[340px] sm:max-w-[900px] mx-auto">
          {productionVideos.map((video, idx) => (
            <ScrollReveal key={video.file} direction="up" duration={700} delay={idx * 100}>
              <figure className="bg-white border border-[#E5E5E5] rounded-[4px] shadow-xs overflow-hidden group hover:border-[#E51E2A] transition-colors">
                <div className="aspect-[9/16] bg-[#080808]">
                  <ProductionClip file={video.file} title={video.title} />
                </div>
                <figcaption className="p-4">
                  <h3 className="text-[15px] font-semibold text-[#080808]">{video.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#555555]">{video.caption}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

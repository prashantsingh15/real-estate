import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { villas } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export default function VillasShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance + window.innerWidth}`,
          scrub: 0.8,
          pin: true,
          onUpdate: (self) => {
            const idx = Math.min(
              villas.length - 1,
              Math.floor(self.progress * villas.length)
            );
            if (idx !== activeRef.current) {
              activeRef.current = idx;
              setActive(idx);
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="villas"
      className="relative h-[100svh] w-full overflow-hidden bg-surface"
      style={
        {
          '--villa-active-w': '85vw',
          '--villa-inactive-w': '65vw',
          '--villa-active-min': '280px',
          '--villa-inactive-min': '180px',
        } as React.CSSProperties
      }
    >
      <div className="absolute top-14 sm:top-16 left-0 right-0 z-10 container-edge">
        <p className="label text-gold/80 mb-3">Luxury Villas</p>
        <h2 className="font-display text-display-md">Five Villas, Set Apart From the Tower</h2>
      </div>

      <div ref={trackRef} className="flex items-center h-full gap-5 sm:gap-8 pl-6 sm:pl-10 lg:pl-20 pr-[20vw] will-change-transform">
        {villas.map((v, i) => (
          <div
            key={v.id}
            className="relative shrink-0 h-[62svh] sm:h-[62vh] overflow-hidden transition-all duration-700 ease-cinematic"
            style={{
              width: active === i ? 'var(--villa-active-w)' : 'var(--villa-inactive-w)',
              filter: active === i ? 'blur(0px)' : 'blur(2px)',
              opacity: active === i ? 1 : 0.5,
              minWidth: active === i ? 'var(--villa-active-min)' : 'var(--villa-inactive-min)',
            }}
          >
            <img
              src={v.image}
              alt={v.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="label text-gold/70 mb-2">0{i + 1}</p>
              <h3 className="font-display text-lg sm:text-xl text-white mb-2">{v.name}</h3>
              {active === i && (
                <p className="text-sm text-ivory/70 font-body max-w-xs">{v.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

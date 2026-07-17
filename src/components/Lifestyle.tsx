import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAMES = [
  {
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2400&auto=format&fit=crop',
    eyebrow: 'Morning',
    line: 'Light enters the atrium before the city wakes.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2400&auto=format&fit=crop',
    eyebrow: 'Afternoon',
    line: 'The pool holds the sky, still, until dusk arrives.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2400&auto=format&fit=crop',
    eyebrow: 'Evening',
    line: 'The bronze screen turns the last light to amber.',
  },
];

export default function Lifestyle() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<HTMLDivElement[]>([]);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top top',
        end: `+=${FRAMES.length * 100}%`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(
            FRAMES.length - 1,
            Math.floor(self.progress * FRAMES.length)
          );
          frameRefs.current.forEach((el, i) => {
            gsap.to(el, { opacity: i === idx ? 1 : 0, duration: 0.6, overwrite: true });
          });
          textRefs.current.forEach((el, i) => {
            gsap.to(el, {
              opacity: i === idx ? 1 : 0,
              y: i === idx ? 0 : 16,
              duration: 0.6,
              overwrite: true,
            });
          });
        },
      });

      return () => st.kill();
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative h-[100svh] w-full overflow-hidden">
      {FRAMES.map((f, i) => (
        <div
          key={f.eyebrow}
          ref={(el) => {
            if (el) frameRefs.current[i] = el;
          }}
          className="absolute inset-0 will-change-[opacity]"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          <img src={f.image} alt={f.line} className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-ink/50" />
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center container-edge">
        <div className="relative max-w-2xl min-h-[220px]">
          {FRAMES.map((f, i) => (
            <div
              key={f.eyebrow}
              ref={(el) => {
                if (el) textRefs.current[i] = el;
              }}
              className="absolute inset-0 will-change-[opacity,transform]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <p className="label text-gold/80 mb-5">{f.eyebrow} at Aurelia</p>
              <h2 className="font-display text-display-lg text-white">{f.line}</h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

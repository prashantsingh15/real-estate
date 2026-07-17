import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { residences } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProperties() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.property-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 90, rotate: i % 2 === 0 ? -3 : 3, opacity: 0 },
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="featured-properties" ref={sectionRef} className="container-edge py-28 md:py-40">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
        <div>
          <p className="label text-gold/80 mb-4">Featured Residences</p>
          <h2 className="font-display text-display-lg max-w-xl">
            Four Remain, Each Unrepeated
          </h2>
        </div>
        <p className="max-w-sm text-ivory/60 font-body text-sm">
          No two floor plans at Aurelia share a footprint. What follows is a private selection,
          shown by appointment only.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
        {residences.map((r) => (
          <article
            key={r.id}
            className="property-card group relative overflow-hidden bg-surface"
          >
            <div className="relative h-[300px] sm:h-[420px] overflow-hidden">
              <img
                src={r.image}
                alt={`${r.name}, ${r.type} at Aurelia Residences`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-0 border border-transparent group-hover:border-gold/50 transition-colors duration-500" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
              <p className="label text-gold/80 mb-2">{r.type}</p>
              <h3 className="font-display text-xl sm:text-2xl text-white mb-3">{r.name}</h3>

              <div className="flex items-center justify-between">
                <div className="overflow-hidden">
                  <p className="text-sm text-ivory/70 font-body translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-cinematic">
                    {r.size} · {r.orientation}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="label text-gold/80 border border-ivory/30 px-4 py-2 whitespace-nowrap group-hover:border-gold group-hover:text-gold group-hover:px-6 transition-all duration-400 ease-cinematic"
                >
                  Enquire
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

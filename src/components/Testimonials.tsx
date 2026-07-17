import { testimonials } from '@/data/content';

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="py-28 md:py-40 overflow-hidden">
      <div className="container-edge mb-14">
        <p className="label text-gold/80 mb-4">In Their Words</p>
        <h2 className="font-display text-display-lg max-w-xl">Held by Those Who Live There</h2>
      </div>

      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-6 animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <blockquote
              key={`${t.id}-${i}`}
              className="glass w-[85vw] sm:w-[340px] md:w-[420px] shrink-0 p-6 sm:p-8"
            >
              <p className="font-display text-base sm:text-lg md:text-xl leading-snug text-ivory/90 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="label text-gold/80">
                {t.name} <span className="text-ivory/40 normal-case tracking-normal">— {t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

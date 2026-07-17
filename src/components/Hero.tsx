import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HEADLINE_LINES = ['An Address', 'That Will Never', 'Repeat.'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 40, damping: 20 });
  const springY = useSpring(my, { stiffness: 40, damping: 20 });
  const bgX = useTransform(springX, [-1, 1], [-16, 16]);
  const bgY = useTransform(springY, [-1, 1], [-16, 16]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    let ticking = false;
    const handleMove = (e: MouseEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const { innerWidth, innerHeight } = window;
        mx.set((e.clientX / innerWidth) * 2 - 1);
        my.set((e.clientY / innerHeight) * 2 - 1);
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mx, my]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100svh] w-full overflow-hidden flex items-end"
    >
      {/* Cinematic background — slow zoom via CSS animation, subtle parallax via mouse */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 -m-4 will-change-transform"
      >
        <div className="absolute inset-0 animate-[hero-zoom_24s_ease-in-out_infinite_alternate]">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2400&auto=format&fit=crop"
            alt="Aurelia Residences at dusk, seen across still water"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="absolute inset-0 bg-ink/20" />

      <div className="relative z-10 container-edge pb-20 sm:pb-24 md:pb-28 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="label text-gold mb-6"
        >
          Eleven Residences — Private Invitation Only
        </motion.p>

        <h1 className="font-display text-display-xl text-white">
          {HEADLINE_LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  delay: 0.9 + i * 0.15,
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6"
        >
          <motion.a
            href="#contact"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-fit items-center label bg-gold text-ink px-8 py-4 hover:bg-gold-light transition-colors duration-300"
          >
            Request Private Viewing
          </motion.a>
          <p className="max-w-xs text-sm text-ivory/60 font-body">
            Eleven residences. Six years in the making. Fewer than half remain.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 right-6 lg:right-20 z-10 flex flex-col items-center gap-2 text-ivory/50"
      >
        <span className="label text-gold/80 rotate-90 origin-center whitespace-nowrap mb-6 hidden md:block">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}

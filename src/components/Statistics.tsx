import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '@/data/content';

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-display-lg text-white">
      {display}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <motion.section
      ref={sectionRef}
      initial={{ backgroundColor: '#0B0B0B' }}
      animate={{ backgroundColor: inView ? '#141414' : '#0B0B0B' }}
      transition={{ duration: 1.8, ease: 'easeOut' }}
      className="py-28 md:py-36"
    >
      <div className="container-edge">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: inView ? '100%' : '0%' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-gold/50 mb-16"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
            >
              <CountUp value={s.value} suffix={s.suffix} />
              <p className="mt-3 text-sm text-ivory/60 font-body max-w-[180px]">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

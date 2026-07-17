import { motion } from 'framer-motion';
import {
  Waves,
  Wine,
  Film,
  Trees,
  BellRing,
  DoorOpen,
  type LucideIcon,
} from 'lucide-react';
import { amenities } from '@/data/content';

const ICONS: Record<string, LucideIcon> = {
  a01: Waves,
  a02: Wine,
  a03: Film,
  a04: Trees,
  a05: BellRing,
  a06: DoorOpen,
};

export default function Amenities() {
  return (
    <section id="amenities" className="container-edge py-28 md:py-40">
      <div className="mb-16 max-w-xl">
        <p className="label text-gold/80 mb-4">In Residence</p>
        <h2 className="font-display text-display-lg">Six Rooms No Brochure Can Show</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ivory/10">
        {amenities.map((a, i) => {
          const Icon = ICONS[a.id];
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="bg-ink p-10 flex flex-col gap-6 group"
            >
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 + 0.15, ease: 'backOut' }}
                className="text-gold"
              >
                <Icon size={28} strokeWidth={1.25} />
              </motion.div>
              <div>
                <h3 className="font-display text-xl mb-2 group-hover:text-gold transition-colors duration-300">
                  {a.title}
                </h3>
                <p className="text-sm text-ivory/60 font-body leading-relaxed">
                  {a.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

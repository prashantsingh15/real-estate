import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { residences } from '@/data/content';

export default function FloorPlans() {
  const [activeId, setActiveId] = useState(residences[0].id);
  const active = residences.find((r) => r.id === activeId)!;

  return (
    <section className="container-edge py-28 md:py-40">
      <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="label text-gold/80 mb-4">Floor Plans</p>
          <h2 className="font-display text-display-lg max-w-xl">Trace Every Room Before You Arrive</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10">
        <div className="relative bg-surface h-[300px] sm:h-[420px] md:h-[520px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <FloorPlanSvg residenceId={active.id} />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <p className="label text-gold/80">{active.name}</p>
            <p className="label text-ivory/50">{active.size}</p>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-ivory/10 border-t border-b border-ivory/10 lg:border-none">
          {residences.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveId(r.id)}
              className={`text-left py-5 px-2 transition-colors duration-300 ${
                activeId === r.id ? 'text-gold' : 'text-ivory/60 hover:text-ivory'
              }`}
              aria-pressed={activeId === r.id}
            >
              <span className="label block mb-1">{r.type}</span>
              <span className="font-display text-lg">{r.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Abstract architectural line-plan, unique per residence via a seeded layout. */
function FloorPlanSvg({ residenceId }: { residenceId: string }) {
  const seed = residenceId.charCodeAt(1) + residenceId.charCodeAt(2);
  const rooms = [
    { x: 40, y: 40, w: 180 + (seed % 40), h: 140 },
    { x: 240 + (seed % 20), y: 40, w: 160, h: 90 },
    { x: 240 + (seed % 20), y: 150, w: 160, h: 90 },
    { x: 40, y: 200, w: 180 + (seed % 40), h: 100 },
  ];
  return (
    <svg viewBox="0 0 460 320" className="h-full w-full p-8" preserveAspectRatio="xMidYMid meet">
      <rect x="1" y="1" width="458" height="318" fill="none" stroke="#ECECEC" strokeOpacity="0.15" />
      {rooms.map((r, i) => (
        <rect
          key={i}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          fill="none"
          stroke="#C8A46B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
      ))}
      <line x1="40" y1="1" x2="40" y2="319" stroke="#ECECEC" strokeOpacity="0.08" />
    </svg>
  );
}

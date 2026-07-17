import { useEffect, useRef } from 'react';

/**
 * A quiet signature touch: a thin gold ring that trails the pointer and
 * widens over anything clickable — echoing the gold thread motif used
 * throughout the page (dividers, labels, borders) without adding noise.
 */
export default function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const ring = ringRef.current;
    if (!ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, input, textarea');
      ring.style.width = interactive ? '52px' : '28px';
      ring.style.height = interactive ? '52px' : '28px';
      ring.style.borderColor = interactive ? '#C8A46B' : 'rgba(200,164,107,0.5)';
    };

    let raf = 0;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block rounded-full border transition-[width,height,border-color] duration-200 ease-out"
      style={{ width: 28, height: 28, borderColor: 'rgba(200,164,107,0.5)' }}
    />
  );
}

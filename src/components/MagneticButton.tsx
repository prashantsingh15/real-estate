import { useRef, type ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>;

interface Props extends NativeButtonProps {
  children: React.ReactNode;
}

export default function MagneticButton({ children, className = '', ...rest }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const apply = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `translate(${offsetRef.current.x}px, ${offsetRef.current.y}px)`;
  };

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    offsetRef.current = { x: x * 0.25, y: y * 0.3 };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        apply();
      });
    }
  };

  const reset = () => {
    offsetRef.current = { x: 0, y: 0 };
    apply();
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={`relative label text-ink bg-gold px-8 py-4 w-fit self-start overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(200,164,107,0.45)] ${className}`}
      style={{ willChange: 'transform' }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

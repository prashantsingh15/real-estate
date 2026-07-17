import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-28 md:py-40">
      <div className="container-edge grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="label text-gold/80 mb-4">Private Enquiry</p>
          <h2 className="font-display text-display-lg mb-8 max-w-lg">
            Aurelia Is Shown by Appointment Only
          </h2>
          <p className="text-ivory/60 font-body max-w-md mb-10">
            Leave your details and a private advisor will contact you within one business day
            to arrange a viewing.
          </p>

          <div className="glass p-8 md:p-10">
            {submitted ? (
              <p className="font-display text-xl text-gold">
                Thank you. Your advisor will be in touch shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="label text-ivory/50">Full Name</span>
                    <input
                      required
                      type="text"
                      className="bg-transparent border-b border-ivory/20 py-2 focus:border-gold outline-none transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="label text-ivory/50">Email</span>
                    <input
                      required
                      type="email"
                      className="bg-transparent border-b border-ivory/20 py-2 focus:border-gold outline-none transition-colors"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="label text-ivory/50">Message</span>
                  <textarea
                    rows={3}
                    className="bg-transparent border-b border-ivory/20 py-2 focus:border-gold outline-none transition-colors resize-none"
                  />
                </label>

                <MagneticButton type="submit">Request Private Viewing</MagneticButton>
              </form>
            )}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-6 text-sm text-ivory/60 font-body">
            <a href="tel:+15551234567" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={16} strokeWidth={1.5} /> +1 (555) 123-4567
            </a>
            <a
              href="mailto:private@aurelia-residences.com"
              className="flex items-center gap-2 hover:text-gold transition-colors"
            >
              <Mail size={16} strokeWidth={1.5} /> private@aurelia-residences.com
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="relative h-[300px] sm:h-[420px] lg:h-[560px] w-full overflow-hidden"
        >
          <iframe
            title="Aurelia Residences location"
            className="h-full w-full grayscale invert-[0.92] contrast-[1.1] opacity-90"
            style={{ border: 0 }}
            loading="lazy"
            src="https://www.google.com/maps?q=New%20York&output=embed"
          />
          <div className="pointer-events-none absolute inset-0 border border-gold/20" />
        </motion.div>
      </div>
    </section>
  );
}

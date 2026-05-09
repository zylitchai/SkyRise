import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ClosingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const image = imageRef.current;
    const cta = ctaRef.current;
    
    if (!section || !heading || !image || !cta) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(heading,
          { y: '-10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(image,
          { y: '18vh', scale: 0.88, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(cta,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(heading,
          { opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(image,
          { opacity: 0, scale: 1.04, ease: 'power2.in' },
          0.7
        )
        .to(cta,
          { opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-near-black overflow-hidden z-90"
      style={{ zIndex: 90 }}
    >
      {/* Heading */}
      <h2
        ref={headingRef}
        className="absolute top-[12vh] left-[6vw] right-[6vw] font-display heading-xl text-cream text-center"
      >
        Your perfect floor<br />
        <span className="text-cream/80">is a conversation away.</span>
      </h2>

      {/* Center image */}
      <div
        ref={imageRef}
        className="absolute left-[10vw] md:left-[18vw] top-[36vh] w-[80vw] md:w-[64vw] h-[38vh] md:h-[44vh] rounded-xl overflow-hidden shadow-elevated"
      >
        <img
          src="/closing_room.jpg"
          alt="Beautiful room with premium flooring"
          className="w-full h-full object-cover image-warm-grade"
        />
      </div>

      {/* CTA */}
      <div
        ref={ctaRef}
        className="absolute bottom-[12vh] left-1/2 -translate-x-1/2"
      >
        <Link
          to="/contact"
          className="btn-pill-red inline-flex items-center gap-2 group text-lg px-8 py-4"
        >
          Request an estimate
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}

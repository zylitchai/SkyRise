import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = ['Waterproof', 'Pets OK', 'Underfloor heating', '10-25 year wear'];

export default function ExploreSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const image = imageRef.current;
    const featuresEl = featuresRef.current;
    
    if (!section || !heading || !image || !featuresEl) return;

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
          { y: '18vh', scale: 0.86, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(featuresEl.querySelectorAll('.feature-item'),
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.1
        );

      // Settle at 30% - hold until 70%

      // EXIT (70% - 100%)
      scrollTl
        .to(heading,
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(image,
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(featuresEl,
          { opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-near-black overflow-hidden z-30"
    >
      {/* Heading */}
      <h2
        ref={headingRef}
        className="absolute top-[8vh] left-[6vw] right-[6vw] font-display heading-xl text-cream text-center"
      >
        Explore the range
      </h2>

      {/* Center image */}
      <div
        ref={imageRef}
        className="absolute left-[10vw] md:left-[18vw] top-[28vh] w-[80vw] md:w-[64vw] h-[40vh] md:h-[44vh] rounded-xl overflow-hidden shadow-elevated"
      >
        <img
          src="/explore_range_living.jpg"
          alt="Panoramic living space with premium flooring"
          className="w-full h-full object-cover image-warm-grade"
        />
      </div>

      {/* Features list */}
      <div
        ref={featuresRef}
        className="absolute bottom-[10vh] left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-4 md:gap-8"
      >
        {features.map((feature, index) => (
          <div key={index} className="feature-item flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-red" />
            <span className="text-cream/80 text-sm md:text-base font-medium">{feature}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

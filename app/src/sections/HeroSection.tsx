import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const badge = badgeRef.current;
    const thumbnails = thumbnailsRef.current;
    const paper = paperRef.current;
    
    if (!section || !image || !content || !badge || !thumbnails || !paper) return;

    const ctx = gsap.context(() => {
      // Initial load animations
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      
      loadTl
        .fromTo(image, 
          { x: '-8vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, duration: 0.9 }
        )
        .fromTo(paper,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.6'
        )
        .fromTo(content.querySelectorAll('.hero-line'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(badge,
          { scale: 0.2, rotation: -12, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.8)' },
          '-=0.5'
        )
        .fromTo(thumbnails.querySelectorAll('.thumb-item'),
          { x: '6vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.1, duration: 0.5 },
          '-=0.4'
        );

      // Scroll-driven exit animation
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

      // Settle phase: 0% - 70% (hold)
      // Exit phase: 70% - 100%
      scrollTl
        .fromTo(image,
          { y: 0, scale: 1, opacity: 1 },
          { y: '-12vh', scale: 1.08, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo([paper, content],
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(thumbnails,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(badge,
          { scale: 1, rotation: 0, opacity: 1 },
          { scale: 0.85, rotation: 8, opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-warm-stone overflow-hidden z-10"
    >
      {/* Tagline */}
      <div className="absolute top-[6vh] left-[6vw] z-20">
        <span className="caption-upper text-warm-gray">Floors for modern life.</span>
      </div>

      {/* Paper deck background */}
      <div
        ref={paperRef}
        className="absolute right-[4vw] top-[16vh] w-[36vw] h-[68vh] bg-paper rounded-xl shadow-soft z-0"
      />

      {/* Main hero image */}
      <div
        ref={imageRef}
        className="absolute left-[8vw] md:left-[18vw] top-[12vh] w-[60vw] md:w-[40vw] h-[50vh] md:h-[76vh] rounded-xl overflow-hidden shadow-elevated z-10"
      >
        <img
          src="/hero_living_room.jpg"
          alt="Modern living room with premium flooring"
          className="w-full h-full object-cover image-warm-grade"
        />
      </div>

      {/* Red badge */}
      <div
        ref={badgeRef}
        className="absolute left-[52vw] md:left-[12vw] top-[8vh] md:top-[18vh] w-[100px] h-[100px] md:w-[130px] md:h-[130px] circle-badge z-30 shadow-elevated"
      >
        <div className="text-center">
          <span className="block text-2xl md:text-3xl font-bold leading-none">40+</span>
          <span className="block text-xs font-body font-normal mt-1">Styles</span>
        </div>
      </div>

      {/* Right content block */}
      <div
        ref={contentRef}
        className="absolute right-[6vw] md:right-[8vw] top-[58vh] md:top-[18vh] w-[88vw] md:w-[28vw] z-20"
      >
        <h1 className="font-display heading-lg text-espresso mb-4">
          <span className="hero-line block">Elevator flooring</span>
          <span className="hero-line block">that finally fits</span>
          <span className="hero-line block">your routine.</span>
        </h1>
        <p className="hero-line text-warm-gray text-base md:text-lg leading-relaxed mb-6 max-w-sm">
          Quiet underfoot. Easy to clean. Designed for real traffic.
        </p>
        <Link
          to="/catalog"
          className="hero-line btn-pill-red inline-flex items-center gap-2 group"
        >
          Explore surfaces
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <p className="hero-line text-warm-gray text-xs mt-4">
          Free samples • London-wide fitting
        </p>
      </div>

      {/* Right thumbnails */}
      <div
        ref={thumbnailsRef}
        className="hidden lg:flex absolute right-[4vw] top-[14vh] w-[7vw] h-[72vh] flex-col gap-[10px] z-20"
      >
        <div className="thumb-item flex-1 rounded-xl overflow-hidden shadow-soft">
          <img
            src="/hero_thumbnails.jpg"
            alt="Wood flooring texture"
            className="w-full h-full object-cover image-warm-grade"
          />
        </div>
        <div className="thumb-item flex-1 rounded-xl overflow-hidden shadow-soft">
          <img
            src="/catalog_tile.jpg"
            alt="Tile flooring texture"
            className="w-full h-full object-cover image-warm-grade"
          />
        </div>
        <div className="thumb-item flex-1 rounded-xl overflow-hidden shadow-soft">
          <img
            src="/catalog_carpet.jpg"
            alt="Carpet texture"
            className="w-full h-full object-cover image-warm-grade"
          />
        </div>
      </div>
    </section>
  );
}

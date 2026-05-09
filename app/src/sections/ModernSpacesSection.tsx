import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Timer, Sparkles, Volume2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { icon: Timer, label: 'Quick install' },
  { icon: Sparkles, label: 'Easy clean' },
  { icon: Volume2, label: 'Acoustic rated' },
];

export default function ModernSpacesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightImage = rightImageRef.current;
    const content = contentRef.current;
    const badge = badgeRef.current;
    
    if (!section || !leftPanel || !rightImage || !content || !badge) return;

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
        .fromTo(leftPanel,
          { x: '-60vw' },
          { x: 0, ease: 'none' },
          0
        )
        .fromTo(rightImage,
          { x: '60vw' },
          { x: 0, ease: 'none' },
          0
        )
        .fromTo(content.querySelectorAll('.content-item'),
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        )
        .fromTo(badge,
          { scale: 0.2, rotation: -10, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, ease: 'back.out(1.7)' },
          0.15
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(leftPanel,
          { x: '-30vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(rightImage,
          { x: '30vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(badge,
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-40"
    >
      {/* Left dark panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-full md:w-[52vw] h-full bg-near-black z-10"
      >
        <div
          ref={contentRef}
          className="flex flex-col justify-center h-full px-8 md:px-[6vw] py-20"
        >
          <h2 className="content-item font-display heading-lg text-cream mb-6 max-w-md">
            Modern spaces start underfoot.
          </h2>
          <p className="content-item text-cream/70 text-base md:text-lg leading-relaxed mb-8 max-w-md">
            Wide-plank textures, matte finishes, and acoustic cores—engineered for open-plan living.
          </p>
          <Link
            to="/catalog"
            className="content-item btn-pill-red inline-flex items-center gap-2 w-fit group"
          >
            See modern styles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Highlights */}
          <div className="content-item flex flex-wrap gap-6 mt-12">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <item.icon size={16} className="text-accent-red" />
                <span className="text-cream/60 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right image */}
      <div
        ref={rightImageRef}
        className="hidden md:block absolute right-0 top-0 w-[48vw] h-full z-0"
      >
        <img
          src="/modern_spaces_corridor.jpg"
          alt="Modern corridor with premium flooring"
          className="w-full h-full object-cover image-warm-grade"
        />
      </div>

      {/* Badge overlapping seam */}
      <div
        ref={badgeRef}
        className="hidden md:flex absolute left-[46vw] top-[10vh] w-[120px] h-[120px] circle-badge z-20 shadow-elevated"
      >
        <div className="text-center">
          <span className="block text-lg font-bold">NEW</span>
          <span className="block text-xs">Collection</span>
        </div>
      </div>
    </section>
  );
}

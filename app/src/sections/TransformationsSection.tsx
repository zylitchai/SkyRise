import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function TransformationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);

  useEffect(() => {
    const section = sectionRef.current;
    const leftImage = leftImageRef.current;
    const rightImage = rightImageRef.current;
    const content = contentRef.current;
    
    if (!section || !leftImage || !rightImage || !content) return;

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
        .fromTo(leftImage,
          { x: '-60vw' },
          { x: 0, ease: 'none' },
          0
        )
        .fromTo(rightImage,
          { x: '60vw' },
          { x: 0, ease: 'none' },
          0
        )
        .fromTo(content.querySelectorAll('.transform-text'),
          { y: '-4vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.1
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(leftImage,
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(rightImage,
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(content.querySelectorAll('.transform-text'),
          { opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-warm-stone overflow-hidden z-60"
      style={{ zIndex: 60 }}
    >
      {/* Content overlay */}
      <div ref={contentRef} className="absolute inset-0 z-20 pointer-events-none">
        {/* Heading */}
        <div className="transform-text absolute top-[8vh] left-[6vw]">
          <h2 className="font-display heading-lg text-espresso">
            Transformations.
          </h2>
          <Link
            to="/projects"
            className="pointer-events-auto inline-flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all mt-3"
          >
            See more projects
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Captions */}
        <div className="transform-text absolute bottom-[12vh] left-[6vw] md:left-[25vw] -translate-x-0 md:-translate-x-1/2">
          <div className="bg-warm-stone/90 backdrop-blur-sm rounded-lg px-4 py-2">
            <p className="text-sm font-medium text-espresso">Old carpet & wear</p>
          </div>
        </div>
        <div className="transform-text absolute bottom-[12vh] right-[6vw] md:right-[25vw] translate-x-0 md:translate-x-1/2">
          <div className="bg-warm-stone/90 backdrop-blur-sm rounded-lg px-4 py-2">
            <p className="text-sm font-medium text-espresso">New surface, same space.</p>
          </div>
        </div>
      </div>

      {/* Split view with interactive slider */}
      <div className="absolute inset-0 flex">
        {/* Left image (Before) */}
        <div
          ref={leftImageRef}
          className="absolute left-0 top-0 h-full overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src="/transform_before.jpg"
            alt="Worn old carpet floor"
            className="absolute left-0 top-0 h-full w-[100vw] object-cover image-warm-grade"
            style={{ objectPosition: 'left center' }}
          />
        </div>

        {/* Right image (After) */}
        <div
          ref={rightImageRef}
          className="absolute right-0 top-0 h-full overflow-hidden"
          style={{ width: `${100 - sliderPos}%` }}
        >
          <img
            src="/transform_after.jpg"
            alt="New smooth flooring after renovation"
            className="absolute right-0 top-0 h-full w-[100vw] object-cover image-warm-grade"
            style={{ objectPosition: 'right center' }}
          />
        </div>

        {/* Slider handle */}
        <div
          className="absolute top-0 h-full w-1 bg-accent-red cursor-ew-resize z-30"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          onMouseDown={() => {
            const handleMouseMove = (moveEvent: MouseEvent) => {
              const rect = sectionRef.current?.getBoundingClientRect();
              if (!rect) return;
              const newPos = ((moveEvent.clientX - rect.left) / rect.width) * 100;
              setSliderPos(Math.max(5, Math.min(95, newPos)));
            };
            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove);
              document.removeEventListener('mouseup', handleMouseUp);
            };
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
          }}
          onTouchStart={() => {
            const handleTouchMove = (moveEvent: TouchEvent) => {
              const rect = sectionRef.current?.getBoundingClientRect();
              if (!rect) return;
              const newPos = ((moveEvent.touches[0].clientX - rect.left) / rect.width) * 100;
              setSliderPos(Math.max(5, Math.min(95, newPos)));
            };
            const handleTouchEnd = () => {
              document.removeEventListener('touchmove', handleTouchMove);
              document.removeEventListener('touchend', handleTouchEnd);
            };
            document.addEventListener('touchmove', handleTouchMove);
            document.addEventListener('touchend', handleTouchEnd);
          }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-accent-red flex items-center justify-center shadow-elevated">
            <div className="flex gap-0.5">
              <span className="w-0.5 h-3 bg-white rounded-full" />
              <span className="w-0.5 h-3 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

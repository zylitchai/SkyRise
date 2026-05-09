import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const materials = [
  { label: 'Hardwood', image: '/catalog_preview_hardwood.jpg' },
  { label: 'Laminate', image: '/catalog_laminate.jpg' },
  { label: 'Vinyl', image: '/catalog_lvt.jpg' },
  { label: 'Tile', image: '/catalog_tile.jpg' },
];

export default function CoreSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Left heading
      gsap.fromTo('.core-heading',
        { x: '-6vw', opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.core-heading',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Center image
      gsap.fromTo('.core-image',
        { scale: 0.94, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.core-image',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Right thumbnails
      gsap.fromTo('.core-thumb',
        { x: '6vw', opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.08, duration: 0.6,
          scrollTrigger: {
            trigger: '.core-thumbnails',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Badge
      gsap.fromTo('.core-badge',
        { scale: 0.2, rotation: -10, opacity: 0 },
        {
          scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.core-badge',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Bottom paragraph
      gsap.fromTo('.core-bottom',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6,
          scrollTrigger: {
            trigger: '.core-bottom',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-warm-stone py-24 md:py-32 z-80"
      style={{ zIndex: 80 }}
    >
      <div className="px-6 md:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Left heading */}
          <div className="core-heading lg:col-span-3">
            <h2 className="font-display heading-md text-espresso mb-4">
              SkyRise Core.
            </h2>
            <p className="text-warm-gray text-base leading-relaxed">
              A tighter collection of surfaces chosen for durability, easy install, and real-world maintenance.
            </p>
          </div>

          {/* Center image */}
          <div className="lg:col-span-5 relative">
            <div className="core-image aspect-[4/5] rounded-xl overflow-hidden shadow-elevated">
              <img
                src="/core_overview.jpg"
                alt="SkyRise Core flooring collection"
                className="w-full h-full object-cover image-warm-grade"
              />
            </div>
            
            {/* Order samples badge */}
            <Link
              to="/contact"
              className="core-badge absolute -top-4 -left-4 md:top-4 md:left-4 w-[100px] h-[100px] md:w-[120px] md:h-[120px] circle-badge shadow-elevated hover:scale-105 hover:rotate-2 transition-all"
            >
              <div className="text-center">
                <span className="block text-xs">Order</span>
                <span className="block text-base font-bold">Samples</span>
              </div>
            </Link>
          </div>

          {/* Right thumbnails */}
          <div className="core-thumbnails lg:col-span-4 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {materials.map((material, index) => (
              <Link
                key={index}
                to={`/catalog?type=${material.label.toLowerCase()}`}
                className="core-thumb group flex-shrink-0 lg:flex-shrink w-[200px] lg:w-auto flex lg:flex-row flex-col gap-3 bg-paper rounded-xl p-3 hover:shadow-soft transition-shadow"
              >
                <div className="w-full lg:w-20 h-24 lg:h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={material.image}
                    alt={material.label}
                    className="w-full h-full object-cover image-warm-grade group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center">
                  <span className="font-medium text-espresso text-sm">{material.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom paragraph */}
        <div className="core-bottom mt-12 md:mt-16 max-w-lg">
          <p className="text-warm-gray text-base leading-relaxed">
            We've removed the overwhelm—so you can decide faster and install with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}

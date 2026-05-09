import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Droplets, Zap, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const surfaces = [
  { id: 'hardwood', label: 'Hardwood', image: '/catalog_preview_hardwood.jpg' },
  { id: 'laminate', label: 'Laminate', image: '/catalog_laminate.jpg' },
  { id: 'vinyl', label: 'Vinyl', image: '/catalog_lvt.jpg' },
  { id: 'tile', label: 'Tile', image: '/catalog_tile.jpg' },
  { id: 'carpet', label: 'Carpet', image: '/catalog_carpet.jpg' },
];

const features = [
  { icon: Droplets, label: 'Waterproof options' },
  { icon: Zap, label: 'Fast-fit systems' },
  { icon: Flame, label: 'Underfloor heating ready' },
];

export default function DiscoverSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeSurface, setActiveSurface] = useState(surfaces[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.discover-header',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.discover-header',
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          }
        }
      );

      // Tabs animation
      gsap.fromTo('.discover-tabs',
        { x: '-8vw', opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.discover-tabs',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Main preview animation
      gsap.fromTo('.discover-preview',
        { scale: 0.92, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.discover-preview',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Thumbnails animation
      gsap.fromTo('.discover-thumbnails',
        { x: '8vw', opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.discover-thumbnails',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Parallax on preview
      gsap.to('.discover-preview', {
        y: '-4vh',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSurfaceChange = (surface: typeof surfaces[0]) => {
    if (surface.id === activeSurface.id) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSurface(surface);
      setIsTransitioning(false);
    }, 150);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-warm-stone py-24 md:py-32 z-20"
    >
      <div className="px-6 md:px-[6vw]">
        {/* Header */}
        <div className="discover-header mb-12 md:mb-16">
          <h2 className="font-display heading-md text-espresso mb-4">
            Discover by surface.
          </h2>
          <p className="text-warm-gray text-base md:text-lg max-w-xl leading-relaxed">
            Pick a material. See how it performs in kitchens, hallways, bedrooms, and busy workspaces.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left tabs */}
          <div className="discover-tabs lg:col-span-2">
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {surfaces.map((surface) => (
                <button
                  key={surface.id}
                  onClick={() => handleSurfaceChange(surface)}
                  className={`px-4 py-3 rounded-lg text-left text-sm font-medium transition-all whitespace-nowrap ${
                    activeSurface.id === surface.id
                      ? 'bg-near-black text-cream'
                      : 'bg-transparent text-espresso hover:bg-paper'
                  }`}
                >
                  {surface.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center preview */}
          <div className="lg:col-span-7 relative">
            <div className="discover-preview relative rounded-xl overflow-hidden shadow-elevated aspect-[16/10]">
              <img
                src={activeSurface.image}
                alt={`${activeSurface.label} flooring`}
                className={`w-full h-full object-cover image-warm-grade transition-opacity duration-300 ${
                  isTransitioning ? 'opacity-0' : 'opacity-100'
                }`}
              />
              {/* Get a sample badge */}
              <Link
                to="/contact"
                className="absolute top-6 right-6 w-[110px] h-[110px] md:w-[130px] md:h-[130px] circle-badge shadow-elevated hover:scale-105 hover:rotate-2 transition-all"
              >
                <div className="text-center">
                  <span className="block text-sm">Get a</span>
                  <span className="block text-lg font-bold">Free</span>
                  <span className="block text-sm">Sample</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right thumbnails */}
          <div className="discover-thumbnails lg:col-span-3">
            <div className="flex lg:flex-col gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex-1 bg-paper rounded-xl p-4 flex items-center gap-3 hover:shadow-soft transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-warm-stone flex items-center justify-center flex-shrink-0">
                    <feature.icon size={18} className="text-espresso" />
                  </div>
                  <span className="text-sm font-medium text-espresso">{feature.label}</span>
                </div>
              ))}
              <Link
                to="/catalog"
                className="flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all mt-2"
              >
                View all {activeSurface.label}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

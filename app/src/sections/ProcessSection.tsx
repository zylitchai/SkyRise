import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Scissors, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: Layers,
    title: 'Subfloor Ready',
    description: 'Level, dry, and sound. The base that prevents squeaks and gaps.',
  },
  {
    icon: Scissors,
    title: 'Installed Clean',
    description: 'Tight seams, neat cuts, and minimal disruption to your space.',
  },
  {
    icon: BookOpen,
    title: 'Easy Upkeep',
    description: 'Simple cleaning guides and realistic maintenance schedules.',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Image
      gsap.fromTo(imageRef.current,
        { scale: 0.94, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Badge
      gsap.fromTo(badgeRef.current,
        { scale: 0.2, rotation: -12, opacity: 0 },
        {
          scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: badgeRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Cards
      gsap.fromTo(cardsRef.current?.querySelectorAll('.process-card') || [],
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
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
      className="relative w-full bg-warm-stone py-24 md:py-32 z-50"
    >
      <div className="px-6 md:px-[6vw]">
        {/* Heading */}
        <div ref={headingRef} className="mb-12 md:mb-16 max-w-xl">
          <h2 className="font-display heading-md text-espresso mb-4">
            Built to walk on.
          </h2>
          <p className="text-warm-gray text-base md:text-lg leading-relaxed">
            From subfloor prep to final clean-up, we specify for the room—and the routine.
          </p>
        </div>

        {/* Main image */}
        <div ref={imageRef} className="relative mb-12 md:mb-16">
          <div className="w-full aspect-[16/9] md:aspect-[16/8] rounded-xl overflow-hidden shadow-elevated">
            <img
              src="/process_install_room.jpg"
              alt="Room with newly installed flooring"
              className="w-full h-full object-cover image-warm-grade"
            />
          </div>
          
          {/* Book a measure badge */}
          <Link
            to="/contact"
            ref={badgeRef}
            className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-[110px] h-[110px] md:w-[130px] md:h-[130px] circle-badge shadow-elevated hover:scale-105 hover:rotate-2 transition-all"
          >
            <div className="text-center">
              <span className="block text-sm">Book a</span>
              <span className="block text-lg font-bold">Measure</span>
            </div>
          </Link>
        </div>

        {/* Process cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="process-card bg-paper rounded-xl p-6 md:p-8 hover:shadow-soft transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-warm-stone flex items-center justify-center mb-4">
                <card.icon size={20} className="text-espresso" />
              </div>
              <h3 className="font-display text-xl font-semibold text-espresso mb-2">
                {card.title}
              </h3>
              <p className="text-warm-gray text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

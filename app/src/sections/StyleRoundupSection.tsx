import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Elevator Refresh',
    image: '/roundup_elevator.jpg',
    description: 'Commercial lobby transformation',
  },
  {
    title: 'Lobby Rewrite',
    image: '/roundup_lobby.jpg',
    description: 'Residential entrance upgrade',
  },
  {
    title: 'Flat Makeover',
    image: '/roundup_flat.jpg',
    description: 'Complete living space renovation',
  },
  {
    title: 'Workspace Upgrade',
    image: '/roundup_workspace.jpg',
    description: 'Modern office flooring install',
  },
];

export default function StyleRoundupSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo('.roundup-header',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.roundup-header',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // Cards
      gsap.fromTo('.roundup-card',
        { y: 80, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6,
          scrollTrigger: {
            trigger: '.roundup-grid',
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-warm-stone py-24 md:py-32 z-70"
      style={{ zIndex: 70 }}
    >
      <div className="px-6 md:px-[6vw]">
        {/* Header */}
        <div className="roundup-header mb-12 md:mb-16 max-w-xl">
          <h2 className="font-display heading-md text-espresso mb-4">
            Style roundup.
          </h2>
          <p className="text-warm-gray text-base md:text-lg leading-relaxed">
            Four installs that show what's possible—fast turns, quiet cores, and finishes that last.
          </p>
        </div>

        {/* Project cards grid */}
        <div className="roundup-grid grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="roundup-card group relative rounded-xl overflow-hidden shadow-soft hover:shadow-elevated transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover image-warm-grade group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-near-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-cream mb-1">
                  {project.title}
                </h3>
                <p className="text-cream/70 text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all"
          >
            View all projects
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

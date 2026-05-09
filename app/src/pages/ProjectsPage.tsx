import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router';
import { ArrowRight, MapPin, Calendar, Home } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Elevator Refresh',
    location: 'Kensington, London',
    date: 'March 2026',
    type: 'Commercial',
    image: '/roundup_elevator.jpg',
    description: 'Complete flooring overhaul for a luxury apartment building, replacing worn carpet with premium engineered hardwood throughout lift lobbies and corridors.',
    before: '/transform_before.jpg',
    after: '/transform_after.jpg',
  },
  {
    title: 'Lobby Rewrite',
    location: 'Canary Wharf, London',
    date: 'February 2026',
    type: 'Commercial',
    image: '/roundup_lobby.jpg',
    description: 'Large-format porcelain tile installation for a corporate headquarters reception area, creating an impressive entrance that withstands heavy foot traffic.',
    before: '/transform_before.jpg',
    after: '/roundup_lobby.jpg',
  },
  {
    title: 'Flat Makeover',
    location: 'Notting Hill, London',
    date: 'January 2026',
    type: 'Residential',
    image: '/roundup_flat.jpg',
    description: 'Full apartment renovation with herringbone oak flooring, transforming a dated flat into a modern, warm living space with seamless room-to-room transitions.',
    before: '/hero_living_room.jpg',
    after: '/roundup_flat.jpg',
  },
  {
    title: 'Workspace Upgrade',
    location: 'Shoreditch, London',
    date: 'December 2025',
    type: 'Commercial',
    image: '/roundup_workspace.jpg',
    description: 'LVT installation across 2,000 sqm of creative office space, providing acoustic comfort and durability while maintaining a premium aesthetic.',
    before: '/process_install_room.jpg',
    after: '/roundup_workspace.jpg',
  },
  {
    title: 'Family Home Renovation',
    location: 'Hampstead, London',
    date: 'November 2025',
    type: 'Residential',
    image: '/moodboard_room.jpg',
    description: 'Multi-room project combining waterproof vinyl in kitchen and bathrooms with plush wool carpet in bedrooms for the perfect balance of practicality and comfort.',
    before: '/transform_before.jpg',
    after: '/moodboard_room.jpg',
  },
  {
    title: 'Boutique Hotel',
    location: 'Soho, London',
    date: 'October 2025',
    type: 'Commercial',
    image: '/explore_range_living.jpg',
    description: 'Bespoke wide-plank flooring throughout a 40-room boutique hotel, selected for its acoustic properties and ability to withstand commercial wear.',
    before: '/modern_spaces_corridor.jpg',
    after: '/explore_range_living.jpg',
  },
];

export default function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.projects-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo('.project-item',
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6,
          scrollTrigger: {
            trigger: '.projects-list',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-warm-stone pt-24 md:pt-32">
      {/* Hero */}
      <div className="projects-hero px-6 md:px-[6vw] mb-12 md:mb-16">
        <span className="caption-upper text-warm-gray mb-3 block">Our Work</span>
        <h1 className="font-display heading-lg text-espresso mb-4">
          Transformations that speak.
        </h1>
        <p className="text-warm-gray text-base md:text-lg max-w-xl leading-relaxed">
          Real projects, real results. See how we've helped London homes and businesses find their perfect floor.
        </p>
      </div>

      {/* Projects List */}
      <div className="projects-list px-6 md:px-[6vw] pb-24 space-y-12 md:space-y-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-item grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            {/* Images */}
            <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-soft">
                  <img
                    src={project.before}
                    alt={`${project.title} before`}
                    className="w-full h-full object-cover image-warm-grade"
                  />
                  <div className="absolute bottom-3 left-3 bg-near-black/70 text-cream text-xs px-2 py-1 rounded">
                    Before
                  </div>
                </div>
                <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-soft">
                  <img
                    src={project.after}
                    alt={`${project.title} after`}
                    className="w-full h-full object-cover image-warm-grade"
                  />
                  <div className="absolute bottom-3 right-3 bg-accent-red text-white text-xs px-2 py-1 rounded">
                    After
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-paper rounded-full text-xs font-medium text-espresso">
                  <Home size={12} />
                  {project.type}
                </span>
                <span className="inline-flex items-center gap-1 text-warm-gray text-xs">
                  <MapPin size={12} />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1 text-warm-gray text-xs">
                  <Calendar size={12} />
                  {project.date}
                </span>
              </div>

              <h2 className="font-display text-2xl md:text-3xl font-semibold text-espresso mb-4">
                {project.title}
              </h2>

              <p className="text-warm-gray text-base leading-relaxed mb-6">
                {project.description}
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all"
              >
                Start your project
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div className="px-6 md:px-[6vw] pb-24">
        <div className="bg-near-black rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display text-2xl md:text-4xl text-cream mb-4">
            Ready for your transformation?
          </h2>
          <p className="text-cream/70 text-base max-w-md mx-auto mb-8">
            Let's discuss your project. Free measure, no pressure, clear pricing.
          </p>
          <Link
            to="/contact"
            className="btn-pill-red inline-flex items-center gap-2 group"
          >
            Book a consultation
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

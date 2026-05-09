import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Users, Clock, ThumbsUp, Building2, Home, Wrench, Paintbrush } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Building2, value: '500+', label: 'Projects Completed' },
  { icon: Users, value: '350+', label: 'Happy Clients' },
  { icon: Clock, value: '15+', label: 'Years Experience' },
  { icon: Award, value: '40+', label: 'Flooring Styles' },
];

const services = [
  {
    icon: Home,
    title: 'Residential Flooring',
    description: 'From single rooms to full house renovations, we help homeowners find the perfect flooring for every space.',
  },
  {
    icon: Building2,
    title: 'Commercial Flooring',
    description: 'Durable, stylish solutions for offices, retail spaces, hotels, and apartment buildings across London.',
  },
  {
    icon: Wrench,
    title: 'Subfloor Preparation',
    description: 'Expert levelling, damp proofing, and sound insulation to ensure your new floor lasts for decades.',
  },
  {
    icon: Paintbrush,
    title: 'Design Consultation',
    description: 'Free in-home consultations with samples, helping you visualise the perfect floor before you commit.',
  },
];

const values = [
  { title: 'Built on Reliability', description: 'We show up on time, every time. No surprises, no delays.' },
  { title: 'Driven by Precision', description: 'Every cut, every seam, every finish is executed with meticulous attention.' },
  { title: 'Focused on Value', description: 'Premium quality at fair prices. No hidden costs, ever.' },
  { title: 'Committed to Excellence', description: "We don't leave until every detail meets our exacting standards." },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo('.about-stat',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.5,
          scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo('.about-service',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.5,
          scrollTrigger: {
            trigger: '.about-services',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo('.about-value',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.06, duration: 0.5,
          scrollTrigger: {
            trigger: '.about-values',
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
      <div className="about-hero px-6 md:px-[6vw] mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="caption-upper text-warm-gray mb-3 block">About Us</span>
            <h1 className="font-display heading-lg text-espresso mb-6">
              Built on trust.<br />
              Driven by quality.
            </h1>
            <p className="text-warm-gray text-base md:text-lg leading-relaxed mb-6 max-w-lg">
              SkyRise Constructions Development Ltd brings over 15 years of construction expertise to the flooring industry. We don't just install floors—we transform spaces.
            </p>
            <p className="text-warm-gray text-base leading-relaxed mb-8 max-w-lg">
              Based in North West London, we serve residential and commercial clients across the entire city. Our team combines skilled workmanship with a structured approach to ensure every project is delivered on time and within budget.
            </p>
            <Link
              to="/contact"
              className="btn-pill-red inline-flex items-center gap-2 group"
            >
              Work with us
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-elevated">
            <img
              src="/process_install_room.jpg"
              alt="SkyRise team at work"
              className="w-full h-full object-cover image-warm-grade"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats px-6 md:px-[6vw] mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="about-stat bg-paper rounded-xl p-6 text-center hover:shadow-soft transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-warm-stone flex items-center justify-center mx-auto mb-4">
                <stat.icon size={20} className="text-espresso" />
              </div>
              <div className="font-display text-3xl md:text-4xl font-bold text-espresso mb-1">
                {stat.value}
              </div>
              <div className="text-warm-gray text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="px-6 md:px-[6vw] mb-20">
        <div className="text-center mb-12">
          <h2 className="font-display heading-md text-espresso mb-4">
            What we do.
          </h2>
          <p className="text-warm-gray text-base max-w-xl mx-auto">
            Full-service flooring solutions from consultation to completion.
          </p>
        </div>

        <div className="about-services grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="about-service bg-paper rounded-xl p-6 md:p-8 hover:shadow-soft transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-warm-stone flex items-center justify-center mb-4">
                <service.icon size={20} className="text-espresso" />
              </div>
              <h3 className="font-display text-xl font-semibold text-espresso mb-2">
                {service.title}
              </h3>
              <p className="text-warm-gray text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="px-6 md:px-[6vw] mb-20">
        <div className="bg-near-black rounded-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="font-display heading-md text-cream mb-4">
              Our Values
            </h2>
            <p className="text-cream/70 text-base max-w-xl mx-auto">
              The principles that guide every project we undertake.
            </p>
          </div>

          <div className="about-values grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="about-value flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-accent-red flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ThumbsUp size={14} className="text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream mb-1">
                    {value.title}
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-6 md:px-[6vw] pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-elevated">
            <img
              src="/closing_room.jpg"
              alt="Completed flooring project"
              className="w-full h-full object-cover image-warm-grade"
            />
          </div>
          <div>
            <h2 className="font-display heading-md text-espresso mb-6">
              Why choose SkyRise?
            </h2>
            <div className="space-y-4">
              {[
                'London-wide service with local expertise',
                'Free consultation and measurement',
                'Transparent pricing with no hidden costs',
                'Premium materials from trusted suppliers',
                'Skilled installation team with 15+ years experience',
                'Comprehensive warranty on all installations',
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent-red flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-espresso text-sm">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/contact"
                className="btn-pill-red inline-flex items-center gap-2 group"
              >
                Get a free quote
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

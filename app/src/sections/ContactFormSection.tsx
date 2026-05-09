import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const surfaceOptions = [
  'Hardwood',
  'Laminate',
  'Vinyl / LVT',
  'Tile',
  'Carpet',
  'Not sure yet',
];

export default function ContactFormSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    surface: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-form-block',
        { x: '-6vw', opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.contact-form-block',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo('.contact-image',
        { x: '6vw', opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: '.contact-image',
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-warm-stone py-24 md:py-32 z-100"
      style={{ zIndex: 100 }}
    >
      <div className="px-6 md:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form block */}
          <div className="contact-form-block">
            <h2 className="font-display heading-md text-espresso mb-4">
              Request an estimate.
            </h2>
            <p className="text-warm-gray text-base leading-relaxed mb-8 max-w-md">
              Tell us your space, timeline, and style. We'll reply with options and a fitting plan.
            </p>

            {isSubmitted ? (
              <div className="bg-paper rounded-xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check size={28} className="text-green-600" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-espresso mb-2">
                  Thank you!
                </h3>
                <p className="text-warm-gray">
                  We've received your request and will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-espresso mb-1.5">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-espresso mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-espresso mb-1.5">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
                      placeholder="020 0000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-espresso mb-1.5">Postcode</label>
                    <input
                      type="text"
                      name="postcode"
                      value={formData.postcode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
                      placeholder="NW10 8SG"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-espresso mb-1.5">Surface Interest</label>
                  <select
                    name="surface"
                    value={formData.surface}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow appearance-none cursor-pointer"
                  >
                    <option value="">Select a surface</option>
                    {surfaceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-espresso mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-paper border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-pill-red inline-flex items-center gap-2 group"
                  >
                    Send request
                    <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all"
                  >
                    Or book a visit
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <p className="text-warm-gray text-xs pt-2">
                  Free measure • No pressure • Clear pricing
                </p>
              </form>
            )}
          </div>

          {/* Image */}
          <div className="contact-image hidden lg:block">
            <div className="sticky top-24 aspect-[3/4] rounded-xl overflow-hidden shadow-elevated">
              <img
                src="/contact_room.jpg"
                alt="Contact SkyRise Flooring"
                className="w-full h-full object-cover image-warm-grade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

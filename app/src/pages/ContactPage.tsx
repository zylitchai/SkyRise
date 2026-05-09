import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, Send, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '0208 090 3070',
    href: 'tel:02080903070',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'skyrise.construction@hotmail.com',
    href: 'mailto:skyrise.construction@hotmail.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '3 Library Parade, Crovan Park Road, London, NW10 8SG',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Fri: 8am–6pm, Sat: 9am–4pm',
    href: '#',
  },
];

const surfaceOptions = [
  'Hardwood',
  'Laminate',
  'Vinyl / LVT',
  'Tile',
  'Carpet',
  'Not sure yet',
];

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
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
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo('.contact-info-item',
        { x: -20, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.08, duration: 0.5,
          scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, page);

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
    <div ref={pageRef} className="min-h-screen bg-warm-stone pt-24 md:pt-32">
      {/* Hero */}
      <div className="contact-hero px-6 md:px-[6vw] mb-12">
        <span className="caption-upper text-warm-gray mb-3 block">Get in Touch</span>
        <h1 className="font-display heading-lg text-espresso mb-4">
          Let's talk floors.
        </h1>
        <p className="text-warm-gray text-base md:text-lg max-w-xl leading-relaxed">
          Ready to transform your space? We'd love to hear about your project. Reach out and we'll get back to you within 24 hours.
        </p>
      </div>

      {/* Main Content */}
      <div className="px-6 md:px-[6vw] pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="lg:col-span-4">
            <div className="contact-info space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="contact-info-item flex items-start gap-4 p-4 bg-paper rounded-xl hover:shadow-soft transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-warm-stone flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-espresso" />
                  </div>
                  <div>
                    <span className="block text-xs text-warm-gray uppercase tracking-wider mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm font-medium text-espresso">
                      {item.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="aspect-[4/3] bg-paper rounded-xl overflow-hidden shadow-soft">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.1!2d-0.25!3d51.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMzJzAwLjAiTiAwwrAxNScwMC4wIlc!5e0!3m2!1sen!2suk!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SkyRise Location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-8">
            <div className="bg-paper rounded-2xl p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-espresso mb-2">
                Request an estimate.
              </h2>
              <p className="text-warm-gray text-sm mb-8">
                Tell us your space, timeline, and style. We'll reply with options and a fitting plan.
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check size={28} className="text-green-600" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-espresso mb-2">
                    Thank you!
                  </h3>
                  <p className="text-warm-gray max-w-md mx-auto">
                    We've received your request and will be in touch within 24 hours to discuss your project.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-espresso mb-1.5">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-espresso mb-1.5">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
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
                        className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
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
                        className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow"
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
                      className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow appearance-none cursor-pointer"
                    >
                      <option value="">Select a surface</option>
                      {surfaceOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-espresso mb-1.5">Tell us about your project</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-warm-stone border-0 text-espresso placeholder:text-warm-gray/60 focus:ring-2 focus:ring-accent-red/30 outline-none transition-shadow resize-none"
                      placeholder="Room size, preferred style, timeline..."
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
                  </div>

                  <p className="text-warm-gray text-xs pt-2">
                    Free measure • No pressure • Clear pricing • Response within 24 hours
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="px-6 md:px-[6vw] pb-24">
        <div className="bg-near-black rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="font-display text-4xl md:text-5xl text-cream mb-2">24h</div>
              <p className="text-cream/70 text-sm">Response time guarantee</p>
            </div>
            <div>
              <div className="font-display text-4xl md:text-5xl text-cream mb-2">Free</div>
              <p className="text-cream/70 text-sm">No-obligation measurement</p>
            </div>
            <div>
              <div className="font-display text-4xl md:text-5xl text-cream mb-2">100%</div>
              <p className="text-cream/70 text-sm">Satisfaction guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

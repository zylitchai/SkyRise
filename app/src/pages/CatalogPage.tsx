import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router';
import { Filter, ArrowRight, Check, Droplets, Flame, Dog, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  type: string;
  price: string;
  image: string;
  features: string[];
  warranty: string;
  bestFor: string[];
}

const products: Product[] = [
  // Hardwood
  { id: 'hw1', name: 'Oak Classic', type: 'hardwood', price: 'From £45/m²', image: '/catalog_preview_hardwood.jpg', features: ['waterproof', 'pets'], warranty: '25 years', bestFor: ['Living room', 'Bedroom'] },
  { id: 'hw2', name: 'Walnut Premium', type: 'hardwood', price: 'From £58/m²', image: '/modern_detail_plank.jpg', features: ['heating', 'pets'], warranty: '25 years', bestFor: ['Hallway', 'Office'] },
  { id: 'hw3', name: 'Ash Natural', type: 'hardwood', price: 'From £42/m²', image: '/hero_living_room.jpg', features: ['waterproof'], warranty: '20 years', bestFor: ['Kitchen', 'Dining'] },
  // Laminate
  { id: 'lm1', name: 'Herringbone Oak', type: 'laminate', price: 'From £28/m²', image: '/catalog_laminate.jpg', features: ['waterproof', 'pets', 'heating'], warranty: '15 years', bestFor: ['Living room', 'Bedroom'] },
  { id: 'lm2', name: 'Stone Grey', type: 'laminate', price: 'From £24/m²', image: '/match_room.jpg', features: ['waterproof', 'heating'], warranty: '12 years', bestFor: ['Kitchen', 'Hallway'] },
  { id: 'lm3', name: 'Rustic Pine', type: 'laminate', price: 'From £22/m²', image: '/moodboard_room.jpg', features: ['pets'], warranty: '10 years', bestFor: ['Bedroom', 'Study'] },
  // Vinyl / LVT
  { id: 'vt1', name: 'Marble Luxe', type: 'vinyl', price: 'From £32/m²', image: '/catalog_lvt.jpg', features: ['waterproof', 'heating'], warranty: '15 years', bestFor: ['Bathroom', 'Kitchen'] },
  { id: 'vt2', name: 'Concrete Modern', type: 'vinyl', price: 'From £35/m²', image: '/roundup_workspace.jpg', features: ['waterproof', 'pets', 'heating'], warranty: '20 years', bestFor: ['Office', 'Commercial'] },
  { id: 'vt3', name: 'Slate Effect', type: 'vinyl', price: 'From £30/m²', image: '/catalog_tile.jpg', features: ['waterproof'], warranty: '15 years', bestFor: ['Hallway', 'Utility'] },
  // Tile
  { id: 'tl1', name: 'Porcelain White', type: 'tile', price: 'From £38/m²', image: '/catalog_tile.jpg', features: ['waterproof', 'heating'], warranty: 'Lifetime', bestFor: ['Bathroom', 'Kitchen'] },
  { id: 'tl2', name: 'Ceramic Pattern', type: 'tile', price: 'From £32/m²', image: '/roundup_lobby.jpg', features: ['waterproof'], warranty: 'Lifetime', bestFor: ['Entrance', 'Conservatory'] },
  { id: 'tl3', name: 'Natural Stone', type: 'tile', price: 'From £55/m²', image: '/modern_spaces_corridor.jpg', features: ['waterproof', 'heating'], warranty: 'Lifetime', bestFor: ['Hallway', 'Kitchen'] },
  // Carpet
  { id: 'cp1', name: 'Wool Supreme', type: 'carpet', price: 'From £35/m²', image: '/catalog_carpet.jpg', features: ['pets', 'heating'], warranty: '15 years', bestFor: ['Bedroom', 'Lounge'] },
  { id: 'cp2', name: 'Saxon Twist', type: 'carpet', price: 'From £25/m²', image: '/hero_thumbnails.jpg', features: ['heating'], warranty: '10 years', bestFor: ['Stairs', 'Landing'] },
  { id: 'cp3', name: 'Berber Loop', type: 'carpet', price: 'From £28/m²', image: '/core_overview.jpg', features: ['pets'], warranty: '12 years', bestFor: ['Office', 'Study'] },
];

const typeFilters = [
  { id: 'all', label: 'All Surfaces' },
  { id: 'hardwood', label: 'Hardwood' },
  { id: 'laminate', label: 'Laminate' },
  { id: 'vinyl', label: 'Vinyl / LVT' },
  { id: 'tile', label: 'Tile' },
  { id: 'carpet', label: 'Carpet' },
];

const featureIcons: Record<string, React.ElementType> = {
  waterproof: Droplets,
  heating: Flame,
  pets: Dog,
};

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type') || 'all';
  const [activeType, setActiveType] = useState(typeParam);
  const [showFilters, setShowFilters] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveType(typeParam);
  }, [typeParam]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.catalog-hero',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo('.product-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.06, duration: 0.5,
          scrollTrigger: {
            trigger: '.products-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, page);

    return () => ctx.revert();
  }, [activeType]);

  const filteredProducts = activeType === 'all'
    ? products
    : products.filter(p => p.type === activeType);

  return (
    <div ref={pageRef} className="min-h-screen bg-warm-stone pt-24 md:pt-32">
      {/* Hero */}
      <div className="catalog-hero px-6 md:px-[6vw] mb-12">
        <span className="caption-upper text-warm-gray mb-3 block">Our Collection</span>
        <h1 className="font-display heading-lg text-espresso mb-4">
          Browse all surfaces.
        </h1>
        <p className="text-warm-gray text-base md:text-lg max-w-xl leading-relaxed">
          Every material, every finish, every price point. Find what fits your space and your routine.
        </p>
      </div>

      {/* Filters */}
      <div className="px-6 md:px-[6vw] mb-10">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-paper rounded-lg text-sm font-medium"
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        <div className={`flex flex-wrap gap-2 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
          {typeFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveType(filter.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeType === filter.id
                  ? 'bg-near-black text-cream'
                  : 'bg-paper text-espresso hover:bg-near-black/10'
              }`}
            >
              {activeType === filter.id && <Check size={14} className="inline mr-1.5" />}
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-6 md:px-[6vw] pb-24">
        <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card group bg-paper rounded-xl overflow-hidden shadow-soft hover:shadow-elevated transition-shadow"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover image-warm-grade group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-espresso">
                  {product.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-warm-gray">
                    {product.type}
                  </span>
                  <span className="text-warm-gray">•</span>
                  <span className="text-xs text-warm-gray">{product.warranty} warranty</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-espresso mb-3">
                  {product.name}
                </h3>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature) => {
                    const Icon = featureIcons[feature] || Shield;
                    return (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-warm-stone rounded-md text-xs text-warm-gray"
                      >
                        <Icon size={12} />
                        {feature.charAt(0).toUpperCase() + feature.slice(1)}
                      </span>
                    );
                  })}
                </div>

                {/* Best for */}
                <div className="mb-4">
                  <span className="text-xs text-warm-gray">Best for: </span>
                  <span className="text-xs text-espresso">{product.bestFor.join(', ')}</span>
                </div>

                {/* CTA */}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent-red hover:gap-3 transition-all"
                >
                  Request quote
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-warm-gray text-lg">No products found for this category.</p>
            <button
              onClick={() => setActiveType('all')}
              className="mt-4 text-accent-red text-sm font-medium hover:underline"
            >
              View all surfaces
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

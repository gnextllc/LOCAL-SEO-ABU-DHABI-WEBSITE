import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Code2,
  Link2,
  FileText,
  Settings,
  Globe,
  ShoppingCart,
  Mic,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Services based on search intent from Google, Answer the Public, and Middle East market trends
const services = [
  {
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    description:
      'Claim, verify, and optimize your GBP listing to dominate Google Maps and the Local 3-Pack. Includes photo optimization, Q&A management, and review strategy.',
    tags: ['High Demand', 'Local Pack'],
    searchIntent: '76% of local searches visit within 24 hours',
  },
  {
    icon: Code2,
    title: 'Technical SEO & Core Web Vitals',
    description:
      'Comprehensive technical audits, page speed optimization, mobile-first fixes, and Core Web Vitals improvements for better crawlability and indexing.',
    tags: ['Essential', '2025 Trend'],
    searchIntent: 'Page speed is a confirmed ranking factor',
  },
  {
    icon: Link2,
    title: 'Local Link Building & Citations',
    description:
      'Build authority with high-quality local citations, directory submissions, and strategic partnerships across UAE and Middle Eastern markets.',
    tags: ['Authority Building'],
    searchIntent: 'Backlinks remain top 3 ranking factor',
  },
  {
    icon: FileText,
    title: 'Multilingual SEO Content (EN/AR)',
    description:
      'Create optimized content in English and Arabic that matches search intent. From location pages to blog content that ranks and converts.',
    tags: ['Bilingual', 'MENA Focus'],
    searchIntent: '46% of UAE searches are in Arabic',
  },
  {
    icon: Settings,
    title: 'Schema Markup & Structured Data',
    description:
      'Implement advanced schema markup for rich snippets, FAQ schema, LocalBusiness markup, and product structured data to enhance SERP visibility.',
    tags: ['Rich Results'],
    searchIntent: 'Rich snippets get 30% higher CTR',
  },
  {
    icon: Globe,
    title: 'Voice Search Optimization',
    description:
      'Optimize for conversational queries and voice assistants. Target long-tail, question-based keywords that drive voice search traffic.',
    tags: ['Emerging', '2025 Trend'],
    searchIntent: '50% of searches will be voice by 2025',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce SEO',
    description:
      'Specialized optimization for online stores. Product page SEO, category optimization, and Google Shopping feed management for UAE market.',
    tags: ['Retail Focus'],
    searchIntent: 'E-commerce growing 15% YoY in UAE',
  },
  {
    icon: Mic,
    title: 'AI-Powered Search Optimization',
    description:
      'Optimize for AI search engines and Google AI Overviews. Semantic SEO, entity optimization, and conversational content strategies.',
    tags: ['Future-Ready', 'AI Trend'],
    searchIntent: 'AI search is reshaping rankings',
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              delay: i * 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background gradient */}
      <div 
        className="absolute top-0 left-0 w-full h-96 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(255,106,0,0.15) 0%, transparent 70%)',
        }}
      />
      
      {/* Bottom gradient */}
      <div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,138,44,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="mb-12 lg:mb-16">
          <span className="eyebrow mb-4 block">SERVICES</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight max-w-2xl mb-4">
            Services based on <span className="text-gradient">real search intent</span>.
          </h2>
          <p className="text-text-secondary text-base lg:text-lg max-w-xl">
            Data-driven SEO services targeting what your customers actually search for 
            on Google, Bing, and voice assistants across the Middle East and globally.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group relative card-dark p-5 lg:p-6 hover:border-orange/40 transition-all duration-500 overflow-hidden"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(255,106,0,0.1) 0%, transparent 70%)',
                }}
              />
              
              <div className="relative z-10">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-medium rounded-full bg-orange/10 text-orange"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center mb-4 group-hover:bg-orange/20 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-orange" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-semibold text-text-primary mb-2 group-hover:text-orange transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                  {service.description}
                </p>

                {/* Search Intent Stat */}
                <div className="pt-3 border-t border-white/5">
                  <p className="text-xs text-orange/80 font-medium">
                    {service.searchIntent}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 lg:mt-16 text-center">
          <p className="text-text-secondary mb-4">
            Not sure which services you need? Get a free audit.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-orange text-orange rounded-full hover:bg-orange hover:text-dark transition-all duration-300"
          >
            Request Free SEO Audit
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { 
  MapPin, 
  Code2, 
  Link2, 
  FileText, 
  Settings, 
  Globe, 
  ShoppingCart, 
  Mic,
  CheckCircle,
  TrendingUp,
  ChevronRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Services Page Schema
const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Local SEO Services",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Local SEO Abu Dhabi",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abu Dhabi",
      "addressCountry": "AE"
    }
  },
  "areaServed": [
    { "@type": "City", "name": "Abu Dhabi" },
    { "@type": "City", "name": "Dubai" },
    { "@type": "City", "name": "Sharjah" },
    { "@type": "AdministrativeArea", "name": "United Arab Emirates" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "SEO Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Google Business Profile Optimization" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Technical SEO" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Local Link Building" } }
    ]
  }
};

const services = [
  {
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    shortTitle: 'GBP Optimization',
    description: 'Your Google Business Profile is often the first impression customers have of your business. We optimize every detail—from photos and descriptions to reviews and posts—to ensure you appear at the top of local searches and Google Maps when Abu Dhabi customers are looking for your services.',
    features: [
      'Complete profile setup and verification',
      'Strategic category selection for maximum visibility',
      'Professional photo and video optimization',
      'Review generation and management strategy',
      'Regular Google Posts to keep your profile active',
      'Q&A optimization with targeted keywords',
    ],
    stat: '76% of local searches visit a business within 24 hours',
    tags: ['High Demand', 'Local Pack Ranking'],
    price: 'From AED 1,500/month',
  },
  {
    icon: Code2,
    title: 'Technical SEO & Core Web Vitals',
    shortTitle: 'Technical SEO',
    description: 'A slow, broken website hurts your rankings and drives customers away. Our technical SEO audit identifies and fixes every issue holding your site back—from page speed and mobile responsiveness to crawl errors and indexing problems.',
    features: [
      'Comprehensive Core Web Vitals optimization',
      'Mobile-first design improvements',
      'Page speed optimization for UAE internet speeds',
      'Crawl error identification and fixes',
      'XML sitemap optimization and submission',
      'Advanced schema markup implementation',
    ],
    stat: 'Page speed is a confirmed Google ranking factor',
    tags: ['Essential', '2025 Priority'],
    price: 'From AED 2,000/month',
  },
  {
    icon: Link2,
    title: 'Local Link Building & Citations',
    shortTitle: 'Link Building',
    description: 'Quality backlinks from trusted UAE websites signal to Google that your business is legitimate and authoritative. We build citations on the most important UAE directories and acquire backlinks that actually move the needle for your rankings.',
    features: [
      'UAE business directory submissions (Dubizzle, Yellow Pages UAE, etc.)',
      'NAP (Name, Address, Phone) consistency audit and fixes',
      'Local citation building across 50+ directories',
      'Authority backlink acquisition from UAE websites',
      'Competitor link analysis and strategy',
      'Guest posting on relevant industry blogs',
    ],
    stat: 'Backlinks remain a top 3 Google ranking factor',
    tags: ['Authority Building', 'Long-term'],
    price: 'From AED 1,800/month',
  },
  {
    icon: FileText,
    title: 'Multilingual SEO Content (English & Arabic)',
    shortTitle: 'Content Strategy',
    description: 'Content that ranks needs to speak your customers\' language—literally. We create SEO-optimized content in both English and Arabic that targets what UAE residents are actually searching for, helping you reach both expat and local audiences.',
    features: [
      'Keyword research in English and Arabic',
      'Location-specific landing pages for each area you serve',
      'Service page optimization that converts visitors',
      'Blog content strategy with UAE-focused topics',
      'Arabic content localization (not just translation)',
      'Monthly content calendar and publishing',
    ],
    stat: '46% of UAE Google searches are conducted in Arabic',
    tags: ['Bilingual', 'MENA Market'],
    price: 'From AED 2,500/month',
  },
  {
    icon: Settings,
    title: 'Schema Markup & Structured Data',
    shortTitle: 'Schema Markup',
    description: 'Schema markup helps Google understand your business better and can get you those eye-catching rich snippets in search results. We implement the right schema types to make your listings stand out from the competition.',
    features: [
      'LocalBusiness schema with complete business details',
      'FAQ schema for common customer questions',
      'Review and rating schema for social proof',
      'Service schema for each offering',
      'Breadcrumb schema for better navigation',
      'Event schema (if applicable to your business)',
    ],
    stat: 'Rich snippets can increase CTR by up to 30%',
    tags: ['Rich Results', 'Technical'],
    price: 'From AED 1,000 (one-time)',
  },
  {
    icon: Globe,
    title: 'Voice Search Optimization',
    shortTitle: 'Voice SEO',
    description: 'More UAE residents are using Siri, Alexa, and Google Assistant to find local businesses. We optimize your content for the conversational, question-based queries people use with voice search.',
    features: [
      'Conversational keyword research',
      'FAQ page optimization for voice queries',
      'Featured snippet targeting',
      'Question-based content creation',
      'Local voice search optimization',
      'Smart speaker optimization',
    ],
    stat: '50% of all searches are expected to be voice by 2025',
    tags: ['Emerging', 'Future-Ready'],
    price: 'From AED 1,500/month',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce SEO for UAE Stores',
    shortTitle: 'E-commerce SEO',
    description: 'Selling products online in the UAE? Our e-commerce SEO services help your products get found on Google, driving more organic traffic and sales to your online store.',
    features: [
      'Product page SEO optimization',
      'Category page optimization',
      'Google Shopping feed setup and management',
      'Product schema markup for rich results',
      'Customer review integration',
      'Conversion rate optimization',
    ],
    stat: 'E-commerce in UAE is growing 15% year-over-year',
    tags: ['Online Stores', 'Retail'],
    price: 'From AED 3,000/month',
  },
  {
    icon: Mic,
    title: 'AI-Powered Search Optimization',
    shortTitle: 'AI SEO',
    description: 'AI is changing how search works. From Google AI Overviews to ChatGPT-powered search, we optimize your content for the new era of AI-driven search results.',
    features: [
      'Entity optimization for AI understanding',
      'Semantic keyword clustering',
      'AI-friendly content structure',
      'E-E-A-T enhancement (Experience, Expertise, Authority, Trust)',
      'Topic authority building',
      'Google AI Overview optimization',
    ],
    stat: 'AI-powered search is reshaping how customers find businesses',
    tags: ['Cutting-Edge', 'AI-Ready'],
    price: 'From AED 2,500/month',
  },
];

const processSteps = [
  { number: '01', title: 'Discovery', description: 'We learn about your business, goals, and current online presence' },
  { number: '02', title: 'Audit & Analysis', description: 'Comprehensive SEO audit identifying opportunities and issues' },
  { number: '03', title: 'Strategy', description: 'Custom SEO roadmap tailored to your Abu Dhabi business' },
  { number: '04', title: 'Implementation', description: 'Execute optimizations, create content, build links' },
  { number: '05', title: 'Monitor & Optimize', description: 'Track results and continuously improve performance' },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      ScrollTrigger.create({
        trigger: '.services-hero',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.services-hero-content > *',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Services cards animation
      ScrollTrigger.create({
        trigger: '.services-grid',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.service-card',
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Process animation
      ScrollTrigger.create({
        trigger: '.process-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.process-step',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative pt-20">
      <SEOHead
        title="SEO Services Abu Dhabi | Local SEO, GBP Optimization & More"
        description="Comprehensive SEO services for Abu Dhabi businesses. Google Business Profile optimization, technical SEO, link building, multilingual content & more. Get a free quote today."
        keywords="SEO services Abu Dhabi, Google Business Profile optimization, local SEO Dubai, technical SEO UAE, link building services, multilingual SEO, Arabic SEO"
        canonicalUrl="https://localseoabudhabi.com/services"
        schema={servicesSchema}
        h1="Professional SEO Services for Abu Dhabi Businesses"
      />

      {/* Hero Section */}
      <section className="services-hero relative min-h-[50vh] flex items-center overflow-hidden py-20">
        <div className="glow-orb glow-orb-orange w-[700px] h-[700px] top-0 right-0 opacity-30" />
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] bottom-0 left-1/4 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="services-hero-content max-w-4xl mx-auto text-center">
            <span className="eyebrow mb-4 block">Our Services</span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              Abu Dhabi <span className="text-gradient">SEO Services</span>
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Everything your Abu Dhabi business needs to dominate local search results. 
              From Google Business Profile optimization to AI-powered SEO strategies—
              we have got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[600px] h-[600px] top-1/3 right-0 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card card-dark p-6 lg:p-8 group hover:border-orange/30 transition-all duration-500 relative overflow-hidden"
              >
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-orange/10 text-orange"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-6 h-6 text-orange" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-text-primary group-hover:text-orange transition-colors">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-orange/60 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <p className="text-xs text-orange/80 font-medium">
                    {service.stat}
                  </p>
                  <p className="text-sm text-text-secondary">{service.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[500px] h-[500px] bottom-0 left-1/2 -translate-x-1/2 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">How We Work</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary">
              Our Proven <span className="text-gradient">5-Step Process</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="process-step card-dark p-6 text-center group hover:border-orange/30 transition-all"
                >
                  <span className="font-mono text-3xl font-bold text-orange/40 block mb-3">
                    {step.number}
                  </span>
                  <h3 className="font-heading font-semibold text-text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center card-dark p-12 lg:p-16 gradient-border">
            <TrendingUp className="w-16 h-16 text-orange mx-auto mb-6" />
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-6">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Every business is different. Let us analyze your current situation and recommend 
              the best SEO strategy for your Abu Dhabi business. Our free audit shows you 
              exactly what is holding you back and how we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-orange text-dark font-semibold rounded-full hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <TrendingUp size={20} />
              Get Your Free Audit
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

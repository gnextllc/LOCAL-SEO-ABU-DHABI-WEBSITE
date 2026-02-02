import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { ArrowRight, TrendingUp, MapPin, Code2, Link2, Star, Users, Award, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Local Business Schema for Homepage
const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Local SEO Abu Dhabi | #1 SEO Agency for UAE Businesses",
  "description": "Award-winning local SEO agency in Abu Dhabi helping UAE businesses rank #1 on Google Maps and local search. Free SEO audit available.",
  "url": "https://localseoabudhabi.com",
  "mainEntity": {
    "@type": "LocalBusiness",
    "name": "Local SEO Abu Dhabi",
    "image": "https://localseoabudhabi.com/og-image.webp",
    "priceRange": "$$",
    "telephone": "+971-2-123-4567",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abu Dhabi",
      "addressCountry": "AE"
    }
  },
  "offers": {
    "@type": "Offer",
    "name": "Free SEO Audit",
    "description": "Comprehensive SEO audit for Abu Dhabi businesses",
    "price": "0",
    "priceCurrency": "AED"
  }
};

const stats = [
  { value: '150+', label: 'UAE Businesses Helped', icon: Users },
  { value: '98%', label: 'Client Satisfaction Rate', icon: Star },
  { value: '8+', label: 'Years of Excellence', icon: Award },
];

const services = [
  {
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    description: 'Get your Abu Dhabi business found on Google Maps and the Local 3-Pack. We optimize every detail to attract local customers searching for your services.',
    link: '/services',
  },
  {
    icon: Code2,
    title: 'Technical SEO & Core Web Vitals',
    description: 'Speed up your website and fix technical issues that hurt your Google rankings. Our audits ensure your site meets all of Google\'s requirements.',
    link: '/services',
  },
  {
    icon: Link2,
    title: 'Local Link Building & Citations',
    description: 'Build authority with quality backlinks from UAE directories and local websites. Stronger authority means higher rankings for your business.',
    link: '/services',
  },
];

const testimonials = [
  {
    quote: "They transformed our online presence. Within 3 months, we went from page 3 to the top of Google Maps for 'best restaurant Abu Dhabi'.",
    author: "Ahmed Al-Rashid",
    role: "Owner, Al-Mashawi Restaurant",
    location: "Abu Dhabi"
  },
  {
    quote: "The team at Local SEO Abu Dhabi truly understands the UAE market. Our clinic now gets 5x more calls from Google searches.",
    author: "Dr. Fatima Hassan",
    role: "Medical Director, HealthFirst Clinic",
    location: "Dubai"
  },
];

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animations
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      heroTl
        .fromTo('.hero-eyebrow', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
        .fromTo('.hero-title-word', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, '-=0.4')
        .fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.6')
        .fromTo('.hero-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.5')
        .fromTo('.hero-trust', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4');

      // Floating orb animation
      gsap.to('.glow-orb-1', {
        y: -30,
        x: 20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      
      gsap.to('.glow-orb-2', {
        y: 20,
        x: -30,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to('.glow-orb-3', {
        scale: 1.2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Stats counter animation
      ScrollTrigger.create({
        trigger: '.stats-section',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.stat-item',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Services cards animation
      ScrollTrigger.create({
        trigger: '.services-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.service-card',
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Testimonials animation
      ScrollTrigger.create({
        trigger: '.testimonials-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.testimonial-card',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out' }
          );
        },
        once: true
      });

      // CTA section animation
      ScrollTrigger.create({
        trigger: '.cta-section',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.cta-content',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
          );
        },
        once: true
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <SEOHead
        title="Local SEO Abu Dhabi | #1 SEO Agency for UAE Businesses"
        description="Award-winning local SEO agency in Abu Dhabi helping UAE businesses rank #1 on Google Maps and local search. 150+ clients served. Free SEO audit available across all 7 Emirates."
        keywords="local SEO Abu Dhabi, SEO services UAE, Google Business Profile optimization, local pack ranking, SEO agency Dubai, digital marketing UAE, local search optimization"
        canonicalUrl="https://localseoabudhabi.com/"
        schema={homeSchema}
        h1="Local SEO Abu Dhabi - Dominate Local Search Results"
      />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Animated glowing orbs */}
        <div className="glow-orb glow-orb-orange w-[700px] h-[700px] top-[10%] right-[5%] opacity-50 glow-orb-1" />
        <div className="glow-orb glow-orb-amber w-[500px] h-[500px] bottom-[15%] left-[10%] opacity-35 glow-orb-2" />
        <div className="glow-orb glow-orb-orange w-[400px] h-[400px] top-[40%] left-[30%] opacity-25 glow-orb-3" />
        
        {/* Radial gradient overlays */}
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-dark via-dark/80 to-transparent pointer-events-none" />
        
        {/* Animated grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,106,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,106,0,0.4) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
          }}
        />

        <div className="relative z-10 w-full px-6 lg:px-12 text-center">
          <div className="max-w-5xl mx-auto">
            {/* Eyebrow */}
            <div className="hero-eyebrow inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange/10 border border-orange/30 mb-8 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" />
              <span className="text-sm text-orange font-medium tracking-wide">Abu Dhabi's #1 Rated Local SEO Agency</span>
            </div>

            {/* H1 Title */}
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-text-primary leading-[0.95] mb-6">
              <span className="hero-title-word inline-block">Dominate</span>{' '}
              <span className="hero-title-word inline-block text-gradient glow-text">Abu Dhabi</span>
              <br />
              <span className="hero-title-word inline-block">Local Search</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-lg lg:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
              We help UAE businesses rank at the top of Google Maps and local search results. 
              Our proven strategies have helped 150+ companies across Abu Dhabi, Dubai, and all 7 Emirates 
              attract more customers and grow their revenue.
            </p>

            {/* CTAs */}
            <div className="hero-cta flex flex-wrap items-center justify-center gap-4 mb-10">
              <Link
                to="/contact"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-orange text-dark font-semibold rounded-full hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
              >
                <TrendingUp size={20} />
                Get Your Free SEO Audit
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border border-orange/50 text-orange rounded-full hover:bg-orange/10 transition-all duration-300"
              >
                Explore Our Services
              </Link>
            </div>

            {/* Trust badges */}
            <div className="hero-trust flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary/70">
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 text-orange" />
                4.9/5 Client Rating
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-orange" />
                150+ UAE Businesses
              </span>
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4 text-orange" />
                Google Partner Agency
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary/50">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 border-2 border-orange/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-orange rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[600px] h-[600px] -top-1/4 left-1/2 -translate-x-1/2 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-item text-center p-8 card-dark gradient-border shine-effect group hover:border-orange/40 transition-all duration-500"
              >
                <stat.icon className="w-12 h-12 text-orange mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <div className="font-heading text-4xl lg:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[700px] h-[700px] top-0 right-0 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">Our Services</span>
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-text-primary mb-4">
              Abu Dhabi <span className="text-gradient">SEO Solutions</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Data-driven strategies designed specifically for UAE businesses. 
              We understand the local market and what it takes to rank in Abu Dhabi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card card-dark p-8 group hover:border-orange/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-orange/10 flex items-center justify-center mb-6 group-hover:bg-orange/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-orange" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-text-primary mb-3 group-hover:text-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-orange text-sm font-medium group-hover:gap-3 transition-all"
                  >
                    Learn More <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-orange text-orange rounded-full hover:bg-orange hover:text-dark transition-all duration-300"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[500px] h-[500px] bottom-0 left-0 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">Client Success Stories</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary">
              What Our <span className="text-gradient">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card card-dark p-8 relative"
              >
                <div className="text-6xl text-orange/20 font-serif absolute top-4 left-6">"</div>
                <p className="text-text-primary text-lg mb-6 relative z-10 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange/20 flex items-center justify-center">
                    <span className="text-orange font-semibold">{testimonial.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-text-primary font-medium">{testimonial.author}</p>
                    <p className="text-text-secondary text-sm">{testimonial.role}</p>
                    <p className="text-orange text-xs">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[900px] h-[900px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="cta-content max-w-4xl mx-auto text-center card-dark p-12 lg:p-16 gradient-border">
            <h2 className="font-heading text-3xl lg:text-5xl font-bold text-text-primary mb-6">
              Ready to <span className="text-gradient">Outrank</span> Your Competition?
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Join 150+ UAE businesses who trust us with their local SEO. 
              Get a free, no-obligation audit and discover exactly how we can help you 
              dominate Abu Dhabi search results in the next 60-90 days.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-orange text-dark font-semibold rounded-full hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <TrendingUp size={20} />
              Start Your Free Audit Today
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEOHead } from '../components/SEOHead';
import { Target, Eye, Heart, Globe, TrendingUp, MapPin, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// About Page Schema
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Local SEO Abu Dhabi | UAE's Leading SEO Agency",
  "description": "Learn about Local SEO Abu Dhabi - Abu Dhabi's trusted SEO agency since 2018. Meet our team, discover our mission, and see why 150+ UAE businesses choose us.",
  "url": "https://localseoabudhabi.com/about",
  "mainEntity": {
    "@type": "Organization",
    "name": "Local SEO Abu Dhabi",
    "foundingDate": "2018",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "15"
    },
    "founder": {
      "@type": "Person",
      "name": "SEO Team Abu Dhabi"
    }
  }
};

const values = [
  {
    icon: Target,
    title: 'Results That Matter',
    description: 'We focus on what actually grows your business—more calls, more visits, more customers. Every strategy we implement is measured by real outcomes, not vanity metrics.',
  },
  {
    icon: Eye,
    title: 'Complete Transparency',
    description: 'No hidden tactics, no black-hat tricks. You will always know exactly what we are doing and why. Our monthly reports show you every improvement we make.',
  },
  {
    icon: Heart,
    title: 'Your Success is Our Success',
    description: 'We treat your business like our own. When you win, we win. That is why we have a 98% client retention rate and so many referrals from happy customers.',
  },
];

const milestones = [
  { year: '2018', event: 'Started with a mission to help Abu Dhabi businesses grow online' },
  { year: '2020', event: 'Reached 100 local businesses served across the UAE' },
  { year: '2022', event: 'Became an official Google Partner agency' },
  { year: '2024', event: 'Expanded our services to all 7 Emirates' },
  { year: '2026', event: 'Now serving 150+ happy clients with a team of 15 experts' },
];

const team = [
  {
    name: 'Mohammed Al-Farsi',
    role: 'Founder & Lead SEO Strategist',
    bio: '8+ years helping UAE businesses dominate local search. Google certified expert.',
  },
  {
    name: 'Sarah Johnson',
    role: 'Technical SEO Director',
    bio: 'Former Google engineer. Specializes in Core Web Vitals and technical audits.',
  },
  {
    name: 'Ahmad Hassan',
    role: 'Content Strategy Lead',
    bio: 'Bilingual SEO expert. Creates content that ranks in both English and Arabic.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      ScrollTrigger.create({
        trigger: '.about-hero',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.about-hero-content > *',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Values animation
      ScrollTrigger.create({
        trigger: '.values-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.value-card',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Timeline animation
      ScrollTrigger.create({
        trigger: '.timeline-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.milestone-item',
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });

      // Team animation
      ScrollTrigger.create({
        trigger: '.team-section',
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo('.team-card',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power2.out' }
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
        title="About Local SEO Abu Dhabi | UAE's Leading SEO Agency Since 2018"
        description="Meet the team behind Abu Dhabi's most trusted local SEO agency. Learn about our mission, values, and why 150+ UAE businesses choose us for their digital growth."
        keywords="about Local SEO Abu Dhabi, SEO agency team UAE, Abu Dhabi digital marketing company, SEO experts Dubai, UAE SEO professionals"
        canonicalUrl="https://localseoabudhabi.com/about"
        schema={aboutSchema}
        h1="About Local SEO Abu Dhabi - Your Trusted Digital Growth Partner"
      />

      {/* Hero Section */}
      <section className="about-hero relative min-h-[60vh] flex items-center overflow-hidden py-20">
        <div className="glow-orb glow-orb-orange w-[700px] h-[700px] top-0 right-0 opacity-30" />
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] bottom-0 left-1/4 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="about-hero-content max-w-4xl mx-auto text-center">
            <span className="eyebrow mb-4 block">About Us</span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              Abu Dhabi's Trusted <span className="text-gradient">Local SEO</span> Experts
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Since 2018, we have been helping UAE businesses like yours get found by more customers online. 
              We are not just another digital agency—we are your partners in growth, dedicated to getting you 
              real results that matter to your bottom line.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[500px] h-[500px] top-1/2 left-0 -translate-y-1/2 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="card-dark p-8 lg:p-10 gradient-border">
              <Globe className="w-12 h-12 text-orange mb-6" />
              <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4">
                Our Mission
              </h2>
              <p className="text-text-secondary leading-relaxed">
                To empower every local business in the UAE with the visibility they deserve. 
                We believe that when customers search for services you offer, they should find you first—not your competition. 
                Our mission is to make that happen through ethical, effective SEO strategies that deliver lasting results.
              </p>
            </div>
            
            <div className="card-dark p-8 lg:p-10 gradient-border">
              <TrendingUp className="w-12 h-12 text-orange mb-6" />
              <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4">
                Our Vision
              </h2>
              <p className="text-text-secondary leading-relaxed">
                To become the most trusted name in local SEO across the Middle East. 
                We envision a future where every UAE business, big or small, has access to world-class SEO expertise 
                that helps them thrive in an increasingly digital world. When you think of local SEO in Abu Dhabi, 
                we want you to think of us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[600px] h-[600px] top-0 right-1/4 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">What Drives Us</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary">
              Our Core <span className="text-gradient">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="value-card card-dark p-8 text-center group hover:border-orange/30 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-orange/20 group-hover:scale-110 transition-all duration-300">
                  <value.icon className="w-8 h-8 text-orange" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] bottom-0 right-0 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">Our Journey</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary">
              How We <span className="text-gradient">Grew</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="milestone-item flex items-center gap-8 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="font-heading text-2xl font-bold text-gradient">
                    {milestone.year}
                  </span>
                </div>
                <div className="relative">
                  <div className="w-4 h-4 rounded-full bg-orange glow-orange-subtle" />
                  {index < milestones.length - 1 && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gradient-to-b from-orange/50 to-transparent" />
                  )}
                </div>
                <div className="card-dark px-6 py-4 flex-grow">
                  <p className="text-text-primary">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section relative py-20 lg:py-28 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 block">Meet the Experts</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary">
              The <span className="text-gradient">Team</span> Behind Your Success
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="team-card card-dark p-8 text-center group hover:border-orange/30 transition-all duration-500"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-orange flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="font-heading text-2xl font-bold text-dark">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-1">
                  {member.name}
                </h3>
                <p className="text-orange text-sm mb-4">{member.role}</p>
                <p className="text-text-secondary text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center card-dark p-12 lg:p-16 gradient-border">
            <MapPin className="w-16 h-16 text-orange mx-auto mb-6" />
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-6">
              Local Expertise, <span className="text-gradient">Global Standards</span>
            </h2>
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              We understand what makes Abu Dhabi businesses unique. Our team combines deep knowledge 
              of the local UAE market with international SEO best practices to deliver results that matter. 
              From the Corniche to Yas Island, we know how to get your business found by the right customers.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10">
                <CheckCircle className="w-4 h-4 text-orange" />
                <span className="text-sm text-orange">Google Partner</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10">
                <CheckCircle className="w-4 h-4 text-orange" />
                <span className="text-sm text-orange">150+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10">
                <CheckCircle className="w-4 h-4 text-orange" />
                <span className="text-sm text-orange">All 7 Emirates</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10">
                <CheckCircle className="w-4 h-4 text-orange" />
                <span className="text-sm text-orange">98% Retention Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

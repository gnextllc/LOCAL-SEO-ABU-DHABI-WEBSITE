import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEOHead } from '../components/SEOHead';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageSquare } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Contact Page Schema
const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Local SEO Abu Dhabi | Free SEO Audit",
  "description": "Get in touch with Local SEO Abu Dhabi for a free SEO audit. Contact us via email, phone, or fill out our form to start dominating local search.",
  "url": "https://localseoabudhabi.com/contact",
  "mainEntity": {
    "@type": "LocalBusiness",
    "name": "Local SEO Abu Dhabi",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abu Dhabi",
      "addressCountry": "AE"
    },
    "telephone": "+971-2-123-4567",
    "email": "hello@localseoabudhabi.com",
    "openingHours": ["Mo-Th 09:00-18:00", "Fr 09:00-16:00"],
    "areaServed": [
      { "@type": "City", "name": "Abu Dhabi" },
      { "@type": "City", "name": "Dubai" },
      { "@type": "AdministrativeArea", "name": "United Arab Emirates" }
    ]
  }
};

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@localseoabudhabi.com',
    href: 'mailto:hello@localseoabudhabi.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+971 2 123 4567',
    href: 'tel:+97121234567',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Abu Dhabi, UAE',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Sun - Thu: 9AM - 6PM GST',
    href: '#',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-content > *',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        website: '',
        service: '',
        message: '',
      });
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div ref={sectionRef} className="relative pt-20">
      <SEOHead
        title="Contact Local SEO Abu Dhabi | Free SEO Audit & Quote"
        description="Contact Local SEO Abu Dhabi for a free SEO audit and consultation. Reach us by phone, email, or fill out our contact form. Serving all 7 Emirates."
        keywords="contact SEO Abu Dhabi, free SEO audit UAE, SEO consultation Dubai, local SEO quote, digital marketing agency contact"
        canonicalUrl="https://localseoabudhabi.com/contact"
        schema={contactSchema}
        h1="Contact Local SEO Abu Dhabi - Get Your Free SEO Audit Today"
      />

      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden py-20">
        <div className="glow-orb glow-orb-orange w-[600px] h-[600px] top-0 right-0 opacity-30" />
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] bottom-0 left-1/4 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="contact-content max-w-4xl mx-auto text-center">
            <span className="eyebrow mb-4 block">CONTACT US</span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              Let's <span className="text-gradient">Talk SEO</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Ready to dominate Abu Dhabi local search? Get in touch for a free SEO audit 
              and discover how we can help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[500px] h-[500px] top-1/2 right-0 -translate-y-1/2 opacity-15" />
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] bottom-0 left-0 opacity-10" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
                Get in Touch
              </h2>
              <p className="text-text-secondary mb-8">
                Whether you have a question about our services, pricing, or just want to 
                say hello, we're here to help.
              </p>

              <div className="space-y-4 mb-8">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-center gap-4 p-4 card-dark group hover:border-orange/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center group-hover:bg-orange/20 transition-colors">
                      <item.icon className="w-5 h-5 text-orange" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary/70">{item.label}</p>
                      <p className="text-text-primary group-hover:text-orange transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Quick Response Badge */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-orange/10 border border-orange/20">
                <MessageSquare className="w-5 h-5 text-orange" />
                <div>
                  <p className="text-sm text-orange font-medium">We reply within 24 hours</p>
                  <p className="text-xs text-text-secondary/70">Usually much faster!</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="card-dark p-6 lg:p-8 gradient-border">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-orange/20 flex items-center justify-center mb-6 pulse-glow">
                      <CheckCircle className="w-10 h-10 text-orange" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">
                      Thank You!
                    </h3>
                    <p className="text-text-secondary">
                      We've received your message and will get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
                          placeholder="+971 XX XXX XXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          Website
                        </label>
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
                          placeholder="https://yourwebsite.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary focus:outline-none focus:border-orange/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select a service</option>
                        <option value="gbp">Google Business Profile Optimization</option>
                        <option value="technical">Technical SEO</option>
                        <option value="linkbuilding">Local Link Building</option>
                        <option value="content">Multilingual Content Strategy</option>
                        <option value="schema">Schema Markup</option>
                        <option value="voice">Voice Search Optimization</option>
                        <option value="ecommerce">E-commerce SEO</option>
                        <option value="ai">AI-Powered SEO</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-dark-light border border-white/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors resize-none"
                        placeholder="Tell us about your business and goals..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-orange text-dark font-semibold rounded-xl hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="card-dark p-2 gradient-border">
              <div className="h-[300px] lg:h-[400px] rounded-xl bg-gradient-to-br from-orange/10 via-dark-light to-dark flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-orange mx-auto mb-4" />
                  <p className="font-heading text-xl font-semibold text-text-primary mb-2">
                    Serving All 7 Emirates
                  </p>
                  <p className="text-text-secondary">
                    Abu Dhabi • Dubai • Sharjah • Ajman • Umm Al Quwain • Ras Al Khaimah • Fujairah
                  </p>
                </div>
                {/* Decorative dots */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-orange/50 pulse-glow" />
                <div className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-orange/50 pulse-glow" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-1/3 left-1/2 w-3 h-3 rounded-full bg-orange/50 pulse-glow" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

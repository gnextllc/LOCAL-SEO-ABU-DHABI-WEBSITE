import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube
} from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

const services = [
  'Google Business Profile Optimization',
  'Technical SEO & Core Web Vitals',
  'Local Link Building',
  'Multilingual SEO Content',
  'Schema Markup',
  'Voice Search Optimization',
];

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms of Service', path: '/terms-of-service' },
  { label: 'Cookie Policy', path: '/cookie-policy' },
  { label: 'GDPR Compliance', path: '/gdpr' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="relative bg-dark-light border-t border-orange/10 overflow-hidden">
      {/* Background glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,106,0,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-12 py-16 lg:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-orange flex items-center justify-center">
                <span className="font-heading font-bold text-dark text-sm">S</span>
              </div>
              <span className="font-heading font-bold text-xl text-text-primary">
                Local<span className="text-orange">SEO</span>AD
              </span>
            </Link>
            <p className="text-text-secondary text-sm mb-6 max-w-xs">
              Abu Dhabi's leading local SEO agency helping UAE businesses dominate 
              Google search results since 2018.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:hello@localseoabudhabi.com"
                className="flex items-center gap-3 text-text-secondary hover:text-orange transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-orange" />
                hello@localseoabudhabi.com
              </a>
              <a 
                href="tel:+97121234567"
                className="flex items-center gap-3 text-text-secondary hover:text-orange transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-orange" />
                +971 2 123 4567
              </a>
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <MapPin className="w-4 h-4 text-orange" />
                Abu Dhabi, UAE
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-orange transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-text-secondary hover:text-orange transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-5">
              Stay Updated
            </h4>
            <p className="text-text-secondary text-sm mb-4">
              Get the latest Abu Dhabi SEO tips and insights delivered to your inbox.
            </p>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing!');
              }}
              className="flex gap-2 mb-6"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-dark border border-white/10 rounded-lg text-text-primary text-sm placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-orange text-dark rounded-lg hover:shadow-glow transition-all duration-300"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Social Links */}
            <p className="text-text-secondary text-xs mb-3">Follow us</p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-text-secondary hover:bg-orange/20 hover:text-orange transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-xs text-text-secondary/70 hover:text-orange transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-xs text-text-secondary/50 text-center lg:text-right">
              © 2026 localseoabudhabi.com. All rights reserved.
              <br className="lg:hidden" />
              <span className="hidden lg:inline"> | </span>
              Serving Abu Dhabi, Dubai & all 7 Emirates.
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-6 border-t border-white/5">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            <div className="flex items-center gap-2 text-text-secondary/50 text-xs">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="font-bold text-orange">G</span>
              </div>
              Google Partner
            </div>
            <div className="flex items-center gap-2 text-text-secondary/50 text-xs">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="font-bold text-orange">5★</span>
              </div>
              4.9/5 Rating
            </div>
            <div className="flex items-center gap-2 text-text-secondary/50 text-xs">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="font-bold text-orange">150+</span>
              </div>
              Clients Served
            </div>
            <div className="flex items-center gap-2 text-text-secondary/50 text-xs">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="font-bold text-orange">8+</span>
              </div>
              Years Experience
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEOHead } from '../components/SEOHead';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Blog Page Schema
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Local SEO Abu Dhabi Blog",
  "description": "Expert SEO tips, strategies, and insights for Abu Dhabi and UAE businesses looking to dominate local search results.",
  "url": "https://localseoabudhabi.com/blog",
  "publisher": {
    "@type": "Organization",
    "name": "Local SEO Abu Dhabi",
    "logo": {
      "@type": "ImageObject",
      "url": "https://localseoabudhabi.com/logo.png"
    }
  },
  "blogPost": [
    {
      "@type": "BlogPosting",
      "headline": "How to Optimize Google Business Profile for Abu Dhabi Local Search",
      "datePublished": "2026-01-28",
      "author": {
        "@type": "Organization",
        "name": "Local SEO Abu Dhabi"
      }
    }
  ]
};

const blogPosts = [
  {
    title: 'How to Optimize Google Business Profile for Abu Dhabi Local Search',
    excerpt: 'Learn the essential steps to claim, verify, and optimize your Google Business Profile to rank higher in Abu Dhabi local searches and appear in the Local 3-Pack.',
    category: 'Local SEO',
    date: 'Jan 28, 2026',
    readTime: '10 min read',
    featured: true,
    keywords: ['Google Business Profile Abu Dhabi', 'GBP optimization UAE', 'local pack ranking'],
  },
  {
    title: 'The Complete Guide to Local Citations in the UAE',
    excerpt: 'Discover the most important UAE directories and citation sources for businesses targeting Abu Dhabi, Dubai, and all seven emirates.',
    category: 'Link Building',
    date: 'Jan 25, 2026',
    readTime: '8 min read',
    featured: false,
    keywords: ['UAE business directories', 'local citations Dubai', 'NAP consistency'],
  },
  {
    title: 'Technical SEO Checklist for UAE Businesses 2025',
    excerpt: 'A comprehensive technical SEO checklist to ensure your website meets Core Web Vitals and ranks well in UAE search results.',
    category: 'Technical SEO',
    date: 'Jan 22, 2026',
    readTime: '12 min read',
    featured: false,
    keywords: ['Core Web Vitals UAE', 'page speed optimization', 'mobile-first indexing'],
  },
  {
    title: 'Bilingual SEO: Ranking in Arabic and English in the UAE',
    excerpt: 'How to create multilingual content that ranks in both Arabic and English searches across the UAE market.',
    category: 'Content Strategy',
    date: 'Jan 18, 2026',
    readTime: '9 min read',
    featured: false,
    keywords: ['Arabic SEO UAE', 'bilingual content strategy', 'multilingual SEO'],
  },
  {
    title: 'Voice Search Optimization for Abu Dhabi Businesses',
    excerpt: 'Prepare your business for the voice search revolution. Target conversational queries and long-tail keywords.',
    category: 'Voice SEO',
    date: 'Jan 15, 2026',
    readTime: '7 min read',
    featured: false,
    keywords: ['voice search UAE', 'conversational SEO', 'long-tail keywords'],
  },
  {
    title: 'Understanding Google Local Pack Rankings in 2025',
    excerpt: 'Deep dive into the factors that influence your position in the Google Local Pack and how to outrank competitors in Abu Dhabi.',
    category: 'Local SEO',
    date: 'Jan 12, 2026',
    readTime: '11 min read',
    featured: false,
    keywords: ['local pack ranking factors', 'Google Maps SEO', 'proximity ranking'],
  },
];

const categories = ['All', 'Local SEO', 'Technical SEO', 'Link Building', 'Content Strategy', 'Voice SEO'];

export default function Blog() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.blog-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div ref={sectionRef} className="relative pt-20">
      <SEOHead
        title="SEO Blog Abu Dhabi | Local SEO Tips & Strategies for UAE"
        description="Expert SEO insights for Abu Dhabi businesses. Learn local SEO strategies, Google Business Profile optimization tips, and digital marketing tactics for the UAE market."
        keywords="SEO blog Abu Dhabi, local SEO tips UAE, Google Business Profile guide, digital marketing blog Dubai, SEO strategies Middle East"
        canonicalUrl="https://localseoabudhabi.com/blog"
        schema={blogSchema}
        h1="Abu Dhabi SEO Blog - Expert Insights for Local Search Success"
      />

      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden py-20">
        <div className="glow-orb glow-orb-orange w-[600px] h-[600px] top-0 right-0 opacity-25" />
        <div className="glow-orb glow-orb-amber w-[300px] h-[300px] bottom-0 left-1/4 opacity-15" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="eyebrow mb-4 block">SEO BLOG</span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              Abu Dhabi <span className="text-gradient">SEO Insights</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Expert tips, strategies, and trends to help your UAE business 
              dominate local search results.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-8 overflow-hidden">
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-orange text-dark'
                    : 'bg-white/5 text-text-secondary hover:bg-white/10 hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && activeCategory === 'All' && (
        <section className="relative py-12 overflow-hidden">
          <div className="relative z-10 w-full px-6 lg:px-12">
            <div className="max-w-6xl mx-auto">
              <div className="card-dark p-6 lg:p-10 group hover:border-orange/30 transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="h-[300px] lg:h-[400px] rounded-2xl bg-gradient-to-br from-orange/20 via-orange/10 to-transparent flex items-center justify-center relative overflow-hidden">
                    <span className="font-heading text-7xl lg:text-9xl font-bold text-orange/10">SEO</span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange/5 to-transparent" />
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-medium">
                        {featuredPost.category}
                      </span>
                      <span className="text-xs text-text-secondary/60">Featured</span>
                    </div>
                    
                    <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4 group-hover:text-orange transition-colors">
                      {featuredPost.title}
                    </h2>
                    
                    <p className="text-text-secondary mb-6">{featuredPost.excerpt}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-text-secondary/70 mb-6">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    
                    <button className="inline-flex items-center gap-2 text-orange hover:gap-3 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="blog-grid relative py-12 lg:py-20 overflow-hidden">
        <div className="glow-orb glow-orb-amber w-[400px] h-[400px] top-1/3 left-0 opacity-10" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {regularPosts.map((post, index) => (
              <article
                key={index}
                className="blog-card card-dark p-6 group hover:border-orange/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-medium mb-4">
                    {post.category}
                  </span>
                  
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-3 group-hover:text-orange transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-3 text-xs text-text-secondary/70 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {post.keywords.slice(0, 2).map((keyword, i) => (
                      <span key={i} className="text-xs text-orange/60">
                        #{keyword.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="glow-orb glow-orb-orange w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
        
        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center card-dark p-10 lg:p-12 gradient-border">
            <TrendingUp className="w-12 h-12 text-orange mx-auto mb-6" />
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4">
              Want SEO Tips Delivered to Your Inbox?
            </h2>
            <p className="text-text-secondary mb-8">
              Subscribe to our newsletter for the latest Abu Dhabi SEO insights and strategies.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-dark-light border border-white/10 rounded-full text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-orange/50 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-orange text-dark font-semibold rounded-full hover:shadow-glow transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

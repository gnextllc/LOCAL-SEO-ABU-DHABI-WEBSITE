import { ArrowLeft, Cookie, Info, Settings, Shield } from 'lucide-react';

export function CookiePolicy() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <header className="border-b border-white/5">
        <div className="w-full px-6 lg:px-[6vw] py-6">
          <a 
            href="/" 
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-orange transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(255,106,0,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div className="relative z-10 w-full px-6 lg:px-[6vw] text-center">
          <Cookie className="w-16 h-16 text-orange mx-auto mb-6" />
          <h1 className="font-heading text-4xl lg:text-6xl font-bold text-text-primary mb-4">
            Cookie Policy
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            This policy explains how we use cookies and similar technologies 
            to enhance your browsing experience.
          </p>
          <p className="text-text-secondary/60 text-sm mt-4">
            Last updated: January 30, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-20">
        <div className="w-full px-6 lg:px-[6vw] max-w-4xl mx-auto">
          <div className="space-y-12">
            {/* What are Cookies */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Info className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  What Are Cookies?
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  Cookies are small text files that are placed on your device when you visit 
                  a website. They are widely used to make websites work more efficiently and 
                  provide information to website owners.
                </p>
                <p>
                  Cookies can be "persistent" (remain on your device until they expire or are 
                  deleted) or "session" cookies (deleted when you close your browser).
                </p>
              </div>
            </div>

            {/* How We Use Cookies */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                How We Use Cookies
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>We use cookies for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Essential cookies:</strong> Required for the website to function properly</li>
                  <li><strong>Performance cookies:</strong> Help us understand how visitors interact with our website</li>
                  <li><strong>Functionality cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Marketing cookies:</strong> Used to deliver relevant advertisements and track their performance</li>
                </ul>
              </div>
            </div>

            {/* Types of Cookies We Use */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Types of Cookies We Use
                </h2>
              </div>
              <div className="text-text-secondary space-y-6">
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">1. Essential Cookies</h3>
                  <p className="text-sm">
                    These cookies are necessary for the website to function and cannot be switched 
                    off. They are usually set in response to actions you take, such as setting 
                    privacy preferences, logging in, or filling forms.
                  </p>
                  <p className="text-xs text-text-secondary/60 mt-2">
                    Examples: Session cookies, CSRF protection cookies
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-text-primary mb-2">2. Analytics Cookies</h3>
                  <p className="text-sm">
                    These cookies help us understand how visitors interact with our website by 
                    collecting and reporting information anonymously. This helps us improve our 
                    website and services.
                  </p>
                  <p className="text-xs text-text-secondary/60 mt-2">
                    Examples: Google Analytics, Hotjar
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-text-primary mb-2">3. Marketing Cookies</h3>
                  <p className="text-sm">
                    These cookies are used to track visitors across websites. The intention is 
                    to display ads that are relevant and engaging for individual users.
                  </p>
                  <p className="text-xs text-text-secondary/60 mt-2">
                    Examples: Facebook Pixel, Google Ads, LinkedIn Insight Tag
                  </p>
                </div>
              </div>
            </div>

            {/* Third-Party Cookies */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Third-Party Cookies
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  We may allow third-party service providers to place cookies on your device 
                  for the purposes described above. These third parties include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Google Analytics (website analytics)</li>
                  <li>Google Ads (advertising)</li>
                  <li>Facebook/Meta (advertising)</li>
                  <li>LinkedIn (advertising and analytics)</li>
                  <li>Hotjar (user behavior analytics)</li>
                </ul>
                <p className="mt-4">
                  These third parties may use cookies to collect information about your online 
                  activities over time and across different websites.
                </p>
              </div>
            </div>

            {/* Managing Cookies */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Managing Your Cookie Preferences
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  You can control and manage cookies in various ways:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Browser settings:</strong> Most web browsers allow you to control 
                    cookies through their settings. You can usually find these settings in the 
                    "Options" or "Preferences" menu.
                  </li>
                  <li>
                    <strong>Cookie consent banner:</strong> When you first visit our website, 
                    you can choose which types of cookies you accept.
                  </li>
                  <li>
                    <strong>Third-party opt-outs:</strong> You can opt out of certain third-party 
                    cookies through industry opt-out programs like the Network Advertising Initiative.
                  </li>
                </ul>
                <p className="mt-4">
                  Please note that disabling certain cookies may affect the functionality of 
                  our website and your user experience.
                </p>
              </div>
            </div>

            {/* How to Disable Cookies */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                How to Disable Cookies by Browser
              </h2>
              <div className="text-text-secondary space-y-4">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data
                  </li>
                  <li>
                    <strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data
                  </li>
                  <li>
                    <strong>Safari:</strong> Preferences → Privacy → Cookies and website data
                  </li>
                  <li>
                    <strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies
                  </li>
                </ul>
              </div>
            </div>

            {/* Updates to Policy */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Updates to This Policy
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in 
                  technology, legislation, or our data practices. The updated policy will be 
                  posted on this page with the revised date.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Contact Us
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  If you have any questions about our use of cookies, please contact us:
                </p>
                <div className="space-y-2">
                  <p>Email: <a href="mailto:privacy@localseoabudhabi.com" className="text-orange hover:underline">privacy@localseoabudhabi.com</a></p>
                  <p>Phone: <a href="tel:+97141234567" className="text-orange hover:underline">+971 4 123 4567</a></p>
                  <p>Address: Abu Dhabi, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to top */}
      <div className="w-full px-6 lg:px-[6vw] pb-12 text-center">
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-orange hover:underline"
        >
          Back to top
        </button>
      </div>
    </div>
  );
}

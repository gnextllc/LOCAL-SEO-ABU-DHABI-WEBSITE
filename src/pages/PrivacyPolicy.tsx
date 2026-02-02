import { ArrowLeft, Shield, Lock, Eye, Database, Share2, Cookie } from 'lucide-react';

export function PrivacyPolicy() {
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
          <Shield className="w-16 h-16 text-orange mx-auto mb-6" />
          <h1 className="font-heading text-4xl lg:text-6xl font-bold text-text-primary mb-4">
            Privacy Policy
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, 
            use, and protect your personal information.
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
            {/* Section 1 */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Information We Collect
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  We collect information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Fill out our contact form or request a free SEO audit</li>
                  <li>Subscribe to our newsletter</li>
                  <li>Communicate with us via email or phone</li>
                  <li>Use our website and services</li>
                </ul>
                <p>This may include:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Business information (company name, website URL)</li>
                  <li>Project requirements and business goals</li>
                  <li>IP address and browser information</li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  How We Use Your Information
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>We use the collected information for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>To provide and maintain our SEO services</li>
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To send you newsletters and marketing communications (with your consent)</li>
                  <li>To analyze website usage and improve our services</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect against fraud and unauthorized access</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Data Security
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  We implement appropriate technical and organizational measures to protect 
                  your personal information against unauthorized access, alteration, disclosure, 
                  or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>SSL encryption for data transmission</li>
                  <li>Secure server infrastructure</li>
                  <li>Regular security assessments</li>
                  <li>Limited access to personal information (authorized personnel only)</li>
                  <li>Regular staff training on data protection</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Share2 className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Information Sharing
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>With your explicit consent</li>
                  <li>With service providers who assist us (under strict confidentiality agreements)</li>
                  <li>To comply with legal requirements or court orders</li>
                  <li>To protect our rights, property, or safety</li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Cookie className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Cookies and Tracking
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  We use cookies and similar tracking technologies to enhance your browsing 
                  experience and analyze website traffic. You can control cookies through 
                  your browser settings.
                </p>
                <p>Types of cookies we use:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Essential cookies:</strong> Required for website functionality</li>
                  <li><strong>Analytics cookies:</strong> Help us understand how visitors interact with our website</li>
                  <li><strong>Marketing cookies:</strong> Used to deliver relevant advertisements</li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Your Rights
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>Under UAE data protection laws and GDPR (if applicable), you have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to processing of your information</li>
                  <li>Request restriction of processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us at{' '}
                  <a href="mailto:privacy@localseoabudhabi.com" className="text-orange hover:underline">
                    privacy@localseoabudhabi.com
                  </a>
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Contact Us
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us:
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

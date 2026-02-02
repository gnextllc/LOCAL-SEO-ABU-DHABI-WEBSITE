import { ArrowLeft, FileText, CheckCircle, XCircle, AlertTriangle, Scale } from 'lucide-react';

export function TermsOfService() {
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
          <Scale className="w-16 h-16 text-orange mx-auto mb-6" />
          <h1 className="font-heading text-4xl lg:text-6xl font-bold text-text-primary mb-4">
            Terms of Service
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Please read these terms carefully before using our services. 
            By engaging with us, you agree to these terms.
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
            {/* Introduction */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Agreement to Terms
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  These Terms of Service ("Terms") constitute a legally binding agreement 
                  between you ("Client," "you," or "your") and localseoabudhabi.com 
                  ("Company," "we," "us," or "our") governing your use of our website 
                  and SEO services.
                </p>
                <p>
                  By accessing our website, requesting a quote, or engaging our services, 
                  you acknowledge that you have read, understood, and agree to be bound by 
                  these Terms. If you do not agree to these Terms, please do not use our 
                  services.
                </p>
              </div>
            </div>

            {/* Services */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Our Services
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>We provide the following digital marketing services:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Search Engine Optimization (SEO)</li>
                  <li>Local SEO and Google Business Profile optimization</li>
                  <li>Technical SEO audits and implementation</li>
                  <li>Content strategy and creation</li>
                  <li>Link building and digital PR</li>
                  <li>SEO consulting and training</li>
                  <li>Website analytics and reporting</li>
                </ul>
                <p className="mt-4">
                  Specific deliverables, timelines, and pricing will be outlined in a 
                  separate Service Agreement or Statement of Work (SOW) for each engagement.
                </p>
              </div>
            </div>

            {/* Client Obligations */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Client Obligations
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>As our client, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide timely access to your website, analytics, and necessary platforms</li>
                  <li>Supply accurate and complete information about your business</li>
                  <li>Respond to requests for approvals, content, or feedback within agreed timeframes</li>
                  <li>Implement recommended technical changes or provide developer access</li>
                  <li>Maintain ownership of all your accounts (Google Business Profile, analytics, etc.)</li>
                  <li>Not engage in black-hat SEO practices that could harm your website</li>
                  <li>Pay all fees according to the agreed payment schedule</li>
                </ul>
              </div>
            </div>

            {/* Payment Terms */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Payment Terms
              </h2>
              <div className="text-text-secondary space-y-4">
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>All fees are quoted in UAE Dirhams (AED) unless otherwise specified</li>
                  <li>Monthly retainer fees are due in advance on the 1st of each month</li>
                  <li>Project-based fees follow the payment schedule outlined in the SOW</li>
                  <li>Late payments may incur a 5% monthly service charge</li>
                  <li>We reserve the right to suspend services for accounts over 15 days past due</li>
                  <li>All fees are non-refundable unless otherwise stated</li>
                </ul>
              </div>
            </div>

            {/* Term and Termination */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Term and Termination
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  <strong>Initial Term:</strong> Service agreements typically have an initial 
                  term of 3-6 months, as specified in your SOW.
                </p>
                <p>
                  <strong>Renewal:</strong> Unless otherwise specified, agreements automatically 
                  renew on a month-to-month basis after the initial term.
                </p>
                <p>
                  <strong>Termination:</strong> Either party may terminate the agreement with 
                  30 days written notice. Clients remain responsible for all fees incurred 
                  prior to termination.
                </p>
                <p>
                  <strong>Immediate Termination:</strong> We may terminate immediately if you 
                  breach these Terms, engage in fraudulent activity, or fail to make payments.
                </p>
              </div>
            </div>

            {/* No Guarantees */}
            <div className="card-dark p-6 lg:p-8 border border-orange/20">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Important: No Ranking Guarantees
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  <strong>We do not guarantee specific search engine rankings.</strong> SEO is 
                  influenced by many factors outside our control, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Search engine algorithm updates</li>
                  <li>Competitor activities</li>
                  <li>Changes in search behavior</li>
                  <li>Technical limitations of your website</li>
                  <li>Industry competition levels</li>
                </ul>
                <p className="mt-4">
                  While we use industry best practices and have a track record of success, 
                  we cannot guarantee specific positions, traffic levels, or revenue increases. 
                  Results vary by industry, competition, and other factors.
                </p>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Intellectual Property
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  <strong>Your Content:</strong> You retain all rights to your existing content, 
                  branding, and intellectual property.
                </p>
                <p>
                  <strong>Our Work:</strong> Upon full payment, you receive a license to use all 
                  deliverables we create for you (content, reports, strategies). We retain the 
                  right to use general methodologies and non-confidential learnings.
                </p>
                <p>
                  <strong>Tools and Processes:</strong> We retain ownership of our proprietary 
                  tools, templates, and processes.
                </p>
              </div>
            </div>

            {/* Confidentiality */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Confidentiality
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  Both parties agree to keep confidential information private. This includes 
                  business strategies, customer data, proprietary methods, and any information 
                  marked as confidential.
                </p>
                <p>
                  We may use your company name and logo in our marketing materials (website, 
                  case studies, proposals) unless you request otherwise in writing.
                </p>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Limitation of Liability
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  To the maximum extent permitted by law, our total liability shall not exceed 
                  the total amount paid by you for services in the 12 months preceding the claim.
                </p>
                <p>
                  We are not liable for:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Indirect, incidental, or consequential damages</li>
                  <li>Lost profits or revenue</li>
                  <li>Loss of data or business interruption</li>
                  <li>Issues caused by third-party services or platforms</li>
                  <li>Penalties from search engines due to pre-existing website issues</li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Governing Law
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  These Terms are governed by the laws of the United Arab Emirates. Any disputes 
                  shall be resolved through good-faith negotiation. If unresolved, disputes shall 
                  be submitted to the courts of Abu Dhabi, UAE.
                </p>
              </div>
            </div>

            {/* Changes to Terms */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Changes to Terms
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  We may update these Terms from time to time. The updated version will be 
                  posted on our website with the revised date. Continued use of our services 
                  after changes constitutes acceptance of the new Terms.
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
                  If you have any questions about these Terms, please contact us:
                </p>
                <div className="space-y-2">
                  <p>Email: <a href="mailto:legal@localseoabudhabi.com" className="text-orange hover:underline">legal@localseoabudhabi.com</a></p>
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

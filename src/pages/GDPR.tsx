import { ArrowLeft, Shield, UserCheck, Eye, Trash2, Download, Mail } from 'lucide-react';

export function GDPR() {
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
            GDPR Compliance
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Our commitment to protecting the personal data of EU residents 
            in accordance with the General Data Protection Regulation.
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
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Our Commitment to GDPR
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  At localseoabudhabi.com, we are committed to protecting the privacy and personal 
                  data of all individuals, including those in the European Union. This page 
                  outlines our compliance with the General Data Protection Regulation (GDPR) 
                  and explains your rights as a data subject.
                </p>
                <p>
                  While we are based in the UAE and primarily serve Middle Eastern businesses, 
                  we recognize the importance of GDPR principles and apply them globally to 
                  ensure the highest standards of data protection.
                </p>
              </div>
            </div>

            {/* Data Controller */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Data Controller Information
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  <strong>Data Controller:</strong> localseoabudhabi.com
                </p>
                <p>
                  <strong>Address:</strong> Abu Dhabi, United Arab Emirates
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:dpo@localseoabudhabi.com" className="text-orange hover:underline">
                    dpo@localseoabudhabi.com
                  </a>
                </p>
                <p>
                  <strong>Data Protection Officer:</strong> Available at the email above
                </p>
              </div>
            </div>

            {/* Legal Basis */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Legal Basis for Processing
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>We process personal data based on the following legal grounds:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Consent:</strong> When you explicitly agree to our processing 
                    (e.g., newsletter subscription)
                  </li>
                  <li>
                    <strong>Contract:</strong> Processing necessary to fulfill our service 
                    agreement with you
                  </li>
                  <li>
                    <strong>Legitimate Interests:</strong> For business operations, fraud 
                    prevention, and service improvement (balanced against your rights)
                  </li>
                  <li>
                    <strong>Legal Obligation:</strong> When required by applicable laws
                  </li>
                </ul>
              </div>
            </div>

            {/* Your Rights */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Your GDPR Rights
                </h2>
              </div>
              <div className="text-text-secondary space-y-6">
                <p>Under GDPR, you have the following rights regarding your personal data:</p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">1. Right to Access</h3>
                    <p className="text-sm">
                      You can request a copy of all personal data we hold about you, 
                      free of charge (for the first request).
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">2. Right to Rectification</h3>
                    <p className="text-sm">
                      You can request that we correct any inaccurate or incomplete 
                      personal data.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">3. Right to Erasure ("Right to be Forgotten")</h3>
                    <p className="text-sm">
                      You can request deletion of your personal data in certain 
                      circumstances.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">4. Right to Restrict Processing</h3>
                    <p className="text-sm">
                      You can request that we limit how we use your personal data.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">5. Right to Data Portability</h3>
                    <p className="text-sm">
                      You can request your data in a structured, commonly used, 
                      machine-readable format.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">6. Right to Object</h3>
                    <p className="text-sm">
                      You can object to processing based on legitimate interests or 
                      direct marketing.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">7. Rights Related to Automated Decision-Making</h3>
                    <p className="text-sm">
                      You have rights concerning decisions made solely by automated 
                      means.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* How to Exercise Rights */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  How to Exercise Your Rights
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  To exercise any of your GDPR rights, please contact us at:
                </p>
                <div className="space-y-2">
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:dpo@localseoabudhabi.com" className="text-orange hover:underline">
                      dpo@localseoabudhabi.com
                    </a>
                  </p>
                  <p>
                    <strong>Subject line:</strong> "GDPR Request - [Your Name]"
                  </p>
                </div>
                <p className="mt-4">
                  Please include sufficient information to verify your identity. We will 
                  respond within 30 days of receiving your request. If we need more time, 
                  we will inform you of the reason and extension period.
                </p>
              </div>
            </div>

            {/* Data Retention */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Trash2 className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  Data Retention
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  We retain personal data only for as long as necessary to fulfill the 
                  purposes for which it was collected, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Active client data: Duration of service agreement + 6 years</li>
                  <li>Marketing contacts: Until consent is withdrawn</li>
                  <li>Website analytics: 26 months (anonymized where possible)</li>
                  <li>Financial records: 7 years (legal requirement)</li>
                </ul>
                <p className="mt-4">
                  After the retention period, data is securely deleted or anonymized.
                </p>
              </div>
            </div>

            {/* International Transfers */}
            <div className="card-dark p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Download className="w-6 h-6 text-orange" />
                <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary">
                  International Data Transfers
                </h2>
              </div>
              <div className="text-text-secondary space-y-4">
                <p>
                  As a UAE-based company, we may transfer personal data outside the European 
                  Economic Area (EEA). When we do, we ensure appropriate safeguards are in place:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
                  <li>Adequacy decisions for countries recognized by the EU</li>
                  <li>Data processing agreements with third-party providers</li>
                </ul>
              </div>
            </div>

            {/* Complaints */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Complaints
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  If you believe we have not handled your personal data in accordance with 
                  GDPR, you have the right to lodge a complaint with a supervisory authority 
                  in your country of residence, place of work, or place of an alleged infringement.
                </p>
                <p>
                  We encourage you to contact us first at{' '}
                  <a href="mailto:dpo@localseoabudhabi.com" className="text-orange hover:underline">
                    dpo@localseoabudhabi.com
                  </a>{' '}
                  so we can address your concerns directly.
                </p>
              </div>
            </div>

            {/* Updates */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Updates to This Notice
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  We may update this GDPR Compliance notice from time to time. Changes will 
                  be posted on this page with the revised date.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="card-dark p-6 lg:p-8">
              <h2 className="font-heading text-xl lg:text-2xl font-semibold text-text-primary mb-4">
                Contact Our Data Protection Officer
              </h2>
              <div className="text-text-secondary space-y-4">
                <p>
                  For any questions about GDPR compliance or to exercise your rights:
                </p>
                <div className="space-y-2">
                  <p>Email: <a href="mailto:dpo@localseoabudhabi.com" className="text-orange hover:underline">dpo@localseoabudhabi.com</a></p>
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

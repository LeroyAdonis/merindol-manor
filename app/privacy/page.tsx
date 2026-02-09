import Hero from "@/components/sections/hero";
import { contactInfo } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { Mail, Phone, Shield, Eye, Cookie, Lock } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - Merindol Manor",
  description:
    "Privacy Policy for Merindol Manor. Learn about how we collect, use, and protect your personal information when you book with us.",
};

export default function PrivacyPage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Hero
        title="Privacy Policy"
        subtitle="Your Privacy Matters"
        description="We are committed to protecting your personal information and your right to privacy."
        gradient="from-manor-olive-700 via-manor-olive-800 to-manor-stone-900"
        height="medium"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Last Updated */}
            <div className="bg-manor-stone-50 border-l-4 border-manor-brass-500 p-6 mb-12 rounded-r-lg">
              <p className="text-sm text-gray-600">
                Last Updated: January {currentYear}
              </p>
            </div>

            {/* Introduction */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-olive/10 p-3 rounded-lg flex-shrink-0">
                  <Shield className="w-6 h-6 text-manor-olive" />
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-3">
                    Our Commitment to Your Privacy
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    At Merindol Manor, we value the trust you place in us when you provide your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, book accommodation, or communicate with us.
                  </p>
                </div>
              </div>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-brass/10 p-3 rounded-lg flex-shrink-0">
                  <Eye className="w-6 h-6 text-manor-brass" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    Information We Collect
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Personal Information
                      </h3>
                      <p className="text-gray-600 mb-3">
                        We collect information you provide directly to us, including:
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>Name and contact details (email, phone number, address)</li>
                        <li>Booking information (dates, room preferences, special requests)</li>
                        <li>Payment information (processed securely through third-party providers)</li>
                        <li>Communication preferences</li>
                        <li>Special requirements (dietary needs, accessibility requirements)</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Automatically Collected Information
                      </h3>
                      <p className="text-gray-600 mb-3">
                        When you visit our website, we may automatically collect certain information, including:
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>IP address and browser type</li>
                        <li>Device information and operating system</li>
                        <li>Pages viewed and time spent on our site</li>
                        <li>Referring website</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-brass/10 p-3 rounded-lg flex-shrink-0">
                  <Lock className="w-6 h-6 text-manor-brass" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    How We Use Your Information
                  </h2>
                  <p className="text-gray-600 mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                    <li>Process and confirm your bookings</li>
                    <li>Provide customer service and respond to your inquiries</li>
                    <li>Send booking confirmations and pre-arrival information</li>
                    <li>Improve our website, services, and guest experience</li>
                    <li>Communicate about special offers (with your consent)</li>
                    <li>Comply with legal obligations</li>
                    <li>Prevent fraudulent transactions and ensure security</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Data Sharing */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Sharing Your Information
              </h2>
              <p className="text-gray-600 mb-4">
                We respect your privacy and do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Service Providers:</strong> With trusted third parties who assist us in operating our website and bookings (e.g., payment processors, booking platforms)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights, property, or safety</li>
                <li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition</li>
              </ul>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-brass/10 p-3 rounded-lg flex-shrink-0">
                  <Cookie className="w-6 h-6 text-manor-brass" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    Cookies and Tracking Technologies
                  </h2>
                  <p className="text-gray-600 mb-4">
                    We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content. Types of cookies we use include:
                  </p>

                  <div className="space-y-4">
                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Essential Cookies</h4>
                      <p className="text-sm text-gray-600">
                        Required for the website to function properly, including booking forms and secure areas.
                      </p>
                    </div>
                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Analytics Cookies</h4>
                      <p className="text-sm text-gray-600">
                        Help us understand how visitors use our website so we can improve user experience.
                      </p>
                    </div>
                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Marketing Cookies</h4>
                      <p className="text-sm text-gray-600">
                        Used to track visitors across websites to display relevant advertisements (with your consent).
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 mt-4">
                    You can manage your cookie preferences through your browser settings. However, disabling essential cookies may affect website functionality.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Data Security
              </h2>
              <p className="text-gray-600 mb-4">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
              <p className="text-gray-600">
                Payment transactions are processed through secure third-party payment processors that comply with PCI DSS standards. We do not store complete credit card information on our servers.
              </p>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Your Privacy Rights
              </h2>
              <p className="text-gray-600 mb-4">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                <li><strong>Objection:</strong> Object to processing of your personal data</li>
                <li><strong>Restriction:</strong> Request limitation of data processing</li>
                <li><strong>Data Portability:</strong> Receive your data in a structured format</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
              </ul>
              <p className="text-gray-600 mt-4">
                To exercise these rights, please contact us using the information below.
              </p>
            </div>

            {/* Third-Party Links */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Third-Party Websites
              </h2>
              <p className="text-gray-600">
                Our website may contain links to third-party websites, including booking platforms, review sites, and local attractions. We are not responsible for the privacy practices of these external sites. We encourage you to read the privacy policies of any third-party websites you visit.
              </p>
            </div>

            {/* Updates to This Policy */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Changes to This Privacy Policy
              </h2>
              <p className="text-gray-600">
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the new policy on our website and updating the "Last Updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-manor-stone-50 rounded-xl p-8 mt-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-6">
                Questions or Concerns?
              </h2>
              <p className="text-gray-600 mb-6">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-manor-brass" />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-manor-brass hover:text-manor-brass-600 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-manor-brass" />
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-manor-brass hover:text-manor-brass-600 transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
                <div className="pt-4 mt-4 border-t border-manor-stone-200">
                  <p className="text-sm text-gray-600 mb-1">Postal Address:</p>
                  <p className="text-gray-600">
                    {contactInfo.address.street}<br />
                    {contactInfo.address.city}, {contactInfo.address.province}<br />
                    {contactInfo.address.postalCode}<br />
                    {contactInfo.address.country}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

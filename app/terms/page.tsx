import Hero from "@/components/sections/hero";
import { contactInfo } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { Mail, Phone, Calendar, FileCheck, Home, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Terms of Service - Merindol Manor",
  description:
    "Terms of Service and booking conditions for Merindol Manor. Learn about our cancellation policy, house rules, and guest responsibilities.",
};

export default function TermsPage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Hero
        title="Terms of Service"
        subtitle="Booking Conditions & Policies"
        description="Please review our terms and conditions before booking your stay with us."
        gradient="from-manor-terra-700 via-manor-terra-800 to-manor-stone-900"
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
                  <FileCheck className="w-6 h-6 text-manor-olive" />
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-3">
                    Welcome to Merindol Manor
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    These Terms of Service govern your use of our website, booking services, and your stay at Merindol Manor. By booking with us or using our website, you agree to these terms. Please read them carefully before making a reservation.
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Terms */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-brass/10 p-3 rounded-lg flex-shrink-0">
                  <Calendar className="w-6 h-6 text-manor-brass" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    Booking Terms & Conditions
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Reservation Requirements
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>Bookings can be made online through our website or via email/phone</li>
                        <li>A valid credit card is required to secure your reservation</li>
                        <li>Full payment is required upon check-in unless otherwise specified</li>
                        <li>Check-in time is from 14:00 (2:00 PM)</li>
                        <li>Check-out time is by 10:00 AM</li>
                        <li>Early check-in or late check-out is subject to availability and may incur additional charges</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Deposit & Payment
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>A 50% deposit may be required to confirm your booking</li>
                        <li>The remaining balance is payable on arrival</li>
                        <li>We accept major credit cards and electronic bank transfers (EFT)</li>
                        <li>All prices are quoted in South African Rand (ZAR)</li>
                        <li>Prices include VAT (Value Added Tax) at the current rate</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Cancellation Policy
                      </h3>
                      <div className="bg-manor-stone-50 p-4 rounded-lg">
                        <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                          <li><strong>More than 30 days before arrival:</strong> Full refund less 10% administration fee</li>
                          <li><strong>14-30 days before arrival:</strong> 50% refund of deposit</li>
                          <li><strong>7-13 days before arrival:</strong> 25% refund of deposit</li>
                          <li><strong>Less than 7 days before arrival:</strong> No refund</li>
                          <li><strong>No-show:</strong> Full charge for the entire booking</li>
                        </ul>
                        <p className="text-sm text-gray-600 mt-3 italic">
                          We recommend travel insurance to cover unexpected cancellations.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Modification Policy
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>Date changes are subject to availability</li>
                        <li>Modifications less than 7 days before arrival may incur a fee</li>
                        <li>Room upgrades can be requested subject to availability and additional charges</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* House Rules */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-manor-brass/10 p-3 rounded-lg flex-shrink-0">
                  <Home className="w-6 h-6 text-manor-brass" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    House Rules
                  </h2>
                  <p className="text-gray-600 mb-4">
                    To ensure a pleasant stay for all our guests, we ask that you please observe the following house rules:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Guest Conduct</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                        <li>Respect other guests and property</li>
                        <li>Quiet hours after 10:00 PM</li>
                        <li>No smoking inside rooms</li>
                        <li>No pets allowed (unless arranged)</li>
                        <li>No parties or events without permission</li>
                      </ul>
                    </div>

                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Facility Use</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                        <li>Pool use at own risk (no lifeguard)</li>
                        <li>Pool hours: 8:00 AM - 8:00 PM</li>
                        <li>Please conserve water and electricity</li>
                        <li>Kitchen facilities available for Manor House bookings only</li>
                        <li>Library books are for in-house use</li>
                      </ul>
                    </div>

                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Children Policy</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                        <li>Children welcome (ages 6+ recommended)</li>
                        <li>Parents are responsible for supervision</li>
                        <li>Extra beds available on request</li>
                        <li>Babysitting services available (advance booking required)</li>
                      </ul>
                    </div>

                    <div className="bg-manor-stone-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-manor-stone-900 mb-2">Parking & Security</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                        <li>Secure parking available on premises</li>
                        <li>Parking entrance on Merindal Street</li>
                        <li>Do not leave valuables in vehicles</li>
                        <li>Rooms equipped with safes</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Liability & Disclaimer */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-red-50 p-3 rounded-lg flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                    Liability & Disclaimer
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Limitation of Liability
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>Merindol Manor is not liable for any loss, damage, or injury to guests or their property during their stay</li>
                        <li>We are not responsible for power outages, water interruptions, or other utility failures beyond our control</li>
                        <li>We assume no liability for cancellations due to unforeseen circumstances (natural disasters, strikes, etc.)</li>
                        <li>Use of the swimming pool and other facilities is entirely at the guest's own risk</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Guest Responsibilities
                      </h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                        <li>Guests are responsible for any damage caused to the property during their stay</li>
                        <li>Lost keys will incur a replacement fee</li>
                        <li>Theft of personal property is not covered by our insurance</li>
                        <li>Please ensure doors and windows are locked when leaving your room</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-manor-stone-900 mb-2">
                        Force Majeure
                      </h3>
                      <p className="text-gray-600">
                        We shall not be liable for any failure or delay in performance due to causes beyond our reasonable control, including but not limited to acts of God, war, strikes, government restrictions, or natural disasters.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Website Terms */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Website Use Terms
              </h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>All content on this website is protected by copyright and may not be reproduced without permission</li>
                <li>We strive to keep information accurate but cannot guarantee complete accuracy or timeliness</li>
                <li>Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offence</li>
                <li>We reserve the right to modify, suspend, or discontinue any aspect of the website at any time</li>
                <li>Links to third-party websites are provided for convenience and we are not responsible for their content</li>
              </ul>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Governing Law & Dispute Resolution
              </h2>
              <p className="text-gray-600 mb-4">
                These terms shall be governed by and construed in accordance with the laws of the Republic of South Africa. Any disputes arising from or relating to these terms shall be subject to the exclusive jurisdiction of the courts of the Western Cape, South Africa.
              </p>
              <p className="text-gray-600">
                We encourage open communication and will endeavor to resolve any issues amicably and in good faith.
              </p>
            </div>

            {/* Additional Policies */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-4">
                Additional Information
              </h2>

              <div className="space-y-4">
                <div className="bg-manor-stone-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-manor-stone-900 mb-2">Special Requests</h4>
                  <p className="text-sm text-gray-600">
                    We will do our best to accommodate special requests (dietary requirements, room preferences, etc.) but cannot guarantee fulfillment. Please contact us in advance to discuss your needs.
                  </p>
                </div>

                <div className="bg-manor-stone-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-manor-stone-900 mb-2">Feedback & Complaints</h4>
                  <p className="text-sm text-gray-600">
                    We value your feedback. If you have any concerns during your stay, please speak to our management immediately so we can address the issue promptly.
                  </p>
                </div>

                <div className="bg-manor-stone-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-manor-stone-900 mb-2">Updates to Terms</h4>
                  <p className="text-sm text-gray-600">
                    We reserve the right to update these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-manor-stone-50 rounded-xl p-8 mt-12">
              <h2 className="text-2xl font-serif text-manor-stone-900 mb-6">
                Questions About These Terms?
              </h2>
              <p className="text-gray-600 mb-6">
                If you have any questions about these Terms of Service or need clarification on any aspect of your booking, please don't hesitate to contact us:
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

              <div className="mt-6 pt-6 border-t border-manor-stone-200">
                <p className="text-sm text-gray-500">
                  By booking with Merindol Manor, you acknowledge that you have read, understood, and agreed to these Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

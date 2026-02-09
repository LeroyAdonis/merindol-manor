import Hero from "@/components/sections/hero";
import ContactForm from "@/components/forms/contact-form";
import { contactInfo } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { Phone, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact Us - Merindol Manor",
  description:
    "Get in touch with Merindol Manor for bookings, enquiries, or to learn more about our luxury boutique guest house in Riebeek West.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in Touch"
        description="We'd love to hear from you. Reach out for bookings, enquiries, or just to say hello."
        gradient="from-manor-terra-700 via-manor-terra-800 to-manor-stone-900"
        height="medium"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-serif text-manor-stone-900 mb-6">
                Visit Us
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-manor-olive/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-manor-olive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-manor-stone-900 mb-1">Address</h3>
                    <p className="text-gray-600">
                      {contactInfo.address.street}<br />
                      {contactInfo.address.city}<br />
                      {contactInfo.address.province}<br />
                      {contactInfo.address.country}
                    </p>
                    <p className="text-sm text-gray-500 mt-2 italic">
                      {contactInfo.address.note}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-manor-olive/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-manor-olive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-manor-stone-900 mb-1">Phone</h3>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-gray-600 hover:text-manor-olive transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-manor-olive/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-manor-olive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-manor-stone-900 mb-1">Email</h3>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-gray-600 hover:text-manor-olive transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-manor-stone-100 rounded-lg h-64 flex items-center justify-center">
                <p className="text-gray-500">Map Placeholder</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-serif text-manor-stone-900 mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

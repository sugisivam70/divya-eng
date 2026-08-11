import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Instagram,
  Facebook,
  Clock,
} from "lucide-react";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 gradient-blue text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Get in touch with us for all your fabrication and engineered
            equipment needs
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8 slide-in-left">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h3>
                <p className="text-gray-600 mb-8">
                  We're here to help you with all your fabrication and
                  engineered equipment requirements. Reach out to us through any
                  of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-colors">
                    <Phone
                      className="text-primary group-hover:text-white transition-colors"
                      size={24}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <a
                      href="tel:8722556051"
                      className="text-gray-600 hover:text-primary transition-colors block"
                    >
                      +91 8722556051
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-colors">
                    <Mail
                      className="text-primary group-hover:text-white transition-colors"
                      size={24}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <a
                      href="mailto:divyaengineering2021@gmail.com"
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      divyaengineering2021@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-colors">
                    <MapPin
                      className="text-primary group-hover:text-white transition-colors"
                      size={24}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Address
                    </h4>
                    <p className="text-gray-600">
                      DIVYA ENGINEERINGS
                      <br />
                      No ¾ 6/7 Cross Andrahalli Main Road,
                      <br />
                      Peenya 2nd Stage,
                      <br />
                      Bangalore - 560091, Karnataka
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-colors">
                    <Clock
                      className="text-primary group-hover:text-white transition-colors"
                      size={24}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Business Hours
                    </h4>
                    <p className="text-gray-600">
                      Monday - Saturday: 9:00 AM - 6:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="text-primary font-semibold">
                      Follow Us
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="https://www.instagram.com/bplequipments?igsh=MWtuYnA0eGo1ZjVsbw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-lg hover:scale-110 transition-transform"
                    >
                      <Instagram className="text-white" size={24} />
                    </a>
                    <a
                      href="https://www.facebook.com/share/17wp8Xp8ox/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 p-3 rounded-lg hover:scale-110 transition-transform"
                    >
                      <Facebook className="text-white" size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg slide-in-right">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  >
                    <option value="">Select a subject</option>
                    <option value="quote">Request a Quote</option>
                    <option value="product">Product Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Find <span className="text-primary">Us</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Visit our facility to experience our fabrication capabilities up
              close
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 items-stretch">
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  <MapPin size={16} /> Visit our facility
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  We are based in Peenya, Bangalore
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Our team welcomes site visits for project discussions, product
                  inspection, and consultation on engineered equipment needs.
                </p>
              </div>

              <div className="space-y-4 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-1" size={18} />
                  <span>
                    No ¾ 6/7 Cross, Andrahalli Main Road, Peenya 2nd Stage,
                    Bangalore - 560091, Karnataka
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-primary mt-1" size={18} />
                  <a
                    href="tel:8722556051"
                    className="hover:text-primary transition-colors"
                  >
                    +91 8722556051
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-primary mt-1" size={18} />
                  <a
                    href="mailto:divyaengineering2021@gmail.com"
                    className="hover:text-primary transition-colors"
                  >
                    divyaengineering2021@gmail.com
                  </a>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=DIVYA+ENGINEERINGS+Peenya+Bangalore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 mt-8 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-lg"
              >
                Open in Google Maps
                <MapPin size={18} />
              </a>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2512734861984!2d77.4923385!3d13.019664300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3c92ba6741a9%3A0xe2b4272666c8a270!2sBPL%20EQUIPMENTS!5e0!3m2!1sen!2sin!4v1766902393827!5m2!1sen!2sin"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Divya Engineering Location"
                className="w-full h-[420px] md:h-[500px]"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

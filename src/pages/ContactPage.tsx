import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  CheckCircle, 
  ShieldCheck, 
  ArrowUpRight
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Localized } from '../i18n';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    facilityType: 'Private Home',
    approxSqFt: '2-3 Seater Sofa',
    serviceNeeded: 'Sofa & Upholstery Cleaning',
    frequency: 'Free At-Home Test',
    message: ''
  });

  useEffect(() => {
    const promo = searchParams.get('promo');
    const service = searchParams.get('service');
    const plan = searchParams.get('plan');

    let msg = '';
    if (promo) {
      msg += `Selected Option: ${promo}. `;
    }
    if (plan) {
      msg += `Inquiry Type: ${plan}. `;
    }

    if (service) {
      const matched = SERVICES.find(s => s.slug === service || s.id === service);
      if (matched) {
        setFormData(prev => ({
          ...prev,
          serviceNeeded: matched.title,
          message: prev.message || msg
        }));
        return;
      }
    }
    if (msg) {
      setFormData(prev => ({ ...prev, message: prev.message || msg }));
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Localized>
    <div className="bg-white">
      <PageBanner 
        title="Contact Clean Sofà Roma" 
        subtitle="Get In Touch" 
        breadcrumbs={[{ label: "Contact Us" }]} 
      />

      {/* Contact Cards Info Row */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-100 space-y-2 card-hover-xclean">
              <div className="w-10 h-10 rounded-2xl bg-[#fba311] text-[#001837] flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-[#001837] font-['Quicksand']">Service Area</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {COMPANY_INFO.serviceArea}
              </p>
            </div>

            <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-100 space-y-2 card-hover-xclean">
              <div className="w-10 h-10 rounded-2xl bg-[#001837] text-[#fba311] flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-[#001837] font-['Quicksand']">Phone &amp; WhatsApp</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-bold text-[#001837] hover:text-[#fba311]">
                  {COMPANY_INFO.phone}
                </a>
                <a 
                  href={COMPANY_INFO.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block text-[11px] text-[#fba311] font-semibold hover:underline"
                >
                  Send Us a Photo on WhatsApp
                </a>
              </p>
            </div>

            <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-100 space-y-2 card-hover-xclean">
              <div className="w-10 h-10 rounded-2xl bg-[#fba311] text-[#001837] flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-[#001837] font-['Quicksand']">Email Address</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-[#001837] hover:text-[#fba311]">
                  {COMPANY_INFO.email}
                </a>
                <span className="block text-[11px] text-gray-500">Quotes &amp; service inquiries</span>
              </p>
            </div>

            <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-100 space-y-2 card-hover-xclean">
              <div className="w-10 h-10 rounded-2xl bg-[#001837] text-[#fba311] flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-[#001837] font-['Quicksand']">Free At-Home Test</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Ask for a free test of the cleaning result at home in Rome.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Quote & Message Form Grid */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Content / Quote Promise (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="eyebrow-xclean">
                <span>✦</span>
                <span>FREE ON-SITE TEST &amp; QUOTE</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-['Quicksand'] text-[#001837]">
                Request a Cleaning Service or Free Quote
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                Tell us what needs cleaning—sofa, mattress, carpet, rug, artificial grass, sunbed, lounger, or moquette—and request a quote from the Rome team.
              </p>

              <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-200 space-y-4">
                <h4 className="text-base font-bold text-[#001837] font-['Quicksand']">
                  How It Works:
                </h4>
                <div className="space-y-3 text-xs text-gray-600">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fba311] text-[#001837] flex items-center justify-center font-bold shrink-0 mt-0.5">
                      1
                    </span>
                    <span><strong>Contact the Team:</strong> For this preview, use WhatsApp or email to send a real enquiry.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fba311] text-[#001837] flex items-center justify-center font-bold shrink-0 mt-0.5">
                      2
                    </span>
                    <span><strong>Tailored Estimate:</strong> Receive a clear quote based on material, size, and cleaning needs.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fba311] text-[#001837] flex items-center justify-center font-bold shrink-0 mt-0.5">
                      3
                    </span>
                    <span><strong>Free At-Home Test:</strong> Ask the team to arrange a free test of the cleaning result.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#001837] text-white flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[#fba311] shrink-0" />
                <span className="text-xs text-gray-300">
                  This preview does not store or send form details. Contact us directly by phone, WhatsApp, or email.
                </span>
              </div>
            </div>

            {/* Right Form: Request Quote (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-200">
                <h3 className="text-2xl font-bold font-['Quicksand'] text-[#001837] mb-2">
                  Get a Free Quote
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Fill in your details below or message us on WhatsApp at {COMPANY_INFO.phone}.
                </p>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold font-['Quicksand'] text-green-900">
                      Thanks for your interest
                    </h4>
                    <p className="text-sm text-green-700 max-w-md mx-auto">
                      This preview form is not connected to the client’s inbox. To send your enquiry, contact us on WhatsApp at {COMPANY_INFO.phone} or email {COMPANY_INFO.email}. The live website says it replies to form enquiries within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-xclean-orange text-xs mt-2"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Address or area in Rome
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={e => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Your area in Rome"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+39 328 000 0000"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@email.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Location Type
                        </label>
                        <select
                          value={formData.facilityType}
                          onChange={e => setFormData({ ...formData, facilityType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        >
                          <option>Private Home</option>
                          <option>Holiday Home</option>
                          <option>Tourist Complex</option>
                          <option>Boat</option>
                          <option>Hotel</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Item Size / Quantity
                        </label>
                        <select
                          value={formData.approxSqFt}
                          onChange={e => setFormData({ ...formData, approxSqFt: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        >
                          <option>Armchair / Single Item</option>
                          <option>2-3 Seater Sofa</option>
                          <option>Sectional / L-Shaped Sofa</option>
                          <option>Single or Double Mattress</option>
                          <option>Carpet / Area Rug</option>
                          <option>Artificial Grass</option>
                          <option>Sunbed / Lounger</option>
                          <option>Moquette</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Primary Service
                        </label>
                        <select
                          value={formData.serviceNeeded}
                          onChange={e => setFormData({ ...formData, serviceNeeded: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        >
                          {SERVICES.map(s => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                          Service Preference
                        </label>
                        <select
                          value={formData.frequency}
                          onChange={e => setFormData({ ...formData, frequency: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                        >
                          <option>Free At-Home Test</option>
                          <option>WhatsApp Photo Quote</option>
                          <option>Online Quote Enquiry</option>
                          <option>Other Question</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#001837] mb-1 font-['Quicksand']">
                        Material, Stains, or Additional Details
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe the sofa, item, material, or service you need..."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#fba311] bg-gray-50 focus:bg-white"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="btn-xclean-orange w-full text-xs py-3 justify-center"
                    >
                      <span>Request a Cleaning Service</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
    </Localized>
  );
};

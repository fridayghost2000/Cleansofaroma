import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Localized } from '../i18n';

const workPhotos = [
  {
    src: '/work-sofa-before-after.jpg',
    alt: 'Blue velvet sofa before cleaning at the top and after cleaning at the bottom',
    title: 'Velvet sofa',
    comparison: 'Before (top) · After (bottom)'
  },
  {
    src: '/work-mattress-before-after.jpg',
    alt: 'Mattress before cleaning at the top and after cleaning at the bottom',
    title: 'Mattress',
    comparison: 'Before (top) · After (bottom)'
  },
  {
    src: '/work-sofa-cleaning.jpg',
    alt: 'Fabric sofa before cleaning on the left and after cleaning on the right',
    title: 'Fabric sofa',
    comparison: 'Before (left) · After (right)'
  }
];

export const WorkPage: React.FC = () => {
  return (
    <Localized>
    <div className="bg-white">
      <PageBanner
        title="Our Work"
        subtitle="Experience, Trust & Quality"
        breadcrumbs={[{ label: "Our Work" }]}
      />

      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="eyebrow-xclean justify-center">
            <span>✦</span>
            <span>UPHOLSTERY CLEANING IN ROME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-['Quicksand'] text-[#001837]">
            Professional Care at Your Home
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Clean Sofà Roma serves private homes, holiday homes, tourist complexes, boats, and hotels with at-home sofa and upholstery cleaning.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#f8fafc] border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <div className="eyebrow-xclean justify-center">
              <span>✦</span>
              <span>REAL CLEANING RESULTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Quicksand'] text-[#001837]">
              Before &amp; After
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Examples from Clean Sofà Roma’s published sofa and mattress cleaning work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {workPhotos.map((photo) => (
              <figure key={photo.src} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="block w-full h-auto"
                  loading="lazy"
                />
                <figcaption className="p-5">
                  <h3 className="font-bold text-[#001837] font-['Quicksand']">{photo.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{photo.comparison}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold font-['Quicksand'] text-[#001837]">
                  The Clean Sofà Roma Approach
                </h3>
                <div className="space-y-4 text-xs text-gray-600">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#fba311] shrink-0" />
                    <p><strong className="text-[#001837]">Experienced professionals</strong><br />The team is trained in upholstery cleaning.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#fba311] shrink-0" />
                    <p><strong className="text-[#001837]">Certified products</strong><br />The business describes its products as certified and eco-friendly.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#fba311] shrink-0" />
                    <p><strong className="text-[#001837]">Free at-home test</strong><br />Ask to see the cleaning result at home before deciding.</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="flex items-center gap-2 text-sm font-bold text-[#001837] hover:text-[#fba311]"
                  >
                    <Phone className="w-4 h-4" />
                    {COMPANY_INFO.phone}
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-[#001837] hover:text-[#fba311]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Request a quote on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-100">
                <div className="mb-6 space-y-1">
                  <h3 className="text-2xl font-bold font-['Quicksand'] text-[#001837]">
                    What We Clean
                  </h3>
                  <p className="text-xs text-gray-500">
                    At-home cleaning for upholstery and other listed surfaces in Rome.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#f8fafc] p-4 text-sm font-semibold text-[#001837] hover:bg-[#fba311]/15 transition-colors"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[#fba311]" />
                    </Link>
                  ))}
                </div>
                <div className="mt-8">
                  <Link to="/contact" className="btn-xclean-orange w-full text-xs justify-center">
                    <span>Ask for a Free At-Home Test</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </Localized>
  );
};

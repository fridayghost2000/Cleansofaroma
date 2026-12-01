import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Target,
  HeartHandshake,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { Localized } from '../i18n';

export const AboutPage: React.FC = () => {
  return (
    <Localized>
    <div className="bg-white">
      <PageBanner 
        title="About Clean Sofà Roma" 
        subtitle="Specialized Upholstery Care" 
        breadcrumbs={[{ label: "About Us" }]} 
      />

      {/* Main Story Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Image & Stats */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/service-sofa.jpg" 
                alt="Clean Sofà Roma On-Site Upholstery Cleaning" 
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001837]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold text-[#fba311] tracking-wider">
                  Rome, Italy • At-Home Service
                </span>
                <h3 className="text-xl font-bold font-['Quicksand'] text-white mt-1">
                  Professional on-site sofa &amp; upholstery cleaning
                </h3>
              </div>
            </div>

            {/* 3 Metric Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              <div className="bg-[#f8fafc] p-3 sm:p-4 rounded-2xl border border-gray-100">
                <span className="block text-xl sm:text-2xl font-bold text-[#fba311] font-['Quicksand']">On-Site</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Home &amp; Venue Service</span>
              </div>
              <div className="bg-[#f8fafc] p-3 sm:p-4 rounded-2xl border border-gray-100">
                <span className="block text-xl sm:text-2xl font-bold text-[#001837] font-['Quicksand']">Free Test</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Try Before You Decide</span>
              </div>
              <div className="bg-[#f8fafc] p-3 sm:p-4 rounded-2xl border border-gray-100">
                <span className="block text-xl sm:text-2xl font-bold text-[#fba311] font-['Quicksand']">WhatsApp</span>
                <span className="text-[11px] sm:text-xs text-gray-600 font-semibold">Fast Photo Quotes</span>
              </div>
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="eyebrow-xclean">
              <span>✦</span>
              <span>SPECIALIZED UPHOLSTERY &amp; TEXTILE CARE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-['Quicksand'] text-[#001837] leading-tight">
              At-Home Sofa &amp; Upholstery Cleaning in Rome
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              <strong>Clean Sofà Roma</strong> specializes in at-home deep cleaning for sofas and upholstery in Rome, including fabric, leather, and faux-leather furniture.
            </p>

            <p className="text-gray-600 text-sm leading-relaxed">
              The team also cleans mattresses, carpets, rugs, artificial grass, sunbeds, loungers, and moquette. It serves private homes, holiday homes, tourist complexes, boats, and hotels.
            </p>

            {/* Pillars */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#fba311]/20 flex items-center justify-center text-[#fba311] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#001837]">Trained Upholstery Team</h4>
                  <p className="text-xs text-gray-500">Experienced professionals provide upholstery cleaning at your home in Rome.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#fba311]/20 flex items-center justify-center text-[#fba311] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#001837]">Certified, Eco-Friendly Products</h4>
                  <p className="text-xs text-gray-500">The team uses certified products described by the business as eco-friendly.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#fba311]/20 flex items-center justify-center text-[#fba311] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#001837]">Free At-Home Test</h4>
                  <p className="text-xs text-gray-500">Ask for a free test of the cleaning result at home before deciding.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link to="/contact" className="btn-xclean-orange text-xs">
                <span>Get a Free Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/services" className="btn-xclean-outline text-xs">
                <span>Explore Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Mission & Values (Matching Xclean Feature Cards) */}
      <section className="py-20 bg-[#f8fafc] border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <div className="eyebrow-xclean justify-center">
              <span>✦</span>
              <span>HOW WE WORK</span>
            </div>
            <h2 className="text-3xl font-bold font-['Quicksand'] text-[#001837]">
              Experience, Trust &amp; Quality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 card-hover-xclean">
              <div className="w-12 h-12 rounded-2xl bg-[#001837] text-[#fba311] flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-['Quicksand'] text-[#001837]">
                Deep Upholstery Cleaning
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Clean Sofà Roma offers deep cleaning for sofas, mattresses, carpets, rugs, and other listed surfaces at home in Rome.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 card-hover-xclean">
              <div className="w-12 h-12 rounded-2xl bg-[#fba311] text-[#001837] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-['Quicksand'] text-[#001837]">
                Certified Products
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                The business says its trained team uses certified, eco-friendly products.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 card-hover-xclean">
              <div className="w-12 h-12 rounded-2xl bg-[#001837] text-[#fba311] flex items-center justify-center font-bold">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-['Quicksand'] text-[#001837]">
                Free Test at Home
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Ask for a free test of the cleaning result at home or send a sofa photo by WhatsApp for a quote.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Service Area Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="bg-[#001837] rounded-[36px] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="eyebrow-xclean">
                  <span>✦</span>
                  <span>SERVICE COVERAGE</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-['Quicksand'] text-white">
                  At-Home Upholstery Cleaning in Rome
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Clean Sofà Roma serves customers in Rome at private homes, holiday homes, tourist complexes, boats, and hotels:
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Private Homes", "Holiday Homes", "Tourist Complexes", "Boats", "Hotels", "Rome"].map((area, idx) => (
                    <span key={idx} className="bg-white/10 px-3 py-1 rounded-full text-xs font-medium text-gray-200 border border-white/10">
                      • {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <Link to="/contact" className="btn-xclean-orange text-xs">
                  <span>Book a Cleaning</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
    </Localized>
  );
};

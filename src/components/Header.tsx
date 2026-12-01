import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Search, 
  Menu, 
  X, 
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { isLanguage, Localized, translateText, useLanguage } from '../i18n';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLanguage = event.currentTarget.value;
    if (isLanguage(selectedLanguage)) {
      setLanguage(selectedLanguage);
    }
  };

  return (
    <select
      value={language}
      onChange={handleChange}
      aria-label={translateText(language, 'Select language')}
      className="w-[68px] rounded-md border border-gray-300 bg-white px-2 py-2 text-sm text-[#001837] focus:outline-none focus:border-[#fba311]"
    >
      <option value="en">EN</option>
      <option value="es">ES</option>
      <option value="it">IT</option>
    </select>
  );
};

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location]);

  const navItems = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'SERVICES', path: '/services', hasDropdown: true },
    { label: 'SPECIALS', path: '/specials' },
    { label: 'FAQ', path: '/faq' },
    { label: 'OUR WORK', path: '/our-work' },
    { label: 'CONTACT US', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <Localized>
    <header className="w-full relative z-50 bg-[#f0f2f4]">
      {/* Floating White Main Navbar Island Matching Xclean Demo 1 Header (Height: 100px, border-radius: 30px, on #f0f2f4 background) */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'fixed top-0 left-0 right-0 z-50 bg-[#f0f2f4]/95 backdrop-blur-md px-3 sm:px-6 lg:px-10 py-2 sm:py-3 shadow-sm' 
          : 'pt-3 sm:pt-6 lg:pt-8 px-3 sm:px-6 lg:px-10 pb-0'
      }`}>
        <div className={`w-full max-w-[1720px] mx-auto bg-white rounded-2xl sm:rounded-[30px] h-[72px] sm:h-[88px] lg:h-[100px] shadow-sm flex items-center justify-between px-3.5 sm:px-6 lg:px-10 transition-all ${
          isScrolled ? 'h-[64px] sm:h-[76px] lg:h-[80px] shadow-md' : ''
        }`}>
          
          {/* Official Company Logo (Enlarged) */}
          <Link to="/" className="flex items-center shrink-0 py-1">
            <img 
              src="/cleansofaroma-logo-cropped.png" 
              alt="Clean Sofà Roma" 
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled ? 'h-12 sm:h-14 lg:h-[72px]' : 'h-14 sm:h-16 md:h-[76px] lg:h-[88px]'
              }`}
            />
          </Link>

          {/* Desktop Navigation Links with Orange Sparkle Separators */}
          <nav className="hidden 2xl:flex items-center gap-1 2xl:gap-2 text-[12px] font-bold font-['Quicksand'] uppercase tracking-[0.3px] whitespace-nowrap">
            {navItems.map((item, index) => (
              <React.Fragment key={item.label}>
                <div 
                  className="relative group py-2"
                  onMouseEnter={() => item.hasDropdown && setServicesDropdownOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setServicesDropdownOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`transition-colors flex items-center gap-0.5 px-1 ${
                      isActive(item.path)
                        ? 'text-[#fba311]'
                        : 'text-[#001837] hover:text-[#fba311]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && servicesDropdownOpen && (
                    <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 mt-1 z-50 animate-in fade-in duration-150">
                      <div className="px-4 py-1.5 border-b border-gray-100 text-[10px] font-bold text-gray-400 tracking-wider font-['Quicksand']">
                        OUR CLEANING SPECIALTIES
                      </div>
                      {SERVICES.slice(0, 6).map((service) => (
                        <Link
                          key={service.id}
                          to={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-[#001837] hover:bg-[#f8fafc] hover:text-[#fba311] transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#fba311]" />
                          <span>{service.title}</span>
                        </Link>
                      ))}
                      <div className="px-4 pt-2 border-t border-gray-100 mt-1">
                        <Link to="/services" className="text-xs font-bold text-[#fba311] hover:underline flex items-center justify-between">
                          <span>All Services</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Orange 4-point bullet between menu items */}
                {index < navItems.length - 1 && (
                  <span className="text-[#fba311] text-[10px] select-none opacity-80 px-0.5 2xl:px-1 hidden 2xl:inline">
                    ✦
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right Area: Phone + Search + Get A Quote */}
          <div className="hidden 2xl:flex items-center gap-2 2xl:gap-3 shrink-0">
            <LanguageSelector />
            
            {/* Phone with Orange Circle Icon */}
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 2xl:w-10 2xl:h-10 rounded-full bg-[#fba311] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 fill-white text-white" />
              </div>
              <span className="text-xs font-bold font-['Quicksand'] text-[#001837] group-hover:text-[#fba311] transition-colors whitespace-nowrap">
                {COMPANY_INFO.phone}
              </span>
            </a>

            {/* Search Icon */}
            <button 
              onClick={() => setSearchModalOpen(true)}
              className="text-[#001837] hover:text-[#fba311] transition-colors p-1"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Navy Pill Button: Get a Free Quote ↗ */}
            <Link 
              to="/contact" 
              className="bg-[#001837] hover:bg-[#fba311] text-white font-['Quicksand'] font-bold text-xs px-5 py-3 rounded-full transition-all duration-300 shadow-sm flex items-center gap-1.5 hover:shadow-md hover:scale-[1.02] whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

          </div>

          {/* Mobile/Tablet Hamburger (Visible under 2xl: 1536px) */}
          <div className="flex items-center gap-3 2xl:hidden">
            <LanguageSelector />
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-9 h-9 rounded-full bg-[#fba311] text-[#001837] flex items-center justify-center"
              aria-label="Call"
            >
              <Phone className="w-4 h-4 fill-current text-[#001837]" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#001837] hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="2xl:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-white h-full p-6 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
                  <img 
                    src="/cleansofaroma-logo-cropped.png" 
                    alt="Clean Sofà Roma" 
                    className="h-11 w-auto object-contain"
                  />
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-gray-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-2 font-['Quicksand']">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-bold tracking-wider ${
                      isActive(item.path)
                        ? 'bg-[#fba311]/15 text-[#fba311]'
                        : 'text-[#001837] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 space-y-3">
              <a 
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-3 p-3 bg-[#f8fafc] rounded-2xl"
              >
                <div className="w-9 h-9 rounded-full bg-[#fba311] text-[#001837] flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-gray-500 font-bold uppercase font-['Quicksand']">Call or WhatsApp</span>
                  <span className="text-sm font-bold text-[#001837] font-['Quicksand']">{COMPANY_INFO.phone}</span>
                </div>
              </a>
              <Link to="/contact" className="btn-xclean-orange w-full text-center text-xs justify-center">
                <span>Get a Free Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button 
              onClick={() => setSearchModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-full text-gray-400 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold font-['Quicksand'] text-[#001837] mb-4">
              Search Clean Sofà Roma
            </h3>
            <div className="relative">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofa cleaning, mattress, carpet, leather..."
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:border-[#fba311] text-sm"
                autoFocus
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-4 top-3.5" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="text-gray-400 font-semibold">Popular:</span>
              <Link to="/services/sofa-cleaning" onClick={() => setSearchModalOpen(false)} className="text-[#001837] hover:text-[#fba311] underline">Sofa Cleaning</Link>
              <Link to="/services/mattress-cleaning" onClick={() => setSearchModalOpen(false)} className="text-[#001837] hover:text-[#fba311] underline">Mattress Cleaning</Link>
              <Link to="/services/carpet-rug-cleaning" onClick={() => setSearchModalOpen(false)} className="text-[#001837] hover:text-[#fba311] underline">Carpet &amp; Rugs</Link>
              <Link to="/specials" onClick={() => setSearchModalOpen(false)} className="text-[#001837] hover:text-[#fba311] underline">Specials</Link>
            </div>
          </div>
        </div>
      )}
    </header>
    </Localized>
  );
};

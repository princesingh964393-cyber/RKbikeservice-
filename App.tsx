import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Clock, MapPin, Phone, Mail, ChevronRight, CheckCircle, Wrench, Battery, Zap, Shield, Bike, Star, ArrowRight, Filter, Calendar, Camera } from 'lucide-react';
import { CATEGORIES, VEHICLE_LISTS, VEHICLE_DETAILS, EMAIL_RECIPIENT, CATEGORY_IMAGES } from './constants';
import { CategoryType, VehicleDetail, BookingForm } from './types';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('honda');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleDetail | null>(null);
  const [activeServiceFilter, setActiveServiceFilter] = useState('All');
  
  const contactSectionRef = useRef<HTMLElement>(null);
  const detailsSectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    phone: '',
    bikeModel: '',
    serviceType: '',
    message: ''
  });

  // Scroll to details when a vehicle is selected
  useEffect(() => {
    if (selectedVehicle && detailsSectionRef.current) {
      // Small delay to ensure render
      setTimeout(() => {
        detailsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  }, [selectedVehicle]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleCategoryChange = (cat: CategoryType) => {
    setActiveCategory(cat);
    setSelectedVehicle(null);
  };

  const handleVehicleClick = (id: string) => {
    const details = VEHICLE_DETAILS[id];
    if (details) {
      setSelectedVehicle(details);
      setActiveServiceFilter('All');
      // Auto fill bike model in form
      setFormData(prev => ({ ...prev, bikeModel: details.name }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create the bill/email body
    const subject = `Booking Request: ${formData.bikeModel} - ${formData.name}`;
    const body = `
RK BIKE SERVICE - BOOKING & ESTIMATE REQUEST
============================================

CUSTOMER INFORMATION
--------------------
Name:    ${formData.name}
Phone:   ${formData.phone}
Date:    ${new Date().toLocaleDateString()}

VEHICLE DETAILS
---------------
Model:   ${formData.bikeModel}
Service: ${formData.serviceType}

ADDITIONAL NOTES
----------------
${formData.message}

--------------------------------------------
Please review and confirm the service appointment.
    `.trim();

    const mailtoLink = `mailto:${EMAIL_RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success alert
    alert(`Thank you, ${formData.name}! redirecting to your email app to send the booking request to RK Bike Service.`);
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Filter Services Logic
  const getFilteredServices = () => {
    if (!selectedVehicle) return [];
    
    return selectedVehicle.services.filter(service => {
      if (activeServiceFilter === 'All') return true;
      
      const content = (service.title + ' ' + service.description).toLowerCase();
      
      switch (activeServiceFilter) {
        case 'Engine':
          return service.isEngine || content.includes('engine') || content.includes('motor') || content.includes('valve') || content.includes('clutch') || content.includes('piston');
        case 'Electrical':
          return service.isElectric || content.includes('electric') || content.includes('battery') || content.includes('wiring') || content.includes('light') || content.includes('charging') || content.includes('controller') || content.includes('software');
        case 'Brakes & Suspension':
          return content.includes('brake') || content.includes('suspension') || content.includes('shock') || content.includes('fork');
        case 'Tires':
          return content.includes('tire') || content.includes('puncture') || content.includes('wheel');
        case 'General':
          return content.includes('oil') || content.includes('service') || content.includes('maintenance') || content.includes('check') || content.includes('wash');
        default:
          return true;
      }
    });
  };

  const filteredServices = getFilteredServices();
  const filterOptions = ['All', 'Engine', 'Electrical', 'Brakes & Suspension', 'Tires', 'General'];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      {/* Floating Action Button for Mobile */}
      <a 
        href="tel:9643936161"
        className="md:hidden fixed bottom-6 right-6 z-50 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors animate-bounce"
        aria-label="Call Now"
      >
        <Phone size={24} fill="currentColor" />
      </a>

      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center text-white shadow-md transform rotate-3">
              <span className="font-bold text-lg md:text-xl">RK</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight">RK BIKE SERVICE</span>
              <span className="text-[10px] md:text-xs text-primary font-bold uppercase tracking-wider">Professional Care</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {['Home', 'Services', 'Brands', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-slate-600 font-medium hover:text-primary transition-colors text-sm uppercase tracking-wide"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-700 p-2" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-xl z-50 animate-in slide-in-from-top-5 duration-200">
            <ul className="flex flex-col p-4 space-y-1">
              {['Home', 'Services', 'Brands', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-slate-700 font-medium hover:bg-red-50 hover:text-primary block w-full text-left px-4 py-3 rounded-lg transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[550px] md:h-[600px] flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1597762636531-9f9b5a04f44c?q=80&w=1932&auto=format&fit=crop')" 
        }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40"></div>
        <div className="container mx-auto px-4 z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6 border border-white/30">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs md:text-sm font-semibold tracking-wide">#1 Trusted Bike Service Center in Noida</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Expert Care for Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Two-Wheeler</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-slate-200 font-light">
            From Honda Activa to Royal Enfield, we provide professional repair, maintenance, and genuine parts for all models.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              Book Service Now <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold py-3.5 px-8 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="bg-white py-10 shadow-sm border-b border-slate-100 relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
          {[
            { num: '5k+', text: 'Happy Customers' },
            { num: '12+', text: 'Years Experience' },
            { num: '50+', text: 'Bike Models' },
            { num: '100%', text: 'Genuine Parts' }
          ].map((stat, idx) => (
            <div key={idx} className="p-2">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.num}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">{stat.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories & Services */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Select Your Vehicle</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Choose your bike category to view specialized service packages and pricing details.</p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeCategory === cat.id 
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Category Gallery */}
          <div className="mb-14 animate-in fade-in duration-500">
             <div className="flex items-center justify-between mb-6 px-1">
               <h3 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
                 <Camera className="text-primary" size={20} />
                 Popular in {CATEGORIES.find(c => c.id === activeCategory)?.label}
               </h3>
               <div className="flex gap-1.5 opacity-50">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
               </div>
             </div>
             
             <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
                {CATEGORY_IMAGES[activeCategory]?.map((img, idx) => (
                  <div key={idx} className="relative flex-none w-[80vw] sm:w-72 md:w-80 h-48 sm:h-52 rounded-2xl overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-xl transition-all snap-center group border border-white cursor-pointer transform hover:-translate-y-1">
                     <div className="absolute inset-0 bg-slate-200 animate-pulse" />
                     <img src={img.url} alt={img.alt} className="relative w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" loading="lazy" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 flex items-end p-5">
                        <span className="text-white font-bold text-lg tracking-wide transform translate-y-0 transition-transform">{img.alt}</span>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Vehicle Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {VEHICLE_LISTS[activeCategory].map((vehicle) => (
              <div 
                key={vehicle.id}
                onClick={() => handleVehicleClick(vehicle.id)}
                className={`
                  bg-white rounded-2xl p-6 text-center cursor-pointer border transition-all duration-300 group
                  ${selectedVehicle?.name === vehicle.name 
                    ? 'ring-2 ring-primary border-transparent shadow-xl scale-[1.02]' 
                    : 'border-slate-100 hover:border-red-100 hover:shadow-xl hover:-translate-y-1'
                  }
                `}
              >
                <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-red-50">
                  {vehicle.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{vehicle.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{vehicle.desc}</p>
                
                <div className="mt-4 pt-4 border-t border-slate-50">
                   <span className="text-primary text-sm font-semibold flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                     View Services <ChevronRight size={16} />
                   </span>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed View */}
          {selectedVehicle && (
            <div id="vehicle-details" ref={detailsSectionRef} className="scroll-mt-24">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                <div className="bg-slate-900 text-white p-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center text-5xl backdrop-blur-sm border border-white/10 shadow-inner">
                    {selectedVehicle.icon}
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                       <h3 className="text-3xl font-bold">{selectedVehicle.name}</h3>
                       <span className="bg-primary text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Selected</span>
                    </div>
                    <p className="text-slate-300 text-lg">{selectedVehicle.description}</p>
                  </div>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="hidden md:flex bg-white text-slate-900 hover:bg-slate-100 font-bold py-3 px-6 rounded-xl transition-colors items-center gap-2"
                  >
                    Book Now <ArrowRight size={18} />
                  </button>
                </div>

                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Wrench className="text-primary" size={20} /> Available Services
                    </h4>
                    
                    {/* Service Filters */}
                    <div className="flex flex-wrap gap-2">
                      {filterOptions.map(filter => (
                        <button
                          key={filter}
                          onClick={() => setActiveServiceFilter(filter)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            activeServiceFilter === filter
                              ? 'bg-slate-800 text-white shadow-md'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredServices.length > 0 ? (
                      filteredServices.map((service, idx) => (
                        <div 
                          key={idx} 
                          className="group p-5 rounded-xl border border-slate-100 hover:border-slate-300 hover:shadow-md transition-all bg-slate-50/50 hover:bg-white"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-bold text-slate-800">{service.title}</h5>
                            <span className={`text-xs px-2 py-1 rounded-md font-bold ${
                              service.isEngine ? 'bg-green-100 text-green-700' :
                              service.isElectric ? 'bg-blue-100 text-blue-700' :
                              'bg-slate-200 text-slate-600'
                            }`}>
                              {service.price}
                            </span>
                          </div>
                          <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-full py-12 text-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                        <Filter className="mx-auto h-10 w-10 text-slate-300 mb-2" />
                        <p className="text-slate-500 font-medium">No services found in '{activeServiceFilter}' category.</p>
                        <button 
                          onClick={() => setActiveServiceFilter('All')} 
                          className="text-primary text-sm font-bold mt-2 hover:underline"
                        >
                          View All Services
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-8 text-center md:hidden">
                    <button 
                      onClick={() => scrollToSection('contact')}
                      className="w-full bg-primary text-white font-bold py-3.5 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2"
                    >
                      Book Service for {selectedVehicle.name} <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Premium Service Guarantee</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Zap size={32} />, title: "Quick Turnaround", desc: "Same-day delivery for most minor repairs and servicing." },
              { icon: <CheckCircle size={32} />, title: "Genuine Parts", desc: "100% authentic spare parts sourced directly from manufacturers." },
              { icon: <Shield size={32} />, title: "Service Warranty", desc: "3-month warranty on engine work and major repairs." },
              { icon: <Clock size={32} />, title: "Transparent Pricing", desc: "Upfront estimates with no hidden charges or surprises." }
            ].map((feature, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" ref={contactSectionRef} className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Info and Map */}
            <div className="space-y-8">
              <div>
                <span className="text-primary font-bold tracking-widest uppercase mb-2 block">Get In Touch</span>
                <h2 className="text-4xl font-bold mb-6">Ready to tune up your ride?</h2>
                <p className="text-slate-400 text-lg mb-8 max-w-md">
                  Visit our service center in Noida or book an appointment online. We are open 6 days a week.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary shrink-0 backdrop-blur-sm border border-white/10">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Our Location</h3>
                      <p className="text-slate-400">Uttar Pradesh Noida sector 21<br />Jalvayu Bihar gate no. 1</p>
                      <a href="https://maps.google.com/?q=Jalvayu+Vihar+Gate+No+1+Sector+21+Noida" target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-semibold mt-2 inline-flex items-center gap-1 hover:underline">Open in Maps <ChevronRight size={14} /></a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary shrink-0 backdrop-blur-sm border border-white/10">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Call Us</h3>
                      <p className="text-slate-400 flex flex-col">
                        <a href="tel:9643936161" className="hover:text-white transition-colors">9643 936161</a>
                        <a href="tel:9711276683" className="hover:text-white transition-colors">9711 276683</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Hours Card - Styled like Booking Form */}
              <div className="bg-white text-slate-800 rounded-3xl p-8 shadow-2xl border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-primary">
                    <Calendar size={20} />
                  </div>
                  <h3 className="text-2xl font-bold">Shop Timings</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-slate-600">Monday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-red-500">Tuesday</span>
                    <span className="font-bold text-red-600 px-3 py-1 bg-red-50 rounded-full text-xs">CLOSED</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-slate-600">Wednesday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-slate-600">Thursday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-slate-600">Friday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-semibold text-slate-600">Saturday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                    <span className="font-semibold text-slate-600">Sunday</span>
                    <span className="font-bold text-slate-900">09:00 AM - 08:00 PM</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400 text-center">
                  * Lunch Break: 02:00 PM - 03:00 PM
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-3xl overflow-hidden shadow-lg border border-white/10 h-[300px]">
                <iframe 
                  src="https://maps.google.com/maps?q=Jalvayu%20Vihar%20Gate%20No%201%2C%20Sector%2021%2C%20Noida%2C%20Uttar%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="RK Bike Service Location"
                ></iframe>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white text-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 sticky top-24">
              <h3 className="text-2xl font-bold mb-6">Book Appointment</h3>
              <form onSubmit={handleBookService} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Your Phone"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="bikeModel" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bike Model</label>
                  <input 
                    type="text" 
                    id="bikeModel"
                    name="bikeModel"
                    value={formData.bikeModel}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="e.g. Honda Activa 6G"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="serviceType" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Type</label>
                  <div className="relative">
                    <select 
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select Service...</option>
                      <option value="Regular Maintenance">Regular Maintenance</option>
                      <option value="Full Engine Service">Full Engine Service</option>
                      <option value="Electrical Repair">Electrical Repair</option>
                      <option value="Brake & Suspension">Brake & Suspension</option>
                      <option value="Tires & Puncture">Tires & Puncture</option>
                      <option value="Battery Replacement">Battery Replacement</option>
                      <option value="Accident Repair">Accident Repair</option>
                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 rotate-90" size={18} />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Notes</label>
                  <textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all min-h-[100px]"
                    placeholder="Any specific issues or preferred time..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-500/30 flex items-center justify-center gap-3 group"
                >
                  Generate Request & Email <Mail size={20} className="group-hover:-translate-y-1 transition-transform" />
                </button>
                <p className="text-center text-slate-400 text-xs mt-4">
                  * Clicking this opens your email client with a pre-filled booking request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="container mx-auto px-4 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-white text-xl font-bold mb-4">RK Bike Service</h3>
              <p className="max-w-xs mx-auto md:mx-0 leading-relaxed">
                Your trusted partner for comprehensive two-wheeler care. We combine expertise with genuine parts to ensure your ride is always smooth and safe.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Home', 'Services', 'Brands', 'About'].map(link => (
                  <li key={link}><button onClick={() => scrollToSection(link.toLowerCase())} className="hover:text-primary transition-colors">{link}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} RK Bike Service. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="text-sm">Designed for Excellence</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
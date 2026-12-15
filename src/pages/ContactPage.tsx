import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  Send, 
  Sparkles, 
  CheckCircle 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { currentRoute, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'appointment' | 'dealer' | 'quote' | 'architect'>('appointment');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Mumbai',
    company: '',
    showroom: 'Mumbai Flagship Experience Center',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    timeSlot: '11:00 AM - 01:00 PM',
    projectType: 'Residential Villa',
    turnover: '₹ 1 Cr - ₹ 5 Cr',
    message: ''
  });

  useEffect(() => {
    if (currentRoute.includes('tab=dealer')) setActiveTab('dealer');
    else if (currentRoute.includes('tab=quote')) setActiveTab('quote');
    else if (currentRoute.includes('tab=architect')) setActiveTab('architect');
  }, [currentRoute]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    showToast('Your request has been received by our material desk!');
  };

  const showrooms = [
    {
      city: 'Mumbai Flagship Gallery',
      address: 'Laxmi Industrial Estate, New Link Road, Andheri West, Mumbai 400053',
      phone: '+91 22 2630 8800',
      hours: 'Mon - Sat: 10:00 AM to 08:00 PM (Sunday by VIP appointment)'
    },
    {
      city: 'Delhi NCR Design Studio',
      address: 'Plot 12, MG Road, Sultanpur, Near Sultanpur Metro, New Delhi 110030',
      phone: '+91 11 4100 9922',
      hours: 'Mon - Sat: 10:30 AM to 07:30 PM'
    },
    {
      city: 'Bengaluru Regional Hub',
      address: 'Hosur Main Road, Electronics City Phase 1, Bengaluru 560100',
      phone: '+91 80 2852 4411',
      hours: 'Mon - Sat: 10:00 AM to 07:00 PM'
    },
    {
      city: 'Bhiwandi Central Logistics Yard',
      address: 'Central Logistics Park, Plot 45-48, Mankoli, Bhiwandi, Thane 421302',
      phone: '+91 2522 667788',
      hours: 'Dispatches: 24/7 Fleet Transit'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Showroom Network & Trade Enquiries</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2022] tracking-tight">
            Connect With Noori Marbles
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-2 leading-relaxed">
            Schedule a personalized marble & surface showroom consultation, apply for authorized dealership, or submit project drawings for CAD stone estimation.
          </p>
        </div>

        {/* 1. SHOWROOM LOCATIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {showrooms.map((sh, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-3">
              <div className="flex items-center gap-2 text-[#937549]">
                <Building2 className="w-4 h-4" />
                <h3 className="font-display font-bold text-sm text-[#1E2022]">
                  {sh.city}
                </h3>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                {sh.address}
              </p>
              <div className="pt-2 border-t border-[#ECE9E2] space-y-1 text-xs text-gray-700">
                <p className="font-bold flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#937549]" /> {sh.phone}
                </p>
                <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {sh.hours}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 2. TABBED INTERACTIVE FORM SECTION */}
        <div className="bg-white rounded-3xl border border-[#ECE9E2] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT FORM */}
          <div className="lg:col-span-8 p-6 sm:p-10">
            {/* TAB SELECTOR */}
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#ECE9E2] mb-8">
              <button
                onClick={() => { setActiveTab('appointment'); setIsSubmitted(false); }}
                className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'appointment' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] text-gray-600 hover:bg-gray-100'
                }`}
              >
                Book Showroom Visit
              </button>
              <button
                onClick={() => { setActiveTab('dealer'); setIsSubmitted(false); }}
                className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'dealer' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] text-gray-600 hover:bg-gray-100'
                }`}
              >
                Become a Dealer
              </button>
              <button
                onClick={() => { setActiveTab('architect'); setIsSubmitted(false); }}
                className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'architect' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] text-gray-600 hover:bg-gray-100'
                }`}
              >
                Architect Spec Desk
              </button>
              <button
                onClick={() => { setActiveTab('quote'); setIsSubmitted(false); }}
                className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'quote' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] text-gray-600 hover:bg-gray-100'
                }`}
              >
                Project Quote Request
              </button>
            </div>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-[#EBF5EE] text-[#227244] rounded-full mx-auto flex items-center justify-center">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E2022]">
                  Thank You for Reaching Out
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Our Trade Consultant has logged your inquiry. You will receive a direct WhatsApp message and phone confirmation within 2 business hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-[#1E2022] text-white text-xs font-bold uppercase px-6 py-2.5 rounded-lg"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ar. Rohan Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none focus:border-[#937549]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none focus:border-[#937549]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="rohan@designstudio.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none focus:border-[#937549]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Company / Architectural Studio</label>
                    <input
                      type="text"
                      placeholder="Studio / Firm Name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none focus:border-[#937549]"
                    />
                  </div>
                </div>

                {activeTab === 'appointment' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Select Experience Center</label>
                      <select
                        value={formData.showroom}
                        onChange={(e) => setFormData({ ...formData, showroom: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none font-semibold"
                      >
                        <option>Mumbai Flagship Experience Center</option>
                        <option>Delhi NCR Design Studio</option>
                        <option>Bengaluru Regional Hub</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Preferred Date</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'dealer' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Target District / City</label>
                      <input
                        type="text"
                        placeholder="e.g. Pune / Ahmedabad / Surat"
                        className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Showroom Display Area (Sq Ft)</label>
                      <input
                        type="text"
                        placeholder="e.g. 2,500 Sq Ft"
                        className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Specific Requirements / Material Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project area, target tile sizes (e.g. 1200x2400 mm), sanitaryware quantities, or sample requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-lg focus:outline-none focus:border-[#937549]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#1E2022] hover:bg-[#937549] text-white py-3.5 px-8 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center gap-2 transition-colors shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Form to Material Desk</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT SIDEBAR INFO */}
          <div className="lg:col-span-4 bg-[#1E2022] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold">
                Direct Trade Desk
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight">
                Architectural Specifier Hotline
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Connect with our senior technical specialists for swatch dispatch, CAD quantity take-offs, and custom cut-to-size stone orders.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C2A379]" />
                  <span>+91 98200 11223 (Trade Enquiries)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C2A379]" />
                  <span>trade@noorimarbles.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C2A379]" />
                  <span>Pan-India Transit from Central Bhiwandi Yard</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 text-[11px] text-gray-400">
              Operating hours: Monday to Saturday, 09:30 AM to 08:00 PM IST.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

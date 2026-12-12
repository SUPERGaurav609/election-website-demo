import React, { useState } from 'react';
import {
  HiOutlineSparkles,
  HiOutlineXMark,
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineCheckBadge,
  HiOutlineArrowRight
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { CONTACT_INFO } from '../data/platformData';
import { submitWebsiteInquiry } from '../services/inquiryApi';

export default function ContactModal({ isOpen, onClose, selectedPlan = null }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const whatsappText = [
      'Vikas Darpan plan enquiry',
      selectedPlan ? `Plan: ${selectedPlan}` : 'Request: Free demo',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      formData.city ? `City / constituency: ${formData.city}` : '',
      'Please contact me with more details.',
    ].filter(Boolean).join('\n');
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappText)}`;
    setWhatsAppUrl(whatsappUrl);

    // Open synchronously from the submit click so browsers do not block WhatsApp.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitting(true);

    try {
      await submitWebsiteInquiry({
        name: formData.name,
        phone: formData.phone,
        constituency: formData.city,
        state: 'Uttar Pradesh',
        role: selectedPlan ? `Plan enquiry: ${selectedPlan}` : 'Free demo request',
        message: selectedPlan ? `Plan Enquiry: ${selectedPlan}` : '',
        source: selectedPlan ? 'website_plan_enquiry' : 'website_demo_modal'
      });
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Inquiry submission failed:', err);
      setSubmitError('Enquiry could not be submitted. Please retry, or continue with WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };
  const handleClose = () => {
    setSubmitted(false);
    setSubmitError('');
    setWhatsAppUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-slate-900 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <HiOutlineXMark className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-[#0a8543] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <HiOutlineCheckBadge className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#0c2340]">
              धन्यवाद, {formData.name}!
            </h3>
            <p className="text-base text-slate-600 font-medium">
              आपकी जानकारी प्राप्त हो गई है। हमारी टीम जल्द ही आपसे <strong>{formData.phone}</strong> पर संपर्क करके डेमो दिखाएगी।
            </p>
            {whatsAppUrl && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#0a8543] text-white font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="w-5 h-5" />
                Open WhatsApp to Send
              </a>
            )}
            <div className="pt-2">
              <button
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-[#0c2340] hover:bg-[#16365f] text-white font-bold text-base transition-all cursor-pointer"
              >
                ठीक है (Close)
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#f26522] font-bold text-xs mb-2">
                <HiOutlineSparkles className="w-3.5 h-3.5" />
                Mission Election 2027 • Vikas Darpan
              </div>
              <h2 className="text-2xl font-extrabold text-[#0c2340]">
                {selectedPlan ? 'Plan Enquiry & Demo' : 'Book Free Demo'}
              </h2>
              {selectedPlan && (
                <div className="mt-2 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-xs sm:text-sm font-bold text-[#0c2340]">
                  Selected Plan: <span className="text-[#f26522]">{selectedPlan}</span>
                </div>
              )}
              <p className="text-sm sm:text-base text-[#0c2340] font-bold mt-2 leading-snug">
                अब हर सांसद, विधायक, नगर पंचायत अध्यक्ष, पार्षद, ग्राम प्रधान व भावी प्रत्याशियों के पास होगा अब अपना ऐप
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  आपका नाम *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <HiOutlineUser className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="जैसे: अमित कुमार"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#f26522] focus:border-[#f26522] text-base font-medium outline-none transition-all"
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  मोबाइल नंबर *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <HiOutlinePhone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें"
                    placeholder="10 अंकों का मोबाइल नंबर"
                    value={formData.phone}
                    onChange={(e) => {
                      const numericVal = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                      setFormData({ ...formData, phone: numericVal });
                    }}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#f26522] focus:border-[#f26522] text-base font-medium outline-none transition-all"
                  />
                </div>
              </div>



              {/* Submit Button */}
              <div className="pt-2 space-y-2.5">
                {submitError && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                    {submitError}{' '}
                    {whatsAppUrl && (
                      <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="underline font-extrabold">
                        Open WhatsApp
                      </a>
                    )}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-lg shadow-lg hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>{submitting ? 'Submitting...' : selectedPlan ? 'Submit Enquiry & Open WhatsApp' : 'Book Free Demo'}</span>
                  <HiOutlineArrowRight className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-sm flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <HiOutlinePhone className="w-4 h-4 shrink-0" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#25D366] to-[#0a8543] hover:from-emerald-500 hover:to-[#086b36] text-white font-extrabold text-sm flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <FaWhatsapp className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>


            </form>
          </div>
        )}
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, ArrowRight, CheckCircle2, Info } from 'lucide-react';

const RequestAccess = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form handle karne ka logic (Without backend for now)
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <main className="min-h-screen w-full bg-[#fdfaf7] pt-24 flex flex-col md:flex-row">
      
      {/* ================= LEFT COLUMN: INFO & PRE-NOTE ================= */}
      <div className="w-full md:w-5/12 lg:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center border-r border-black/5">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#111111] tracking-tight leading-[1.05] mb-6">
            Get early access.
          </h1>
          <p className="text-lg text-[#555555] leading-relaxed mb-12 font-medium">
            We are currently rolling out infrastructure access in batches to ensure maximum stability for our early integration partners.
          </p>

          {/* PDF Rule: "3 things to know before you write" pre-note format */}
          <div className="bg-white p-6 rounded-2xl border border-black/5 mb-12 shadow-sm">
            <h3 className="text-xs font-bold text-[#312c2a] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info size={14} className="text-[#e8b595]" />
              Before you request access
            </h3>
            <ul className="space-y-4 text-sm text-[#555555] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="font-mono text-[#312c2a] opacity-50 mt-0.5">01</span>
                <span>We prioritize teams actively deploying AI into production environments.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-[#312c2a] opacity-50 mt-0.5">02</span>
                <span>Our platform operates strictly via standard REST APIs. No proprietary SDKs.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-[#312c2a] opacity-50 mt-0.5">03</span>
                <span className="font-medium text-[#111111]">We respond within one working day.</span> {/* MANDATORY RULE */}
              </li>
            </ul>
          </div>

          {/* MANDATORY RULE: Visible Email & Full Address */}
          <div className="space-y-6 border-t border-black/10 pt-8 mt-auto">
            <div className="flex items-start gap-4">
              <Mail className="text-[#312c2a] mt-1 shrink-0" size={20} />
              <div>
                <h4 className="text-xs font-bold text-[#111111] tracking-widest uppercase mb-1">Direct Email</h4>
                <p className="text-[#555555] text-sm font-medium">contact@ainativeinnovation.in</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="text-[#312c2a] mt-1 shrink-0" size={20} />
              <div>
                <h4 className="text-xs font-bold text-[#111111] tracking-widest uppercase mb-1">Registered Office</h4>
                <p className="text-[#555555] text-sm leading-relaxed max-w-xs">
                  AINATIVE SYSTEMS PRIVATE LIMITED<br />
                  312b, Third Floor, centrum, Plaza, Golf Course Road, Dlf Qe, Gurgaon, Dlf Qe, Haryana, India, 122002.
                </p>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* ================= RIGHT COLUMN: INTERACTIVE FORM CARD ================= */}
      <div className="w-full md:w-7/12 lg:w-1/2 p-6 md:p-16 lg:p-24 flex items-center justify-center bg-[#fdfaf7] md:bg-transparent relative">
        
        {/* Abstract Background Texture for Right Side */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none hidden md:block">
           <img 
              src="https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Texture"
              className="w-full h-full object-cover grayscale"
            />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-lg bg-[#312c2a] p-8 md:p-12 rounded-[2rem] shadow-2xl relative z-10 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            
            {!isSubmitted ? (
              /* --- FORM STATE --- */
              <motion.form 
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="text-2xl font-medium text-white mb-2">Request Access</h2>
                  <p className="text-white/60 text-sm">Fill out the details below to join the waitlist.</p>
                </div>

                {/* Developer Note: Form Fields Implemented */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-medium text-white/70 uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full bg-[#111111]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e8b595] transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-medium text-white/70 uppercase tracking-wider">Work Email</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="w-full bg-[#111111]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e8b595] transition-colors"
                    placeholder="name@company.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-medium text-white/70 uppercase tracking-wider">Company / Project Name</label>
                  <input 
                    type="text" 
                    id="company"
                    required
                    className="w-full bg-[#111111]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e8b595] transition-colors"
                    placeholder="Your company name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-medium text-white/70 uppercase tracking-wider">Expected Use Case</label>
                  <textarea 
                    id="message"
                    required
                    rows={3}
                    className="w-full bg-[#111111]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e8b595] transition-colors resize-none"
                    placeholder="Tell us what you are building..."
                  />
                </div>

                {/* MANDATORY: Named CTA Button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-4 w-full py-4 rounded-xl bg-white text-[#111111] font-medium flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Processing...</span>
                  ) : (
                    <>
                      Register Early Interest
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              
              /* --- SUCCESS STATE (No Alert!) --- */
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-[#e8b595]/20 flex items-center justify-center mb-6">
                  <CheckCircle2 size={32} className="text-[#e8b595]" />
                </div>
                <h2 className="text-2xl font-medium text-white mb-4">Request Received</h2>
                <p className="text-white/70 leading-relaxed mb-8">
                  Thank you for your interest in AINative Systems. Your details have been securely logged.
                </p>
                <div className="bg-[#111111]/50 border border-white/10 px-6 py-4 rounded-xl w-full">
                  <p className="text-sm font-medium text-[#e8b595] uppercase tracking-widest mb-1">Next Steps</p>
                  <p className="text-sm text-white/70">Our engineering team will review your use case. We respond within one working day.</p>
                </div>
                
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-sm text-white/50 hover:text-white transition-colors underline underline-offset-4"
                >
                  Submit another request
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>

    </main>
  );
};

export default RequestAccess;
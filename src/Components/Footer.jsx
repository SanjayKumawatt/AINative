import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
// Make sure this image is in your public folder
import desertBg from '../assets/footer.webp';
import logo from "../assets/logowhite.png"

const Footer = () => {
  const location = useLocation();

  // Yahan hum wo paths define kar rahe hain jahan CTA section hide karna hai
  const hideCtaPaths = ['/request-access', '/request-access'];
  const shouldHideCta = hideCtaPaths.includes(location.pathname);

  return (
    <>
      {/* ================= PRE-FOOTER CTA (CONDITIONAL) ================= */}
      {/* Ye section ab tabhi dikhega jab user form wale pages par NAHI hoga */}
      {!shouldHideCta && (
        <section className="py-24 px-6 md:px-10 bg-white border-t border-black/5 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-medium text-[#111111] tracking-tight mb-6">
              Aimed at cutting down AI deployment overhead.
            </h2>
            <p className="text-lg text-[#555555] mb-10 leading-relaxed max-w-2xl mx-auto">
              Deployment doesn't have to take weeks. We are building our managed infrastructure to handle API routing, endpoint security, and active audit logging. Designed to help your engineering team ship and test quickly.
            </p>
            <div className="flex flex-col items-center gap-6">
              {/* MANDATORY: Named CTA button */}
              <Link
                to="/request-access"
                className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#111111] text-white text-base font-medium hover:bg-black transition-colors group"
              >
                Request Early Interest
                <ArrowUpRight size={18} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              {/* MANDATORY: Response time statement */}
              <p className="text-xs text-[#777777] font-medium uppercase tracking-wider">
                We respond within one working day.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================= MAIN FOOTER (ALWAYS VISIBLE) ================= */}
      <footer className="relative bg-white pt-12 overflow-hidden">

        {/* Background Image Layer */}
        <div className="absolute bottom-0 left-0 w-full h-[60vh] pointer-events-none z-0">
          <img
            src={desertBg}
            alt="AINative Desert Landscape"
            className="w-full h-full object-cover object-top opacity-95"
          />
          {/* Gradients to blend smoothly with the white page and the bottom edge */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white via-white/90 to-transparent" />
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

          {/* Modern Matte Glass Card - No Social Icons */}
          <div className="p-12 md:p-16 rounded-[2rem] bg-[#312c2a]/95 shadow-2xl border border-white/5 backdrop-blur-xl mb-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

              {/* Column 1: Branding & Intro (Spans 4 cols) */}
              <div className="md:col-span-4 flex flex-col">

                <div className='flex items-center gap-1'>
                  <img src={logo} className='h-12' alt="" />
                  <span className="text-white font-semibold text-2xl tracking-tight  block">
                    AINative
                  </span>
                </div>
                <p className="text-sm text-white/60  leading-relaxed mt-3 mb-8">
                  Operational infrastructure for AI deployment. We handle endpoints, routing, and logs, designed to eliminate server management overhead.
                </p>
                {/* Visible Email & Domain - Strict Guidelines */}
                <div className="mt-auto space-y-2">
                  <p className="text-sm text-white/90 font-medium">
                    <span className="text-white/40 mr-2">Email:</span>
                    contact@ainativeinnovation.in
                  </p>
                  <p className="text-sm text-white/90 font-medium">
                    <span className="text-white/40 mr-2">Domain:</span>
                    ainativeinnovation.in
                  </p>
                </div>
              </div>

              {/* Column 2: Registered Address (Spans 4 cols) */}
              <div className="md:col-span-4 flex flex-col">
                <h4 className="text-[10px] font-bold text-white/40 tracking-widest uppercase mb-6">
                  Registered Office
                </h4>
                <div className="text-sm text-white/70 leading-relaxed space-y-1">
                  <p className="font-medium text-white mb-2">AINATIVE SYSTEMS PRIVATE LIMITED</p>
                  <p>312b, Third Floor, centrum, Plaza,</p>
                  <p>Golf Course Road, Dlf Qe, Gurgaon,</p>
                  <p>Dlf Qe, Haryana, India, 122002.</p>
                </div>
              </div>

              {/* Column 3: Navigation & Legal (Spans 4 cols) */}
              <div className="md:col-span-4 flex flex-col">
                <h4 className="text-[10px] font-bold text-white/40 tracking-widest uppercase mb-6">
                  Platform
                </h4>
                <ul className="flex flex-col gap-3 text-sm font-medium text-white/70 mb-8">
                  <li>
                    <Link to="/platform/deployment" className="hover:text-white transition-colors">Managed Deployment</Link>
                  </li>
                  <li>
                    <Link to="/platform/routing" className="hover:text-white transition-colors">Endpoint Routing</Link>
                  </li>
                  <li>
                    <Link to="/platform/audit" className="hover:text-white transition-colors">Active Audit Logs</Link>
                  </li>
                </ul>

                <h4 className="text-[10px] font-bold text-white/40 tracking-widest uppercase mb-6">
                  Company
                </h4>
                <ul className="flex flex-col gap-3 text-sm font-medium text-white/70">
                  <li>
                    <Link to="/docs" className="hover:text-white transition-colors">Documentation</Link>
                  </li>
                  <li>
                    <Link to="/request-access" className="hover:text-white transition-colors">Request Access</Link>
                  </li>

                </ul>
              </div>

            </div>
          </div>

          {/* Bottom Copyright Bar - Clean & Modern */}
          <div className="flex flex-col md:flex-row items-center justify-center py-8 border-t border-black/5 text-xs font-medium text-[#777777] z-10 relative">
            <p>© 2026 AINATIVE SYSTEMS PRIVATE LIMITED. All rights reserved.</p>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
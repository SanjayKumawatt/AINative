import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png"


const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection logic
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Nav Items
  const navItems = [
    { id: 'platform', label: 'Platform', hasDropdown: true, path: '/platform' },
    { id: 'solutions', label: 'Solutions', hasDropdown: true, path: '/solutions' },
    { id: 'documentation', label: 'Documentation', hasDropdown: false, path: '/docs' },
    { id: 'company', label: 'Company', hasDropdown: false, path: '/about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#fdfaf7]/95 backdrop-blur-md border-b border-black/5 py-4'
          : 'bg-transparent pt-6'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 relative z-50">
          <img src={logo} className='h-10' alt="" />

          <span className="text-black font-semibold text-xl tracking-tight">
            AINative
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2 relative z-50">

          {navItems.map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => {
                if (item.hasDropdown) {
                  setActiveMenu(item.id);
                }
              }}
              onMouseLeave={() => {
                if (item.hasDropdown) {
                  setActiveMenu(null);
                }
              }}
            >
              <Link
                to={item.path}
                onClick={() => setActiveMenu(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeMenu === item.id
                    ? 'bg-[#312c2a] text-white'
                    : 'text-black hover:bg-black/5'
                }`}
              >
                {item.label}
              </Link>

              {/* Dropdown */}
              <AnimatePresence>
                {activeMenu === item.id && item.hasDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-14 left-1/2 -translate-x-1/2 w-[800px] bg-[#312c2a] rounded-[2rem] p-10 shadow-2xl"
                  >

                    {/* PLATFORM */}
                    {item.id === 'platform' && (
                      <div className="grid grid-cols-2 gap-16">

                        <div>
                          <h3 className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-6">
                            Core Capabilities
                          </h3>

                          <div className="flex flex-col gap-6">

                            <Link
                              to="/platform/deployment"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Model Deployment
                              </h4>

                              <p className="text-white/60 text-sm">
                                Deploy APIs instantly with our managed infrastructure.
                              </p>
                            </Link>

                            <Link
                              to="/platform/access"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Access Management
                              </h4>

                              <p className="text-white/60 text-sm">
                                Granular API key control and usage tracking.
                              </p>
                            </Link>

                            <Link
                              to="/platform/workflows"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Workflow Automation
                              </h4>

                              <p className="text-white/60 text-sm">
                                Build operational pipelines.
                              </p>
                            </Link>

                          </div>
                        </div>

                        <div>
                          <h3 className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-6">
                            Infrastructure
                          </h3>

                          <div className="flex flex-col gap-6">

                            <Link
                              to="/platform/routing"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Edge Routing
                              </h4>

                              <p className="text-white/60 text-sm">
                                Low-latency request handling.
                              </p>
                            </Link>

                            <Link
                              to="/platform/audit"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Audit Logging
                              </h4>

                              <p className="text-white/60 text-sm">
                                Track every request and response.
                              </p>
                            </Link>

                          </div>
                        </div>

                      </div>
                    )}

                    {/* SOLUTIONS */}
                    {item.id === 'solutions' && (
                      <div className="grid grid-cols-2 gap-16">

                        <div>
                          <h3 className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-6">
                            By Use Case
                          </h3>

                          <div className="flex flex-col gap-6">

                            <Link
                              to="/solutions/saas"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                SaaS Platforms
                              </h4>

                              <p className="text-white/60 text-sm">
                                Integrate AI endpoints into your app.
                              </p>
                            </Link>

                            <Link
                              to="/solutions/internal-tools"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Internal Tools
                              </h4>

                              <p className="text-white/60 text-sm">
                                Operationalize models for workflows.
                              </p>
                            </Link>

                          </div>
                        </div>

                        <div>
                          <h3 className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-6">
                            Deployment
                          </h3>

                          <div className="flex flex-col gap-6">

                            <Link
                              to="/solutions/managed"
                              onClick={() => setActiveMenu(null)}
                              className="group block"
                            >
                              <h4 className="text-white text-base font-medium mb-1 group-hover:text-zinc-300">
                                Managed Infrastructure
                              </h4>

                              <p className="text-white/60 text-sm">
                                Full platform execution.
                              </p>
                            </Link>

                          </div>
                        </div>

                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}

        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6 relative z-50">
          <Link
            to="/request-access"
            className="px-5 py-2.5 rounded-full bg-[#111] text-white text-sm font-medium hover:bg-black transition-colors"
          >
            Request Beta Access
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-black z-50 relative"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-[#f8f5f2] pt-24 px-6 md:hidden z-40"
          >

            <div className="flex flex-col gap-6">

              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl text-black font-medium"
                >
                  {item.label}
                </Link>
              ))}

              <hr className="border-black/10 my-4" />

              <Link
                to="/request-access"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 rounded-full bg-black text-white text-lg font-medium mt-4 text-center block"
              >
                Request Beta Access
              </Link>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Header;
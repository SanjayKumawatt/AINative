import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <main className="w-full bg-[#fdfaf7] pt-32 pb-24 min-h-screen">
      
      {/* ================= HERO / EDITORIAL OPENER ================= */}
      {/* Note: PDF rule strictly followed - Not opening with a generic "We are a tech company..." */}
      <section className="px-6 md:px-10 max-w-7xl mx-auto mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium text-[#111111] tracking-tight leading-[1.05] mb-8">
            Engineering teams should build products, not proxy servers.
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] leading-relaxed font-medium">
            The infrastructure gap in AI deployment is the most significant hurdle for modern software teams. AINATIVE SYSTEMS PRIVATE LIMITED is being built to eliminate this exact operational friction.
          </p>
        </motion.div>
      </section>

      {/* ================= EDITORIAL TEXT CONTENT ================= */}
      {/* Layout: Sticky heading on the left, rich flowing text on the right */}
      <section className="px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Sticky Column */}
          <div className="md:col-span-4 relative">
            <div className="md:sticky md:top-32">
              <span className="w-12 h-0.5 bg-[#e8b595] block mb-6" />
              <h2 className="text-2xl font-medium text-[#111111] tracking-tight mb-4">
                Our Stance
              </h2>
              <p className="text-sm text-[#777777] uppercase tracking-widest font-bold">
                The Operational Layer
              </p>
            </div>
          </div>

          {/* Right Text Column - Pure Prose, No Cards, No Dates */}
          <div className="md:col-span-8 flex flex-col gap-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg text-[#555555] leading-loose"
            >
              <p>
                When a development team decides to integrate an AI model into their software, the initial prototype is almost always straightforward. A simple API call, a prompt, and a response. However, transitioning that simple connection into a highly available, secure, and production-ready environment introduces massive architectural complexity. 
              </p>
              <p>
                Suddenly, engineers are forced to step away from the core user experience. They must build rate limiters to prevent token abuse, establish secure vaults for provider credentials, design fallback routing for when upstream servers fail, and construct entirely new databases just to maintain active audit logs.
              </p>
              <p>
                We saw this repetitive, low-level infrastructure work happening across the industry. AINATIVE SYSTEMS PRIVATE LIMITED is designed to serve as the definitive solution to this problem. We are architecting a central operational gateway that sits between your application code and the underlying AI providers.
              </p>
            </motion.div>

            {/* Subtle Break in Text */}
            <div className="w-full h-px bg-black/10 my-4" />

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg text-[#555555] leading-loose"
            >
              <h3 className="text-2xl font-medium text-[#111111] tracking-tight mb-6 mt-0">
                Agnostic execution by design
              </h3>
              <p>
                A core principle of our approach is preventing vendor lock-in. The landscape of available models shifts rapidly. Tying a codebase to a single provider's proprietary SDK creates technical debt. Our gateway is being built entirely on standard HTTP protocols. 
              </p>
              <p>
                By routing traffic through our endpoints, teams can swap underlying models or providers instantaneously through a dashboard configuration, without ever modifying or redeploying their frontend or backend codebase. We handle the payload translation, the header injection, and the secure execution.
              </p>
            </motion.div>

            {/* Matte Visual Break - A simple abstract block instead of a standard image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full aspect-[21/9] bg-[#312c2a] rounded-[2rem] my-8 overflow-hidden relative shadow-xl border border-black/5"
            >
              <img 
                src="https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Abstract Data Flow"
                className="w-full h-full object-cover grayscale-[40%] opacity-40 mix-blend-screen"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/30 tracking-[0.5em] text-sm font-bold uppercase">
                  AINative Systems
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg text-[#555555] leading-loose"
            >
              <h3 className="text-2xl font-medium text-[#111111] tracking-tight mb-6 mt-0">
                Security and operational hygiene
              </h3>
              <p>
                Whether the deployment involves a customer-facing SaaS product or internal enterprise tooling, data hygiene cannot be an afterthought. We are committed to applying appropriate security measures, ensuring that tenant isolation is maintained and access quotas are strictly enforced at the edge. 
              </p>
              <p>
                Ultimately, our goal is to provide the dial tone for AI integration. We supply the network resilience, the compliance logging, and the security layer. Your team writes the application logic. 
              </p>
            </motion.div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
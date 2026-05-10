import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Briefcase, Layout, Blocks, CloudCog, ArrowRight, ShieldCheck, Cpu, Code2,
  CheckCircle2
} from 'lucide-react';

const Solutions = () => {
  return (
    <main className="w-full bg-[#fdfaf7] pt-24 pb-16">
      
      {/* ================= 1. HERO SECTION ================= */}
      <section className="relative px-6 py-20 md:py-32 border-b border-black/5 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#312c2a] text-white/90 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm"
          >
            <Briefcase size={14} className="text-[#e8b595]" />
            Use Cases
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-medium text-[#111111] tracking-tight leading-[1.05] mb-8 max-w-5xl mx-auto"
          >
            Operationalizing AI across<br />the enterprise stack.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-[#555555] leading-relaxed max-w-3xl mx-auto font-medium"
          >
            From customer-facing SaaS platforms to internal compliance workflows, AINative Systems is building the routing and security layer designed to handle diverse deployment requirements without fragmenting your codebase.
          </motion.p>
        </div>
      </section>

      {/* ================= 2. THE STANCE / PROBLEM SECTION ================= */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">
            The transition from prototype to production
          </h2>
          <p className="text-lg text-[#555555] leading-relaxed">
            Running a local script to query an LLM is easy. Scaling that access across a thousand tenants, securing it for internal HR tools, or managing the underlying infrastructure requires an entirely different operational model. We are designing tailored solutions to bridge this specific gap.
          </p>
        </div>
      </section>

      {/* ================= 3. ALTERNATING SOLUTION BLOCKS ================= */}
      <section className="py-12 bg-[#fdfaf7] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          
          {/* Solution Block 1: SaaS */}
          <div className="py-24 grid lg:grid-cols-2 gap-16 items-center border-b border-black/5">
            <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-xl">
              <img 
                src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="SaaS Platform Integration"
                className="w-full h-full object-cover grayscale-[20%] contrast-110"
              />
              <div className="absolute inset-0 bg-[#312c2a]/10 mix-blend-multiply" />
            </div>
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-xl bg-[#312c2a] flex items-center justify-center mb-6">
                <Layout className="text-[#e8b595]" size={24} />
              </div>
              <h3 className="text-3xl font-medium text-[#111111] tracking-tight mb-4">SaaS Platforms</h3>
              <p className="text-[#555555] text-lg leading-relaxed mb-8">
                Building AI features into your B2B application means managing costs per user. We provide the infrastructure to issue tenant-specific tokens, enforce hard rate limits, and ensure that one heavy user cannot drain your entire provider budget.
              </p>
              <ul className="space-y-4 mb-10 text-[#111111] font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Tenant-level API keys</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Per-user budget caps</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Transparent usage dashboards</li>
              </ul>
              <Link 
                to="/solutions/saas"
                className="inline-flex items-center font-medium text-[#111111] border-b border-black/20 pb-1 hover:border-black transition-colors group"
              >
                Explore SaaS Capabilities
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Solution Block 2: Internal Tools (Reversed Layout) */}
          <div className="py-24 grid lg:grid-cols-2 gap-16 items-center border-b border-black/5">
            <div className="flex flex-col items-start lg:order-1 order-2">
              <div className="w-12 h-12 rounded-xl bg-[#312c2a] flex items-center justify-center mb-6">
                <Blocks className="text-[#e8b595]" size={24} />
              </div>
              <h3 className="text-3xl font-medium text-[#111111] tracking-tight mb-4">Internal Enterprise Tools</h3>
              <p className="text-[#555555] text-lg leading-relaxed mb-8">
                Your operations, HR, and development teams need AI access, but shadow IT is a security risk. Centralize all internal model queries through the AINative gateway. We are building active redaction systems to mask PII before it ever hits the LLM.
              </p>
              <ul className="space-y-4 mb-10 text-[#111111] font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Centralized internal endpoint</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Active PII data redaction</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Departmental cost attribution</li>
              </ul>
              <Link 
                to="/solutions/internal-tools"
                className="inline-flex items-center font-medium text-[#111111] border-b border-black/20 pb-1 hover:border-black transition-colors group"
              >
                Explore Internal Tooling
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-xl lg:order-2 order-1">
              <img 
                src="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Internal Enterprise Tools"
                className="w-full h-full object-cover grayscale-[20%] contrast-110"
              />
              <div className="absolute inset-0 bg-[#312c2a]/10 mix-blend-multiply" />
            </div>
          </div>

          {/* Solution Block 3: Managed Infrastructure */}
          <div className="py-24 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-xl">
              <img 
                src="https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Managed AI Infrastructure"
                className="w-full h-full object-cover grayscale-[20%] contrast-110"
              />
              <div className="absolute inset-0 bg-[#312c2a]/10 mix-blend-multiply" />
            </div>
            <div className="flex flex-col items-start">
              <div className="w-12 h-12 rounded-xl bg-[#312c2a] flex items-center justify-center mb-6">
                <CloudCog className="text-[#e8b595]" size={24} />
              </div>
              <h3 className="text-3xl font-medium text-[#111111] tracking-tight mb-4">Managed Deployment</h3>
              <p className="text-[#555555] text-lg leading-relaxed mb-8">
                Operating high-availability proxies and routing layers requires dedicated DevOps personnel. Let AINative Systems handle the server scaling, latency optimization, and uptime monitoring. Write your application logic, and we handle the network execution.
              </p>
              <ul className="space-y-4 mb-10 text-[#111111] font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Auto-scaling execution layer</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> Zero server patching required</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#312c2a]" /> 24/7 endpoint health monitoring</li>
              </ul>
              <Link 
                to="/solutions/managed"
                className="inline-flex items-center font-medium text-[#111111] border-b border-black/20 pb-1 hover:border-black transition-colors group"
              >
                Explore Managed Infrastructure
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ================= 4. NEW BOTTOM SECTION: UNIFIED GATEWAY (Replaces CTA) ================= */}
      {/* Kept technical to extend page length and professional trust without a standard "Contact Us" */}
      <section className="py-24 px-6 md:px-10 bg-[#312c2a] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-medium tracking-tight mb-6">Unified by a single routing engine</h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-3xl mx-auto mb-16">
            Whether you deploy for SaaS multitenancy or internal data masking, the underlying architecture remains the same. The AINative gateway processes all logic at the edge before it reaches the model provider.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#111111] p-8 rounded-2xl border border-white/5">
              <ShieldCheck className="text-[#e8b595] mb-5" size={28} />
              <h4 className="text-lg font-medium text-white mb-2">Centralized Security</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Tokens, headers, and access controls are managed in one environment, reducing the attack surface of your application infrastructure.
              </p>
            </div>
            <div className="bg-[#111111] p-8 rounded-2xl border border-white/5">
              <Cpu className="text-[#e8b595] mb-5" size={28} />
              <h4 className="text-lg font-medium text-white mb-2">Stateless Processing</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                The gateway does not store your prompts or completions. It processes routing logic in-memory and executes asynchronously.
              </p>
            </div>
            <div className="bg-[#111111] p-8 rounded-2xl border border-white/5">
              <Code2 className="text-[#e8b595] mb-5" size={28} />
              <h4 className="text-lg font-medium text-white mb-2">Single API Surface</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Your frontend or backend makes one standard REST call to the AINative endpoint, regardless of which underlying LLM is actually processing the request.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Solutions;
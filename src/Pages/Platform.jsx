import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Server, Shield, Zap, Activity, ArrowUpRight, Code, GitMerge, Lock } from 'lucide-react';

const Platform = () => {
  return (
    <main className="w-full bg-[#fdfaf7] pt-24">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative px-6 py-20 md:py-32 overflow-hidden border-b border-black/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-start"
          >
            <span className="px-4 py-1.5 rounded-full bg-[#312c2a] text-white/90 text-xs font-bold uppercase tracking-widest mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Core Infrastructure
            </span>
            <h1 className="text-4xl md:text-6xl font-medium text-[#111111] tracking-tight leading-[1.05] mb-6">
              The operational layer for your AI models.
            </h1>
            <p className="text-lg md:text-xl text-[#555555] leading-relaxed mb-10 max-w-xl">
              AINative Systems is engineered to sit between your application and the underlying LLMs. We handle the heavy lifting of API routing, rate limiting, and access control, designed to let your team focus on building product features.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                to="/request-access"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#111111] text-white text-base font-medium hover:bg-black transition-colors shadow-lg group"
              >
                Request Beta Access
                <ArrowUpRight size={18} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link 
                to="/docs"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-transparent text-[#111111] border border-black/10 text-base font-medium hover:bg-black/5 transition-colors"
              >
                Read Documentation
              </Link>
            </div>
          </motion.div>

          {/* Abstract Tech Image from Pexels */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Server Infrastructure Abstract" 
              className="w-full h-full object-cover grayscale-[30%] contrast-125"
            />
            {/* Matte Overlay to match the theme */}
            <div className="absolute inset-0 bg-[#312c2a]/20 mix-blend-multiply" />
          </motion.div>
        </div>
      </section>

      {/* ================= ARCHITECTURE / CAPABILITIES DEEP DIVE ================= */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-medium text-[#111111] tracking-tight mb-6">
              Built for production workloads
            </h2>
            <p className="text-lg text-[#555555] leading-relaxed">
              Moving from a local prototype to a production environment introduces complexity. Our platform architecture is designed to manage token limits, secure API endpoints, and provide fallback logic out of the box.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
            
            {/* Feature 1 */}
            <div className="flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-[#fdfaf7] border border-black/5 flex items-center justify-center mb-6">
                <GitMerge className="text-[#312c2a]" size={28} />
              </div>
              <h3 className="text-2xl font-medium text-[#111111] mb-4">Intelligent API Routing</h3>
              <p className="text-[#555555] leading-relaxed mb-6">
                Map your application requests to specific model versions dynamically. We are building our gateway to support automated fallbacks—if your primary model provider experiences downtime, requests are rerouted seamlessly to prevent application failure.
              </p>
              <Link to="/platform/routing" className="text-[#111111] font-medium inline-flex items-center hover:opacity-70 transition-opacity mt-auto w-fit">
                Explore Routing Logic <ArrowUpRight size={16} className="ml-1" />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-[#fdfaf7] border border-black/5 flex items-center justify-center mb-6">
                <Lock className="text-[#312c2a]" size={28} />
              </div>
              <h3 className="text-2xl font-medium text-[#111111] mb-4">Identity & Access Management</h3>
              <p className="text-[#555555] leading-relaxed mb-6">
                Isolate environments natively. Generate distinct API keys for staging and production, and assign strict rate limits per token. The platform is structured to ensure that a runaway loop in testing won't drain your production budget.
              </p>
              <Link to="/platform/access" className="text-[#111111] font-medium inline-flex items-center hover:opacity-70 transition-opacity mt-auto w-fit">
                View Access Controls <ArrowUpRight size={16} className="ml-1" />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-[#fdfaf7] border border-black/5 flex items-center justify-center mb-6">
                <Activity className="text-[#312c2a]" size={28} />
              </div>
              <h3 className="text-2xl font-medium text-[#111111] mb-4">Active Audit Logging</h3>
              <p className="text-[#555555] leading-relaxed mb-6">
                Visibility is critical for enterprise deployment. Every payload, response, and latency metric is captured. We provide the logs necessary for your engineering team to debug issues and maintain internal compliance standards.
              </p>
              <Link to="/platform/audit" className="text-[#111111] font-medium inline-flex items-center hover:opacity-70 transition-opacity mt-auto w-fit">
                Learn About Audit Logs <ArrowUpRight size={16} className="ml-1" />
              </Link>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-[#fdfaf7] border border-black/5 flex items-center justify-center mb-6">
                <Code className="text-[#312c2a]" size={28} />
              </div>
              <h3 className="text-2xl font-medium text-[#111111] mb-4">Agnostic Integration</h3>
              <p className="text-[#555555] leading-relaxed mb-6">
                No vendor lock-in with proprietary SDKs. Our infrastructure accepts standard HTTP requests. If your team can write a REST API call, they can integrate AINative Systems into your stack within hours.
              </p>
              <Link to="/docs" className="text-[#111111] font-medium inline-flex items-center hover:opacity-70 transition-opacity mt-auto w-fit">
                Read API References <ArrowUpRight size={16} className="ml-1" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECONDARY IMAGE & TECHNICAL CONTEXT ================= */}
      <section className="py-24 px-6 md:px-10 bg-[#312c2a] text-white overflow-hidden relative">
        {/* Subtle background texture/image */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img 
            src="https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Dark abstract structure" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6">
              Infrastructure that scales with your code
            </h2>
            <p className="text-white/70 leading-relaxed mb-8 text-lg">
              We are engineering a platform that eliminates the need for your DevOps team to manage AI-specific edge cases. By centralizing the connection logic, you maintain a clean codebase while we handle the network complexity.
            </p>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-white/90">
                <Server size={20} className="text-[#e8b595]" />
                Managed cloud execution
              </li>
              <li className="flex items-center gap-4 text-white/90">
                <Zap size={20} className="text-[#e8b595]" />
                Low-latency request processing
              </li>
              <li className="flex items-center gap-4 text-white/90">
                <Shield size={20} className="text-[#e8b595]" />
                Strict rate limiting enforcement
              </li>
            </ul>
          </div>

          {/* Simple Matte Terminal Box */}
          <div className="bg-[#111111] p-8 rounded-2xl border border-white/10 shadow-2xl">
            <h4 className="text-xs font-mono text-white/50 mb-6 uppercase tracking-widest border-b border-white/10 pb-4">Endpoint Configuration</h4>
            <div className="font-mono text-sm text-zinc-300 leading-loose">
              <span className="text-purple-400">const</span> <span className="text-blue-300">gateway</span> = <span className="text-blue-400">new</span> AINativeGateway(&#123; <br />
              &nbsp;&nbsp;environment: <span className="text-green-400">'production'</span>, <br />
              &nbsp;&nbsp;fallbackPolicy: <span className="text-green-400">'strict'</span>, <br />
              &nbsp;&nbsp;maxRetries: <span className="text-orange-300">3</span> <br />
              &#125;); <br /><br />
              <span className="text-zinc-500">// The platform handles the upstream connection</span> <br />
              <span className="text-purple-400">await</span> gateway.routeRequest(payload);
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-24 px-6 md:px-10 bg-[#fdfaf7] text-center border-b border-black/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium text-[#111111] tracking-tight mb-6">
            Ready to integrate the platform?
          </h2>
          <p className="text-lg text-[#555555] mb-10 leading-relaxed">
            Stop building redundant proxy servers. Route your model requests through AINative Systems and secure your infrastructure today.
          </p>
          <div className="flex flex-col items-center gap-6">
            <Link 
              to="/request-access"
              className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-[#111111] text-white text-base font-medium hover:bg-black transition-colors shadow-lg group"
            >
              Start the Conversation
              <ArrowUpRight size={18} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <p className="text-xs text-[#777777] font-medium uppercase tracking-wider">
              We respond within one working day.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Platform;
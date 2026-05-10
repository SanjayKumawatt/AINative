import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code2, Database, Key, ArrowRight, Layers, Cpu, ShieldAlert } from 'lucide-react';

const HomeContent = () => {
  return (
    <div className="w-full flex flex-col">
      
      {/* ================= SECTION 1: THE PROBLEM / STANCE ================= */}
      {/* Opening with a stance instead of a generic "About Us" */}
      <section className="py-24 px-6 md:px-10 bg-[#fdfaf7]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-5xl font-medium text-[#111111] tracking-tight mb-6 leading-tight"
          >
            The infrastructure gap in<br />AI deployment
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-[#555555] leading-relaxed"
          >
            Most engineering teams spend weeks configuring reverse proxies, building rate limiters, 
            and setting up secure access layers just to query an AI model. AINative Systems is built 
            to eliminate this repetitive setup. We provide the operational layer between your application 
            code and the underlying models, designed to reduce deployment overhead from weeks to hours.
          </motion.p>
        </div>
      </section>

      {/* ================= SECTION 2: CORE PLATFORM CAPABILITIES ================= */}
      {/* Dark Matte Cards - No shine, no shadows, pure premium solid colors */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight">Core Platform Capabilities</h2>
            <p className="text-[#555555] mt-3 text-lg">Operational infrastructure designed for production environments.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Matte Card 1 */}
            <div className="bg-[#312c2a] rounded-[2rem] p-10 flex flex-col h-full">
              <Code2 className="text-[#e8b595] mb-8" size={36} strokeWidth={1.5} />
              <h3 className="text-2xl font-medium text-white mb-4">Model Routing</h3>
              <p className="text-white/60 leading-relaxed text-sm flex-grow">
                Direct API requests to the appropriate model versions automatically. 
                Our gateway is built to handle fallback mechanisms, ensuring your application 
                maintains uptime even during upstream provider outages.
              </p>
            </div>

            {/* Matte Card 2 */}
            <div className="bg-[#312c2a] rounded-[2rem] p-10 flex flex-col h-full">
              <Key className="text-[#e8b595] mb-8" size={36} strokeWidth={1.5} />
              <h3 className="text-2xl font-medium text-white mb-4">Access Control</h3>
              <p className="text-white/60 leading-relaxed text-sm flex-grow">
                Generate environment-specific API keys. Set hard usage limits per tenant 
                or user to prevent runaway costs, managed entirely through our dashboard 
                or configuration APIs.
              </p>
            </div>

            {/* Matte Card 3 */}
            <div className="bg-[#312c2a] rounded-[2rem] p-10 flex flex-col h-full">
              <Database className="text-[#e8b595] mb-8" size={36} strokeWidth={1.5} />
              <h3 className="text-2xl font-medium text-white mb-4">Audit Logging</h3>
              <p className="text-white/60 leading-relaxed text-sm flex-grow">
                Capture request payloads and response metrics. Maintain complete 
                oversight over what data is being processed, designed specifically to 
                support your internal compliance and debugging requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: TECHNICAL WORKFLOW (PROVES IT'S NOT AN IDEA LAB) ================= */}
      <section className="py-24 px-6 md:px-10 bg-[#fdfaf7] border-y border-black/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">
              Implementation workflow
            </h2>
            <p className="text-[#555555] mb-10 leading-relaxed text-lg">
              We focus on standard HTTP protocols. Point your application's base URL 
              to our gateway, pass your authentication headers, and the platform handles 
              the execution and routing.
            </p>

            <div className="flex flex-col gap-10">
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-[#312c2a] text-white flex items-center justify-center font-mono text-sm shrink-0">01</div>
                <div>
                  <h4 className="text-xl font-medium text-[#111111]">Configure Endpoints</h4>
                  <p className="text-base text-[#555555] mt-2 leading-relaxed">Register target models in your AINative workspace and define your routing logic.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-[#312c2a] text-white flex items-center justify-center font-mono text-sm shrink-0">02</div>
                <div>
                  <h4 className="text-xl font-medium text-[#111111]">Issue Access Tokens</h4>
                  <p className="text-base text-[#555555] mt-2 leading-relaxed">Generate scoped keys for your development and production environments with strict rate limits.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-[#312c2a] text-white flex items-center justify-center font-mono text-sm shrink-0">03</div>
                <div>
                  <h4 className="text-xl font-medium text-[#111111]">Monitor Traffic</h4>
                  <p className="text-base text-[#555555] mt-2 leading-relaxed">View live request logs, latency metrics, and error rates directly in your dashboard.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Code Terminal UI (Matte, Flat design) */}
          <div className="bg-[#1c1917] rounded-2xl overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-white/5 flex items-center gap-2 bg-[#171412]">
              <div className="w-3 h-3 rounded-full bg-[#444]" />
              <div className="w-3 h-3 rounded-full bg-[#444]" />
              <div className="w-3 h-3 rounded-full bg-[#444]" />
              <span className="ml-3 text-xs text-[#888] font-mono">cURL Request</span>
            </div>
            <div className="p-8 font-mono text-sm text-[#ccc] leading-loose overflow-x-auto">
              <span className="text-[#e8b595]">curl</span> -X POST [API_BASE_URL]v1/chat \ <br/>
              &nbsp;&nbsp;-H <span className="text-[#86b394]">"Authorization: Bearer ainative_live_key_xyz"</span> \ <br/>
              &nbsp;&nbsp;-H <span className="text-[#86b394]">"Content-Type: application/json"</span> \ <br/>
              &nbsp;&nbsp;-d '&#123;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#7fa4c2]">"model"</span>: <span className="text-[#86b394]">"production-router"</span>,<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#7fa4c2]">"messages"</span>: [&#123;<span className="text-[#7fa4c2]">"role"</span>: <span className="text-[#86b394]">"user"</span>, <span className="text-[#7fa4c2]">"content"</span>: <span className="text-[#86b394]">"Execute query."</span>&#125;]<br/>
              &nbsp;&nbsp;&#125;'
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: ARCHITECTURE / USE CASES ================= */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">Designed for scale</h2>
              <p className="text-[#555555] mb-8 leading-relaxed text-lg">
                We are building our stack to integrate seamlessly with your existing applications. 
                Whether you are developing a new SaaS product or upgrading internal tools, our 
                gateway sits cleanly between your backend and the AI providers.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-[#111111] font-medium">
                  <Layers className="text-[#e8b595]" size={20} /> For SaaS Platforms
                </li>
                <li className="flex items-center gap-3 text-[#111111] font-medium">
                  <Cpu className="text-[#e8b595]" size={20} /> For Internal Developer Tools
                </li>
                <li className="flex items-center gap-3 text-[#111111] font-medium">
                  <ShieldAlert className="text-[#e8b595]" size={20} /> For Compliance-Heavy Workflows
                </li>
              </ul>
            </div>
            <div className="bg-[#fdfaf7] rounded-[2rem] p-10 border border-black/5 flex items-center justify-center">
              <div className="text-center">
                <p className="text-[#555555] font-medium text-lg mb-2">Platform Architecture</p>
                <p className="text-[#888888] text-sm">Client ➔ AINative Gateway ➔ LLM Provider</p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default HomeContent;
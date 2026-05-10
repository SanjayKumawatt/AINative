import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Layout, Box, Shield, Zap, CheckCircle2, Terminal, Blocks, Key, Workflow, CloudCog
} from 'lucide-react';

// ================= MEGA SMART DATA OBJECT =================
const solutionsData = {
  saas: {
    badge: 'Product Integration',
    icon: Layout,
    title: 'API Infrastructure for SaaS',
    subtitle: 'Integrate AI endpoints into your application securely.',
    introText: 'Building AI features into your SaaS product introduces new challenges: managing user quotas, routing requests efficiently, and protecting your API keys. AINative Systems provides the middleware to handle these operations out of the box, designed to let your frontend and backend teams focus on the core user experience.',
    heroImage: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    challenges: [
      { problem: 'Runaway Token Costs', solution: 'We provide per-tenant rate limiting. Assign specific RPM (Requests Per Minute) quotas to individual users of your SaaS.' },
      { problem: 'Model Downtime', solution: 'Configure automated fallback routing. If your primary LLM provider drops, we route to your secondary provider instantly.' },
      { problem: 'Exposed Credentials', solution: 'Never ship API keys to the client. Route everything through our secure edge gateway.' }
    ],
    architecture: {
      heading: 'SaaS Architecture Flow',
      text: 'Instead of building a custom microservice for AI routing, your application sends a standard REST payload to the AINative gateway. We validate the tenant\'s token, execute the request against the optimal model, and stream the response back to your client.',
      points: ['Tenant Token Validation', 'Quota & Rate Limit Checks', 'Response Streaming to Client']
    },
    technical: {
      heading: 'Tenant-Specific Routing',
      codeSnippet: `// Sending a request on behalf of your SaaS user
const response = await fetch('[API_BASE_URL]/v1/chat', {
  method: 'POST',
  headers: { 
    'Authorization': 'Bearer [YOUR_SECURE_API_KEY]',
    'X-Tenant-ID': 'user_98765xyz', // Identifies your specific customer
    'Content-Type': 'application/json' 
  },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Generate report summary." }]
  })
});`
    }
  },
  
  'internal-tools': {
    badge: 'Enterprise Operations',
    icon: Blocks,
    title: 'Powering Internal Tools',
    subtitle: 'Operationalize models for your internal workflows.',
    introText: 'Your engineering, HR, and operations teams need secure access to AI capabilities without exposing sensitive internal data. We supply the internal gateway to manage employee access, log queries for compliance, and maintain strict data hygiene across your organization.',
    heroImage: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    challenges: [
      { problem: 'Shadow IT & Untracked Usage', solution: 'Centralize all internal AI requests through one gateway with active audit logging.' },
      { problem: 'Data Privacy Concerns', solution: 'Configure rules to automatically redact PII (Personally Identifiable Information) before requests leave your network.' },
      { problem: 'Fragmented Access', solution: 'Issue department-specific tokens (e.g., Marketing, Dev) to track and attribute internal spending accurately.' }
    ],
    architecture: {
      heading: 'Internal Gateway Setup',
      text: 'Deploy AINative Systems as the central AI hub for your company. Whether an employee is using a custom internal Slack bot or a proprietary data extraction script, all traffic flows through our monitored, rate-limited environment.',
      points: ['Centralized Endpoint Management', 'PII Redaction Engine', 'Departmental Usage Attribution']
    },
    technical: {
      heading: 'Enforcing Data Policies',
      codeSnippet: `// Internal request with data masking enabled
const response = await fetch('[API_BASE_URL]/v1/process', {
  method: 'POST',
  headers: { 
    'Authorization': 'Bearer [INTERNAL_HR_KEY]',
    'X-Policy-Enforce': 'strict-pii-masking' 
  },
  body: JSON.stringify({
    text: "Employee John Doe (SSN: 000-00-0000) requested leave."
  })
});
// The gateway redacts the SSN before sending to the LLM provider.`
    }
  },

  managed: {
    badge: 'Infrastructure',
    icon: CloudCog,
    title: 'Managed Deployment',
    subtitle: 'Full platform execution. No DevOps hire needed.',
    introText: 'Maintaining highly available AI infrastructure is resource-intensive. AINative Systems acts as your dedicated deployment layer. We handle server scaling, endpoint security, and latency optimization automatically, aimed at cutting down your operational overhead from day one.',
    heroImage: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    challenges: [
      { problem: 'Scaling Under Load', solution: 'Our infrastructure is designed to auto-scale horizontally to handle high-throughput traffic spikes.' },
      { problem: 'Maintenance Overhead', solution: 'Zero server patching or dependency management required. We operate the stack.' },
      { problem: 'Network Latency', solution: 'We route your requests through edge nodes optimized for low-latency connections to major AI providers.' }
    ],
    architecture: {
      heading: 'Zero-Touch Infrastructure',
      text: 'Your engineering team writes the application logic; we provide the dial tone. Our managed service ensures that your API endpoints are always available, secure, and compliant with standard web protocols.',
      points: ['Fully Managed Execution Environment', 'Automated Threat Mitigation', '24/7 Endpoint Monitoring']
    },
    technical: {
      heading: 'Connecting to the Managed Stack',
      codeSnippet: `// Standard integration. No complex SDKs to install.
const AINATIVE_URL = '[API_BASE_URL]/v1/gateway';

async function executeModel(prompt) {
  return await fetch(AINATIVE_URL, {
    method: 'POST',
    headers: { 'Authorization': \`Bearer \${process.env.API_KEY}\` },
    body: JSON.stringify({ input: prompt })
  });
}`
    }
  }
};

// ================= THE DYNAMIC COMPONENT =================
const SolutionsDetail = () => {
  const { slug } = useParams(); 
  
  if (!solutionsData[slug]) {
    return <Navigate to="/" replace />;
  }

  const content = solutionsData[slug];
  const Icon = content.icon;

  return (
    <main className="w-full bg-[#fdfaf7] pt-24 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative px-6 py-20 md:py-32 border-b border-black/5 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#312c2a] text-white/90 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
              <Icon size={14} className="text-[#e8b595]" />
              {content.badge}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#111111] tracking-tight leading-[1.05] mb-6">
              {content.title}
            </h1>
            
            <p className="text-lg md:text-xl text-[#555555] leading-relaxed mb-10 max-w-xl font-medium">
              {content.subtitle}
            </p>
            <p className="text-base text-[#666666] leading-relaxed max-w-xl">
              {content.introText}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative h-[400px] lg:h-[500px] w-full rounded-[2rem] overflow-hidden shadow-2xl border border-black/5"
          >
            <img 
              src={content.heroImage} 
              alt={content.title}
              className="w-full h-full object-cover grayscale-[30%] contrast-110"
            />
            <div className="absolute inset-0 bg-[#312c2a]/20 mix-blend-multiply" />
          </motion.div>
        </div>
      </section>

      {/* 2. PROBLEM & SOLUTION MATRIX */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-4">Operational Challenges Solved</h2>
            <p className="text-[#555555] text-lg">Designed to address the specific bottlenecks of AI integration.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {content.challenges.map((item, idx) => (
              <div key={idx} className="bg-[#fdfaf7] p-10 rounded-[2rem] border border-black/5 flex flex-col h-full">
                <div className="mb-6 border-b border-black/10 pb-4">
                  <h4 className="text-xs font-bold tracking-widest uppercase text-[#555555] mb-2">The Challenge</h4>
                  <p className="font-medium text-[#111111] text-lg">{item.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold tracking-widest uppercase text-[#312c2a] mb-2 flex items-center gap-2">
                    <Shield size={12} className="text-[#e8b595]" />
                    AINative Solution
                  </h4>
                  <p className="text-[#555555] leading-relaxed text-sm">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURE DEEP DIVE */}
      <section className="py-24 px-6 md:px-10 bg-[#fdfaf7] border-y border-black/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="bg-white p-10 rounded-[2rem] border border-black/5 shadow-sm">
            <h3 className="text-sm font-bold text-[#312c2a] tracking-widest uppercase mb-8">Deployment Lifecycle</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-black/10 before:to-transparent">
              {content.architecture.points.map((point, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#312c2a] text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow font-mono text-xs z-10">
                    {idx + 1}
                  </div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-[#fdfaf7] p-4 rounded-xl border border-black/5">
                    <span className="font-medium text-[#111111] text-sm">{point}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">
              {content.architecture.heading}
            </h2>
            <p className="text-[#555555] leading-relaxed text-lg">
              {content.architecture.text}
            </p>
          </div>

        </div>
      </section>

      {/* 4. TECHNICAL INTEGRATION SPECS */}
      <section className="py-24 px-6 md:px-10 bg-[#312c2a]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-white tracking-tight mb-4">
              {content.technical.heading}
            </h2>
            <p className="text-white/70 text-lg">Standardized execution. No heavy SDK dependencies.</p>
          </div>

          <div className="bg-[#111111] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <div className="px-5 py-4 border-b border-white/5 flex items-center bg-[#0a0a0a]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
              </div>
              <span className="ml-4 text-xs text-zinc-500 font-mono tracking-widest uppercase">Integration Spec</span>
            </div>
            <div className="p-8 overflow-x-auto">
              <pre className="font-mono text-sm text-zinc-300 leading-loose">
                {content.technical.codeSnippet}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEW REPLACEMENT SECTION: SECURITY STANDARDS (Replaces CTA) */}
      <section className="py-24 px-6 md:px-10 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">
              Built on operational security principles
            </h2>
            <p className="text-[#555555] text-lg leading-relaxed mb-8">
              Whether you are embedding AI into a global SaaS platform or an internal HR tool, security cannot be an afterthought. We apply strict security protocols at the routing layer to ensure your tokens and data remain insulated.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-[#111111] font-medium">
                <Key className="text-[#e8b595]" size={20} /> Encrypted credential storage
              </li>
              <li className="flex items-center gap-3 text-[#111111] font-medium">
                <Workflow className="text-[#e8b595]" size={20} /> Stateless request processing
              </li>
              <li className="flex items-center gap-3 text-[#111111] font-medium">
                <CheckCircle2 className="text-[#e8b595]" size={20} /> Strict environment isolation
              </li>
            </ul>
          </div>
          
          {/* Abstract Matte Visual Block instead of an image */}
          <div className="bg-[#fdfaf7] rounded-[2rem] p-10 border border-black/5 aspect-square md:aspect-auto md:h-full flex flex-col items-center justify-center text-center">
            <Shield size={48} className="text-[#312c2a] mb-6" strokeWidth={1.5} />
            <h3 className="text-xl font-medium text-[#111111] mb-2">Enterprise-Grade Routing</h3>
            <p className="text-sm text-[#555555] max-w-xs">We are committed to applying appropriate security measures on launch to protect your data in transit.</p>
          </div>
        </div>
      </section>

    </main>
  );
};

export default SolutionsDetail;
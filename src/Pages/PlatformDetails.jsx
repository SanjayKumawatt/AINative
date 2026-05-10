import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Server, Key, GitMerge, Activity, GitCommit, Shield, Zap, Layers, Cpu, Database, CheckCircle2, Code, Terminal, Network
} from 'lucide-react';

// ================= MEGA SMART DATA OBJECT =================
const pageData = {
  deployment: {
    badge: 'Infrastructure',
    icon: Server,
    title: 'Managed Model Deployment',
    subtitle: 'Deploy APIs instantly with our managed infrastructure.',
    introText: 'Stop spending weeks configuring reverse proxies and server clusters. AINative Systems provides the operational layer required to host your API endpoints securely. We manage the uptime, edge delivery, and secure tunnels, so your engineering team can focus strictly on product integration instead of DevOps.',
    heroImage: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      { icon: Layers, title: 'Isolated Environments', desc: 'Maintain strict separation between staging and production. Test prompts safely before pushing to live endpoints.' },
      { icon: Zap, title: 'Edge Optimization', desc: 'Requests are handled at edge nodes closer to your users, reducing initial network latency before hitting the LLM provider.' },
      { icon: Shield, title: 'CORS & Security', desc: 'Native handling of cross-origin resource sharing and payload inspection. Block malicious prompt injections at the gateway.' }
    ],
    architecture: {
      heading: 'How deployment works natively',
      text: 'Our architecture is built to sit cleanly between your frontend or backend services and the AI providers. You point your API calls to our gateway, and we handle the connection pooling, SSL termination, and provider-specific header formatting.',
      points: ['Client Request Initiation', 'AINative Edge Gateway Processing', 'Secure Provider Execution']
    },
    useCases: [
      { title: 'SaaS Integration', text: 'Embed AI features directly into your existing SaaS product without spinning up new microservices.' },
      { title: 'Internal Tools', text: 'Provide your internal teams with a unified endpoint for all their experimental AI projects.' }
    ],
    technical: {
      heading: 'Deployment Execution',
      codeSnippet: `// Deployment execution via AINative CLI
$ ainative deploy --env production --model core-v2

> Initializing deployment sequence...
> Securing endpoints...
> Applying CORS policies...
> Active deployment live at: [API_BASE_URL]/v2/core`
    }
  },
  
  access: {
    badge: 'Security',
    icon: Key,
    title: 'Granular Access Management',
    subtitle: 'Strict API key control and usage tracking.',
    introText: 'Testing loops in development should never drain your production budget. We are building our access management system to let you issue scoped tokens. Assign hard rate limits and budget caps per key, completely isolating your internal workloads and protecting your bottom line.',
    heroImage: 'https://images.pexels.com/photos/2881224/pexels-photo-2881224.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      { icon: Key, title: 'Scoped API Keys', desc: 'Generate specific keys that only have access to designated models or endpoints.' },
      { icon: Activity, title: 'Hard Rate Limits', desc: 'Set maximum requests per minute (RPM) or tokens per day (TPD) to automatically block runaway scripts.' },
      { icon: Shield, title: 'Instant Revocation', desc: 'If a key is compromised, revoke it instantly via the dashboard or API without affecting other active keys.' }
    ],
    architecture: {
      heading: 'Token validation at the edge',
      text: 'Every incoming request is parsed at the edge. We validate the bearer token against our in-memory cache, check current rate limit quotas, and either forward the request or reject it with a standard 429 Too Many Requests response, all within milliseconds.',
      points: ['Header Authentication', 'Quota Verification', 'Request Forwarding / Rejection']
    },
    useCases: [
      { title: 'Multi-Tenant SaaS', text: 'Issue individual scoped keys for each of your B2B customers to track their specific usage.' },
      { title: 'Team Budgeting', text: 'Give marketing and engineering separate keys to ensure one department doesn\'t consume the entire AI budget.' }
    ],
    technical: {
      heading: 'Issuing Scoped Tokens',
      codeSnippet: `// Generating a scoped access token dynamically
const token = await ainative.auth.createToken({
  environment: 'staging',
  permissions: ['read:chat', 'write:completions'],
  rateLimit: {
    requestsPerMinute: 100,
    tokensPerDay: 50000
  },
  expiration: '7d'
});`
    }
  },

  workflows: {
    badge: 'Automation',
    icon: GitCommit,
    title: 'Workflow Automation',
    subtitle: 'Build operational pipelines. We handle the routing.',
    introText: 'Complex AI features often require chaining multiple model requests. Instead of writing custom logic in your backend to pass outputs to inputs, configure sequential pipelines on our gateway. We handle the step-by-step execution and return the final compiled payload to your application.',
    heroImage: 'https://images.pexels.com/photos/17483868/pexels-photo-17483868/free-photo-of-close-up-of-circuit-board.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      { icon: GitMerge, title: 'Sequential Chaining', desc: 'Output from Model A automatically becomes the context input for Model B.' },
      { icon: Database, title: 'Data Transformation', desc: 'Apply lightweight JSON formatting rules between steps to ensure models receive exact data structures.' },
      { icon: Activity, title: 'Error Boundaries', desc: 'If a middle step fails, configure the pipeline to retry automatically or return a graceful error to the client.' }
    ],
    architecture: {
      heading: 'Pipeline Execution Engine',
      text: 'Our automation engine reads your pipeline configuration (defined in JSON) and executes HTTP requests sequentially. We hold the connection open with your client while managing the asynchronous upstream calls, reducing the number of round-trips your frontend needs to make.',
      points: ['Pipeline Configuration Ingestion', 'Sequential Execution State Management', 'Final Payload Compilation']
    },
    useCases: [
      { title: 'Document Processing', text: 'Step 1: Extract text. Step 2: Summarize. Step 3: Format as JSON. All in one API call.' },
      { title: 'Multi-Step Reasoning', text: 'Use a cheaper, faster model for initial classification, and route to a larger model only if complex reasoning is needed.' }
    ],
    technical: {
      heading: 'Triggering a Pipeline',
      codeSnippet: `// Pipeline execution request
const response = await fetch('[API_BASE_URL]/v1/pipeline', {
  method: 'POST',
  headers: { 
    'Authorization': 'Bearer [YOUR_API_KEY]',
    'Content-Type': 'application/json' 
  },
  body: JSON.stringify({
    pipeline_id: "data-extraction-flow",
    input: { raw_document: documentString }
  })
});`
    }
  },

  routing: {
    badge: 'Gateway',
    icon: GitMerge,
    title: 'Intelligent Edge Routing',
    subtitle: 'Low-latency request handling for your endpoints.',
    introText: 'Uptime is critical. Our gateway acts as a smart proxy. If a primary model provider experiences an outage or severe latency degradation, our system is designed to automatically route requests to predefined fallback models, ensuring your application remains operational without manual intervention.',
    heroImage: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      { icon: Shield, title: 'Automated Fallbacks', desc: 'Define backup models. If Provider A returns a 5xx error or times out, we instantly retry with Provider B.' },
      { icon: Zap, title: 'Latency Monitoring', desc: 'We track provider latency in real-time. If degradation is detected, traffic can be conditionally routed to faster nodes.' },
      { icon: Layers, title: 'A/B Model Testing', desc: 'Split traffic between two different models (e.g., 80/20) to compare output quality in production.' }
    ],
    architecture: {
      heading: 'Resilient Routing Logic',
      text: 'The AINative router sits at the edge. When a request arrives, it evaluates the routing rules defined in your dashboard. It initiates the upstream connection and monitors the response stream. If thresholds are breached, the connection is aborted and the fallback sequence triggers.',
      points: ['Health Check Evaluation', 'Dynamic Path Selection', 'Fallback Execution']
    },
    useCases: [
      { title: 'High-Availability Apps', text: 'Ensure your chat interface never shows an "AI is down" error by relying on multi-provider redundancy.' },
      { title: 'Cost Optimization', text: 'Route simple queries to cheaper models and only route to expensive models when specific trigger words are detected.' }
    ],
    technical: {
      heading: 'Defining Routing Rules',
      codeSnippet: `// Routing configuration logic
{
  "endpoint": "/v1/chat",
  "routing_strategy": "latency_optimized",
  "nodes": [
    {
      "provider": "provider-a",
      "model": "standard-v1",
      "timeout_ms": 3000,
      "on_fail": "next"
    },
    {
      "provider": "provider-b",
      "model": "equivalent-v2",
      "timeout_ms": 5000
    }
  ]
}`
    }
  },

  audit: {
    badge: 'Compliance',
    icon: Activity,
    title: 'Active Audit Logging',
    subtitle: 'Track every request and response in real-time.',
    introText: 'Enterprise deployment requires complete visibility. We capture every payload, response matrix, and latency metric. Maintain a secure, searchable log of what data is being processed to support your internal debugging and compliance requirements without building your own logging infrastructure.',
    heroImage: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      { icon: Database, title: 'Full Payload Capture', desc: 'Record exactly what was sent to the model and exactly what was returned, including metadata.' },
      { icon: Shield, title: 'Data Redaction', desc: 'Configure rules to automatically scrub PII (Personally Identifiable Information) before logs are saved.' },
      { icon: Activity, title: 'Performance Metrics', desc: 'Analyze time-to-first-token (TTFT) and total generation time across all your active endpoints.' }
    ],
    architecture: {
      heading: 'Asynchronous Log Processing',
      text: 'To ensure logging doesn\'t add latency to your application, all audit data is processed asynchronously. After the response is sent back to your client, the payload data is queued, optionally redacted based on your rules, and securely written to the database.',
      points: ['Asynchronous Queueing', 'PII Redaction Pipeline', 'Secure Storage']
    },
    useCases: [
      { title: 'Compliance Tracking', text: 'Provide clear audit trails of AI usage when undergoing internal security reviews.' },
      { title: 'Quality Assurance', text: 'Identify and debug hallucinations by searching logs for specific error patterns or user reports.' }
    ],
    technical: {
      heading: 'Fetching Audit Logs',
      codeSnippet: `// Fetching audit logs for compliance review
const logs = await ainative.audit.getLogs({
  startDate: "2026-05-01T00:00:00Z",
  endDate: "2026-05-07T23:59:59Z",
  endpoint: "/v1/chat",
  status: "error",
  limit: 100
});

console.log(\`Retrieved \${logs.data.length} anomalous records.\`);`
    }
  }
};

// ================= THE DYNAMIC COMPONENT =================
const PlatformDetail = () => {
  const { slug } = useParams(); 
  
  if (!pageData[slug]) {
    return <Navigate to="/" replace />;
  }

  const content = pageData[slug];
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

      {/* 2. CORE FEATURES GRID */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-4">Core Capabilities</h2>
            <p className="text-[#555555] text-lg">Designed to handle production-grade infrastructure requirements.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {content.features.map((feature, idx) => {
              const FeatureIcon = feature.icon;
              return (
                <div key={idx} className="bg-[#fdfaf7] p-10 rounded-[2rem] border border-black/5">
                  <div className="w-12 h-12 rounded-xl bg-[#312c2a] flex items-center justify-center mb-6">
                    <FeatureIcon className="text-[#e8b595]" size={24} />
                  </div>
                  <h3 className="text-xl font-medium text-[#111111] mb-3">{feature.title}</h3>
                  <p className="text-[#555555] leading-relaxed text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURE & USE CASES */}
      <section className="py-24 px-6 md:px-10 bg-[#fdfaf7] border-y border-black/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-3xl font-medium text-[#111111] tracking-tight mb-6">
              {content.architecture.heading}
            </h2>
            <p className="text-[#555555] leading-relaxed mb-8 text-lg">
              {content.architecture.text}
            </p>
            <div className="space-y-4">
              {content.architecture.points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#312c2a]" size={20} />
                  <span className="font-medium text-[#111111]">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2rem] border border-black/5 shadow-sm flex flex-col justify-center">
            <h3 className="text-sm font-bold text-[#312c2a] tracking-widest uppercase mb-8">Common Use Cases</h3>
            <div className="space-y-8">
              {content.useCases.map((useCase, idx) => (
                <div key={idx} className="border-l-2 border-[#e8b595] pl-6">
                  <h4 className="text-lg font-medium text-[#111111] mb-2">{useCase.title}</h4>
                  <p className="text-[#555555] text-sm leading-relaxed">{useCase.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. TECHNICAL DOCUMENTATION / CODE */}
      <section className="py-24 px-6 md:px-10 bg-[#312c2a]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-white tracking-tight mb-4">
              {content.technical.heading}
            </h2>
            <p className="text-white/70 text-lg">Developer-first integration logic. No proprietary lock-in.</p>
          </div>

          <div className="bg-[#111111] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <div className="px-5 py-4 border-b border-white/5 flex items-center bg-[#0a0a0a]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
              </div>
              <span className="ml-4 text-xs text-zinc-500 font-mono tracking-widest uppercase">System Execution</span>
            </div>
            <div className="p-8 overflow-x-auto">
              <pre className="font-mono text-sm text-zinc-300 leading-loose">
                {content.technical.codeSnippet}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEW REPLACEMENT SECTION: INTEGRATION ECOSYSTEM (Replaces CTA) */}
      <section className="py-24 px-6 md:px-10 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-medium text-[#111111] tracking-tight mb-4">
              Framework agnostic by design
            </h2>
            <p className="text-[#555555] text-lg leading-relaxed">
              We do not force heavy dependencies on your engineering team. AINative Systems operates on standard HTTP/REST protocols, ensuring compatibility across your entire stack.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#fdfaf7] p-8 rounded-2xl border border-black/5 text-center flex flex-col items-center hover:border-black/10 transition-colors">
              <Code className="text-[#312c2a] mb-5" size={28} />
              <h4 className="font-medium text-[#111111] mb-2">REST Standard</h4>
              <p className="text-[#555555] text-sm">Universal JSON payload compatibility.</p>
            </div>

            <div className="bg-[#fdfaf7] p-8 rounded-2xl border border-black/5 text-center flex flex-col items-center hover:border-black/10 transition-colors">
              <Terminal className="text-[#312c2a] mb-5" size={28} />
              <h4 className="font-medium text-[#111111] mb-2">cURL Ready</h4>
              <p className="text-[#555555] text-sm">Test and execute directly from your terminal.</p>
            </div>

            <div className="bg-[#fdfaf7] p-8 rounded-2xl border border-black/5 text-center flex flex-col items-center hover:border-black/10 transition-colors">
              <Network className="text-[#312c2a] mb-5" size={28} />
              <h4 className="font-medium text-[#111111] mb-2">Language Agnostic</h4>
              <p className="text-[#555555] text-sm">Integrates with Node.js, Python, Go, or Rust.</p>
            </div>

            <div className="bg-[#fdfaf7] p-8 rounded-2xl border border-black/5 text-center flex flex-col items-center hover:border-black/10 transition-colors">
              <Cpu className="text-[#312c2a] mb-5" size={28} />
              <h4 className="font-medium text-[#111111] mb-2">No Lock-in</h4>
              <p className="text-[#555555] text-sm">Swap underlying models without changing frontend code.</p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default PlatformDetail;
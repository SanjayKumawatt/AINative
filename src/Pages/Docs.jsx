import React, { useState, useEffect } from 'react';
import { Book, Code2, Key, Terminal, Server, AlertCircle } from 'lucide-react';

const Docs = () => {
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['introduction', 'authentication', 'routing', 'endpoint-chat', 'errors'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#fdfaf7] pt-24 flex flex-col md:flex-row">
      
      {/* ================= LEFT SIDEBAR (STICKY NAVIGATION) ================= */}
      <aside className="w-full md:w-64 lg:w-72 shrink-0 border-r border-black/10 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto bg-[#fdfaf7] p-6 hidden md:block">
        <div className="mb-8">
          <h3 className="text-xs font-bold text-[#111111] tracking-widest uppercase mb-4 opacity-50">Getting Started</h3>
          <ul className="space-y-3 text-sm font-medium text-[#555555]">
            <li>
              <a href="#introduction" className={`hover:text-[#111111] transition-colors ${activeSection === 'introduction' ? 'text-[#111111] font-semibold' : ''}`}>Introduction</a>
            </li>
            <li>
              <a href="#authentication" className={`hover:text-[#111111] transition-colors ${activeSection === 'authentication' ? 'text-[#111111] font-semibold' : ''}`}>Authentication</a>
            </li>
            <li>
              <a href="#routing" className={`hover:text-[#111111] transition-colors ${activeSection === 'routing' ? 'text-[#111111] font-semibold' : ''}`}>Routing Logic</a>
            </li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-bold text-[#111111] tracking-widest uppercase mb-4 opacity-50">API Endpoints</h3>
          <ul className="space-y-3 text-sm font-medium text-[#555555]">
            <li>
              <a href="#endpoint-chat" className={`hover:text-[#111111] transition-colors flex items-center justify-between ${activeSection === 'endpoint-chat' ? 'text-[#111111] font-semibold' : ''}`}>
                Chat Completions
                <span className="text-[10px] bg-[#e8b595]/20 text-[#c67945] px-1.5 py-0.5 rounded uppercase">Post</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold text-[#111111] tracking-widest uppercase mb-4 opacity-50">Resources</h3>
          <ul className="space-y-3 text-sm font-medium text-[#555555]">
            <li>
              <a href="#errors" className={`hover:text-[#111111] transition-colors ${activeSection === 'errors' ? 'text-[#111111] font-semibold' : ''}`}>Error Codes</a>
            </li>
          </ul>
        </div>
      </aside>

      {/* ================= MAIN DOCUMENTATION CONTENT ================= */}
      <main className="flex-1 max-w-4xl px-6 py-10 md:py-16 md:px-16 overflow-x-hidden">
        
        {/* SECTION: INTRODUCTION */}
        <div id="introduction" className="mb-20 scroll-mt-32">
          <div className="flex items-center gap-3 mb-4">
            <Book className="text-[#312c2a]" size={28} />
            <h1 className="text-4xl font-medium text-[#111111] tracking-tight">API Reference</h1>
          </div>
          <p className="text-lg text-[#555555] leading-relaxed mb-6">
            The AINative API is organized around REST. Our API has predictable resource-oriented URLs, 
            accepts form-encoded request bodies, returns JSON-encoded responses, and uses standard HTTP 
            response codes, authentication, and verbs.
          </p>
          
          <div className="bg-white p-6 rounded-xl border border-black/10 shadow-sm mb-8">
            <h4 className="text-sm font-bold text-[#111111] mb-2 uppercase tracking-widest">Base URL</h4>
            <code className="text-sm bg-black/5 px-2 py-1 rounded text-[#111111] font-mono">
              [YOUR_ASSIGNED_ENDPOINT]/v1
            </code>
          </div>

          <p className="text-[#555555] leading-relaxed">
            All API requests must be made over secure connections. Calls made over plain protocols will fail. 
            API requests without authentication will also be rejected by the gateway.
          </p>
        </div>

        <hr className="border-black/5 mb-16" />

        {/* SECTION: AUTHENTICATION */}
        <div id="authentication" className="mb-20 scroll-mt-32">
          <div className="flex items-center gap-3 mb-6">
            <Key className="text-[#312c2a]" size={24} />
            <h2 className="text-2xl font-medium text-[#111111] tracking-tight">Authentication</h2>
          </div>
          <p className="text-[#555555] leading-relaxed mb-6">
            The AINative API uses scoped keys to authenticate requests. You can view and manage your API keys in 
            the dashboard shared directly by our team during onboarding. Your API keys carry many privileges, so be sure to keep them secure! 
            Do not share your secret API keys in publicly accessible areas such as GitHub, client-side code, and so forth.
          </p>
          
          <p className="text-[#555555] leading-relaxed mb-6">
            Authentication to the API is performed via HTTP Bearer Auth. Provide your API key as the bearer token value.
          </p>

          {/* Matte Code Block */}
          <div className="bg-[#111111] rounded-xl overflow-hidden shadow-xl mb-8">
            <div className="px-4 py-2 border-b border-white/5 bg-[#0a0a0a]">
              <span className="text-xs text-zinc-500 font-mono tracking-widest uppercase">Headers</span>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="font-mono text-sm text-zinc-300">
                <span className="text-green-400">Authorization:</span> Bearer [YOUR_SECURE_API_KEY]
              </pre>
            </div>
          </div>
        </div>

        <hr className="border-black/5 mb-16" />

        {/* SECTION: ROUTING LOGIC */}
        <div id="routing" className="mb-20 scroll-mt-32">
          <div className="flex items-center gap-3 mb-6">
            <Server className="text-[#312c2a]" size={24} />
            <h2 className="text-2xl font-medium text-[#111111] tracking-tight">Routing Logic</h2>
          </div>
          <p className="text-[#555555] leading-relaxed mb-6">
            When you send a request to the AINative gateway, you do not need to specify the provider URL. 
            You simply specify the <code>model</code> parameter. Our gateway is designed to resolve the model 
            name, inject the appropriate provider credentials from your vault, and execute the request.
          </p>
          <div className="bg-[#fdfaf7] border-l-4 border-[#e8b595] p-5 rounded-r-xl shadow-sm">
            <p className="text-sm text-[#555555] leading-relaxed font-medium">
              Note: If automated fallbacks are enabled on your account, our gateway will transparently retry 
              the request against your configured secondary model if the primary model times out or returns an error.
            </p>
          </div>
        </div>

        <hr className="border-black/5 mb-16" />

        {/* SECTION: ENDPOINT - CHAT COMPLETIONS */}
        <div id="endpoint-chat" className="mb-20 scroll-mt-32">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Terminal className="text-[#312c2a]" size={24} />
              <h2 className="text-2xl font-medium text-[#111111] tracking-tight">Create Chat Completion</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-8 bg-white p-3 rounded-lg border border-black/10 w-fit">
            <span className="text-xs font-bold bg-[#111111] text-white px-2 py-1 rounded">POST</span>
            <code className="text-sm font-mono text-[#555555]">/v1/chat/completions</code>
          </div>

          <p className="text-[#555555] leading-relaxed mb-8">
            Creates a model response for the given chat conversation. The payload structure closely mirrors 
            standard industry LLM formats to ensure easy migration.
          </p>

          <h3 className="text-lg font-medium text-[#111111] mb-4">Request Body Parameters</h3>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-black/10">
                  <th className="py-3 px-4 text-sm font-bold text-[#111111] tracking-widest uppercase">Parameter</th>
                  <th className="py-3 px-4 text-sm font-bold text-[#111111] tracking-widest uppercase">Type</th>
                  <th className="py-3 px-4 text-sm font-bold text-[#111111] tracking-widest uppercase">Description</th>
                </tr>
              </thead>
              <tbody className="text-sm text-[#555555]">
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">model <span className="text-red-500">*</span></td>
                  <td className="py-4 px-4">string</td>
                  <td className="py-4 px-4 leading-relaxed">ID of the model to use. See the model endpoint for lists of available models in your workspace.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">messages <span className="text-red-500">*</span></td>
                  <td className="py-4 px-4">array</td>
                  <td className="py-4 px-4 leading-relaxed">A list of messages comprising the conversation so far. Each object requires a <code>role</code> and <code>content</code>.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">temperature</td>
                  <td className="py-4 px-4">number</td>
                  <td className="py-4 px-4 leading-relaxed">What sampling temperature to use, between 0 and 2. Higher values make the output more random. Defaults to 1.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">max_tokens</td>
                  <td className="py-4 px-4">integer</td>
                  <td className="py-4 px-4 leading-relaxed">The maximum number of tokens to generate in the chat completion.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-medium text-[#111111] mb-4">Example Request</h3>
          <div className="bg-[#111111] rounded-xl overflow-hidden shadow-xl mb-10">
             <div className="px-4 py-2 border-b border-white/5 bg-[#0a0a0a] flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-mono tracking-widest uppercase">cURL</span>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="font-mono text-sm text-zinc-300 leading-loose">
                <span className="text-purple-400">curl</span> [API_BASE_URL]/v1/chat/completions \ <br/>
                &nbsp;&nbsp;-H <span className="text-green-400">"Content-Type: application/json"</span> \ <br/>
                &nbsp;&nbsp;-H <span className="text-green-400">"Authorization: Bearer [YOUR_SECURE_API_KEY]"</span> \ <br/>
                &nbsp;&nbsp;-d '&#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"model"</span>: <span className="text-green-400">"standard-router"</span>,<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"messages"</span>: [<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"role"</span>: <span className="text-green-400">"system"</span>,<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"content"</span>: <span className="text-green-400">"You are a helpful assistant."</span><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"role"</span>: <span className="text-green-400">"user"</span>,<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"content"</span>: <span className="text-green-400">"Hello!"</span><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;]<br/>
                &nbsp;&nbsp;&#125;'
              </pre>
            </div>
          </div>
        </div>

        <hr className="border-black/5 mb-16" />

        {/* SECTION: ERRORS */}
        <div id="errors" className="mb-20 scroll-mt-32">
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle className="text-[#312c2a]" size={24} />
            <h2 className="text-2xl font-medium text-[#111111] tracking-tight">Error Codes</h2>
          </div>
          <p className="text-[#555555] leading-relaxed mb-8">
            AINative uses conventional HTTP response codes to indicate the success or failure of an API request. 
            In general: Codes in the 2xx range indicate success. Codes in the 4xx range indicate an error that 
            failed given the information provided. Codes in the 5xx range indicate an error with our servers or 
            the upstream providers.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-black/5">
              <thead className="bg-[#fdfaf7]">
                <tr className="border-b border-black/10">
                  <th className="py-3 px-4 text-sm font-bold text-[#111111] tracking-widest uppercase">Code</th>
                  <th className="py-3 px-4 text-sm font-bold text-[#111111] tracking-widest uppercase">Description</th>
                </tr>
              </thead>
              <tbody className="text-sm text-[#555555]">
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">200 - OK</td>
                  <td className="py-4 px-4">Everything worked as expected.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">400 - Bad Request</td>
                  <td className="py-4 px-4">The request was unacceptable, often due to missing a required parameter.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">401 - Unauthorized</td>
                  <td className="py-4 px-4">No valid API key provided.</td>
                </tr>
                <tr className="border-b border-black/5">
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">429 - Too Many Requests</td>
                  <td className="py-4 px-4">You hit your configured rate limit or budget cap for this specific key.</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-mono font-medium text-[#111111]">500, 502, 503, 504</td>
                  <td className="py-4 px-4">Upstream errors. If fallbacks are configured, the gateway will attempt to resolve this before returning a 5xx to your client.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Docs;
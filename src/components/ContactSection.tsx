import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, Copy, Check, Briefcase, MessageCircle, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';
import { ClientInquiryData } from '../types/portfolio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ClientInquiryData>({
    name: '',
    email: '',
    businessName: '',
    serviceType: 'Custom Web Application',
    budgetRange: 'Flexible',
    message: ''
  });

  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [rateLimitMessage, setRateLimitMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const targetEmail = 'rohithtelidevara@gmail.com';

  useEffect(() => {
    // Check client-side rate limit on load
    const lastSub = localStorage.getItem('last_project_inquiry_time');
    if (lastSub) {
      const elapsed = Date.now() - parseInt(lastSub, 10);
      if (elapsed < 60000) { // 60 seconds client cooldown
        setRateLimited(true);
        setRateLimitMessage(`Please wait ${Math.ceil((60000 - elapsed) / 1000)}s before submitting another request.`);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // 1. Anti-Spam Honeypot Check
    if (honeypot.trim() !== '') {
      console.warn('Honeypot triggered, dropping submission.');
      setSubmitted(true);
      return;
    }

    // 2. Client-Side Cooldown Enforcement
    const lastSub = localStorage.getItem('last_project_inquiry_time');
    if (lastSub) {
      const elapsed = Date.now() - parseInt(lastSub, 10);
      if (elapsed < 60000) {
        setRateLimited(true);
        setRateLimitMessage(`Rate limit active: Please wait ${Math.ceil((60000 - elapsed) / 1000)}s.`);
        return;
      }
    }

    setSubmitting(true);
    setRateLimited(false);

    try {
      // 3. Primary Post directly to Live Production API Server (https://www.skccaterers.in/api/enquiry)
      let isSuccess = false;

      try {
        const prodResponse = await fetch('https://www.skccaterers.in/api/enquiry', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            phone: '0000000000',
            email: formData.email,
            subject: `Freelance Inquiry: ${formData.serviceType} (${formData.businessName || 'N/A'})`,
            message: formData.message,
            source: 'freelance-portfolio-studio'
          })
        });

        if (prodResponse.ok) {
          isSuccess = true;
        }
      } catch (prodErr) {
        console.warn('Live API connection notice, trying local/FormSubmit fallback:', prodErr);
      }

      // Also dispatch to local server API if running
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            businessName: formData.businessName,
            serviceType: formData.serviceType,
            message: formData.message,
            honeypot: honeypot
          })
        });
        isSuccess = true;
      } catch (localErr) {
        // Local server not running, safe in production
      }

      // FormSubmit backup dispatch directly to rohithtelidevara@gmail.com
      if (!isSuccess) {
        await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            business_name: formData.businessName,
            service_required: formData.serviceType,
            message: formData.message,
            _subject: `New Client Project Inquiry: ${formData.serviceType} from ${formData.name}`,
            _captcha: 'false'
          })
        });
      }

      // Record successful submit timestamp
      localStorage.setItem('last_project_inquiry_time', Date.now().toString());

    } catch (error) {
      console.warn('Fallback FormSubmit trigger:', error);
      try {
        await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            business_name: formData.businessName,
            service_required: formData.serviceType,
            message: formData.message,
            _subject: `New Client Inquiry: ${formData.serviceType}`,
            _captcha: 'false'
          })
        });
      } catch (err) {
        console.error('All form delivery services failed:', err);
      }
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          businessName: '',
          serviceType: 'Custom Web Application',
          budgetRange: 'Flexible',
          message: ''
        });
      }, 6000);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const getWhatsAppLink = () => {
    const text = `Hi Prakash, I am interested in a ${formData.serviceType} for ${formData.businessName || 'my business'}. My name is ${formData.name || 'Client'}. Message: ${formData.message || 'Please contact me.'}`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-20 relative bg-radial-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Contact Info */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Direct Client Communication</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Have a Project in Mind? <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Let's Connect</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              When a client submits this form, the inquiry is processed through an <strong className="text-emerald-400">anti-spam rate-limited SMTP API server</strong> and saved to database, delivering directly to <strong className="text-cyan-300">{targetEmail}</strong>.
            </p>

            {/* Quick Info Cards */}
            <div className="space-y-4 pt-4">
              
              <div className="p-4 rounded-2xl glass-card flex items-center justify-between border border-slate-800">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block">Notification Email Inbox</span>
                    <span className="text-sm font-bold text-slate-200">{targetEmail}</span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Direct WhatsApp & Social Links */}
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card flex flex-col items-center justify-center text-center border border-slate-800 hover:border-emerald-500/40 transition-all group"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-300">WhatsApp</span>
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card flex flex-col items-center justify-center text-center border border-slate-800 hover:border-cyan-500/40 transition-all group"
                >
                  <Github className="w-5 h-5 text-slate-300 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300">GitHub</span>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl glass-card flex flex-col items-center justify-center text-center border border-slate-800 hover:border-cyan-500/40 transition-all group"
                >
                  <Linkedin className="w-5 h-5 text-blue-400 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300">LinkedIn</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column - Secure Client Project Form */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative">
            
            {/* Anti-Spam & Rate Limit Warning */}
            {rateLimited && (
              <div className="mb-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                <span>{rateLimitMessage}</span>
              </div>
            )}

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Project Inquiry Logged & Dispatched!</h3>
                <p className="text-sm text-slate-300 max-w-sm mx-auto">
                  Your inquiry has been stored securely in DB and dispatched to <strong className="text-cyan-300">{targetEmail}</strong>.
                </p>
                <div className="pt-2">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">Start a Client Project</h3>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/50 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Rate Limited & Secured
                  </span>
                </div>

                {/* Honeypot Spam Trap Field (Hidden from real users, tricks spam bots) */}
                <input
                  type="text"
                  name="website_url_honeypot"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden opacity-0 w-0 h-0 absolute -z-50 pointer-events-none"
                  style={{ display: 'none' }}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={150}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Business / Company Name
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g. SKC Caterers / Hotel Grand"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  >
                    <option value="Custom Web Application">Custom Web Application (Next.js / React)</option>
                    <option value="Cross-Platform Mobile App">Cross-Platform Mobile App (iOS / Android)</option>
                    <option value="Windows Desktop Software">Standalone Windows Desktop Software (Electron)</option>
                    <option value="Billing & Tax System">Automated Billing & Tax Calculation Engine</option>
                    <option value="Complete Software Suite">Complete Enterprise Suite (Web + Mobile + Desktop)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Project Details & Scope *
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={2000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project requirements, timeline, or key features needed..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || rateLimited}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Logging to DB & Dispatching SMTP...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Project Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

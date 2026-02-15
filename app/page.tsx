'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Menu, X, Zap, Globe, BarChart3 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import ParticleBackground from '@/components/ParticleBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      const heroTl = gsap.timeline();
      heroTl
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' })
        .from('.hero-title', { opacity: 0, y: 40, duration: 1, ease: 'power4.out' }, '-=0.4')
        .from('.hero-desc', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .from('.hero-btns', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6');

      // Animated Gradient Background
      gsap.to('.bg-mesh', {
        backgroundPosition: '100% 100%',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'none'
      });

      // Navbar reveal
      gsap.from('nav', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.5
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050a0f] text-slate-200 selection:bg-emerald-500/30">
      <ParticleBackground />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050a0f]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#050a0f]" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">BIOCLEAN</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-emerald-400 transition-colors">Technology</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Solutions</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Impact</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Company</a>
            <button className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-[#050a0f] rounded-full transition-all font-semibold">
              Get Started
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-mesh -z-10 opacity-50" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Bacterial Remediation of Microplastic-Contaminated Sludge
            </div>
            <h1 className="hero-title text-6xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
              CLEANING THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">CIRCULAR RESOURCE.</span>
            </h1>
            <p className="hero-desc text-xl md:text-2xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Turning wastewater sludge from a contamination pathway into a clean, circular resource. Our mission is to eliminate microplastic persistence through biologically driven degradation.
            </p>
            <div className="hero-btns flex flex-col sm:flex-row gap-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-[#050a0f] rounded-xl transition-all font-bold flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(16,185,129,0.2)]"
              >
                Technical Overview
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl transition-all font-bold">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expanded Problem Analysis */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="section-title">
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-8 uppercase">
                The Concentration Crisis: <br />
                <span className="text-slate-500">Beyond Separation.</span>
              </h2>
              <div className="space-y-8 text-slate-400 text-lg">
                <p>
                  Wastewater treatment plants are highly effective at removing solids, but removal does not equal elimination. Over <span className="text-white font-semibold">90% of incoming microplastics</span> are captured in sludge, originating from:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Textile fibers (Synthetic clothing)',
                    'Tire wear particles',
                    'Personal care microbeads',
                    'Fragmented larger plastics',
                    'Industrial polymer residues',
                    'Synthetic runoff'
                  ].map((source, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm border-l border-emerald-500/30 pl-3 py-1 bg-white/[0.01]">
                      <span className="text-slate-300">{source}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h4 className="text-white font-bold uppercase text-sm tracking-widest">Critical Risk Vectors</h4>
                  <p className="text-base">
                    When land-applied as fertilizer, microplastics resist degradation, interact with soil microbiota, and potentially enter plant uptake pathways. Current infrastructure was never designed to biologically degrade synthetic polymers.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-6">
              <div className="glass-card p-8 bg-emerald-500/5 border-emerald-500/10">
                <h3 className="text-xl font-bold text-white mb-4 uppercase">Redistribution vs Resolution</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  While effluent water may meet regulatory standards, sludge becomes the concentration point. BioClean shifts the paradigm from plastic redistribution to plastic resolution.
                </p>
              </div>
              <div className="glass-card p-8 bg-teal-500/5 border-teal-500/10">
                <h3 className="text-xl font-bold text-white mb-4 uppercase">Regulatory Alignment</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Anticipating stricter biosolids regulations, BioClean provides a future-proof remediation layer for municipal and industrial wastewater operators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-32 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6 uppercase">The BioClean Solution</h2>
            <p className="text-xl text-slate-400">
              A controlled biological treatment module that targets microplastics directly within sludge before land application.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Targeted Strains</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Utilizing <span className="text-emerald-400 italic">Ideonella sakaiensis</span> for PET degradation and <span className="text-teal-400 italic">Streptomyces</span> species for polyethylene structures.
              </p>
            </div>
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Optimized Environment</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Bioreactor conditions (temperature, pH, aeration) are precisely controlled to maximize microbial enzymatic activity.
              </p>
            </div>
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Seamless Integration</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integrates with existing WWTP infrastructure, converting breakdown products into biogas via anaerobic digestion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white tracking-tighter mb-16 text-center uppercase">Process Flow</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: 'Step 1', title: 'Sludge Intake', desc: 'Contaminated sludge is diverted into the BioClean module prior to final stabilization.' },
              { step: 'Step 2', title: 'Controlled Exposure', desc: 'Optimized conditions promote bacterial interaction with PET and PE particles.' },
              { step: 'Step 3', title: 'Enzymatic Degradation', desc: 'Enzymes initiate hydrolysis, reducing fragments into molecular components.' },
              { step: 'Step 4', title: 'Compound Conversion', desc: 'Breakdown products mix with existing organic matter in the sludge.' },
              { step: 'Step 5', title: 'Energy Recovery', desc: 'Anaerobic digestion converts organic material into biogas and safer biosolids.' },
            ].map((item, i) => (
              <div key={i} className="relative p-6 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <div className="text-emerald-500 font-mono text-xs font-bold mb-4 uppercase tracking-widest">{item.step}</div>
                <h4 className="text-white font-bold mb-2 text-sm">{item.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Foundation */}
      <section className="py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6 uppercase">Scientific Foundation</h2>
            <p className="text-xl text-slate-400">
              BioClean builds on known microbial plastic-degrading mechanisms, optimized for industrial sludge environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="p-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.02]">
                <h3 className="text-2xl font-bold text-emerald-400 mb-4">PET Degradation</h3>
                <p className="text-slate-300 mb-4">
                  <span className="italic font-semibold">Ideonella sakaiensis</span> produces specialized enzymes:
                </p>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li className="flex gap-2"><span className="text-emerald-500">●</span> <strong>PETase:</strong> Initiates polymer chain breakdown.</li>
                  <li className="flex gap-2"><span className="text-emerald-500">●</span> <strong>MHETase:</strong> Degrades intermediates into terephthalic acid and ethylene glycol.</li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl border border-teal-500/20 bg-teal-500/[0.02]">
                <h3 className="text-2xl font-bold text-teal-400 mb-4">Polyethylene Interaction</h3>
                <p className="text-slate-300 mb-4">
                  PE is resistant due to its C–C backbone, but BioClean targets structural weakening:
                </p>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li className="flex gap-2"><span className="text-teal-500">●</span> <strong>Streptomyces:</strong> Oxidative and enzymatic activity against synthetic polymers.</li>
                  <li className="flex gap-2"><span className="text-teal-500">●</span> <strong>Consortia:</strong> Microbial synergy enhances degradation over time.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Architecture */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Reactor Type', val: 'Aerated STR' },
                  { label: 'Temp Range', val: '35°C - 37°C' },
                  { label: 'pH Stability', val: '7.0 - 8.0' },
                  { label: 'Monitoring', val: 'Real-time Sensors' },
                ].map((spec, i) => (
                  <div key={i} className="p-6 glass-card border-white/5">
                    <div className="text-xs text-slate-500 uppercase mb-1">{spec.label}</div>
                    <div className="text-lg font-bold text-white">{spec.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold text-white tracking-tighter mb-8 uppercase">Engineering Architecture</h2>
              <p className="text-slate-400 text-lg mb-8">
                The BioClean module is a controlled biological treatment chamber designed for integration upstream of anaerobic digestion.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400 font-bold">1</div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Sludge Diversion</h4>
                    <p className="text-xs text-slate-500">Diverted from thickener without flow disruption.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400 font-bold">2</div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Degradation Phase</h4>
                    <p className="text-xs text-slate-500">Optimized enzymatic hydrolysis in aerated chamber.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400 font-bold">3</div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Energy Recovery</h4>
                    <p className="text-xs text-slate-500">Transfer to anaerobic digester for biogas recovery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Roadmap */}
      <section className="py-32 bg-emerald-500/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white tracking-tighter mb-16 text-center uppercase">Implementation Roadmap</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { phase: 'Phase 1', title: 'Laboratory Validation', desc: 'Controlled sludge trials, polymer degradation measurement, and enzyme activity confirmation.' },
              { phase: 'Phase 2', title: 'Pilot-Scale Deployment', desc: 'Installation at partner WWTP, performance monitoring, and parameter optimization.' },
              { phase: 'Phase 3', title: 'Scaled Integration', desc: 'Modular rollout, performance benchmarking, and continuous system improvement.' },
            ].map((item, i) => (
              <div key={i} className="p-8 glass-card relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 text-4xl font-bold text-white/5 group-hover:text-emerald-500/10 transition-colors">{i + 1}</div>
                <div className="text-emerald-500 font-mono text-xs font-bold mb-4 uppercase tracking-widest">{item.phase}</div>
                <h4 className="text-xl font-bold text-white mb-4">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Limitations */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8 uppercase tracking-tight">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {[
                  { q: 'Is this genetically modified bacteria?', a: 'No. The system uses naturally occurring strains unless future regulatory approval enables enhancements.' },
                  { q: 'Does it replace current treatment?', a: 'No. It integrates as a modular addition to existing WWTP infrastructure.' },
                  { q: 'Is polyethylene fully degraded?', a: 'Not completely. Reduction and structural weakening are the primary goals under practical time constraints.' },
                  { q: 'Will this increase complexity?', a: 'Minimal. The module is automated and sensor-driven for low-touch operation.' },
                ].map((faq, i) => (
                  <div key={i} className="p-6 bg-white/[0.02] rounded-xl border border-white/5">
                    <h4 className="text-white font-bold text-sm mb-2">Q: {faq.q}</h4>
                    <p className="text-slate-500 text-sm">A: {faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="p-8 border border-red-500/20 bg-red-500/[0.02] rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-4 uppercase flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-500" />
                  Responsible Framing
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  BioClean does not claim instant microplastic elimination or full mineralization of all polymers. The objective is measurable reduction before environmental redistribution.
                </p>
                <p className="text-slate-500 text-xs italic">
                  Responsible innovation requires realistic expectations and data-driven accountability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact & Benefits */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white tracking-tighter mb-16 text-center uppercase">Impact & Benefits</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-emerald-400 font-bold mb-4 uppercase tracking-widest text-sm">Environmental</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>• Reduced microplastic load in soils</li>
                <li>• Lower long-term ecological persistence</li>
                <li>• Improved soil safety profile</li>
              </ul>
            </div>
            <div>
              <h4 className="text-teal-400 font-bold mb-4 uppercase tracking-widest text-sm">Economic</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>• Reduced sludge disposal costs</li>
                <li>• Increased value of biosolids</li>
                <li>• Additional biogas yield potential</li>
              </ul>
            </div>
            <div>
              <h4 className="text-blue-400 font-bold mb-4 uppercase tracking-widest text-sm">Infrastructure</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>• Compatible with existing plants</li>
                <li>• Modular deployment</li>
                <li>• Scalable implementation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Summary */}
      <section className="py-32 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-card p-12">
            <h2 className="text-2xl font-bold text-white mb-8 uppercase tracking-tight">Technical Summary (For Engineers)</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              BioClean is a controlled aerobic bioreactor module designed to treat microplastic-containing sludge prior to anaerobic digestion. The system maintains optimized environmental conditions to support plastic-degrading microbial strains. Polymer breakdown products are subsequently co-digested in existing anaerobic systems, contributing to biogas production.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">Laboratory Validation</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">Pilot-Scale Testing</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">Incremental Scaling</span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-tighter uppercase">The Future of Sludge Management</h2>
          <p className="text-xl text-slate-400 leading-relaxed italic">
            "Responsible wastewater treatment must address the persistence of plastics in biosolids before they reach soil ecosystems. BioClean advances infrastructure from separation-based management to degradation-based remediation."
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#050a0f]" />
            </div>
            <span className="text-lg font-bold tracking-tighter text-white uppercase">BioClean</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm text-slate-600">
            © 2025 BioClean Technologies. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

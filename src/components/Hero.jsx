import React, { useState } from 'react';
import { Sparkles, ShoppingBag, CheckCircle2, BookOpen, HelpCircle, ArrowRight, ShieldCheck, Zap, Smile, Heart, MessageSquare, User } from 'lucide-react';

export default function LandingPage() {
  const portfolioItems = [
    {
      id: 1,
      cover: '/1.png',
      title: 'Cozy & Minimalist Life',
      category: 'Bold & Easy Style',
      pages: ['/2.png', '/3.png', '/4.png']
    },
    {
      id: 2,
      cover: '/2.png',
      title: 'Stress Relief Flowers',
      category: 'Adult Self-Care',
      pages: ['/1.png', '/3.png', '/4.png']
    },
    {
      id: 3,
      cover: '/3.png',
      title: 'Cute Kawaii Animals',
      category: 'Kids & Teens Niche',
      pages: ['/1.png', '/2.png', '/4.png']
    },
    {
      id: 4,
      cover: '/4.png',
      title: 'Spooky Halloween Pack',
      category: 'Seasonal Best-Seller',
      pages: ['/1.png', '/2.png', '/3.png']
    },
    {
      id: 5,
      cover: '/5.png',
      title: 'Premium Nurse Life',
      category: 'Profession Niche',
      pages: ['/2.png', '/3.png', '/6.png']
    },
    {
      id: 6,
      cover: '/6.png',
      title: 'Cozy Coffee Shop',
      category: 'Mindfulness',
      pages: ['/1.png', '/4.png', '/8.png']
    },
    {
      id: 7,
      cover: '/8.png',
      title: 'Ocean Wonders Worlds',
      category: 'Nature & Sea Life',
      pages: ['/2.png', '/5.png', '/6.png']
    }
  ];

  const infiniteCovers = [...portfolioItems, ...portfolioItems];
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/60 via-white to-pink-50/50 text-slate-800 font-sans antialiased selection:bg-pink-500 selection:text-white">
      
      {/* ==========================================
          1. HERO SECTION
          ========================================== */}
      <section className="relative py-16 px-6 overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute top-10 left-10 text-yellow-400/40 animate-pulse pointer-events-none">
          <Sparkles size={40} />
        </div>
        <div className="absolute bottom-10 right-10 text-indigo-400/40 animate-bounce pointer-events-none">
          <Sparkles size={32} />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center w-full relative z-10">
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-pink-100 border border-pink-200 px-4 py-1.5 rounded-full shadow-sm">
              <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">
                🚀 High-Quality KDP & Etsy Ready Interiors
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              Premium <br />
              <span className="bg-gradient-to-r from-pink-500 to-indigo-600 bg-clip-text text-transparent">
                Bold & Easy
              </span> <br />
              Coloring Books
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-md">
              Looking to launch a unique "Bold & Easy" or complex Adult Coloring Book for your Amazon KDP or Etsy shop? You've come to the right place!
            </p>

            <div className="pt-2">
              <a 
                href="https://www.fiverr.com/users/jijikjj/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-base hover:opacity-95 transition-all shadow-lg shadow-pink-500/20 active:scale-[0.98] group"
              >
                <ShoppingBag size={20} />
                Order on Fiverr
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative w-full overflow-hidden py-4 mask-gradient">
            <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] items-center">
              {infiniteCovers.map((item, index) => (
                <div 
                  key={`hero-cover-${index}`} 
                  className="w-[280px] md:w-[320px] bg-white p-2 rounded-2xl shadow-xl border border-slate-200/80 flex-shrink-0 transition-transform duration-300 hover:scale-105 overflow-hidden group/hero"
                >
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                    <img 
                      src={item.cover} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover/hero:opacity-0"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-300 flex items-center bg-slate-50 overflow-hidden">
                      <div className="flex gap-3 px-2 w-max animate-revealReverse">
                        {[...item.pages, ...item.pages].map((pSrc, pIdx) => (
                          <img 
                            key={`hero-p-${pIdx}`} 
                            src={pSrc} 
                            alt="Interior preview" 
                            className="h-[120px] w-auto aspect-[1/1] object-cover bg-white rounded-lg shadow-md border border-slate-200"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          2. NEW: ABOUT ME & GIG PRESENTATION
          ========================================== */}
      <section className="py-16 px-6 bg-gradient-to-r from-pink-50 via-white to-purple-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm text-center space-y-4">
            <div className="w-24 h-24 bg-gradient-to-tr from-pink-500 to-indigo-600 rounded-full mx-auto flex items-center justify-center text-white shadow-md">
              <User size={44} />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">Professional Coloring Designer</h3>
              <p className="text-xs text-slate-500 font-medium">Top KDP & Etsy Specialist</p>
            </div>
            <div className="bg-red-50 border border-red-200 p-3 rounded-xl text-left">
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 animate-pulse">
                ⚠️ /!\ MESSAGE ME BEFORE ANY ORDER, FREE DIAGNOSIS /!\
              </p>
            </div>
            <a 
              href="https://www.fiverr.com/users/jijikjj/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-slate-800 transition-colors"
            >
              <MessageSquare size={14} /> Contact Me on Fiverr
            </a>
          </div>

          <div className="md:col-span-8 space-y-6 text-left">
            <span className="text-xs font-extrabold tracking-widest text-pink-600 uppercase">Gig Overview</span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">Turn Your Vision Into a Market Best-Seller</h2>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              I will turn your themes, ideas, or niches into high-quality, professional coloring pages tailored for your target audience. Whether you want minimalist thick-lined designs or detailed artistic layouts, I will ensure your book stands out in the marketplace.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500" /> What You Will Receive
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 font-medium">
                  <li className="flex items-center gap-1.5">✓ Premium High-Res Designs (KDP & Etsy optimized)</li>
                  <li className="flex items-center gap-1.5">✓ Clean, Print-Ready PDF Files (Ready to upload)</li>
                  <li className="flex items-center gap-1.5">✓ Full Commercial Use Rights Included</li>
                  <li className="flex items-center gap-1.5">✓ Fast Turnaround & Smooth Communication</li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" /> How It Works
                </h4>
                <ol className="space-y-2 text-xs text-slate-600 font-medium list-decimal list-inside">
                  <li>Send me a message with your topic & style preferences.</li>
                  <li>I will craft custom designs following your guide.</li>
                  <li>Receive your flawless files ready for publishing!</li>
                </ol>
              </div>
            </div>

            <p className="text-xs italic text-slate-500 bg-slate-50 p-3 rounded-lg border-l-2 border-indigo-500">
              <strong>Important Note:</strong> Please contact me directly before placing an order if your project involves highly complex, niche-specific, or sensitive themes. Let's discuss your vision first to make sure everything aligns perfectly before we begin!
            </p>
          </div>

        </div>
      </section>

      {/* ==========================================
          3. PORTFOLIO GALLERY (WITH HOVER PEEK EFFECT)
          ========================================== */}
      <section className="py-20 px-6 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-black tracking-widest text-indigo-600 uppercase">Interactive Showcase</span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">Explore My Portfolio Covers</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base">
            Hover over any book to peek inside and see the premium ready-to-print interior pages moving left to right.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
            {portfolioItems.slice(0, 4).map((item) => (
              <div key={item.id} className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group/card">
                <div className="h-[200px] bg-slate-50 overflow-hidden relative flex items-center justify-center">
                  <img 
                    src={item.cover} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-opacity duration-300 group-hover/card:opacity-0" 
                  />
                  <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center bg-stone-50 overflow-hidden">
                    <div className="flex gap-4 px-2 w-max animate-revealReverse">
                      {[...item.pages, ...item.pages].map((pageSrc, pageIdx) => (
                        <div key={`gallery-p-${pageIdx}`} className="h-[140px] aspect-[3/4] bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden flex-shrink-0">
                          <img src={pageSrc} alt="Interior look" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-slate-900/80 text-white font-bold text-[10px] px-2 py-1 rounded-md pointer-events-none transition-opacity group-hover/card:opacity-0">
                    Hover to Peek Inside 🔍
                  </div>
                </div>
                <div className="p-4 text-left border-t border-slate-100 bg-white">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-pink-600">{item.category}</span>
                  <h4 className="font-bold text-slate-900 mt-0.5 text-sm">{item.title}</h4>
                  <div className="flex items-center justify-between mt-4 pt-2 border-t border-slate-50 text-xs text-slate-500">
                    <span className="flex items-center gap-1">300 DPI Quality</span>
                    <span className="text-emerald-600 font-bold">KDP Standard</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          4. BENEFITS
          ========================================== */}
      <section className="py-20 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">Why Publishers Choose My Service</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Get flawless publication-ready assets crafted specifically to pass Amazon KDP guidelines with flying colors.
          </p>

          <div className="grid md:grid-cols-3 gap-8 pt-12 text-left">
            {[
              { icon: <ShieldCheck size={28} className="text-pink-500" />, title: "Full Commercial Rights", desc: "Publish seamlessly across Amazon KDP, Etsy, or IngramSpark. You maintain 100% ownership and royalties of your books." },
              { icon: <Zap size={28} className="text-amber-500" />, title: "Print-Ready PDF Delivery", desc: "Crisp vector files prepared at 300 DPI with immaculate margins and bleed setup. No formatting headaches anymore." },
              { icon: <Smile size={28} className="text-indigo-500" />, title: "In-Demand Clean Artwork", desc: "Bold, trendy outline styles (Hygge aesthetic, clean mandalas) optimized for premium customer satisfaction." }
            ].map((feat, i) => (
              <div key={i} className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          5. FIVERR GIG PRICING PACKAGES
          ========================================== */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl max-w-6xl mx-auto my-10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-10 -translate-y-10 text-white/5 pointer-events-none">
          <BookOpen size={300} />
        </div>
        
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-black">Flexible Fiverr Pricing Packages</h2>
          <p className="text-indigo-200 text-sm">Transparent packages tailored perfectly to fit your budget and launch schedule.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch relative z-10">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-400">Starter</span>
              <h3 className="text-xl font-bold mt-1">Basic Package</h3>
              <p className="text-4xl font-black my-4">$10</p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> 5 Custom Coloring Pages</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> High-Resolution (300 DPI)</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> Commercial Use License</li>
              </ul>
            </div>
            <a href="https://www.fiverr.com/users/jijikjj/" target="_blank" rel="noopener noreferrer" className="mt-8 block text-center bg-white text-slate-900 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors text-sm">Order Basic</a>
          </div>

          <div className="bg-gradient-to-b from-pink-500/20 to-indigo-500/20 border-2 border-pink-500 p-8 rounded-2xl flex flex-col justify-between relative transform md:-translate-y-4 shadow-2xl">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">Best Value</div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-400">Most Popular</span>
              <h3 className="text-xl font-bold mt-1">Standard Package</h3>
              <p className="text-4xl font-black my-4">$65</p>
              <ul className="space-y-3 text-sm text-slate-100">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> 30 Original Coloring Pages</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> 1 Premium Book Cover Design</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> Print-Ready Upload PDF</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> Commercial Rights Included</li>
              </ul>
            </div>
            <a href="https://www.fiverr.com/users/jijikjj/" target="_blank" rel="noopener noreferrer" className="mt-8 block text-center bg-pink-500 text-white py-3 rounded-xl font-bold hover:bg-pink-600 transition-colors text-sm shadow-lg shadow-pink-500/30">Order Standard</a>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-400">Full Business Pack</span>
              <h3 className="text-xl font-bold mt-1">Premium Package</h3>
              <p className="text-4xl font-black my-4">$100</p>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> 50 Elite Coloring Pages</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> 1 Stunning KDP Book Cover</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> Source Vector Files (AI/EPS)</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" /> Unlimited Revisions</li>
              </ul>
            </div>
            <a href="https://www.fiverr.com/users/jijikjj/" target="_blank" rel="noopener noreferrer" className="mt-8 block text-center bg-white text-slate-900 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors text-sm">Order Premium</a>
          </div>
        </div>

        <p className="text-center text-xs text-indigo-300 mt-8 flex items-center justify-center gap-1.5">
          <Heart size={12} className="text-pink-400" /> Need custom niche keywords or amounts? Message me directly on Fiverr for a custom order!
        </p>
      </section>

      {/* ==========================================
          6. FAQ
          ========================================== */}
      <section className="py-16 px-6 bg-slate-50/40">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center space-y-2 mb-10">
            <h2 className="text-3xl font-black text-slate-900 flex items-center justify-center gap-2">
              <HelpCircle className="text-pink-500" /> Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm">Everything you need to know about my delivery files.</p>
          </div>

          <div className="space-y-3">
            {[
              { q: "What format will I receive my designs in?", a: "Final coloring interiors are delivered as a print-ready compilation PDF tailored for Amazon KDP specifications. You also get high-resolution transparent PNG/JPG individual files (300 DPI)." },
              { q: "Can I safely resell these books on Amazon KDP?", a: "Yes, absolutely! Once your Fiverr order is complete, you receive an absolute commercial license. You can upload the designs and safely keep 100% of the profits." },
              { q: "Do you accept custom niching requests?", a: "Definitely. I specialize in custom niche discovery. Send me a quick message on Fiverr before buying with your main idea (e.g., specific animals, positive affirmations, holidays) and I will craft an exclusive custom bundle for you." }
            ].map((faq, i) => (
              <div key={i} className="bg-white border border-slate-200/80 rounded-xl overflow-hidden transition-all">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full text-left p-5 font-bold text-sm md:text-base text-slate-900 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`text-xl transform transition-transform ${openFaq === i ? 'rotate-180 text-pink-500' : 'text-slate-400'}`}>▼</span>
                </button>
                {openFaq === i && (
                  <div className="p-5 pt-0 text-slate-600 text-sm border-t border-slate-50 leading-relaxed bg-slate-50/30">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          7. FOOTER
          ========================================== */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 text-center text-xs space-y-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-2 text-white font-black text-base tracking-tight">
            <span className="bg-gradient-to-r from-pink-500 to-yellow-400 w-3 h-3 rounded-full" />
            Coloring Book Space
          </div>
          <div className="flex gap-6 font-medium">
            <a href="https://www.fiverr.com/users/jijikjj/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Fiverr Shop</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Me</a>
          </div>
        </div>
        <p>© 2026 Coloring Book Space. Strategically designed for ambitious KDP Publishers & Sellers.</p>
      </footer>
    </div>
  );
}
import { useState } from 'react';

const SUGGESTIONS = [
  'Cosmetic smile design',
  'Dental implants consultation',
  'Teeth whitening options',
  'Orthodontic assessment',
  'Preventive dental checkup',
];

export function HeroSection() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 pt-16 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-to-br from-[#10B981]/[0.03] to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(19,18,17,0.06)] to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
        {/* Badge */}
        <div className="animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F4F0] border border-[rgba(19,18,17,0.05)] text-xs font-medium text-[#6B6966] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            Riyadh, Saudi Arabia — Now Accepting New Patients
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-fluid-hero text-[#141312] animate-fade-in-up opacity-0 delay-100" style={{ animationFillMode: 'forwards' }}>
          Precision Dentistry,
          <br />
          <span className="text-[#10B981]">Reimagined.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-fluid-sub text-[#6B6966] max-w-xl mx-auto animate-fade-in-up opacity-0 delay-200" style={{ animationFillMode: 'forwards' }}>
          Where clinical excellence meets compassionate care. 
          World-class dental treatments tailored to your unique smile architecture.
        </p>

        {/* Claude-Inspired Search Bar */}
        <div className="animate-fade-in-up opacity-0 delay-300" style={{ animationFillMode: 'forwards' }}>
          <div className={`search-clinical max-w-2xl mx-auto p-1 ${focused ? 'ring-0' : ''}`}>
            <div className="flex items-center gap-3 px-4 py-3">
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={focused ? '#10B981' : '#A8A6A3'} 
                strokeWidth="1.5" 
                className="flex-shrink-0 transition-colors"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="What dental care or specialist consultation are you looking for today?"
                className="flex-1 bg-transparent border-none outline-none text-[15px] text-[#141312] placeholder-[#A8A6A3] font-body"
                aria-label="Search dental services"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded hover:bg-[#F5F4F0] transition-colors"
                  aria-label="Clear search"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8A6A3" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              )}
              <button className="btn-primary px-5 py-2.5 text-sm whitespace-nowrap hidden sm:block">
                Find Treatment
              </button>
            </div>
          </div>

          {/* Quick Suggestions */}
          {!query && (
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="px-3.5 py-1.5 text-xs font-medium text-[#6B6966] bg-white border border-[rgba(19,18,17,0.06)] rounded-full hover:border-[#10B981]/30 hover:text-[#10B981] transition-all hover:bg-[#F5F4F0]/50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="animate-fade-in-up opacity-0 delay-400 pt-4" style={{ animationFillMode: 'forwards' }}>
          <div className="flex items-center justify-center gap-8 text-sm text-[#A8A6A3]">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#10B981" stroke="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>15+ Years Experience</span>
            </div>
            <div className="w-px h-4 bg-[rgba(19,18,17,0.08)]" />
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#10B981" stroke="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Board-Certified Specialists</span>
            </div>
            <div className="w-px h-4 bg-[rgba(19,18,17,0.08)] hidden sm:block" />\n            <div className="flex items-center gap-2 hidden sm:flex">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#10B981" stroke="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>5000+ Smiles Transformed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in opacity-0 delay-500" style={{ animationFillMode: 'forwards' }}>
        <div className="w-6 h-10 rounded-full border-2 border-[rgba(19,18,17,0.1)] flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-[#10B981] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
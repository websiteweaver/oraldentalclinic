import { useRef, useCallback } from 'react';
import type { MouseEvent } from 'react';

interface Treatment {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  span?: string;
  accent?: string;
}

const TREATMENTS: Treatment[] = [
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Artistic smile transformations using digital smile design and premium ceramic materials.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    features: ['Veneers & Lumineers', 'Digital Smile Design', 'Teeth Whitening', 'Gum Contouring'],
    span: 'col-span-1 md:col-span-2',
    accent: '#10B981',
  },
  {
    id: 'implants',
    title: 'Implantology',
    description: 'Titanium and zirconia implant solutions with guided surgical precision.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="3"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="10" y1="16" x2="14" y2="16"/>
        <line x1="9" y1="19" x2="15" y2="19"/>
        <line x1="10" y1="22" x2="14" y2="22"/>
      </svg>
    ),
    features: ['Single Tooth Implants', 'All-on-4 Solutions', 'Bone Grafting', 'Immediate Loading'],
    accent: '#059669',
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    description: 'Modern alignment solutions from clear aligners to lingual braces.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="8" rx="2"/>
        <line x1="7" y1="8" x2="7" y2="16"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="17" y1="8" x2="17" y2="16"/>
      </svg>
    ),
    features: ['Invisalign Clear Aligners', 'Ceramic Braces', 'Lingual Braces', 'Retainers'],
    accent: '#047857',
  },
  {
    id: 'preventive',
    title: 'Preventive Care',
    description: 'Comprehensive hygiene programs designed to preserve your natural dentition.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    features: ['Deep Cleaning', 'Fluoride Treatments', 'Sealants', 'Oral Cancer Screening'],
    span: 'col-span-1 md:col-span-2',
    accent: '#065F46',
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Gentle, child-friendly care creating positive dental experiences from the first tooth.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="5"/>
        <path d="M3 21v-2a7 7 0 0114 0v2"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    features: ['First Visit Programs', 'Sealants & Fluoride', 'Habit Counseling', 'Growth Monitoring'],
    accent: '#064E3B',
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Same-day emergency appointments for acute dental trauma and pain management.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    features: ['Same-Day Appointments', 'Pain Management', 'Trauma Repair', 'Root Canal Therapy'],
    accent: '#DC2626',
  },
];

function BentoCard({ treatment }: { treatment: Treatment }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--mouse-x', `${x}%`);
    cardRef.current.style.setProperty('--mouse-y', `${y}%`);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`bento-spotlight card-clinical p-7 md:p-8 ${treatment.span || ''} relative z-0`}
    >
      <div className="relative z-10 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${treatment.accent}10`, color: treatment.accent }}
          >
            {treatment.icon}
          </div>
          <span 
            className="text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md"
            style={{ backgroundColor: `${treatment.accent}08`, color: treatment.accent }}
          >
            Specialty
          </span>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <h3 className="font-display text-xl font-medium text-[#141312] leading-tight">
            {treatment.title}
          </h3>
          <p className="text-sm text-[#6B6966] leading-relaxed">
            {treatment.description}
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
          {treatment.features.map((feature) => (
            <span
              key={feature}
              className="text-xs px-3 py-1.5 rounded-md bg-[#F5F4F0] text-[#6B6966] font-medium border border-[rgba(19,18,17,0.03)]"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button className="group inline-flex items-center gap-2 text-sm font-medium text-[#141312] hover:text-[#10B981] transition-colors mt-2">
          Learn more about {treatment.title.toLowerCase()}
          <svg 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            className="transition-transform group-hover:translate-x-0.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export function TreatmentGrid() {
  return (
    <section id="treatments" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981] mb-2">
            Treatment Matrices
          </span>
          <h2 className="font-display text-fluid-head text-[#141312]">
            Comprehensive Care,
            <br />
            <span className="text-[#6B6966]">Precision Delivered.</span>
          </h2>
          <p className="text-[#6B6966] text-base leading-relaxed">
            Our multidisciplinary team combines artistry with evidence-based protocols 
            to deliver exceptional outcomes across every dental specialty.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TREATMENTS.map((treatment) => (
            <BentoCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </div>
    </section>
  );
}
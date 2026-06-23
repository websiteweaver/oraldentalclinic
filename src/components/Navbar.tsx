import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Book Visit', href: '#appointment' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBFBFA]/90 backdrop-blur-xl border-b border-[rgba(19,18,17,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-[#10B981] flex items-center justify-center transition-transform group-hover:scale-105">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a6 6 0 0 0-6 6v4c0 3.5 2 6.5 5 7.5V21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.5c3-1 5-4 5-7.5V8a6 6 0 0 0-6-6z"/>
            </svg>
          </div>
          <span className="font-display text-lg font-medium text-[#141312] tracking-tight">
            Oral Dental
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#6B6966] hover:text-[#141312] transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
          <a href="#appointment" className="btn-primary px-5 py-2.5 text-sm">
            Schedule Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 -mr-2 rounded-lg hover:bg-[#F5F4F0] transition-colors"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FBFBFA]/95 backdrop-blur-xl border-b border-[rgba(19,18,17,0.05)] animate-fade-in">
          <div className="px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-[#6B6966] hover:text-[#141312] font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              onClick={() => setMobileOpen(false)}
              className="btn-primary block text-center px-5 py-3 mt-2"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
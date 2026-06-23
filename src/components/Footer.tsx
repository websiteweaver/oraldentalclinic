export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#141312] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#10B981] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a6 6 0 0 0-6 6v4c0 3.5 2 6.5 5 7.5V21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.5c3-1 5-4 5-7.5V8a6 6 0 0 0-6-6z"/>
                </svg>
              </div>
              <span className="font-display text-lg font-medium tracking-tight">
                Oral Dental Clinics
              </span>
            </div>
            <p className="text-sm text-[#9A9895] leading-relaxed max-w-sm">
              Delivering world-class dental care in Riyadh since 2009. 
              Our commitment to clinical excellence and patient comfort defines everything we do.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='28' viewBox='0 0 80 28'%3E%3Crect width='80' height='28' rx='4' fill='%232D2D2D'/%3E%3Ctext x='40' y='18' text-anchor='middle' fill='%239A9895' font-family='system-ui' font-size='10'%3ESFDA Approved%3C/text%3E%3C/svg%3E"
                alt="SFDA Approved"
                className="h-7 rounded opacity-70 hover:opacity-100 transition-opacity"
              />
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='28' viewBox='0 0 80 28'%3E%3Crect width='80' height='28' rx='4' fill='%232D2D2D'/%3E%3Ctext x='40' y='18' text-anchor='middle' fill='%239A9895' font-family='system-ui' font-size='10'%3EISO Certified%3C/text%3E%3C/svg%3E"
                alt="ISO Certified"
                className="h-7 rounded opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E4E2DC]">
              Services
            </h5>
            <ul className="space-y-2.5">
              {[ 'Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Pediatric Care', 'Emergency Services'].map((item) => (
                <li key={item}>
                  <a href="#treatments" className="text-sm text-[#9A9895] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E4E2DC]">
              Contact
            </h5>
            <ul className="space-y-3">
              <li>
                <a href="tel:+966112345678" className="text-sm text-[#9A9895] hover:text-white transition-colors flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  +966 11 234 5678
                </a>
              </li>
              <li>
                <a href="mailto:info@oraldental.sa" className="text-sm text-[#9A9895] hover:text-white transition-colors flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M22 6l-10 7L2 6"/>
                  </svg>
                  info@oraldental.sa
                </a>
              </li>
              <li className="text-sm text-[#9A9895] flex items-start gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 flex-shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                King Fahd Rd, Olaya<br />Riyadh, KSA
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6B6966]">
            © {currentYear} Oral Dental Clinics. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-[#6B6966] hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-[#6B6966] hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-[#6B6966] hover:text-white transition-colors">
              HIPAA Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
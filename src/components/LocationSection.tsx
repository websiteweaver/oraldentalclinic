export function LocationSection() {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.684!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sen!2ssa!4v1234567890";

  return (
    <section id="location" className="py-32 px-6 bg-[#F5F4F0] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(19,18,17,0.08)] to-transparent" aria-hidden="true" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981] mb-2">
            Find Us
          </span>
          <h2 className="font-display text-fluid-head text-[#141312]">
            Visit Our Clinic
          </h2>
          <p className="text-[#6B6966] text-base leading-relaxed">
            Located in the heart of Riyadh, our state-of-the-art facility is designed 
            for your comfort and convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Map Embed */}
          <div className="lg:col-span-3 card-clinical overflow-hidden min-h-[420px]">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Oral Dental Clinics Location - Riyadh"
              className="grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Contact Info Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Address Card */}
            <div className="card-clinical p-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-[#141312] text-sm mb-1">Address</h4>
                  <p className="text-sm text-[#6B6966] leading-relaxed">
                    King Fahd Road, Olaya District<br />
                    Riyadh, Kingdom of Saudi Arabia<br />
                    P.O. Box 12345
                  </p>
                </div>
              </div>

              <div className="h-px bg-[rgba(19,18,17,0.06)]" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-[#141312] text-sm mb-1">Phone</h4>
                  <a href="tel:+966112345678" className="text-sm text-[#10B981] hover:underline block">
                    +966 11 234 5678
                  </a>
                  <a href="tel:+966501234567" className="text-sm text-[#10B981] hover:underline block mt-0.5">
                    +966 50 123 4567 (WhatsApp)
                  </a>
                </div>
              </div>

              <div className="h-px bg-[rgba(19,18,17,0.06)]" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-[#141312] text-sm mb-1">Working Hours</h4>
                  <div className="text-sm text-[#6B6966] space-y-1">
                    <div className="flex justify-between gap-6">
                      <span>Saturday – Thursday</span>
                      <span className="text-[#141312] font-medium">09:00 – 21:00</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span>Friday</span>
                      <span className="text-[#141312] font-medium">16:00 – 21:00</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span>Emergency Line</span>
                      <span className="text-[#10B981] font-medium">24/7 Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://maps.google.com/?q=Oral+Dental+Clinics+Riyadh"
                target="_blank"
                rel="noopener noreferrer"
                className="card-clinical p-4 flex flex-col items-center gap-2 hover:border-[#10B981]/30 group transition-all"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
                  <polygon points="3,11 22,2 13,21 11,13 3,11"/>
                </svg>
                <span className="text-xs font-medium text-[#6B6966] group-hover:text-[#141312] transition-colors">Directions</span>
              </a>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="card-clinical p-4 flex flex-col items-center gap-2 hover:border-[#10B981]/30 group transition-all"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#10B981" className="group-hover:scale-110 transition-transform">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="text-xs font-medium text-[#6B6966] group-hover:text-[#141312] transition-colors">WhatsApp</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="card-clinical p-5">
              <p className="text-xs font-medium text-[#6B6966] uppercase tracking-wider mb-3">Follow @oraldental</p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/oraldental"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#F5F4F0] flex items-center justify-center hover:bg-[#E4E2DC] transition-colors group"
                  aria-label="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6966" strokeWidth="1.5" className="group-hover:stroke-[#141312] transition-colors">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                <a
                  href="https://twitter.com/oraldental"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#F5F4F0] flex items-center justify-center hover:bg-[#E4E2DC] transition-colors group"
                  aria-label="Twitter/X"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6966" strokeWidth="1.5" className="group-hover:stroke-[#141312] transition-colors">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46L20 4"/>
                  </svg>
                </a>
                <a
                  href="https://snapchat.com/add/oraldental"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#F5F4F0] flex items-center justify-center hover:bg-[#E4E2DC] transition-colors group"
                  aria-label="Snapchat"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6966" strokeWidth="1.5" className="group-hover:stroke-[#141312] transition-colors">
                    <path d="M12 2C8 2 6 5 6 8c0 2 0 4-2 5 3 1 4 3 4 5 0 1 2 2 4 2s4-1 4-2c0-2 1-4 4-5-2-1-2-3-2-5 0-3-2-6-6-6z"/>
                  </svg>
                </a>
                <a
                  href="https://tiktok.com/@oraldental"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#F5F4F0] flex items-center justify-center hover:bg-[#E4E2DC] transition-colors group"
                  aria-label="TikTok"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6966" strokeWidth="1.5" className="group-hover:stroke-[#141312] transition-colors">
                    <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
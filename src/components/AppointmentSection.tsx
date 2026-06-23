import { useState, FormEvent } from 'react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const SERVICES = [
  'General Consultation',
  'Cosmetic Dentistry',
  'Dental Implants',
  'Orthodontics (Braces/Aligners)',
  'Teeth Whitening',
  'Dental Cleaning & Checkup',
  'Emergency Care',
  'Other',
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM',
];

const INITIAL_FORM: FormData = {
  name: '',
  phone: '',
  email: '',
  service: '',
  preferredDate: '',
  message: '',
};

export function AppointmentSection() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Please enter a valid name';
        break;
      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        if (!/^\+?[0-9\s\-()]{8,}$/.test(value)) return 'Enter a valid phone number';
        break;
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address';
        break;
      case 'service':
        if (!value) return 'Please select a service';
        break;
      default:
        break;
    }
    return undefined;
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleBlur = (name: string, value: string) => {
    const error = validateField(name, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: FormErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (['name', 'phone', 'email', 'service'].includes(key)) {
        const error = validateField(key, value);
        if (error) newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    setSelectedTime('');
  };

  if (submitted) {
    return (
      <section id="appointment" className="py-32 px-6 bg-[#F5F4F0]">
        <div className="max-w-xl mx-auto text-center">
          <div className="card-clinical p-12 space-y-6 animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-medium text-[#141312]">
                Appointment Request Confirmed
              </h3>
              <p className="text-[#6B6966]">
                Thank you, <strong>{formData.name}</strong>. Our team will contact you within 2 hours 
                during business hours to confirm your appointment details.
              </p>
            </div>
            <div className="pt-4 space-y-3">
              <div className="text-sm text-[#6B6966] space-y-1 bg-[#F5F4F0] rounded-lg p-4">
                <p><strong>Service:</strong> {formData.service}</p>
                {formData.preferredDate && <p><strong>Preferred Date:</strong> {formData.preferredDate}</p>}
                {selectedTime && <p><strong>Preferred Time:</strong> {selectedTime}</p>}
              </div>
              <button onClick={resetForm} className="btn-secondary px-6 py-2.5 text-sm">
                Book Another Appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="py-32 px-6 relative">
      {/* Background Accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[#10B981]/[0.02] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981] mb-2">
            Appointment Pipeline
          </span>
          <h2 className="font-display text-fluid-head text-[#141312]">
            Schedule Your Visit
          </h2>
          <p className="text-[#6B6966] text-base leading-relaxed">
            Complete the form below and our patient coordinator will confirm your appointment 
            within 2 hours during business hours.
          </p>
        </div>

        {/* Form Container */}
        <div className="card-clinical p-8 md:p-12 max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* Personal Information */}
            <div className="space-y-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6966] pb-1 border-b border-[rgba(19,18,17,0.06)]">
                Personal Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-sm font-medium text-[#141312]">
                    Full Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={(e) => handleBlur('name', e.target.value)}
                    placeholder="Ahmed Al-Rashid"
                    className={`field-clinical ${errors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-sm font-medium text-[#141312]">
                    Phone Number <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={(e) => handleBlur('phone', e.target.value)}
                    placeholder="+966 50 XXX XXXX"
                    className={`field-clinical ${errors.phone ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm font-medium text-[#141312]">
                  Email Address <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={(e) => handleBlur('email', e.target.value)}
                  placeholder="ahmed@example.com"
                  className={`field-clinical ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6966] pb-1 border-b border-[rgba(19,18,17,0.06)]">
                Service Selection
              </h4>
              <div className="space-y-1.5">
                <label htmlFor="service" className="block text-sm font-medium text-[#141312]">
                  Preferred Service <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  onBlur={(e) => handleBlur('service', e.target.value)}
                  className={`field-clinical appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23A8A6A3%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27/%3e%3c/svg%3e')] bg-no-repeat bg-[position:right_12px_center] bg-[length:16px] pr-10 ${errors.service ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
                >
                  <option value="">Select a service...</option>
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                    {errors.service}
                  </p>
                )}
              </div>
            </div>

            {/* Date & Time */}
            <div className="space-y-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6966] pb-1 border-b border-[rgba(19,18,17,0.06)]">
                Preferred Schedule
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="date" className="block text-sm font-medium text-[#141312]">
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="field-clinical cursor-pointer"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#141312]">
                    Preferred Time
                  </label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {TIME_SLOTS.slice(0, 6).map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-all ${
                          selectedTime === time
                            ? 'bg-[#10B981] text-white border-[#10B981]'
                            : 'bg-white text-[#6B6966] border-[rgba(19,18,17,0.08)] hover:border-[#10B981]/40'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {TIME_SLOTS.slice(6).map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-all ${
                          selectedTime === time
                            ? 'bg-[#10B981] text-white border-[#10B981]'
                            : 'bg-white text-[#6B6966] border-[rgba(19,18,17,0.08)] hover:border-[#10B981]/40'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>\n                </div>\n              </div>\n            </div>

            {/* Additional Message */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="block text-sm font-medium text-[#141312]">
                Additional Notes (Optional)
              </label>
              <textarea
                id="message"
                rows={3}
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Any specific concerns or questions..."
                className="field-clinical resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto px-10 py-3.5 text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Confirm Appointment
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
              <p className="text-xs text-[#A8A6A3] mt-3">
                By submitting, you agree to our privacy policy. Your data is encrypted and never shared.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
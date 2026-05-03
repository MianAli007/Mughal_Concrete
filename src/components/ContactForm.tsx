"use client";
import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-[96px] px-4 sm:px-8 lg:px-[165px]">
      <div className="max-w-[1110px] mx-auto">

        {/* Heading */}
        <div className="mb-10 sm:mb-14">
          <p className="text-[#ed1c24] text-[13px] font-bold uppercase tracking-widest mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
            Get In Touch
          </p>
          <h1 className="text-[#231f20] text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-tight" style={{ fontFamily: "Arial, sans-serif" }}>
            Contact <span className="text-[#ed1c24]">Us</span>
          </h1>
          <p className="text-[#58595b] text-[15px] sm:text-[16px] mt-3 max-w-[560px]" style={{ fontFamily: "Arial, sans-serif" }}>
            Have a question or want to learn more about our machines? Fill out the form below and our team will get back to you shortly.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left: Contact info */}
          <div className="flex flex-col gap-8 lg:w-[320px] shrink-0">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#ed1c24] flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className="text-[#231f20] text-[14px] font-bold mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Our Location</p>
                <p className="text-[#58595b] text-[14px]" style={{ fontFamily: "Arial, sans-serif" }}>
                  123 Industrial Zone, Lahore,<br />Punjab, Pakistan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#ed1c24] flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <p className="text-[#231f20] text-[14px] font-bold mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Phone</p>
                <p className="text-[#58595b] text-[14px]" style={{ fontFamily: "Arial, sans-serif" }}>+92 300 000 0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#ed1c24] flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p className="text-[#231f20] text-[14px] font-bold mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Email</p>
                <p className="text-[#58595b] text-[14px]" style={{ fontFamily: "Arial, sans-serif" }}>info@mughalconcrete.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#ed1c24] flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <p className="text-[#231f20] text-[14px] font-bold mb-1" style={{ fontFamily: "Arial, sans-serif" }}>Business Hours</p>
                <p className="text-[#58595b] text-[14px]" style={{ fontFamily: "Arial, sans-serif" }}>
                  Mon – Sat: 9:00 AM – 6:00 PM<br />Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="flex-1">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-[#ed1c24] flex items-center justify-center mb-5">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h2 className="text-[#231f20] text-[24px] font-bold mb-2" style={{ fontFamily: "Arial, sans-serif" }}>Message Sent!</h2>
                <p className="text-[#58595b] text-[15px]" style={{ fontFamily: "Arial, sans-serif" }}>
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="mt-8 bg-[#ed1c24] text-white text-[13px] font-bold uppercase px-8 py-3 hover:bg-[#c8151c] transition-colors"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name row */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                      First Name <span className="text-[#ed1c24]">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      placeholder="John"
                      className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] placeholder-[#b3b4b6] focus:outline-none focus:border-[#ed1c24] transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                      Last Name <span className="text-[#ed1c24]">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Doe"
                      className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] placeholder-[#b3b4b6] focus:outline-none focus:border-[#ed1c24] transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    />
                  </div>
                </div>

                {/* Email + Phone row */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                      Email Address <span className="text-[#ed1c24]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] placeholder-[#b3b4b6] focus:outline-none focus:border-[#ed1c24] transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+92 300 000 0000"
                      className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] placeholder-[#b3b4b6] focus:outline-none focus:border-[#ed1c24] transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                    Subject <span className="text-[#ed1c24]">*</span>
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] focus:outline-none focus:border-[#ed1c24] transition-colors bg-white appearance-none"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    <option value="" disabled>Select a subject</option>
                    <option value="Block Making Machine">Block Making Machine</option>
                    <option value="Paver Block Moulds">Paver Block Moulds</option>
                    <option value="Batching Plant">Batching Plant</option>
                    <option value="Wooden Block Pallets">Wooden Block Pallets</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="After-Sales Support">After-Sales Support</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#231f20] text-[13px] font-bold uppercase tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>
                    Message <span className="text-[#ed1c24]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project or inquiry..."
                    className="border border-[#dcdcde] px-4 py-3 text-[14px] text-[#231f20] placeholder-[#b3b4b6] focus:outline-none focus:border-[#ed1c24] transition-colors resize-none"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-[#ed1c24] text-white text-[13px] font-bold uppercase px-10 py-4 hover:bg-[#c8151c] transition-colors self-start"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

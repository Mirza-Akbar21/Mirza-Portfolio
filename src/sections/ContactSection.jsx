import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, MapPin, Send, CheckCircle2,
  AlertCircle, Sparkles, MessageSquare, ArrowRight, Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';
import MotionGraphics from '../components/MotionGraphics';
import { personalData } from '../data/personal';

const websiteTypes = [
  // Website Development
  "Business / Corporate Website",
  "E-Commerce Store (WooCommerce)",
  "Portfolio Website",
  "High-Converting Landing Page",
  "Custom Web Application (React/Next.js/Node.js/PHP)",
  "Web App / Dashboard / Admin Panel",
  "Website Redesign / Frontend Development",
  "Plugin / Theme Customization",

  // Technical Services
  "SEO & Speed Optimization",
  "API Integration & Automation",
  "Hosting / Domain / Website Migration",
  "Email Setup & Deliverability",
  "Hacked Website Recovery & Security",
  "Maintenance & Support",

  // Not Sure
  "Website Audit / Consultation",
  "Other / Custom Requirement"
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    websiteType: websiteTypes[0],
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please enter at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\+\-\(\)]{7,20}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide project details or remarks';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    const targetEmail = personalData.email || "akbarbaig610@gmail.com";
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "15af66f0-8093-4b16-b6d3-86881e8f544a";
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (web3FormsKey) {
        // Method 1: Web3Forms API (using FormData per official Web3Forms React integration)
        const payload = new FormData();
        payload.append("access_key", web3FormsKey);
        payload.append("name", formData.name);
        payload.append("email", formData.email);
        payload.append("phone", formData.phone);
        payload.append("website_type", formData.websiteType);
        payload.append("message", formData.message);
        payload.append("subject", `New Portfolio Inquiry from ${formData.name}`);
        payload.append("from_name", "Mirza Akbar Portfolio");

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: payload,
        });
        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || 'Failed to submit via Web3Forms');
        }
      } else if (serviceId && templateId && publicKey) {
        // Method 2: EmailJS
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            phone_number: formData.phone,
            website_type: formData.websiteType,
            message: formData.message,
            to_name: personalData.name,
            to_email: targetEmail,
            reply_to: formData.email,
          },
          publicKey
        );
      } else {
        // Method 3: FormSubmit AJAX (requires a live domain or activation; localhost is often blocked by FormSubmit)
        const payload = new FormData();
        payload.append("name", formData.name);
        payload.append("email", formData.email);
        payload.append("phone", formData.phone);
        payload.append("Website Type", formData.websiteType);
        payload.append("message", formData.message);
        payload.append("_subject", `New Project Inquiry from ${formData.name}`);
        payload.append("_template", "table");
        payload.append("_captcha", "false");

        const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: payload,
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false || result.success === "false") {
          throw new Error(
            result.message ||
              "Email relay requires VITE_WEB3FORMS_ACCESS_KEY (or EmailJS keys) in .env when testing on localhost."
          );
        }
      }

      // Success
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        websiteType: websiteTypes[0],
        message: ''
      });

      // Trigger purple & gold celebratory confetti
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#a78bfa', '#c4b5fd', '#7c3aed', '#ffffff', '#fbbf24']
      });

    } catch (err) {
      console.error('Email send failed:', err);
      setSubmitStatus('error');
      setErrorMessage(
        err?.message || err?.text || 'An unexpected error occurred while sending your message. Please reach out directly via WhatsApp or email.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-20 bg-dark-950 overflow-hidden">
      {/* Motion Graphics Backdrop */}
      <MotionGraphics variant="default" />
      {/* Glow Orbs */}
      <div className="glow-orb w-[500px] h-[500px] top-1/4 -right-40 bg-accent-violet/15" />
      <div className="glow-orb w-[450px] h-[450px] bottom-10 -left-40 bg-accent-primary/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 150 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-card gradient-border text-xs font-mono text-accent-light mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-accent-cyan" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-heading mb-4">
            Let's Build Something <span className="text-gradient-purple">Extraordinary</span>
          </h2>
          <p className="text-text-body text-sm sm:text-base leading-relaxed">
            Have a project in mind, need a consultation, or want to level up your existing web presence? Fill out the form or reach out directly.
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left Column: Contact Info & Graphic Elements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ type: 'spring', damping: 24, stiffness: 140 }}
            className="lg:col-span-5 space-y-6"
          >

            <div className="p-6 sm:p-8 rounded-2xl glass-card gradient-border relative overflow-hidden shadow-glow-sm">
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent-primary block mb-1">
                    Contact Channels
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-heading">
                    Direct Reachability
                  </h3>
                  <p className="text-xs sm:text-sm text-text-body mt-2">
                    Usually responding within 2 to 4 business hours.
                  </p>
                </div>

                {/* Email Info */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-dark-900 border border-accent-primary/20 flex items-center justify-center text-accent-light flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-text-muted block">Email Inquiry</span>
                    <a
                      href={`mailto:akbarbaig610@gmail.com`}
                      className="text-sm font-semibold text-text-heading hover:text-accent-light transition-colors"
                    >
                      akbarbaig610@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-dark-900 border border-accent-primary/20 flex items-center justify-center text-accent-light flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-text-muted block">Direct Phone & WhatsApp</span>
                    <a
                      href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-text-heading hover:text-accent-light transition-colors"
                    >
                      {personalData.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-dark-900 border border-accent-primary/20 flex items-center justify-center text-accent-light flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-text-muted block">Base of Operations</span>
                    <span className="text-sm font-semibold text-text-heading">
                      {personalData.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Geometric Corner Glow */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-violet/20 rounded-full blur-2xl pointer-events-none" />
            </div>

            {/* Quick Availability Badge Card */}
            <div className="p-6 rounded-2xl glass-card gradient-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div>
                  <span className="font-heading font-semibold text-sm text-text-heading block">
                    Available for Q4/Q1 Projects
                  </span>
                  <span className="text-xs text-text-muted">
                    Accepting new web builds and retainers
                  </span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ type: 'spring', damping: 24, stiffness: 140, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-10 rounded-2xl glass-card gradient-border shadow-glow-md relative">

              {/* Form Success Banner */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-emerald-300">
                        Inquiry Sent Successfully!
                      </h4>
                      <p className="text-xs text-emerald-200/90 mt-0.5">
                        Your message has been sent to <strong>{personalData.email}</strong>.
                      </p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-rose-300">
                        Delivery Failed
                      </h4>
                      <p className="text-xs text-rose-200/90 mt-0.5 mb-2">
                        {errorMessage}
                      </p>
                      <a
                        href={`mailto:akbarbaig610@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry: ${formData.websiteType}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`)}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Directly via Email App</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                    Your Name <span className="text-accent-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={`w-full px-4 py-3 rounded-xl bg-dark-900/80 border ${errors.name ? 'border-rose-500 focus:border-rose-400' : 'border-accent-primary/20 focus:border-accent-primary'
                      } text-text-heading placeholder-text-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 transition-all shadow-inner`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                      Email Address <span className="text-accent-primary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-900/80 border ${errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-accent-primary/20 focus:border-accent-primary'
                        } text-text-heading placeholder-text-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 transition-all shadow-inner`}
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                      Phone Number <span className="text-accent-primary">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +92 300 1234567"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-900/80 border ${errors.phone ? 'border-rose-500 focus:border-rose-400' : 'border-accent-primary/20 focus:border-accent-primary'
                        } text-text-heading placeholder-text-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 transition-all shadow-inner`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Type of Website Dropdown */}
                <div>
                  <label htmlFor="websiteType" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                    Type of Website / Solution You Need
                  </label>
                  <select
                    id="websiteType"
                    name="websiteType"
                    value={formData.websiteType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-dark-900/90 border border-accent-primary/20 focus:border-accent-primary text-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 transition-all shadow-inner cursor-pointer"
                  >
                    {websiteTypes.map((type, idx) => (
                      <option key={idx} value={type} className="bg-dark-900 text-text-heading py-2">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message / Remarks */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                    Project Remarks / Details <span className="text-accent-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your goals, current challenges, desired features, or project timeline..."
                    className={`w-full px-4 py-3 rounded-xl bg-dark-900/80 border ${errors.message ? 'border-rose-500 focus:border-rose-400' : 'border-accent-primary/20 focus:border-accent-primary'
                      } text-text-heading placeholder-text-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/30 transition-all shadow-inner resize-y`}
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan text-white font-heading font-bold text-sm tracking-wide shadow-[0_0_28px_rgba(99,102,241,0.4)] hover:shadow-[0_0_42px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Transmitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <Send className="w-4 h-4 text-white group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-text-muted text-center pt-1 font-mono">
                  Guaranteed confidentiality. Inquiries route directly to Mirza.
                </p>

              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

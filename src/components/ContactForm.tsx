import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Instagram, Linkedin, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build mailto link with prefilled data
    const subjectText = 'New Message';
    const bodyText = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailto = `mailto:nomanofficial044@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    // Show success animation then open default mail client
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = mailto;
    }, 150);
    setTimeout(() => setSubmitted(false), 2400);
    
    // Reset fields for clean state
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto relative bg-transparent">
      {/* Success overlay */}
      {submitted && (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl backdrop-cinematic">
          <div className="text-center pop-in">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-3" />
            <p className="text-xl font-semibold">Message sent successfully</p>
          </div>
          {/* tiny confetti dots */}
          <motion.div className="absolute" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {[...Array(10)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  backgroundColor: ['#22c55e','#60a5fa','#f472b6','#f59e0b','#34d399'][i % 5]
                }}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 20, opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, delay: i * 0.05 }}
              />
            ))}
          </motion.div>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        {/* Contact Info Section (three blocks) */}
        <div className="grid md:grid-cols-3 gap-4">
          <a href="mailto:nomanofficial044@gmail.com" className="group flex items-center gap-3 p-5 bg-gray-900/60 border border-gray-800 rounded-xl hover:border-[#1e90ff] transition-all">
            <Mail className="w-6 h-6 text-[#1e90ff] transition-all group-hover:drop-shadow-[0_0_10px_rgba(30,144,255,0.85)] group-hover:animate-bounce" />
            <div>
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-sm md:text-base font-medium">nomanofficial044@gmail.com</p>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/noman-ahmad-8a6478296" target="_blank" rel="noreferrer" className="group flex items-center gap-3 p-5 bg-gray-900/60 border border-gray-800 rounded-xl hover:border-[#1e90ff] transition-all">
            <Linkedin className="w-6 h-6 text-[#1e90ff] transition-all group-hover:drop-shadow-[0_0_10px_rgba(30,144,255,0.85)] group-hover:animate-bounce" />
            <div>
              <p className="text-xs text-gray-400">LinkedIn</p>
              <p className="text-sm md:text-base font-medium">www.linkedin.com/in/noman-ahmad-8a6478296</p>
            </div>
          </a>
          <a href="https://instagram.com/nimogfx" target="_blank" rel="noreferrer" className="group flex items-center gap-3 p-5 bg-gray-900/60 border border-gray-800 rounded-xl hover:border-[#1e90ff] transition-all">
            <Instagram className="w-6 h-6 text-[#1e90ff] transition-all group-hover:drop-shadow-[0_0_10px_rgba(30,144,255,0.85)] group-hover:animate-bounce" />
            <div>
              <p className="text-xs text-gray-400">Instagram</p>
              <p className="text-sm md:text-base font-medium">@nimogfx</p>
            </div>
          </a>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 p-4 sm:p-6 rounded-2xl bg-gray-900/50 border border-gray-800 section-texture w-full max-w-full">
          <div className="grid md:grid-cols-2 gap-4 min-w-0">
            <div className="min-w-0">
              <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                Name *
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full min-w-0 rounded-xl bg-white/5 border-gray-700 text-white placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-[#1e90ff]/60 focus:border-[#1e90ff] focus-visible:outline-none"
                placeholder="Your name"
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Email *
              </label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full min-w-0 rounded-xl bg-white/5 border-gray-700 text-white placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-[#1e90ff]/60 focus:border-[#1e90ff] focus-visible:outline-none"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
              Message *
            </label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full min-w-0 rounded-xl bg-white/5 border-gray-700 text-white placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-[#1e90ff]/60 focus:border-[#1e90ff] focus-visible:outline-none resize-none"
              placeholder="Tell me about your project, timeline, and any specific requirements..."
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="group w-full bg-gradient-to-r from-[#1e90ff] to-[#38bdf8] hover:from-[#3aa0ff] hover:to-[#60eaff] text-white font-bold py-4 flex items-center justify-center gap-2 rounded-xl btn-hover-glow transition-colors"
          >
            Send Message
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>

          <p className="text-xs text-gray-500 text-center">I usually reply within 12–24 hours.</p>
        </form>
      </motion.div>
    </div>
  );
}
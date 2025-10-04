import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Eye, Star, Award, Users, TrendingUp } from 'lucide-react';
import PortfolioGallery from './PortfolioGallery';
import { Button } from './ui/button';
import ContactForm from './ContactForm';

export default function Home() {
  const [heroHover, setHeroHover] = useState(false);

  const services = [
    {
      icon: <Play className="w-8 h-8" />,
      title: "YouTube Thumbnail Design",
      description: "High-impact thumbnails crafted to maximize CTR and viewer curiosity."
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Eye-Catching Visuals",
      description: "Bold, cinematic compositions with strategic color and typography."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Custom Packages",
      description: "Flexible bundles tailored to your upload schedule and content style."
    }
  ];

  const stats = [
    { number: "500+", label: "Thumbnails Created" },
    { number: "50+", label: "Happy Clients" },
    { number: "2+", label: "Years Experience" },
    { number: "40%", label: "Average CTR Increase" }
  ];

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-[#0b1220] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section id="hero" className="min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(30,144,255,0.15)] via-[#0b1220] to-[#0b1220]"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#1e90ff] rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-3 h-3 bg-[#1e90ff] rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-10 w-1 h-1 bg-white rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-[#1e90ff] rounded-full animate-pulse delay-700"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-[#1e90ff] font-bold text-lg tracking-wide"
                >
                  PROFESSIONAL THUMBNAIL DESIGNER
                </motion.div>
                
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ x: 14 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.3 }}
                  className="font-display text-5xl md:text-7xl font-extrabold leading-tight cursor-default select-none underline-glow inline-block"
                >
                  <motion.span
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    NOMAN
                  </motion.span>
                  <motion.span
                    className="block text-[#1e90ff] gradient-text"
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  >
                    AHMAD
                  </motion.span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl"
                >
                  I am a creative thumbnail designer with 2 years of experience, helping YouTubers and brands grow with eye-catching visuals that increase clicks, views, and engagement. My focus is on bold, professional thumbnails that stand out in any feed.
                </motion.p>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-6"
              >
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-3xl font-bold text-[#1e90ff]">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.div
                  animate={heroHover ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
                  transition={heroHover ? { duration: 0.35, repeat: Infinity } : { duration: 0.2 }}
                >
                  <Button 
                    size="lg" 
                    className="bg-[#1e90ff] hover:bg-[#3aa0ff] text-white px-8 py-4 text-lg font-bold btn-hover-glow"
                    onClick={() => scrollTo('contact')}
                  >
                    Hire Me
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-bold transition-all duration-300"
                  onClick={() => scrollTo('showcase')}
                >
                  View My Work
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Content - Personal Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative" onMouseEnter={() => setHeroHover(true)} onMouseLeave={() => setHeroHover(false)}>
                {/* Glow effect behind image */}
                <div className="absolute inset-0 bg-[rgba(30,144,255,0.25)] rounded-full blur-3xl scale-110"></div>
                
                {/* Main image container - slightly smaller */}
                <div className="relative bg-gradient-to-br from-[rgba(30,144,255,0.15)] to-transparent p-6 rounded-full">
                  <img
                    src="https://i.imgur.com/MTTLYq5.png"
                    alt="Noman Ahmad - Professional Thumbnail Designer"
                    className="w-full max-w-sm mx-auto rounded-full border-4 border-[rgba(30,144,255,0.35)] shadow-2xl"
                  />
                </div>

                {/* Floating elements around image */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-10 -right-4 bg-[#1e90ff] p-3 rounded-full shadow-lg"
                >
                  <Award className="w-6 h-6 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-20 -left-4 bg-gray-800 p-3 rounded-full shadow-lg border border-[#1e90ff]"
                >
                  <TrendingUp className="w-6 h-6 text-[#1e90ff]" />
                </motion.div>
              </div>

              {/* Additional stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                {stats.slice(2).map((stat, index) => (
                  <div key={index} className="text-center bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                    <div className="text-2xl font-bold text-[#1e90ff]">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Explore My <span className="text-[#1e90ff]">Professional Thumbnail</span> Work Below
            </h2>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto">
              Thumbnails are the first impression of any video. A powerful thumbnail grabs attention, builds curiosity, and increases click-through rates. I specialize in designing thumbnails that not only look professional but also drive results.
            </p>
          </motion.div>

          <PortfolioGallery />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-900/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              My <span className="text-[#1e90ff]">Services</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Focused on high-performing YouTube thumbnails with bold, high-contrast visuals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center p-8 bg-gray-800/50 border border-gray-700 hover:border-[#1e90ff] transition-all duration-300 group hover:transform hover:scale-105"
              >
                <div className="text-[#1e90ff] mb-6 flex justify-center group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section (Creative) */}
      <section id="contact" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/40 via-gray-900/10 to-black"></div>
        <div className="relative container mx-auto px-4 section-texture rounded-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto text-center mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl font-extrabold">
              Get in Touch
            </h2>
            <p className="mt-3 text-lg md:text-xl text-gray-300 gradient-text drop-shadow-[0_0_12px_rgba(30,144,255,0.35)]">
              Let's Design the First Impression That Gets Clicked 🚀
            </p>
          </motion.div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b1220] border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Noman Ahmad</h3>
            <p className="text-gray-400">Professional Thumbnail Designer</p>
          </div>
          
          <div className="flex justify-center gap-8 mb-8">
            <a href="https://instagram.com/nimogfx" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#1e90ff] flex items-center gap-2 transition-colors">
              Instagram <ArrowRight size={16} />
            </a>
          </div>
          
          <p className="text-gray-400">&copy; {new Date().getFullYear()} Noman Ahmad. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
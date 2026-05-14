import { motion } from 'motion/react';
import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              Get In Touch
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Ready to start a conversation? We're here to discuss your project, answer your questions, and explore how we can work together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 space-y-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl mb-8 text-white">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-[#C9A84C] mt-1" strokeWidth={1.5} />
                    <div>
                      <h3 className="text-white mb-1">Email</h3>
                      <a href="mailto:hello@modelluxemedia.com" className="text-white/70 hover:text-[#C9A84C] transition-colors">
                        hello@modelluxemedia.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-[#C9A84C] mt-1" strokeWidth={1.5} />
                    <div>
                      <h3 className="text-white mb-1">Phone</h3>
                      <a href="tel:+15551234567" className="text-white/70 hover:text-[#C9A84C] transition-colors">
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-[#C9A84C] mt-1" strokeWidth={1.5} />
                    <div>
                      <h3 className="text-white mb-1">Location</h3>
                      <p className="text-white/70">
                        Los Angeles, CA<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-white mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-200"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-200"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-200"
                  >
                    <Youtube size={20} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-white mb-2 text-sm">Full Name *</label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-white mb-2 text-sm">Email Address *</label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-white mb-2 text-sm">Phone Number</label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-white mb-2 text-sm">Company / Brand</label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-white mb-2 text-sm">Service Interested In *</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full h-9 bg-[#1A1A1A] border border-white/10 text-white rounded-md px-3 text-sm outline-none focus:border-[#C9A84C] focus:ring-[3px] focus:ring-[#C9A84C]/50"
                  >
                    <option value="">Select a service</option>
                    <option value="talent">Talent Booking</option>
                    <option value="photography">Photography</option>
                    <option value="video">Video Production</option>
                    <option value="campaign">Brand Campaign</option>
                    <option value="podcast">Podcast Production</option>
                    <option value="academy">Academy Enrollment</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white mb-2 text-sm">Message *</label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full min-h-32 bg-[#1A1A1A] border-white/10 text-white"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full md:w-auto px-8 py-6 bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#B89840] text-base"
                >
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-8 text-white">Office Hours</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div>
              <h3 className="text-white/60 mb-2 text-sm tracking-wide">Monday - Friday</h3>
              <p className="text-white text-xl">9:00 AM - 6:00 PM PST</p>
            </div>
            <div>
              <h3 className="text-white/60 mb-2 text-sm tracking-wide">Weekend</h3>
              <p className="text-white text-xl">By Appointment Only</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

export default function ModelManagement() {
  const models = [
    { id: 1, name: 'Marcus Rivera', category: 'Fashion', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 2, name: 'Sophia Laurent', category: 'Commercial', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 3, name: 'Amara Johnson', category: 'Editorial', image: 'https://images.unsplash.com/photo-1609436132311-e4b0c9370469?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 4, name: 'Isabella Chen', category: 'Runway', image: 'https://images.unsplash.com/photo-1609371497456-3a55a205d5eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 5, name: 'Jasmine Williams', category: 'Commercial', image: 'https://images.unsplash.com/photo-1680130418740-d82c42980697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 6, name: 'Alex Morgan', category: 'Fashion', image: 'https://images.unsplash.com/photo-1668723021793-1782cf52918b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 7, name: 'Zara Bennett', category: 'Editorial', image: 'https://images.unsplash.com/photo-1602580404246-225af00637ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 8, name: 'Elena Rodriguez', category: 'Runway', image: 'https://images.unsplash.com/photo-1603693958284-f8dcd5902279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 9, name: 'Jordan Hayes', category: 'Fashion', image: 'https://images.unsplash.com/photo-1692893164767-d6683dc47dd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 10, name: 'Cameron West', category: 'Commercial', image: 'https://images.unsplash.com/photo-1666577624653-b6f0043fed0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 11, name: 'Naomi Sterling', category: 'Editorial', image: 'https://images.unsplash.com/photo-1740198321428-53cce7021f17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 12, name: 'Maya Foster', category: 'Fashion', image: 'https://images.unsplash.com/photo-1698650427325-d9c575dd6109?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1768609956986-7c1776f70454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="42 Model Management"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              42 Model Management
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Elite talent representation for fashion, commercial, and editorial campaigns worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Representing the Future
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-4xl mx-auto mb-12">
              42 Model Management represents a carefully curated roster of world-class talent across fashion, commercial, runway, and editorial. We don't just manage models — we build careers, create opportunities, and shape the future of the industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Talent Roster */}
      <section className="py-16 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Our Roster</h2>
            <p className="text-white/70 text-lg">A selection of the talent we proudly represent.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {models.map((model, index) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden cursor-pointer aspect-[3/4]"
              >
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <p className="text-xs tracking-widest text-[#C9A84C] mb-1 uppercase">
                      {model.category}
                    </p>
                    <h3 className="text-lg text-white">{model.name}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">What We Offer</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0F0F0F] p-8 border border-white/5">
              <h3 className="text-2xl mb-4 text-white">Career Development</h3>
              <p className="text-white/70 leading-relaxed">
                Strategic guidance, portfolio building, and industry connections to elevate your modeling career.
              </p>
            </div>
            <div className="bg-[#0F0F0F] p-8 border border-white/5">
              <h3 className="text-2xl mb-4 text-white">Brand Partnerships</h3>
              <p className="text-white/70 leading-relaxed">
                Access to exclusive campaigns, collaborations, and opportunities with leading global brands.
              </p>
            </div>
            <div className="bg-[#0F0F0F] p-8 border border-white/5">
              <h3 className="text-2xl mb-4 text-white">Full Representation</h3>
              <p className="text-white/70 leading-relaxed">
                End-to-end management including booking, negotiation, scheduling, and creative direction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Ready to Join Our Roster?
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              We're always looking for exceptional talent. Submit your application and become part of the 42 Model Management family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/talent-submission"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center group"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/30 text-white tracking-wide transition-all duration-300 hover:border-white hover:bg-white/5 inline-flex items-center justify-center"
              >
                Book Talent
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

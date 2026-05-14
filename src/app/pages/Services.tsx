import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Camera, Video, Users, Mic, GraduationCap, Palette, Star, Clapperboard } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Camera,
      title: 'Photography',
      description: 'Editorial, commercial, and campaign photography with world-class photographers and creative direction.',
      features: ['Fashion Editorial', 'Portrait Sessions', 'Product Photography', 'Campaign Shoots'],
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Video,
      title: 'Video Production',
      description: 'Full-service video production from concept to delivery for commercials, content, and branded media.',
      features: ['Commercial Production', 'Content Creation', 'Music Videos', 'Documentary'],
      image: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Users,
      title: 'Talent Management',
      description: 'Elite representation for models, creators, and influencers across fashion, commercial, and digital.',
      features: ['Model Representation', 'Career Development', 'Brand Partnerships', 'Casting Services'],
      image: 'https://images.unsplash.com/photo-1567777301743-3b7ef158aadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Mic,
      title: 'Podcast Production',
      description: 'End-to-end podcast production including recording, editing, distribution, and audience growth.',
      features: ['Audio Production', 'Episode Editing', 'Distribution', 'Show Strategy'],
      image: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Palette,
      title: 'Creative Direction',
      description: 'Strategic creative direction for campaigns, brands, and content that demands attention.',
      features: ['Brand Strategy', 'Art Direction', 'Visual Identity', 'Campaign Concepts'],
      image: 'https://images.unsplash.com/photo-1497015289639-54688650d173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Star,
      title: 'Brand Campaigns',
      description: 'Integrated marketing campaigns that combine talent, content, and strategy for maximum impact.',
      features: ['Campaign Strategy', 'Influencer Marketing', 'Content Production', 'Brand Partnerships'],
      image: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: Clapperboard,
      title: 'Casting Services',
      description: 'Professional casting services connecting brands with the perfect talent for every project.',
      features: ['Talent Scouting', 'Model Casting', 'Creator Matching', 'Client Coordination'],
      image: 'https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      icon: GraduationCap,
      title: 'Education & Training',
      description: 'Professional development programs for models, creators, and aspiring talent.',
      features: ['Modeling Courses', 'Content Creator Training', 'Industry Workshops', 'Personal Branding'],
      image: 'https://images.unsplash.com/photo-1552168324-d612d77725e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1619213117400-cd7f8e40381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Services"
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
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Comprehensive creative solutions across photography, video, talent, production, and media.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden bg-[#0F0F0F] border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300"
              >
                <div className="grid lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0F0F0F]/80 lg:to-[#0F0F0F]" />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12">
                    <service.icon className="w-12 h-12 text-[#C9A84C] mb-6" strokeWidth={1.5} />
                    <h3 className="text-3xl mb-4 text-white">{service.title}</h3>
                    <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="text-white/60 text-sm flex items-center">
                          <span className="w-1.5 h-1.5 bg-[#C9A84C] mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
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
              Ready to Work Together?
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Whether you need a single service or a fully integrated campaign, we're here to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center"
              >
                Book a Consultation
              </Link>
              <Link
                to="/portfolio"
                className="px-8 py-4 border border-white/30 text-white tracking-wide transition-all duration-300 hover:border-white hover:bg-white/5 inline-flex items-center justify-center"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

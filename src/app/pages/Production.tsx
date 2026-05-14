import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Camera, Video, Palette, Film, ArrowRight } from 'lucide-react';

export default function Production() {
  const services = [
    {
      icon: Camera,
      title: 'Photography',
      description: 'Professional photography services for fashion, editorial, commercial, and campaign work.',
      features: ['Fashion Editorial', 'Product Photography', 'Portrait Sessions', 'Campaign Shoots'],
    },
    {
      icon: Video,
      title: 'Video Production',
      description: 'Full-service video production from pre-production to final delivery.',
      features: ['Commercials', 'Music Videos', 'Content Creation', 'Documentary'],
    },
    {
      icon: Palette,
      title: 'Creative Direction',
      description: 'Strategic creative vision and art direction for campaigns and projects.',
      features: ['Concept Development', 'Art Direction', 'Brand Strategy', 'Visual Identity'],
    },
    {
      icon: Film,
      title: 'Post-Production',
      description: 'Expert editing, color grading, and finishing services.',
      features: ['Video Editing', 'Color Grading', 'Retouching', 'Motion Graphics'],
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Luxe Productions"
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
            <Film className="w-16 h-16 text-[#C9A84C] mx-auto mb-6" strokeWidth={1.5} />
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              Luxe Productions
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Full-service creative production for campaigns, content, photography, and video.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Production */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Production Excellence
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-4xl mx-auto mb-12">
              Luxe Productions is the full-service production arm of Model Luxe Media, delivering world-class photography, video, and creative services for brands, agencies, and creatives who demand excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Our Services</h2>
            <p className="text-white/70 text-lg">Comprehensive production capabilities across all media.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#1A1A1A] p-8 lg:p-12 border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300"
              >
                <service.icon className="w-12 h-12 text-[#C9A84C] mb-6" strokeWidth={1.5} />
                <h3 className="text-3xl mb-4 text-white">{service.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-white/60 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-[#C9A84C] mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Our Process</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">01</div>
              <h3 className="text-xl mb-3 text-white">Discovery</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                We start by understanding your vision, goals, and creative direction.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">02</div>
              <h3 className="text-xl mb-3 text-white">Planning</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Detailed pre-production including concepts, storyboards, and logistics.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">03</div>
              <h3 className="text-xl mb-3 text-white">Production</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Flawless execution on set with our team of experts and talent.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">04</div>
              <h3 className="text-xl mb-3 text-white">Delivery</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Post-production, revisions, and final delivery of polished assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Let's Create Together
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Ready to bring your creative vision to life? Let's discuss your next project and how Luxe Productions can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center group"
              >
                Start a Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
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

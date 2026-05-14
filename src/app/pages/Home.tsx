import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Users, Mic, GraduationCap, Film } from 'lucide-react';

export default function Home() {
  const divisions = [
    {
      title: '42 Model Management',
      description: 'Elite talent representation for fashion, commercial, and editorial campaigns worldwide.',
      icon: Users,
      path: '/42-model-management',
      image: 'https://images.unsplash.com/photo-1567777301743-3b7ef158aadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      title: 'The Model Way Podcast',
      description: 'Conversations with industry leaders, models, and creatives shaping the future of fashion.',
      icon: Mic,
      path: '/podcast',
      image: 'https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      title: 'The Model Way Academy',
      description: 'Professional development and training for aspiring models and content creators.',
      icon: GraduationCap,
      path: '/academy',
      image: 'https://images.unsplash.com/photo-1664076458686-3449062080ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
    {
      title: 'Luxe Productions',
      description: 'Full-service creative production for campaigns, content, photography, and video.',
      icon: Film,
      path: '/production',
      image: 'https://images.unsplash.com/photo-1619213117400-cd7f8e40381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    },
  ];

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/flagged/photo-1570733117311-d990c3816c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-[#0A0A0A]/40 to-[#0A0A0A]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white tracking-tight">
              Where Vision Meets
              <span className="block text-[#C9A84C] mt-2">Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
              Model Luxe Media is a luxury creative media and production company delivering world-class campaigns, content, talent management, and media experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center group"
              >
                Work With Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border border-[#C9A84C] text-[#C9A84C] tracking-wide transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#0A0A0A] inline-flex items-center justify-center"
              >
                Book a Consultation
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-[#C9A84C] rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white">
                Creating Iconic Moments
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                We are a luxury creative media powerhouse specializing in talent management, podcast production, education, photography, video production, and full-scale creative campaigns.
              </p>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                From managing world-class talent to producing award-winning content, we deliver excellence across every touchpoint of the creative process.
              </p>
              <Link
                to="/about"
                className="text-[#C9A84C] inline-flex items-center group hover:gap-3 transition-all duration-300"
              >
                Discover Our Story
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px]"
            >
              <img
                src="https://images.unsplash.com/photo-1768609956986-7c1776f70454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Fashion editorial"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divisions Grid */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white">
              Our Divisions
            </h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">
              A comprehensive ecosystem of creative services and talent solutions under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {divisions.map((division, index) => (
              <motion.div
                key={division.path}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  to={division.path}
                  className="group block relative overflow-hidden h-[500px]"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={division.image}
                      alt={division.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-12">
                    <division.icon className="w-12 h-12 text-[#C9A84C] mb-4" strokeWidth={1.5} />
                    <h3 className="text-3xl lg:text-4xl mb-4 text-white">
                      {division.title}
                    </h3>
                    <p className="text-white/70 text-base mb-6 leading-relaxed">
                      {division.description}
                    </p>
                    <div className="text-[#C9A84C] inline-flex items-center group-hover:gap-3 transition-all duration-300">
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Whether you're looking to book talent, produce a campaign, or collaborate on your next big project, we're here to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center group"
              >
                Get Started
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

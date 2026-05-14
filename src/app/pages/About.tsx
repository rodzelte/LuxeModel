import { motion } from 'motion/react';
import { Target, Eye, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We deliver world-class results across every project, campaign, and creative endeavor.',
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'Forward-thinking creativity that pushes boundaries and defines the future of media.',
    },
    {
      icon: Award,
      title: 'Prestige',
      description: 'Premium quality and luxury standards in everything we create and represent.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Constantly evolving and adapting to the ever-changing creative landscape.',
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1741388502526-b19ca96a9b4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Creative studio"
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
              Our Story
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Building the future of luxury creative media through talent, vision, and uncompromising excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
                Who We Are
              </h2>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  Model Luxe Media is more than a creative agency — we are a luxury media powerhouse built on the foundation of excellence, innovation, and world-class talent.
                </p>
                <p>
                  Founded with the vision of creating a fully integrated creative ecosystem, we operate across multiple divisions: talent management, podcast production, creative education, photography, video production, and full-scale brand campaigns.
                </p>
                <p>
                  Our mission is to represent the best talent, produce the most compelling content, and deliver campaigns that don't just meet expectations — they redefine them.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px]"
            >
              <img
                src="https://images.unsplash.com/photo-1742440710226-450e3b85c100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-white">
              Our Core Values
            </h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">
              The principles that guide every decision, project, and partnership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#1A1A1A] p-8 border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300"
              >
                <value.icon className="w-12 h-12 text-[#C9A84C] mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl mb-4 text-white">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[700px] order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1770062422860-92c107ef02cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Founder"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
                Founder & Visionary
              </h2>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  Model Luxe Media was founded with a singular vision: to create a creative media company that operates at the intersection of luxury, talent, and innovation.
                </p>
                <p>
                  Our founder brings years of experience in fashion, media, and talent representation, building a company that combines the editorial sophistication of a high-fashion agency with the creative firepower of a full-service production studio.
                </p>
                <p>
                  Under this leadership, Model Luxe Media has grown into a multi-division powerhouse representing elite talent, producing award-winning content, and delivering campaigns for some of the world's most prestigious brands.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-12 text-white">
              What Sets Us Apart
            </h2>
            <div className="grid md:grid-cols-3 gap-12 text-left">
              <div>
                <div className="text-6xl text-[#C9A84C] mb-4">01</div>
                <h3 className="text-2xl mb-4 text-white">Integrated Ecosystem</h3>
                <p className="text-white/70 leading-relaxed">
                  We're not just one thing — we're talent, production, education, and media all under one roof. This integration allows us to deliver seamless, end-to-end solutions.
                </p>
              </div>
              <div>
                <div className="text-6xl text-[#C9A84C] mb-4">02</div>
                <h3 className="text-2xl mb-4 text-white">Luxury Standards</h3>
                <p className="text-white/70 leading-relaxed">
                  Every project, campaign, and piece of content we produce meets the highest standards of quality, aesthetics, and execution.
                </p>
              </div>
              <div>
                <div className="text-6xl text-[#C9A84C] mb-4">03</div>
                <h3 className="text-2xl mb-4 text-white">Elite Network</h3>
                <p className="text-white/70 leading-relaxed">
                  Access to a curated network of world-class talent, creatives, and industry leaders who trust us to represent their brand and vision.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

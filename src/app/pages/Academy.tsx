import { motion } from 'motion/react';
import { Link } from 'react-router';
import { GraduationCap, BookOpen, Users, Award, ArrowRight } from 'lucide-react';

export default function Academy() {
  const courses = [
    {
      icon: Users,
      title: 'Modeling Foundations',
      description: 'Master the fundamentals of modeling including posing, runway, and portfolio development.',
      duration: '6 weeks',
      level: 'Beginner',
    },
    {
      icon: BookOpen,
      title: 'Content Creator Bootcamp',
      description: 'Learn how to build a brand, create engaging content, and monetize your platform.',
      duration: '8 weeks',
      level: 'All Levels',
    },
    {
      icon: Award,
      title: 'Advanced Editorial Techniques',
      description: 'High-level training for experienced models seeking to elevate their editorial work.',
      duration: '4 weeks',
      level: 'Advanced',
    },
    {
      icon: GraduationCap,
      title: 'Personal Branding for Models',
      description: 'Develop your unique brand identity and learn how to market yourself effectively.',
      duration: '5 weeks',
      level: 'Intermediate',
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1552168324-d612d77725e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="The Model Way Academy"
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
            <GraduationCap className="w-16 h-16 text-[#C9A84C] mx-auto mb-6" strokeWidth={1.5} />
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              The Model Way Academy
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Professional development and training for aspiring models and content creators.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Academy */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Invest in Your Future
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-4xl mx-auto mb-12">
              The Model Way Academy offers comprehensive training programs designed to equip aspiring models, creators, and talent with the skills, knowledge, and confidence needed to succeed in the competitive world of fashion and media.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Our Courses</h2>
            <p className="text-white/70 text-lg">Structured programs led by industry professionals.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#1A1A1A] p-8 lg:p-12 border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300"
              >
                <course.icon className="w-12 h-12 text-[#C9A84C] mb-6" strokeWidth={1.5} />
                <div className="flex gap-3 mb-4">
                  <span className="text-xs px-3 py-1 bg-[#C9A84C]/10 border border-[#C9A84C] text-[#C9A84C]">
                    {course.duration}
                  </span>
                  <span className="text-xs px-3 py-1 bg-white/5 border border-white/10 text-white/60">
                    {course.level}
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl mb-4 text-white">{course.title}</h3>
                <p className="text-white/70 leading-relaxed mb-6">{course.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Why Train With Us?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">01</div>
              <h3 className="text-2xl mb-4 text-white">Industry Experts</h3>
              <p className="text-white/70 leading-relaxed">
                Learn from working professionals who understand what it takes to succeed in fashion and media.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">02</div>
              <h3 className="text-2xl mb-4 text-white">Real-World Training</h3>
              <p className="text-white/70 leading-relaxed">
                Hands-on experience with actual shoots, campaigns, and industry scenarios.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl text-[#C9A84C] mb-4">03</div>
              <h3 className="text-2xl mb-4 text-white">Career Support</h3>
              <p className="text-white/70 leading-relaxed">
                Ongoing guidance, portfolio reviews, and potential representation opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enroll CTA */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Enroll in The Model Way Academy and take the first step toward building a successful career in modeling and content creation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center group"
              >
                Enroll Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/30 text-white tracking-wide transition-all duration-300 hover:border-white hover:bg-white/5 inline-flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

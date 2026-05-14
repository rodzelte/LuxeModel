import { motion } from "motion/react";
import { Link } from "react-router";
import { Mic, Play, ExternalLink } from "lucide-react";

export default function Podcast() {
  const episodes = [
    {
      id: 1,
      number: "EP 001",
      title: "The Future of Fashion Media",
      guest: "Sarah Mitchell",
      duration: "45 min",
    },
    {
      id: 2,
      number: "EP 002",
      title: "Building a Modeling Career in 2026",
      guest: "Marcus Rivera",
      duration: "38 min",
    },
    {
      id: 3,
      number: "EP 003",
      title: "The Art of Creative Direction",
      guest: "Isabella Chen",
      duration: "52 min",
    },
    {
      id: 4,
      number: "EP 004",
      title: "Social Media Strategy for Models",
      guest: "Jordan Hayes",
      duration: "41 min",
    },
    {
      id: 5,
      number: "EP 005",
      title: "Behind the Lens: A Photographer Journey",
      guest: "Lenny Wheeler",
      duration: "48 min",
    },
    {
      id: 6,
      number: "EP 006",
      title: "Breaking Into the Industry",
      guest: "Amara Johnson",
      duration: "36 min",
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="The Model Way Podcast"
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
            <Mic
              className="w-16 h-16 text-[#C9A84C] mx-auto mb-6"
              strokeWidth={1.5}
            />
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              The Model Way
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Conversations with industry leaders, models, and
              creatives shaping the future of fashion and media.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About the Podcast */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
                About the Show
              </h2>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed">
                <p>
                  The Model Way Podcast is your insider access
                  to the fashion and media industry. Each week,
                  we sit down with models, photographers,
                  creative directors, agents, and entrepreneurs
                  who are defining what it means to succeed in
                  this business.
                </p>
                <p>
                  From career advice to behind-the-scenes
                  stories, we cover everything you need to know
                  about building a sustainable, impactful career
                  in fashion, modeling, and creative media.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <a
                  href="https://spotify.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#1DB954] text-white tracking-wide transition-all duration-300 hover:bg-[#1aa34a] inline-flex items-center"
                >
                  Listen on Spotify
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
                <a
                  href="https://podcasts.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-white/30 text-white tracking-wide transition-all duration-300 hover:border-white hover:bg-white/5 inline-flex items-center"
                >
                  Apple Podcasts
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px]"
            >
              <img
                src="https://images.unsplash.com/photo-1497015289639-54688650d173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Podcast recording"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6 text-white">
              Latest Episodes
            </h2>
            <p className="text-white/70 text-lg">
              Dive into our most recent conversations.
            </p>
          </div>

          <div className="space-y-4">
            {episodes.map((episode, index) => (
              <motion.div
                key={episode.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                className="group bg-[#1A1A1A] border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300 p-6 lg:p-8 flex items-center gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#C9A84C]/10 border border-[#C9A84C] flex items-center justify-center">
                    <Play
                      className="w-6 h-6 text-[#C9A84C]"
                      fill="#C9A84C"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs tracking-widest text-[#C9A84C]">
                      {episode.number}
                    </span>
                    <span className="text-xs text-white/40">
                      {episode.duration}
                    </span>
                  </div>
                  <h3 className="text-xl text-white mb-1 group-hover:text-[#C9A84C] transition-colors">
                    {episode.title}
                  </h3>
                  <p className="text-white/60 text-sm">
                    with {episode.guest}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white">
              Never Miss an Episode
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
              Subscribe now on your favorite podcast platform
              and get exclusive insights delivered weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] tracking-wide transition-all duration-300 hover:bg-[#B89840] inline-flex items-center justify-center"
              >
                Subscribe Now
              </a>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/30 text-white tracking-wide transition-all duration-300 hover:border-white hover:bg-white/5 inline-flex items-center justify-center"
              >
                Be a Guest
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
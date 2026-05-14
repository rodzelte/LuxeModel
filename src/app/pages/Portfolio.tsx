import { motion } from 'motion/react';
import { useState } from 'react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const portfolioItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1664515226058-03952a19bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'editorial',
      title: 'Editorial Campaign',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'commercial',
      title: 'Commercial Shoot',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1659522761084-79196b64abe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Fashion Editorial',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1508964801641-4b2410705b73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'portrait',
      title: 'Portrait Series',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1543762446-67600aab041f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'beauty',
      title: 'Beauty Campaign',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1627117204847-ec306fe712bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Spring Collection',
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1596015301017-471ad3599a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'editorial',
      title: 'Desert Editorial',
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1575354196644-9de51010f481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Winter Fashion',
    },
    {
      id: 9,
      image: 'https://images.unsplash.com/photo-1662893992324-397132d77dbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'commercial',
      title: 'Brand Campaign',
    },
    {
      id: 10,
      image: 'https://images.unsplash.com/photo-1661705150795-b608b9fe58c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'portrait',
      title: 'Studio Portrait',
    },
    {
      id: 11,
      image: 'https://images.unsplash.com/photo-1776262145095-39d46d047537?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'editorial',
      title: 'Vintage Editorial',
    },
    {
      id: 12,
      image: 'https://images.unsplash.com/photo-1776262145093-ab3f69760686?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Luxury Fashion',
    },
    {
      id: 13,
      image: 'https://images.unsplash.com/photo-1705232497552-abd05ad64485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'portrait',
      title: 'Dramatic Portrait',
    },
    {
      id: 14,
      image: 'https://images.unsplash.com/photo-1762843353166-e0542bba1a66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Fur Collection',
    },
    {
      id: 15,
      image: 'https://images.unsplash.com/photo-1762843354674-adabdd6c4072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      category: 'fashion',
      title: 'Luxury Accessories',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'portrait', label: 'Portrait' },
    { id: 'beauty', label: 'Beauty' },
  ];

  const filteredItems = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === filter);

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              Portfolio
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12">
              A curated selection of our campaigns, editorial work, and creative productions.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2.5 text-sm tracking-wide transition-all duration-300 ${
                  filter === category.id
                    ? 'bg-[#C9A84C] text-[#0A0A0A]'
                    : 'border border-white/20 text-white/70 hover:border-[#C9A84C] hover:text-[#C9A84C]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-32 px-6 lg:px-12">
        <div className="max-w-[1800px] mx-auto">
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 350: 1, 768: 2, 1024: 3 }}
          >
            <Masonry gutter="1.5rem">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-xs tracking-widest text-[#C9A84C] mb-2 uppercase">
                        {item.category}
                      </p>
                      <h3 className="text-xl text-white">{item.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </section>
    </div>
  );
}

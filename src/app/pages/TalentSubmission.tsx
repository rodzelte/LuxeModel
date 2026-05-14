import { motion } from 'motion/react';
import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Upload, CheckCircle } from 'lucide-react';

export default function TalentSubmission() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    age: '',
    height: '',
    category: '',
    experience: '',
    social: '',
    portfolio: '',
    bio: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Talent submission:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#0A0A0A] pt-32">
      {/* Hero Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              Join Our Roster
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              We're always looking for exceptional talent. Submit your application to be considered for representation with Model Luxe Media.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8 text-white text-center">What We're Looking For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-[#C9A84C] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-xl mb-3 text-white">Professionalism</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Reliable, dedicated, and committed to excellence in every project.
              </p>
            </div>
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-[#C9A84C] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-xl mb-3 text-white">Unique Presence</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                A distinctive look and personality that stands out in the industry.
              </p>
            </div>
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-[#C9A84C] mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="text-xl mb-3 text-white">Growth Mindset</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Eager to learn, grow, and build a long-term career in the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl mb-12 text-white text-center">Application Form</h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-xl text-white mb-6 pb-3 border-b border-white/10">Personal Information</h3>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-white mb-2 text-sm">First Name *</label>
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-white mb-2 text-sm">Last Name *</label>
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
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
                    <div>
                      <label htmlFor="phone" className="block text-white mb-2 text-sm">Phone Number *</label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="location" className="block text-white mb-2 text-sm">Location (City, State) *</label>
                      <Input
                        id="location"
                        name="location"
                        type="text"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="age" className="block text-white mb-2 text-sm">Age *</label>
                      <Input
                        id="age"
                        name="age"
                        type="number"
                        required
                        value={formData.age}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="height" className="block text-white mb-2 text-sm">Height</label>
                      <Input
                        id="height"
                        name="height"
                        type="text"
                        placeholder="5'10&quot;"
                        value={formData.height}
                        onChange={handleChange}
                        className="w-full bg-[#1A1A1A] border-white/10 text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div>
                <h3 className="text-xl text-white mb-6 pb-3 border-b border-white/10">Professional Information</h3>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="category" className="block text-white mb-2 text-sm">Category *</label>
                    <select
                      id="category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full h-9 bg-[#1A1A1A] border border-white/10 text-white rounded-md px-3 text-sm outline-none focus:border-[#C9A84C] focus:ring-[3px] focus:ring-[#C9A84C]/50"
                    >
                      <option value="">Select a category</option>
                      <option value="fashion">Fashion Model</option>
                      <option value="commercial">Commercial Model</option>
                      <option value="runway">Runway Model</option>
                      <option value="editorial">Editorial Model</option>
                      <option value="creator">Content Creator / Influencer</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="experience" className="block text-white mb-2 text-sm">Experience Level *</label>
                    <select
                      id="experience"
                      name="experience"
                      required
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full h-9 bg-[#1A1A1A] border border-white/10 text-white rounded-md px-3 text-sm outline-none focus:border-[#C9A84C] focus:ring-[3px] focus:ring-[#C9A84C]/50"
                    >
                      <option value="">Select experience level</option>
                      <option value="beginner">Beginner (0-1 years)</option>
                      <option value="intermediate">Intermediate (1-3 years)</option>
                      <option value="experienced">Experienced (3-5 years)</option>
                      <option value="professional">Professional (5+ years)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="social" className="block text-white mb-2 text-sm">Instagram Handle</label>
                    <Input
                      id="social"
                      name="social"
                      type="text"
                      placeholder="@yourusername"
                      value={formData.social}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="portfolio" className="block text-white mb-2 text-sm">Portfolio / Website URL</label>
                    <Input
                      id="portfolio"
                      name="portfolio"
                      type="url"
                      placeholder="https://"
                      value={formData.portfolio}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="bio" className="block text-white mb-2 text-sm">Tell Us About Yourself *</label>
                    <Textarea
                      id="bio"
                      name="bio"
                      required
                      value={formData.bio}
                      onChange={handleChange}
                      className="w-full min-h-32 bg-[#1A1A1A] border-white/10 text-white"
                      placeholder="Share your background, experience, goals, and why you'd like to join Model Luxe Media..."
                    />
                  </div>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <h3 className="text-xl text-white mb-6 pb-3 border-b border-white/10">Photos</h3>
                <div className="bg-[#1A1A1A] border-2 border-dashed border-white/10 rounded-lg p-12 text-center hover:border-[#C9A84C]/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/70 mb-2">Upload Your Photos</p>
                  <p className="text-white/40 text-sm">Please include headshots and full-body images (JPG, PNG up to 10MB each)</p>
                  <input type="file" multiple accept="image/*" className="hidden" />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button
                  type="submit"
                  className="w-full md:w-auto px-12 py-6 bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#B89840] text-base"
                >
                  Submit Application
                </Button>
                <p className="text-white/40 text-sm mt-4">
                  By submitting this form, you agree to be contacted by Model Luxe Media regarding your application.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-32 px-6 lg:px-12 bg-[#0F0F0F]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-12 text-white">What Happens Next?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl text-[#C9A84C] mb-4">01</div>
              <h3 className="text-xl mb-3 text-white">Review</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Our team carefully reviews every application and portfolio submission.
              </p>
            </div>
            <div>
              <div className="text-5xl text-[#C9A84C] mb-4">02</div>
              <h3 className="text-xl mb-3 text-white">Interview</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Selected candidates are invited for an interview to discuss representation.
              </p>
            </div>
            <div>
              <div className="text-5xl text-[#C9A84C] mb-4">03</div>
              <h3 className="text-xl mb-3 text-white">Onboarding</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                If selected, we'll guide you through onboarding and career development.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

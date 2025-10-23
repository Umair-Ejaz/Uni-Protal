export default function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container max-w-6xl mx-auto px-6 py-16 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full text-sm font-medium mb-6 hover:bg-white/20 transition-all duration-300 cursor-pointer">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
            💬 Live Chat Available
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Let's <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
          </h1>
          <p className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed">
            Ready to start your journey? Our team is here to guide you every step of the way. 
            Get in touch and let's build your future together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information - Left Side */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Contact Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full"></div>
                Get In Touch
              </h2>
              
              <div className="space-y-6">
                <div className="group flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg">
                    📧
                  </div>
                  <div>
                    <div className="text-cyan-100 font-semibold">Email Us</div>
                    <div className="text-white font-bold text-lg">admissions@universe.edu</div>
                  </div>
                </div>

                <div className="group flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg">
                    📞
                  </div>
                  <div>
                    <div className="text-emerald-100 font-semibold">Call Us</div>
                    <div className="text-white font-bold text-lg">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="group flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg">
                    📍
                  </div>
                  <div>
                    <div className="text-purple-100 font-semibold">Visit Us</div>
                    <div className="text-white font-bold">123 University Ave<br />Education City, EC 12345</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="text-yellow-400">⚡</span>
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full text-left p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-105 transition-all duration-300 text-white font-medium flex items-center gap-3">
                  <span className="text-cyan-400">📋</span>
                  Schedule Campus Tour
                </button>
                <button className="w-full text-left p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-105 transition-all duration-300 text-white font-medium flex items-center gap-3">
                  <span className="text-emerald-400">🎓</span>
                  Virtual Information Session
                </button>
                <button className="w-full text-left p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-105 transition-all duration-300 text-white font-medium flex items-center gap-3">
                  <span className="text-purple-400">💼</span>
                  Meet with Advisor
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-500">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full"></div>
                <h2 className="text-2xl font-bold text-white">Send us a Message</h2>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-cyan-100 flex items-center gap-2">
                      <span className="text-cyan-400">👤</span>
                      First Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="Enter your first name" 
                      className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-blue-200/50 focus:bg-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-cyan-100 flex items-center gap-2">
                      <span className="text-cyan-400">👥</span>
                      Last Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="Enter your last name" 
                      className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-blue-200/50 focus:bg-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-cyan-100 flex items-center gap-2">
                    <span className="text-purple-400">📧</span>
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-blue-200/50 focus:bg-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-cyan-100 flex items-center gap-2">
                    <span className="text-emerald-400">🎯</span>
                    What can we help you with?
                  </label>
                  <select className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white focus:bg-white/10 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300">
                    <option className="bg-gray-800">General Inquiry</option>
                    <option className="bg-gray-800">Admissions Process</option>
                    <option className="bg-gray-800">Financial Aid & Scholarships</option>
                    <option className="bg-gray-800">International Students</option>
                    <option className="bg-gray-800">Campus Tour</option>
                    <option className="bg-gray-800">Academic Programs</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-cyan-100 flex items-center gap-2">
                    <span className="text-orange-400">💬</span>
                    Your Message
                  </label>
                  <textarea 
                    placeholder="Tell us about your goals and how we can help you achieve them..." 
                    rows="5"
                    className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-blue-200/50 focus:bg-white/10 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all duration-300 resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-5 rounded-2xl shadow-2xl hover:shadow-cyan-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                >
                  <span className="text-xl">🚀</span>
                  Launch Your Journey
                  <span className="text-xl">✨</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Stats & Info */}
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-blue-100">Support Response</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-emerald-400 mb-2">2h</div>
            <div className="text-blue-100">Average Response Time</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-purple-400 mb-2">50+</div>
            <div className="text-blue-100">Countries Served</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-orange-400 mb-2">100%</div>
            <div className="text-blue-100">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
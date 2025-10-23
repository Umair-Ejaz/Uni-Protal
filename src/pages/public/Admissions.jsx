export default function Admissions() {
  const steps = [
    { number: "01", title: "Complete Application", desc: "Fill out our streamlined online application form", color: "from-cyan-500 to-blue-500", icon: "📝" },
    { number: "02", title: "Upload Documents", desc: "Submit transcripts and required documentation", color: "from-purple-500 to-pink-500", icon: "📄" },
    { number: "03", title: "Pay Application Fee", desc: "Secure payment processing for your application", color: "from-emerald-500 to-green-500", icon: "💳" },
    { number: "04", title: "Await Decision", desc: "Comprehensive review by our Admissions Committee", color: "from-orange-500 to-red-500", icon: "⏳" }
  ];

  const requirements = [
    "Academic transcripts and records",
    "Government-issued identification",
    "Standardized test scores (if applicable)",
    "Personal statement and essay",
    "Letters of recommendation",
    "Portfolio (for creative programs)",
    "English proficiency test (international)"
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container max-w-7xl mx-auto px-6 py-16 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-medium mb-8 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <span className="w-3 h-3 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="w-3 h-3 bg-emerald-400 rounded-full"></span>
            🎓 Fall 2024 Admissions Now Open
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 text-white">
            Start Your <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Journey</span>
          </h1>
          <p className="text-2xl text-blue-100/80 max-w-4xl mx-auto leading-relaxed">
            Join a community of innovators and leaders. Our admissions process is designed to 
            <span className="font-semibold text-cyan-300"> discover exceptional talent</span> and 
            <span className="font-semibold text-purple-300"> nurture future changemakers</span>.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid xl:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Application Process */}
          <div className="xl:col-span-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-12 hover:bg-white/15 transition-all duration-500">
              <div className="flex items-center gap-4 mb-12">
                <div className="w-3 h-12 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full"></div>
                <h2 className="text-4xl font-bold text-white">Application Process</h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="group relative">
                    <div className="bg-white/5 border border-white/20 rounded-2xl p-8 hover:bg-white/10 hover:border-cyan-400/30 hover:scale-105 transition-all duration-500 h-full">
                      <div className="flex items-start justify-between mb-6">
                        <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-2xl`}>
                          {step.number}
                        </div>
                        <div className="text-3xl opacity-80 group-hover:scale-110 transition-transform">
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-blue-100/70 text-lg leading-relaxed">{step.desc}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transform -translate-y-1/2"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Requirements & Deadlines */}
          <div className="space-y-8">
            {/* Requirements Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center text-white">
                  📋
                </div>
                Required Documents
              </h3>
              <ul className="space-y-4">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      ✓
                    </div>
                    <span className="text-blue-100 font-medium">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deadlines Card */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-white">
                  ⏰
                </div>
                Application Deadlines
              </h3>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/20">
                  <div className="text-cyan-300 font-bold text-lg mb-2">Fall Semester 2024</div>
                  <div className="text-white text-2xl font-bold">August 15, 2024</div>
                  <div className="text-cyan-100/70 text-sm mt-2">Regular Decision</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 border border-purple-400/20">
                  <div className="text-purple-300 font-bold text-lg mb-2">Spring Semester 2025</div>
                  <div className="text-white text-2xl font-bold">January 10, 2025</div>
                  <div className="text-purple-100/70 text-sm mt-2">Early Application</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* International Students */}
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/20 rounded-3xl p-8 backdrop-blur-md hover:border-purple-400/40 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl">
                🌍
              </div>
              <h3 className="text-2xl font-bold text-white">International Students</h3>
            </div>
            <p className="text-purple-100/80 text-lg mb-6 leading-relaxed">
              Join our global community from 50+ countries. We provide comprehensive support for visa processing, 
              accommodation, and cultural integration.
            </p>
            <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105">
              Learn About Visa Requirements →
            </button>
          </div>

          {/* Financial Aid */}
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-400/20 rounded-3xl p-8 backdrop-blur-md hover:border-orange-400/40 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl">
                💰
              </div>
              <h3 className="text-2xl font-bold text-white">Financial Aid & Scholarships</h3>
            </div>
            <p className="text-orange-100/80 text-lg mb-6 leading-relaxed">
              Over 65% of our students receive financial assistance. Explore merit-based scholarships, 
              need-based aid, and work-study opportunities.
            </p>
            <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105">
              View Scholarship Options →
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/30 rounded-3xl p-12 backdrop-blur-md">
            <h3 className="text-4xl font-bold text-white mb-6">Ready to Begin Your Transformation?</h3>
            <p className="text-cyan-100/80 text-xl mb-8 max-w-3xl mx-auto">
              Join thousands of students who have transformed their lives at our university. 
              Our admissions team is dedicated to making your application process seamless and successful.
            </p>
            <div className="flex flex-wrap gap-6 justify-center">
              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-12 py-6 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-cyan-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                Start Your Application Now
                <span className="text-2xl">✨</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-12 py-6 rounded-2xl font-bold text-lg backdrop-blur-md hover:scale-105 transition-all duration-300 flex items-center gap-3">
                <span className="text-2xl">💬</span>
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
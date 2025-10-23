import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container grid gap-12 md:grid-cols-2 items-center">
        {/* Hero Section */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            🎓 Premier Education Since 1995
          </div>
          <h1 className="text-5xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-blue-800 via-purple-700 to-indigo-800 bg-clip-text text-transparent">
              UniVerse
            </span>
            <br />
            <span className="text-gray-800">University</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Shaping the future through <span className="font-semibold text-blue-600">innovation</span>, 
            <span className="font-semibold text-purple-600"> knowledge</span> and 
            <span className="font-semibold text-indigo-600"> excellence</span> in education.
            Join our vibrant community of students and changemakers.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link 
              to="/admissions" 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              <span>🚀</span>
              Apply Now
            </Link>
            <Link 
              to="/about" 
              className="bg-white text-gray-800 border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 px-8 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              <span>📖</span>
              Learn More
            </Link>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="relative">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-800">Quick Facts</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                  📚
                </div>
                <div>
                  <div className="font-bold text-blue-700 text-xl">120+</div>
                  <div className="text-gray-600">Courses</div>
                </div>
              </li>
              <li className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">
                  👩‍🏫
                </div>
                <div>
                  <div className="font-bold text-purple-700 text-xl">300+</div>
                  <div className="text-gray-600">Faculty Members</div>
                </div>
              </li>
              <li className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">
                  🌍
                </div>
                <div>
                  <div className="font-bold text-green-700 text-xl">50+</div>
                  <div className="text-gray-600">Countries</div>
                </div>
              </li>
              <li className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-xl">
                  🏛️
                </div>
                <div>
                  <div className="font-bold text-orange-700 text-xl">100%</div>
                  <div className="text-gray-600">Accredited Programs</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="container mt-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
            <span>⭐</span>
            Popular Programs
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Courses</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our most sought-after programs designed to shape future leaders and innovators
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {/* Computer Science */}
          <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-blue-300 transform hover:-translate-y-2">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl mb-4">
              💻
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Computer Science</h4>
            <p className="text-gray-600 mb-4">Programming, AI, Data Science & Machine Learning</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Python</span>
              <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium">AI/ML</span>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">Web Dev</span>
            </div>
          </div>

          {/* Business Administration */}
          <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:border-purple-300 transform hover:-translate-y-2">
            <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-2xl mb-4">
              📊
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Business Administration</h4>
            <p className="text-gray-600 mb-4">Management, Finance, Entrepreneurship & Strategy</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">MBA</span>
              <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-medium">Finance</span>
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium">Startup</span>
            </div>
          </div>

          {/* Psychology */}
          <div className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300 transform hover:-translate-y-2">
            <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-white text-2xl mb-4">
              🧠
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Psychology</h4>
            <p className="text-gray-600 mb-4">Behavioral Science, Research Methods & Clinical Studies</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">Research</span>
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">Clinical</span>
              <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-medium">Behavioral</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who have transformed their lives at UniVerse University
            </p>
            <Link 
              to="/admissions" 
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <span>🎯</span>
              Start Your Application Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
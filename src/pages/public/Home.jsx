import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container grid gap-10 md:grid-cols-2 items-center">
        {/* Hero Section */}
        <div className="space-y-6">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-2">
            🎓 Premier Education Since 1995
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-800 to-purple-700 bg-clip-text text-transparent mb-4">
            AUST University
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Shaping the future through <span className="font-semibold text-blue-700">innovation</span>, 
            <span className="font-semibold text-purple-700"> knowledge</span> and 
            <span className="font-semibold text-indigo-700"> excellence</span> in education.
            Join our vibrant community of students and changemakers.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link 
              to="/admissions" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
            >
              🚀 Apply Now
            </Link>
            <Link 
              to="/about" 
              className="bg-white text-blue-700 px-8 py-4 rounded-xl border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transform hover:-translate-y-1 transition-all duration-300 font-semibold shadow-md"
            >
              📖 Learn More
            </Link>
          </div>
        </div>

        {/* Quick Facts Card */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl p-8 border border-blue-100 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent">
              Quick Facts
            </h3>
          </div>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <span className="text-2xl">📚</span>
              <span className="font-semibold text-gray-800">120+ <span className="text-blue-600">Courses</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
              <span className="text-2xl">👩‍🏫</span>
              <span className="font-semibold text-gray-800">300+ <span className="text-purple-600">Faculty Members</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
              <span className="text-2xl">🌍</span>
              <span className="font-semibold text-gray-800">International <span className="text-indigo-600">Student Body</span></span>
            </li>
            <li className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <span className="text-2xl">🏛️</span>
              <span className="font-semibold text-gray-800">Accredited <span className="text-green-600">Programs</span></span>
            </li>
          </ul>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="container mt-20">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
            Popular Programs
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Featured Courses
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Discover our most sought-after programs designed to shape future leaders and innovators
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {/* Computer Science Card */}
          <div className="group bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-blue-300 transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-xl mb-4">
              💻
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Computer Science</h4>
            <p className="text-gray-600 mb-4">Programming, AI, Data Science & Machine Learning</p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Python</span>
              <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium">AI/ML</span>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">Web Dev</span>
            </div>
          </div>

          {/* Business Administration Card */}
          <div className="group bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100 hover:border-purple-300 transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-xl mb-4">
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

          {/* Psychology Card */}
          <div className="group bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 hover:border-green-300 transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center text-white text-xl mb-4">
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
      </div>
    </section>
  );
}
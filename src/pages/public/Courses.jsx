const courses = [
  { 
    id: 1, 
    title: "Computer Science", 
    desc: "Programming, AI, Data Systems, Machine Learning & Software Engineering",
    icon: "💻",
    color: "blue",
    duration: "4 years",
    credits: 120
  },
  { 
    id: 2, 
    title: "Business Administration", 
    desc: "Strategy, Finance, Marketing, Entrepreneurship & Management",
    icon: "📊",
    color: "purple",
    duration: "4 years",
    credits: 120
  },
  { 
    id: 3, 
    title: "Psychology", 
    desc: "Human behavior, Research Methods, Clinical Studies & Cognitive Science",
    icon: "🧠",
    color: "green",
    duration: "4 years",
    credits: 120
  },
  { 
    id: 4, 
    title: "Mechanical Engineering", 
    desc: "Design, Thermodynamics, Robotics, Systems & Manufacturing",
    icon: "⚙️",
    color: "orange",
    duration: "4 years",
    credits: 128
  },
  { 
    id: 5, 
    title: "Graphic Design", 
    desc: "Creative Visual Communication, UI/UX, Branding & Digital Media",
    icon: "🎨",
    color: "pink",
    duration: "3 years",
    credits: 90
  },
  { 
    id: 6, 
    title: "Biomedical Science", 
    desc: "Human Biology, Medical Research, Pharmacology & Laboratory Techniques",
    icon: "🔬",
    color: "red",
    duration: "4 years",
    credits: 120
  }
];

export default function Courses() {
  const getColorClasses = (color) => {
    const colors = {
      blue: "from-blue-500 to-cyan-500",
      purple: "from-purple-500 to-pink-500",
      green: "from-green-500 to-emerald-500",
      orange: "from-orange-500 to-red-500",
      pink: "from-pink-500 to-rose-500",
      red: "from-red-500 to-orange-500"
    };
    return colors[color] || colors.blue;
  };

  const getBgColorClasses = (color) => {
    const colors = {
      blue: "bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100",
      purple: "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100",
      green: "bg-gradient-to-br from-green-50 to-emerald-50 border-green-100",
      orange: "bg-gradient-to-br from-orange-50 to-red-50 border-orange-100",
      pink: "bg-gradient-to-br from-pink-50 to-rose-50 border-pink-100",
      red: "bg-gradient-to-br from-red-50 to-orange-50 border-red-100"
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            🎓 Academic Programs
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-800 to-purple-700 bg-clip-text text-transparent">
            Our Courses
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Discover our comprehensive range of programs designed to shape future leaders, 
            innovators, and change-makers in their respective fields.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="🔍 Search courses..." 
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
            />
          </div>
          <select className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300">
            <option>All Departments</option>
            <option>Technology</option>
            <option>Business</option>
            <option>Science</option>
            <option>Arts</option>
            <option>Engineering</option>
          </select>
          <select className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300">
            <option>All Durations</option>
            <option>3 years</option>
            <option>4 years</option>
            <option>5 years</option>
          </select>
        </div>

        {/* Courses Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className={`group ${getBgColorClasses(course.color)} rounded-2xl p-6 border shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}
            >
              {/* Course Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 bg-gradient-to-r ${getColorClasses(course.color)} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}>
                  {course.icon}
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Duration</div>
                  <div className="font-semibold text-gray-800">{course.duration}</div>
                </div>
              </div>

              {/* Course Info */}
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                {course.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {course.desc}
              </p>

              {/* Course Details */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{course.credits}</div>
                  <div className="text-xs text-gray-500">Credits</div>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">A+</div>
                  <div className="text-xs text-gray-500">Grade Avg</div>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">92%</div>
                  <div className="text-xs text-gray-500">Employed</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className={`flex-1 bg-gradient-to-r ${getColorClasses(course.color)} hover:shadow-xl text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105`}>
                  View Details
                </button>
                <button className="px-4 py-3 border-2 border-gray-200 hover:border-gray-300 rounded-xl hover:bg-white transition-all duration-300 group-hover:scale-105">
                  ❤️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Can't Find What You're Looking For?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Explore our complete course catalog or schedule a consultation with our academic advisors to find the perfect program for your goals.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300">
                📚 View Full Catalog
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transform hover:scale-105 transition-all duration-300">
                💬 Talk to Advisor
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
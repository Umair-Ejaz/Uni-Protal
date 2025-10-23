import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 shadow-sm sticky top-0 z-50">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
            AU
          </div>
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-purple-700 bg-clip-text text-transparent">
              AUST
            </span>
            <div className="text-xs text-gray-500 -mt-1">University</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/courses" 
              className="text-gray-700 hover:text-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Courses
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/admissions" 
              className="text-gray-700 hover:text-orange-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Admissions
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-cyan-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>
          
          <div className="h-6 w-px bg-gray-300 mx-2"></div>
          
          <Link 
            to="/login" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
          >
            <span className="text-lg">👤</span>
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <Link 
            to="/login" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg flex items-center gap-1"
          >
            <span>👤</span>
            Login
          </Link>
          <button className="p-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu (Simple Implementation) */}
      <div className="md:hidden bg-white border-t border-gray-200 py-4 px-6 shadow-lg">
        <div className="flex flex-col gap-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium py-2 border-b border-gray-100">
            Home
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-purple-600 font-medium py-2 border-b border-gray-100">
            About
          </Link>
          <Link to="/courses" className="text-gray-700 hover:text-green-600 font-medium py-2 border-b border-gray-100">
            Courses
          </Link>
          <Link to="/admissions" className="text-gray-700 hover:text-orange-600 font-medium py-2 border-b border-gray-100">
            Admissions
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-cyan-600 font-medium py-2">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
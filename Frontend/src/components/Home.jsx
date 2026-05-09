import React from 'react';
import { NavLink } from 'react-router';
import { useAuth } from '../store/authStore';

function Home() {
  const { isAuthenticated, currentUser } = useAuth((state) => state);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-pulse"></div>
        <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-sm leading-tight">
            Share Your Thoughts With The World
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed">
            A modern platform for thinkers, creators, and readers. Discover insightful articles, write your own stories, and connect with a community of ideas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <NavLink 
                to={currentUser?.role === 'USER' ? '/user-profile' : currentUser?.role === 'AUTHOR' ? '/author-profile' : '/admin-profile'}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                Go to Dashboard
              </NavLink>
            ) : (
              <>
                <NavLink 
                  to="/register"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                >
                  Get Started Free
                </NavLink>
                <NavLink 
                  to="/login"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md text-white rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 relative z-20"
                >
                  Sign In
                </NavLink>
              </>
            )}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-8 relative z-20">
          {/* Feature 1 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:focus:bg-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-default">
            <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 shadow-sm">Discover Ideas</h3>
            <p className="text-gray-400 leading-relaxed shadow-sm">
              Read thousands of carefully curated articles from industry experts and passionate writers across the globe.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:focus:bg-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-default">
            <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 shadow-sm">Write Stories</h3>
            <p className="text-gray-400 leading-relaxed shadow-sm">
              Use our rich text editor to seamlessly draft, format, and publish your thoughts to a growing audience.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:focus:bg-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-default">
            <div className="w-14 h-14 bg-pink-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 shadow-sm">Engage Deeply</h3>
            <p className="text-gray-400 leading-relaxed shadow-sm">
              Leave meaningful comments, participate in discussions, and connect with authors that inspire you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
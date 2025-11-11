'use client'
import { useAuthGuard } from "@/hooks/useAuthGuard";
export default function DisboardUI() {
   useAuthGuard()

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100">
      {/* Search Bar */}
      <div className="bg-zinc-850 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search servers..."
                className="w-full px-4 py-3 pl-11 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg className="w-5 h-5 absolute left-3 top-3.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* Category Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              <button className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-full font-medium">
                All
              </button>
              <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-full transition-colors">
                Gaming
              </button>
              <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-full transition-colors">
                Music
              </button>
              <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-full transition-colors">
                Education
              </button>
              <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-full transition-colors">
                Technology
              </button>
              <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-full transition-colors">
                Community
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-zinc-800 rounded-lg p-4 border border-zinc-700">
            <div className="text-3xl font-bold text-blue-500">2,847</div>
            <div className="text-sm text-zinc-400 mt-1">Total Servers</div>
          </div>
          <div className="bg-zinc-800 rounded-lg p-4 border border-zinc-700">
            <div className="text-3xl font-bold text-green-500">1.2M</div>
            <div className="text-sm text-zinc-400 mt-1">Total Members</div>
          </div>
          <div className="bg-zinc-800 rounded-lg p-4 border border-zinc-700">
            <div className="text-3xl font-bold text-purple-500">847</div>
            <div className="text-sm text-zinc-400 mt-1">Online Now</div>
          </div>
        </div>

        {/* Server Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Server Card 1 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  G
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Gaming Paradise</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">12,453 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Join the ultimate gaming community! We host tournaments, game nights, and have channels for all your favorite games.
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Gaming</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Community</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>2.4k online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Server Card 2 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  M
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Music Lovers Hub</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">8,921 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Share your favorite music, discover new artists, and connect with fellow music enthusiasts from around the world.
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Music</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Social</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>1.8k online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Server Card 3 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  C
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Code Academy</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">15,287 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Learn programming, share code, get help with projects. From beginners to experts, all developers welcome!
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Technology</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Education</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>3.2k online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Server Card 4 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  A
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Anime Kingdom</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">22,156 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Discuss your favorite anime, manga, and Japanese culture. Watch parties, art contests, and more!
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Anime</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Community</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>5.1k online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Server Card 5 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  A
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Art Studio</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">6,745 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Share your artwork, get feedback, participate in challenges. A supportive space for artists of all skill levels.
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Art</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Creative</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>987 online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Server Card 6 */}
          <div className="bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 overflow-hidden group">
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold">
                  F
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-zinc-100 truncate">Fitness & Health</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-zinc-400">9,432 members</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
                Get fit together! Share workout routines, nutrition tips, and motivate each other to reach your fitness goals.
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Fitness</span>
                <span className="px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded">Health</span>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-700">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>1.5k online</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
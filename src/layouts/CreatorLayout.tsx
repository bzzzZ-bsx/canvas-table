import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { ChefHat, Wand2, LayoutGrid, BarChart3, Plus, Bell, Menu, X, ChevronRight, Wallet, Settings } from 'lucide-react'

const creatorNavItems = [
  { path: '/creator', label: '我的作品', icon: LayoutGrid },
  { path: '/creator/create', label: '创建作品', icon: Plus },
  { path: '/creator/analytics', label: '数据分析', icon: BarChart3 },
]

export default function CreatorLayout() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 创作者收益数据
  const earnings = 12580
  const pendingEarnings = 3280

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md border-b border-purple-900/30' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/creator" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center shadow-lg shadow-purple-900/50 group-hover:scale-105 transition-transform">
                <Wand2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-wide">创作者中心</h1>
                <p className="text-xs text-purple-400/80 font-medium">Creator Hub</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {creatorNavItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-purple-800/50 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Earnings */}
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-purple-900/30 border border-purple-500/30 rounded-lg">
                <Wallet className="w-4 h-4 text-purple-400" />
                <div>
                  <div className="text-xs text-gray-400">可提现</div>
                  <div className="text-sm font-bold text-green-400">¥{earnings.toLocaleString()}</div>
                </div>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-purple-500 rounded-full" />
              </button>

              {/* Settings */}
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>

              {/* Back to Landing */}
              <Link
                to="/"
                className="hidden md:flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                退出
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
              {/* Mobile Earnings */}
              <div className="px-4 py-3 mb-4 bg-purple-900/30 border border-purple-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-400">可提现收益</div>
                    <div className="text-lg font-bold text-green-400">¥{earnings.toLocaleString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">待结算</div>
                    <div className="text-sm text-yellow-400">¥{pendingEarnings.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {creatorNavItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-purple-800/50 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  )
                })}
                <div className="border-t border-white/10 mt-2 pt-2">
                  <Link
                    to="/"
                    className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-white transition-colors"
                  >
                    退出创作者端
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Content */}
      <Outlet />
    </div>
  )
}

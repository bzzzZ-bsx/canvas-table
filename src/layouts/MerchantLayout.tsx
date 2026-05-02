import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { ChefHat, Store, LayoutGrid, MenuSquare, Layers, Monitor, ClipboardList, Bell, Menu, X, ChevronRight, DollarSign, Settings } from 'lucide-react'

const merchantNavItems = [
  { path: '/merchant', label: '餐厅概览', icon: LayoutGrid },
  { path: '/merchant/restaurant', label: '餐厅资料', icon: Store },
  { path: '/merchant/menu', label: '菜单管理', icon: MenuSquare },
  { path: '/merchant/works', label: '作品合作', icon: Layers },
  { path: '/merchant/equipment', label: '设备管理', icon: Monitor },
  { path: '/merchant/orders', label: '订单管理', icon: ClipboardList },
]

export default function MerchantLayout() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 商家统计数据
  const stats = {
    monthlyRevenue: 128000,
    orders: 156,
    works: 24,
    equipment: 8,
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md border-b border-emerald-900/30' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/merchant" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center shadow-lg shadow-emerald-900/50 group-hover:scale-105 transition-transform">
                <Store className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-wide">商家中心</h1>
                <p className="text-xs text-emerald-400/80 font-medium">Merchant Hub</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {merchantNavItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-emerald-800/50 text-white'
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
              {/* Quick Stats */}
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-emerald-900/30 border border-emerald-500/30 rounded-lg">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <div>
                  <div className="text-xs text-gray-400">本月收入</div>
                  <div className="text-sm font-bold text-emerald-400">¥{stats.monthlyRevenue.toLocaleString()}</div>
                </div>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full" />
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
                className="lg:hidden p-2 text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-white/10 pt-4">
              {/* Mobile Stats */}
              <div className="px-4 py-3 mb-4 bg-emerald-900/30 border border-emerald-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-400">本月收入</div>
                    <div className="text-lg font-bold text-emerald-400">¥{stats.monthlyRevenue.toLocaleString()}</div>
                  </div>
                  <div className="text-right text-sm text-gray-400">
                    <div>{stats.orders} 订单</div>
                    <div>{stats.works} 作品</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {merchantNavItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-emerald-800/50 text-white'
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
                    退出商家端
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

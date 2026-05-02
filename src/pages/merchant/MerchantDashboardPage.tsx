import { Link } from 'react-router-dom'
import {
  Store, DollarSign, ClipboardList, Layers, Monitor, TrendingUp,
  Users, Calendar, MapPin, Clock, ArrowRight, ChevronRight, Star,
  Eye, CheckCircle, XCircle, AlertCircle
} from 'lucide-react'

// 商家餐厅信息
const restaurant = {
  name: '外滩三号 · 黄浦轩',
  city: '上海',
  rating: 4.9,
  totalOrders: 1568,
  monthlyOrders: 156,
  monthlyRevenue: 128000,
  activeWorks: 12,
  equipmentCount: 8,
}

// 待审核作品
const pendingWorks = [
  {
    id: 'pw1',
    title: '星际漫游',
    creator: '东京未来社',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    submittedAt: '2024-12-14',
    format: '网页体验',
    tags: ['节日', '科技'],
  },
  {
    id: 'pw2',
    title: '极光之恋',
    creator: '北欧设计工作室',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    submittedAt: '2024-12-13',
    format: '视频体验',
    tags: ['浪漫', '治愈'],
  },
]

// 近期订单
const recentOrders = [
  {
    id: 'o1',
    customer: '李先生',
    date: '2024-12-15 19:00',
    guests: 4,
    work: '赛博朋克圣诞夜',
    amount: 5880,
    status: 'confirmed',
  },
  {
    id: 'o2',
    customer: '王女士',
    date: '2024-12-15 20:00',
    guests: 2,
    work: '星河邂逅 · 浪漫晚餐',
    amount: 3960,
    status: 'confirmed',
  },
  {
    id: 'o3',
    customer: '张先生',
    date: '2024-12-16 18:30',
    guests: 6,
    work: '水墨丹青宴',
    amount: 8860,
    status: 'pending',
  },
]

// 设备状态
const equipment = [
  { id: 1, name: '投影仪 A1', status: 'online', resolution: '4K', location: '包间1' },
  { id: 2, name: '投影仪 A2', status: 'online', resolution: '4K', location: '包间2' },
  { id: 3, name: '投影仪 B1', status: 'online', resolution: '1080P', location: '大厅' },
  { id: 4, name: '触控系统 T1', status: 'offline', resolution: '-', location: '包间1' },
]

// 月度收入趋势
const monthlyRevenue = [
  { month: '7月', value: 98000 },
  { month: '8月', value: 105000 },
  { month: '9月', value: 112000 },
  { month: '10月', value: 118000 },
  { month: '11月', value: 125000 },
  { month: '12月', value: 128000 },
]

const maxValue = Math.max(...monthlyRevenue.map(d => d.value))

export default function MerchantDashboardPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Restaurant Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{restaurant.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {restaurant.city}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {restaurant.rating}
                </span>
              </div>
            </div>
          </div>
          <Link
            to="/merchant/restaurant"
            className="px-4 py-2 border border-emerald-500/50 text-emerald-400 rounded-lg hover:bg-emerald-500/10 transition-colors flex items-center gap-2"
          >
            编辑餐厅信息
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: '本月收入',
              value: `¥${restaurant.monthlyRevenue.toLocaleString()}`,
              change: '+12%',
              icon: DollarSign,
              color: 'text-green-400',
              bg: 'bg-green-900/20',
            },
            {
              label: '本月订单',
              value: restaurant.monthlyOrders,
              change: '+8%',
              icon: ClipboardList,
              color: 'text-blue-400',
              bg: 'bg-blue-900/20',
            },
            {
              label: '活跃作品',
              value: restaurant.activeWorks,
              change: '+3',
              icon: Layers,
              color: 'text-purple-400',
              bg: 'bg-purple-900/20',
            },
            {
              label: '设备在线',
              value: `${equipment.filter(e => e.status === 'online').length}/${equipment.length}`,
              change: '',
              icon: Monitor,
              color: 'text-emerald-400',
              bg: 'bg-emerald-900/20',
            },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                  {stat.change && <span className="text-xs text-green-400">{stat.change}</span>}
                </div>
              </div>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Works Review */}
          <div className="lg:col-span-2 bg-gray-900/50 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-yellow-900/20 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-lg font-medium text-white">待审核作品</h3>
                <span className="px-2 py-0.5 bg-yellow-600 text-white text-xs rounded-full">
                  {pendingWorks.length}
                </span>
              </div>
              <Link
                to="/merchant/works"
                className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
              >
                查看全部
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {pendingWorks.map((work) => (
                <div key={work.id} className="flex items-center gap-4 p-4 bg-black/30 rounded-xl">
                  <img
                    src={work.avatar}
                    alt={work.creator}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-white font-medium">{work.title}</div>
                    <div className="text-sm text-gray-500">by {work.creator}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                        {work.format}
                      </span>
                      {work.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-2">{work.submittedAt}</div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-500 transition-colors flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        通过
                      </button>
                      <button className="px-3 py-1.5 bg-gray-700 text-gray-300 text-sm rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-1">
                        <XCircle className="w-3 h-3" />
                        拒绝
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Status */}
          <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-900/20 flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-medium text-white">设备状态</h3>
              </div>
              <Link
                to="/merchant/equipment"
                className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
              >
                管理
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {equipment.map((eq) => (
                <div key={eq.id} className="flex items-center justify-between p-3 bg-black/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${eq.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`} />
                    <div>
                      <div className="text-white text-sm">{eq.name}</div>
                      <div className="text-xs text-gray-500">{eq.location}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs ${eq.status === 'online' ? 'text-green-400' : 'text-red-400'}`}>
                      {eq.status === 'online' ? '在线' : '离线'}
                    </div>
                    <div className="text-xs text-gray-500">{eq.resolution}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="mt-8 bg-gray-900/50 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-900/20 flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-medium text-white">近期订单</h3>
            </div>
            <Link
              to="/merchant/orders"
              className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              查看全部
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">顾客</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">日期</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">作品</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">人数</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">金额</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-400 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="text-white">{order.customer}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-gray-400 text-sm">{order.date}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-white text-sm">{order.work}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-gray-400 text-sm">{order.guests}人</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-green-400 font-medium">¥{order.amount.toLocaleString()}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        order.status === 'confirmed' ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'
                      }`}>
                        {order.status === 'confirmed' ? '已确认' : '待确认'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="mt-8 bg-gray-900/50 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-900/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-lg font-medium text-white">月度收入趋势</h3>
            </div>
          </div>
          <div className="h-48 flex items-end justify-between gap-4">
            {monthlyRevenue.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center" style={{ height: `${(d.value / maxValue) * 160}px` }}>
                  <div
                    className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg transition-all hover:from-emerald-500 hover:to-emerald-300"
                    style={{ height: '100%' }}
                  />
                </div>
                <span className="text-xs text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: '管理菜单', desc: '定义餐厅菜品结构', icon: Store, path: '/merchant/menu', color: 'emerald' },
            { label: '审核作品', desc: `${pendingWorks.length} 个待审核`, icon: Layers, path: '/merchant/works', color: 'yellow' },
            { label: '查看订单', desc: '管理餐厅预订', icon: ClipboardList, path: '/merchant/orders', color: 'blue' },
          ].map((action) => {
            const Icon = action.icon
            const colorClass = action.color === 'emerald' ? 'from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600' :
                             action.color === 'yellow' ? 'from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600' :
                             'from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600'
            return (
              <Link
                key={action.label}
                to={action.path}
                className={`bg-gradient-to-r ${colorClass} rounded-2xl p-6 transition-all flex items-center justify-between group`}
              >
                <div>
                  <div className="text-white font-medium mb-1">{action.label}</div>
                  <div className="text-white/70 text-sm">{action.desc}</div>
                </div>
                <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform" />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

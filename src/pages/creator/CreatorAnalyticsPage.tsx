import { Link } from 'react-router-dom'
import {
  Wand2, Eye, Play, DollarSign, TrendingUp, Users, Calendar,
  ArrowRight, ArrowLeft, ChevronRight, Star, MapPin, BarChart3
} from 'lucide-react'

// 创作者作品数据
const creatorWorks = [
  {
    id: 'w1',
    title: '赛博朋克圣诞夜',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
    restaurant: '外滩三号 · 黄浦轩',
    uses: 89,
    earnings: 7120,
  },
  {
    id: 'w2',
    title: '水墨丹青宴',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    restaurant: '豫园 · 海上宴',
    uses: 156,
    earnings: 12480,
  },
  {
    id: 'w3',
    title: '星河邂逅 · 浪漫晚餐',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    restaurant: '玛黑区 · 烛光轩',
    uses: 103,
    earnings: 5150,
  },
]

// 收益趋势数据
const monthlyData = [
  { month: '1月', value: 1200 },
  { month: '2月', value: 2400 },
  { month: '3月', value: 1800 },
  { month: '4月', value: 3200 },
  { month: '5月', value: 2800 },
  { month: '6月', value: 3600 },
  { month: '7月', value: 3100 },
  { month: '8月', value: 4200 },
  { month: '9月', value: 3800 },
  { month: '10月', value: 4500 },
  { month: '11月', value: 4100 },
  { month: '12月', value: 5200 },
]

// 餐厅分布数据
const restaurantDistribution = [
  { name: '外滩三号', city: '上海', uses: 156, percentage: 45 },
  { name: '豫园', city: '上海', uses: 98, percentage: 28 },
  { name: '玛黑区', city: '巴黎', uses: 52, percentage: 15 },
  { name: '表参道', city: '东京', uses: 42, percentage: 12 },
]

export default function CreatorAnalyticsPage() {
  const maxValue = Math.max(...monthlyData.map(d => d.value))

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">数据分析</h1>
          <p className="text-gray-400 mt-1">追踪你的作品表现和收益</p>
        </div>

        {/* Time Filter */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {['最近30天', '最近90天', '全部时间'].map((period, i) => (
              <button
                key={period}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  i === 0
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-900/50 border border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500">
            数据更新于 2024-12-15
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: '总浏览量', value: '45,890', change: '+12%', icon: Eye, color: 'text-blue-400', bg: 'bg-blue-900/20' },
            { label: '总使用次数', value: '1,247', change: '+8%', icon: Play, color: 'text-green-400', bg: 'bg-green-900/20' },
            { label: '总收益', value: '¥24,860', change: '+15%', icon: DollarSign, color: 'text-yellow-400', bg: 'bg-yellow-900/20' },
            { label: '转化率', value: '2.7%', change: '+0.3%', icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-900/20' },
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
                  <span className="text-xs text-green-400">{stat.change}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Trend Chart */}
          <div className="lg:col-span-2 bg-gray-900/50 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-white">收益趋势</h3>
              <div className="flex gap-2">
                {['收益', '订单', '浏览'].map((tab) => (
                  <button
                    key={tab}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      tab === '收益' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-64 flex items-end justify-between gap-2">
              {monthlyData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center" style={{ height: `${(d.value / maxValue) * 180}px` }}>
                    <div
                      className="w-full bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-lg transition-all hover:from-purple-500 hover:to-pink-400"
                      style={{ height: '100%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-500 px-2">
              {monthlyData.map((d, i) => (
                <span key={i}>{d.month}</span>
              ))}
            </div>
          </div>

          {/* Restaurant Distribution */}
          <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-medium text-white mb-6">餐厅分布</h3>
            <div className="space-y-4">
              {restaurantDistribution.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-white text-sm">{item.name}</span>
                      <span className="text-xs text-gray-500">({item.city})</span>
                    </div>
                    <span className="text-sm text-gray-400">{item.uses}次</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Works */}
        <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-white">热门作品</h3>
            <Link
              to="/creator"
              className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
            >
              查看全部
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {creatorWorks.sort((a, b) => b.uses - a.uses).map((work, i) => (
              <div key={work.id} className="flex items-center gap-4 p-4 bg-black/30 rounded-xl">
                <div className="w-8 h-8 bg-purple-600/20 text-purple-400 rounded-lg flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <img src={work.cover} alt={work.title} className="w-16 h-12 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="text-white font-medium">{work.title}</div>
                  <div className="text-xs text-gray-500">{work.restaurant}</div>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-medium">¥{work.earnings.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{work.uses} 次使用</div>
                </div>
                <Link
                  to={`/work/${work.id}`}
                  className="px-3 py-2 bg-gray-800 text-gray-400 text-sm rounded-lg hover:bg-gray-700 transition-colors"
                >
                  查看
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-gray-900/50 rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-medium text-white mb-6">近期动态</h3>
          <div className="space-y-4">
            {[
              { type: 'use', title: '水墨丹青宴', restaurant: '豫园 · 海上宴', time: '2小时前', city: '上海' },
              { type: 'use', title: '赛博朋克圣诞夜', restaurant: '外滩三号 · 黄浦轩', time: '5小时前', city: '上海' },
              { type: 'earning', title: '收益到账', amount: '¥320', time: '昨天', city: '' },
              { type: 'use', title: '星河邂逅 · 浪漫晚餐', restaurant: '玛黑区 · 烛光轩', time: '昨天', city: '巴黎' },
              { type: 'new', title: '新作品审核通过', title2: '星际漫游', time: '3天前', city: '' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'use' ? 'bg-green-900/20' :
                  activity.type === 'earning' ? 'bg-yellow-900/20' : 'bg-purple-900/20'
                }`}>
                  {activity.type === 'use' && <Users className="w-5 h-5 text-green-400" />}
                  {activity.type === 'earning' && <DollarSign className="w-5 h-5 text-yellow-400" />}
                  {activity.type === 'new' && <Star className="w-5 h-5 text-purple-400" />}
                </div>
                <div className="flex-1">
                  <div className="text-white text-sm">
                    {activity.type === 'use' && (
                      <>你的作品 <span className="text-purple-400">{activity.title}</span> 被使用</>
                    )}
                    {activity.type === 'earning' && (
                      <><span className="text-yellow-400">{activity.amount}</span> 已到账</>
                    )}
                    {activity.type === 'new' && (
                      <>作品 <span className="text-purple-400">{activity.title2}</span> 审核通过</>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    {activity.restaurant && <span>{activity.restaurant}</span>}
                    {activity.city && <span className="ml-2">{activity.city}</span>}
                  </div>
                </div>
                <div className="text-xs text-gray-500">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

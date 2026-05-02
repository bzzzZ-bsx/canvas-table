import { useState } from 'react'
import { Star, Gift, MapPin, Calendar, Camera, Music, Sparkles, ChevronRight, Award, TrendingUp, Globe, CreditCard, QrCode, Copy, ArrowUpRight } from 'lucide-react'

const recentTraces = [
  {
    id: 1,
    restaurant: 'NICE 2035 社区厨房',
    location: '上海',
    date: '2024-03-15',
    theme: '🎄 圣诞奇缘',
    dishes: ['惠灵顿牛排', '黑松露意面'],
    points: 1250,
    level: 'Gold',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    restaurant: '量子厨房 Lab',
    location: '东京',
    date: '2024-03-10',
    theme: '🎆 赛博敦煌',
    dishes: ['创意寿司拼盘', '分子料理甜点'],
    points: 2300,
    level: 'Diamond',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    restaurant: '莫奈花园 Fine Dining',
    location: '巴黎',
    date: '2024-03-05',
    theme: '🌸 莫奈花园',
    dishes: ['法式鹅肝', '香煎龙虾'],
    points: 3500,
    level: 'Diamond',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&h=300&fit=crop',
  },
]

const achievements = [
  { id: 1, name: '首位创作者', icon: '👑', progress: 100, total: 1 },
  { id: 2, name: '全球探索者', icon: '🌍', progress: 45, total: 10 },
  { id: 3, name: '美食策展人', icon: '🎨', progress: 70, total: 100 },
  { id: 4, name: '社交达人', icon: '💫', progress: 85, total: 50 },
]

const stats = [
  { label: '累计餐迹', value: '12', icon: Calendar, color: 'text-red-400' },
  { label: '创作积分', value: '7,050', icon: Sparkles, color: 'text-yellow-400' },
  { label: '覆盖城市', value: '8', icon: Globe, color: 'text-green-400' },
  { label: '成就徽章', value: '15', icon: Award, color: 'text-purple-400' },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'traces' | 'achievements' | 'wallet'>('traces')

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-red-950/20 to-black">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* User Info */}
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center text-4xl shadow-2xl shadow-red-900/50">
              👨‍🍳
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">美食探索家</h1>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-gradient-to-r from-yellow-600 to-amber-600 rounded-full text-sm text-white font-medium">
                  ⭐ Diamond 会员
                </span>
                <span className="text-gray-400 text-sm">ID: CT8923</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="p-4 bg-gray-900/50 rounded-xl border border-white/10 text-center">
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex gap-1">
            {[
              { id: 'traces', label: '我的餐迹', icon: Calendar },
              { id: 'achievements', label: '成就徽章', icon: Award },
              { id: 'wallet', label: '积分钱包', icon: CreditCard },
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-red-600 text-white'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Traces Tab */}
        {activeTab === 'traces' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">用餐记录</h2>
              <button className="text-sm text-red-400 hover:text-red-300">查看全部</button>
            </div>

            {recentTraces.map((trace) => (
              <div key={trace.id} className="group rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-950 border border-white/10 hover:border-white/20 transition-all">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-48 h-40 md:h-auto">
                    <img
                      src={trace.image}
                      alt={trace.restaurant}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{trace.restaurant}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {trace.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {trace.date}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-400">+{trace.points}</div>
                        <div className="text-xs text-gray-400">积分</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 bg-gradient-to-r from-red-900/50 to-green-900/50 rounded-full text-sm text-white">
                        {trace.theme}
                      </span>
                      {trace.dishes.map((dish, i) => (
                        <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-400">
                          {dish}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-sm text-gray-500">餐迹 #{8923 + trace.id}</span>
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 bg-white/5 rounded-lg text-sm text-gray-400 hover:bg-white/10 transition-colors">
                          查看详情
                        </button>
                        <button className="px-3 py-1.5 bg-red-900/50 rounded-lg text-sm text-red-300 hover:bg-red-900/70 transition-colors">
                          重新体验
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl border border-white/10"
                >
                  <div className="text-4xl mb-4">{achievement.icon}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{achievement.name}</h3>
                  <div className="mb-2">
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all"
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    {achievement.progress} / {achievement.total}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gradient-to-br from-yellow-900/20 to-amber-900/20 rounded-2xl border border-yellow-800/30">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-5xl">🏆</div>
                <div>
                  <h3 className="text-xl font-semibold text-white">下一等级: Legend</h3>
                  <p className="text-gray-400">再获得 4,950 积分即可升级</p>
                </div>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-600 to-amber-500 rounded-full"
                  style={{ width: '59%' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Wallet Tab */}
        {activeTab === 'wallet' && (
          <div className="space-y-6">
            {/* Balance Card */}
            <div className="p-8 bg-gradient-to-br from-red-800 to-red-900 rounded-2xl shadow-2xl shadow-red-900/50">
              <div className="text-sm text-red-200 mb-2">可使用积分</div>
              <div className="text-5xl font-bold text-white mb-6">7,050</div>

              <div className="flex gap-4">
                <button className="flex-1 py-3 bg-white/20 rounded-xl text-white font-medium hover:bg-white/30 transition-colors">
                  充值积分
                </button>
                <button className="flex-1 py-3 bg-white rounded-xl text-red-800 font-medium hover:bg-red-50 transition-colors">
                  兑换礼品
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-900/50 flex items-center justify-center">
                  <QrCode className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-medium">收款码</h4>
                  <p className="text-sm text-gray-400">分享获积分</p>
                </div>
              </button>

              <button className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-green-900/50 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-medium">赠送积分</h4>
                  <p className="text-sm text-gray-400">送给好友</p>
                </div>
              </button>
            </div>

            {/* Transaction History */}
            <div className="bg-gray-900/50 rounded-2xl border border-white/10 overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-semibold text-white">积分明细</h3>
              </div>

              {[
                { id: 1, type: 'earn', desc: '用餐创作奖励', amount: '+1250', date: '03-15', status: 'success' },
                { id: 2, type: 'spend', desc: '主题包兑换', amount: '-500', date: '03-12', status: 'success' },
                { id: 3, type: 'earn', desc: '分享奖励', amount: '+200', date: '03-10', status: 'success' },
                { id: 4, type: 'earn', desc: '用餐创作奖励', amount: '+2300', date: '03-10', status: 'success' },
              ].map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === 'earn' ? 'bg-green-900/50' : 'bg-red-900/50'
                    }`}>
                      {tx.type === 'earn' ? (
                        <TrendingUp className="w-5 h-5 text-green-400" />
                      ) : (
                        <CreditCard className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{tx.desc}</h4>
                      <p className="text-sm text-gray-500">{tx.date}</p>
                    </div>
                  </div>
                  <span className={`text-lg font-bold ${tx.type === 'earn' ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

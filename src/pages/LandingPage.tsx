import { Link } from 'react-router-dom'
import {
  ChefHat, Users, Wand2, Store, ArrowRight, Sparkles, Layers, TrendingUp,
  MapPin, Gift, Star, Play, ChevronRight
} from 'lucide-react'

// 三个身份入口卡片
const roleCards = [
  {
    id: 'customer',
    icon: Users,
    gradient: 'from-red-600 to-red-800',
    bgPattern: 'bg-red-900/20',
    borderColor: 'hover:border-red-500/50',
    title: '顾客入口',
    subtitle: '用餐者 · 体验者',
    description: '浏览餐厅与创作者体验，预订沉浸式用餐',
    features: ['探索精选餐厅', '体验创作者作品', '预订沉浸式餐桌'],
    cta: '以顾客身份进入',
    path: '/customer',
    stats: {
      value: '500+',
      label: '精选餐厅'
    },
    secondaryStats: {
      value: '1000+',
      label: '创作者体验'
    }
  },
  {
    id: 'creator',
    icon: Wand2,
    gradient: 'from-purple-600 to-purple-800',
    bgPattern: 'bg-purple-900/20',
    borderColor: 'hover:border-purple-500/50',
    title: '创作者入口',
    subtitle: '设计师 · 艺术家',
    description: '基于餐厅菜单设计体验内容并获得收益',
    features: ['绑定餐厅菜单', '创作体验内容', '获取作品收益'],
    cta: '以创作者身份进入',
    path: '/creator',
    stats: {
      value: '300+',
      label: '认证创作者'
    },
    secondaryStats: {
      value: '70%',
      label: '收益分成'
    }
  },
  {
    id: 'merchant',
    icon: Store,
    gradient: 'from-emerald-600 to-emerald-800',
    bgPattern: 'bg-emerald-900/20',
    borderColor: 'hover:border-emerald-500/50',
    title: '商家入口',
    subtitle: '餐厅 · 场地',
    description: '管理餐厅、菜单与投影体验内容',
    features: ['管理菜单结构', '审核创作者作品', '设备与订单管理'],
    cta: '以商家身份进入',
    path: '/merchant',
    stats: {
      value: '50+',
      label: '合作餐厅'
    },
    secondaryStats: {
      value: '10%',
      label: '平台服务费'
    }
  }
]

// 平台特色展示
const features = [
  {
    icon: Layers,
    title: '菜品节点投影',
    description: '为每一道菜配置独特的视觉体验',
    color: 'text-red-400',
    bg: 'bg-red-900/20'
  },
  {
    icon: Sparkles,
    title: '创作者生态',
    description: '全球设计师创作优质体验内容',
    color: 'text-purple-400',
    bg: 'bg-purple-900/20'
  },
  {
    icon: TrendingUp,
    title: '收益分成',
    description: '创作者获得70%作品收益',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/20'
  },
  {
    icon: MapPin,
    title: '全球覆盖',
    description: '支持上海、东京、巴黎、纽约',
    color: 'text-yellow-400',
    bg: 'bg-yellow-900/20'
  }
]

// 热门体验
const hotExperiences = [
  {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    creator: '星厨创作社',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
    tags: ['圣诞节', '赛博'],
    price: 89
  },
  {
    id: 'spring_ink',
    title: '水墨丹青宴',
    creator: '水墨轩主',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    tags: ['春节', '东方'],
    price: 128
  },
  {
    id: 'romantic_starry',
    title: '星河邂逅',
    creator: '巴黎之恋',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    tags: ['情人节', '浪漫'],
    price: 198
  }
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center shadow-lg shadow-red-900/50">
                <ChefHat className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-wide">CanvasTable</h1>
                <p className="text-xs text-red-400/80 font-medium">AI造物餐厅</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/customer"
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                了解更多
              </Link>
              <Link
                to="/customer"
                className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-medium hover:from-red-500 hover:to-red-600 transition-all shadow-lg shadow-red-900/50"
              >
                开始探索
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-black to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-800/50 rounded-full text-red-400 text-sm">
              <Sparkles className="w-4 h-4" />
              <span>全球首个餐桌投影体验平台</span>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              每一顿饭
              <br />
              <span className="bg-gradient-to-r from-red-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent">
                都是艺术创作
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              连接顾客、创作者与餐厅的三角平台。
              <br />
              让餐桌成为沉浸式数字艺术画廊。
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/customer"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold hover:from-red-500 hover:to-red-600 transition-all shadow-lg shadow-red-900/50 flex items-center gap-2"
              >
                立即探索
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/creator"
                className="px-8 py-4 border border-white/20 text-white rounded-xl font-medium hover:bg-white/5 transition-all flex items-center gap-2"
              >
                <Wand2 className="w-5 h-5" />
                成为创作者
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-gray-500">精选餐厅</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">1000+</div>
              <div className="text-sm text-gray-500">创作者体验</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">10+</div>
              <div className="text-sm text-gray-500">覆盖城市</div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              选择你的身份
            </h2>
            <p className="text-gray-400 text-lg">
              在CanvasTable，每个人都有属于自己的角色
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roleCards.map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.id}
                  to={card.path}
                  className={`group relative bg-gray-900/50 rounded-3xl p-8 border border-white/10 ${card.borderColor} transition-all duration-300 hover:shadow-2xl overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className={`absolute top-0 right-0 w-40 h-40 ${card.bgPattern} rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <div className="text-sm text-gray-500 mb-1">{card.subtitle}</div>
                    <h3 className="text-2xl font-bold text-white mb-3">{card.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{card.description}</p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {card.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${card.gradient}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-black/30 rounded-xl">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">{card.stats.value}</div>
                        <div className="text-xs text-gray-500">{card.stats.label}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">{card.secondaryStats.value}</div>
                        <div className="text-xs text-gray-500">{card.secondaryStats.label}</div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className={`w-full py-3 bg-gradient-to-r ${card.gradient} text-white rounded-xl font-medium text-center flex items-center justify-center gap-2 group-hover:shadow-lg transition-all`}>
                      {card.cta}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black via-gray-950/50 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              平台核心能力
            </h2>
            <p className="text-gray-400 text-lg">
              为餐桌体验注入数字艺术生命力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="p-6 bg-gray-900/50 rounded-2xl border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Hot Experiences Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">热门体验预览</h2>
              <p className="text-gray-400">来自认证创作者的精选作品</p>
            </div>
            <Link
              to="/customer"
              className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              查看全部
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotExperiences.map((exp) => (
              <Link
                key={exp.id}
                to={`/work/${exp.id}`}
                className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={exp.cover}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 right-3">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-green-400 font-bold rounded-lg">
                      ¥{exp.price}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      精选
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {exp.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{exp.creator}</span>
                    <div className="flex gap-1">
                      {exp.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-black via-red-950/10 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              平台运作流程
            </h2>
            <p className="text-gray-400 text-lg">
              简单四步，开启沉浸式用餐体验
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: '选择体验', desc: '在创作者大厅浏览心仪的餐桌投影体验' },
              { step: '02', title: '预订餐厅', desc: '选择提供该体验的餐厅并完成预订' },
              { step: '03', title: '到店体验', desc: '餐厅自动加载创作者设计的投影内容' },
              { step: '04', title: '分享评价', desc: '体验后可以收藏、分享并评价作品' }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-gray-800 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-gray-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="p-12 bg-gradient-to-r from-red-900/30 via-purple-900/30 to-emerald-900/30 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-4">
              准备好开启你的创作之旅了吗？
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              加入CanvasTable，成为餐桌艺术创作者，获得70%作品收益分成
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/creator"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-bold hover:from-purple-500 hover:to-purple-600 transition-all shadow-lg shadow-purple-900/50 flex items-center gap-2"
              >
                <Wand2 className="w-5 h-5" />
                立即成为创作者
              </Link>
              <Link
                to="/merchant"
                className="px-8 py-4 border border-emerald-500/50 text-emerald-400 rounded-xl font-medium hover:bg-emerald-500/10 transition-all flex items-center gap-2"
              >
                <Store className="w-5 h-5" />
                餐厅入驻
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center">
                  <ChefHat className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">CanvasTable</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                从食客到创作者，从餐桌到画廊。让每一顿饭成为可沉淀、可交易、可传播的数字资产。
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">平台入口</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/customer" className="hover:text-red-400 transition-colors">顾客入口</Link></li>
                <li><Link to="/creator" className="hover:text-purple-400 transition-colors">创作者入口</Link></li>
                <li><Link to="/merchant" className="hover:text-emerald-400 transition-colors">商家入口</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">热门内容</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/work/xmas_cyber" className="hover:text-red-400 transition-colors">赛博朋克圣诞夜</Link></li>
                <li><Link to="/work/spring_ink" className="hover:text-red-400 transition-colors">水墨丹青宴</Link></li>
                <li><Link to="/work/romantic_starry" className="hover:text-red-400 transition-colors">星河邂逅</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">联系我们</h4>
              <p className="text-gray-400 text-sm mb-4">
                加入CanvasTable全球网络，开启餐饮元宇宙新纪元
              </p>
              <div className="flex items-center gap-3">
                <Link
                  to="/customer"
                  className="px-4 py-2 border border-red-800/50 text-red-400 rounded-lg text-sm hover:bg-red-900/20 transition-colors"
                >
                  申请加盟
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 CanvasTable. 上海国际设计创新研究院 NICE Global Initiative
            </p>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Cookie Settings</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

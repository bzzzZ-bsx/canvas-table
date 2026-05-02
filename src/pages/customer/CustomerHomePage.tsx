import { Link } from 'react-router-dom'
import {
  ChefHat, MapPin, Globe, Wand2, Star, TrendingUp, Heart, Eye, Calendar,
  Sparkles, Gift, ArrowRight, ChevronRight, Flame, Play, Filter
} from 'lucide-react'

// 节日分类
const festivals = [
  { name: '圣诞节', icon: '🎄', gradient: 'from-red-600 to-green-600' },
  { name: '情人节', icon: '💕', gradient: 'from-pink-600 to-red-600' },
  { name: '春节', icon: '🧧', gradient: 'from-red-600 to-yellow-600' },
  { name: '生日', icon: '🎂', gradient: 'from-purple-600 to-pink-600' },
  { name: '纪念日', icon: '💎', gradient: 'from-blue-600 to-purple-600' },
]

// 热门餐厅
const popularRestaurants = [
  {
    id: 'bund-3',
    name: '外滩三号 · 黄浦轩',
    city: '上海',
    cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    rating: 4.9,
    price: 888,
    tags: ['创意中餐', '江景']
  },
  {
    id: 'yuyuan',
    name: '豫园 · 海上宴',
    city: '上海',
    cover: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
    rating: 4.8,
    price: 688,
    tags: ['本帮菜', '古典']
  },
  {
    id: 'omotesando',
    name: '表参道 · 樱华亭',
    city: '东京',
    cover: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600&h=400&fit=crop',
    rating: 4.9,
    price: 1288,
    tags: ['日料', '现代']
  },
  {
    id: 'marais',
    name: '玛黑区 · 烛光轩',
    city: '巴黎',
    cover: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    rating: 4.7,
    price: 988,
    tags: ['法餐', '浪漫']
  },
]

// 推荐作品
const featuredWorks = [
  {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    creator: '星厨创作社',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
    tags: ['圣诞节', '赛博'],
    price: 89,
    likes: 234,
    isHot: true,
  },
  {
    id: 'spring_ink',
    title: '水墨丹青宴',
    creator: '水墨轩主',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    tags: ['春节', '东方'],
    price: 128,
    likes: 456,
    isHot: true,
  },
  {
    id: 'romantic_starry',
    title: '星河邂逅 · 浪漫晚餐',
    creator: '巴黎之恋',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    tags: ['情人节', '浪漫'],
    price: 198,
    likes: 389,
    isHot: false,
  },
  {
    id: 'birthday_party',
    title: '星光生日宴',
    creator: '派对策划师',
    cover: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=400&fit=crop',
    tags: ['生日', '梦幻'],
    price: 128,
    likes: 289,
    isHot: false,
  },
]

export default function CustomerHomePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-black to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              发现沉浸式<span className="text-red-500">餐桌体验</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              浏览全球认证餐厅与创作者作品，开启独一无二的沉浸式用餐之旅
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* 餐厅入口 */}
            <Link
              to="/customer/restaurants"
              className="group bg-gray-900/80 border border-white/10 rounded-2xl p-6 hover:border-red-500/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">探索餐厅</h3>
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-gray-400 text-sm mb-4">
                    浏览全球500+精选餐厅，寻找适合你的沉浸式用餐场所
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 text-xs rounded-full">上海</span>
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 text-xs rounded-full">东京</span>
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 text-xs rounded-full">巴黎</span>
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 text-xs rounded-full">纽约</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* 创作者体验入口 */}
            <Link
              to="/customer/creator-hall"
              className="group bg-gray-900/80 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center flex-shrink-0">
                  <Wand2 className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">创作者体验</h3>
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-gray-400 text-sm mb-4">
                    探索1000+创作者设计的沉浸式餐桌投影体验
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <span>精选作品</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <TrendingUp className="w-4 h-4 text-red-400" />
                      <span>热门推荐</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Festival Categories */}
      <section className="py-12 bg-gradient-to-b from-black to-gray-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">节日分类</h2>
            <Link
              to="/customer/creator-hall"
              className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
            >
              查看全部
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {festivals.map((festival) => (
              <Link
                key={festival.name}
                to={`/customer/creator-hall?festival=${festival.name}`}
                className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 bg-gradient-to-r ${festival.gradient} rounded-2xl hover:scale-105 transition-transform`}
              >
                <span className="text-2xl">{festival.icon}</span>
                <span className="text-white font-medium">{festival.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">探索创作者体验</h2>
              <p className="text-gray-400 text-sm">来自全球认证创作者的沉浸式作品</p>
            </div>
            <Link
              to="/customer/creator-hall"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-purple-900/30 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-900/50 transition-colors"
            >
              <Wand2 className="w-4 h-4" />
              进入创作者大厅
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredWorks.map((work) => (
              <Link
                key={work.id}
                to={`/work/${work.id}`}
                className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={work.cover}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {work.isHot && (
                      <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        热门
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 right-3">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-green-400 font-bold rounded-lg">
                      ¥{work.price}
                    </span>
                  </div>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{work.creator}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {work.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Heart className="w-4 h-4" />
                      {work.likes}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="mt-8 md:hidden">
            <Link
              to="/customer/creator-hall"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-900/30 border border-purple-500/30 text-purple-400 rounded-xl"
            >
              <Wand2 className="w-4 h-4" />
              进入创作者大厅，发现更多体验
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="py-12 bg-gradient-to-b from-gray-950/50 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">热门餐厅</h2>
              <p className="text-gray-400 text-sm">精选提供沉浸式体验的餐厅</p>
            </div>
            <Link
              to="/customer/restaurants"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-900/50 transition-colors"
            >
              <Globe className="w-4 h-4" />
              查看全部餐厅
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRestaurants.map((restaurant) => (
              <Link
                key={restaurant.id}
                to={`/customer/restaurants/${restaurant.id}`}
                className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={restaurant.cover}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* City Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {restaurant.city}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-yellow-400 text-xs font-bold rounded flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400" />
                      {restaurant.rating}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 right-3">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-green-400 font-bold rounded-lg">
                      ¥{restaurant.price}+                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-300 transition-colors">
                    {restaurant.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {restaurant.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="mt-8 md:hidden">
            <Link
              to="/customer/restaurants"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-900/30 border border-red-500/30 text-red-400 rounded-xl"
            >
              <Globe className="w-4 h-4" />
              查看全部餐厅
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-2">如何预订沉浸式体验</h2>
            <p className="text-gray-400">简单三步，开启难忘的沉浸式用餐之旅</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: '选择作品',
                desc: '在创作者大厅浏览并选择心仪的餐桌投影体验',
                icon: Wand2,
                color: 'text-purple-400',
                bg: 'bg-purple-900/20'
              },
              {
                step: '2',
                title: '预订餐厅',
                desc: '查看支持该作品的餐厅，选择时间与桌位',
                icon: Globe,
                color: 'text-red-400',
                bg: 'bg-red-900/20'
              },
              {
                step: '3',
                title: '到店体验',
                desc: '到店后系统自动加载创作者设计的投影内容',
                icon: Sparkles,
                color: 'text-emerald-400',
                bg: 'bg-emerald-900/20'
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="relative text-center">
                  <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <div className="text-4xl font-bold text-gray-800 mb-2">{item.step}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-8 right-0 translate-x-1/2">
                      <ArrowRight className="w-6 h-6 text-gray-700" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="p-8 bg-gradient-to-r from-purple-900/30 to-red-900/30 rounded-3xl border border-white/10 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              准备好开启你的沉浸式用餐之旅了吗？
            </h2>
            <p className="text-gray-400 mb-6">
              浏览全球精选餐厅与创作者作品，寻找属于你的独特体验
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/customer/creator-hall"
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:from-purple-500 hover:to-purple-600 transition-all flex items-center gap-2"
              >
                <Wand2 className="w-5 h-5" />
                探索创作者体验
              </Link>
              <Link
                to="/customer/restaurants"
                className="px-6 py-3 border border-red-500/50 text-red-400 rounded-xl font-medium hover:bg-red-500/10 transition-all flex items-center gap-2"
              >
                <Globe className="w-5 h-5" />
                浏览餐厅地图
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Wand2, Search, Filter, TrendingUp, Heart, Eye, Star, Calendar,
  Sparkles, Globe, Layout, Play, ChevronRight, ArrowRight,
  Flame, Gift, Users, Clock, Bookmark, Share2, Check, X, MapPin
} from 'lucide-react'

// 创作者作品数据
const creatorWorks = [
  {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
    creator: '星厨创作社',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    restaurant: '外滩三号 · 黄浦轩',
    restaurantCity: '上海',
    tags: ['圣诞节', '赛博'],
    format: 'template',
    formatLabel: '模板组合',
    uses: 89,
    likes: 234,
    views: 1256,
    price: 89,
    isHot: true,
    isNew: false,
    featured: true,
  },
  {
    id: 'spring_ink',
    title: '水墨丹青宴',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    creator: '水墨轩主',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    restaurant: '豫园 · 海上宴',
    restaurantCity: '上海',
    tags: ['春节', '东方'],
    format: 'web',
    formatLabel: '网页体验',
    uses: 156,
    likes: 456,
    views: 2341,
    price: 128,
    isHot: true,
    isNew: false,
    featured: true,
  },
  {
    id: 'romantic_starry',
    title: '星河邂逅 · 浪漫晚餐',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    creator: '巴黎之恋',
    creatorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    restaurant: '玛黑区 · 烛光轩',
    restaurantCity: '巴黎',
    tags: ['情人节', '浪漫'],
    format: 'video',
    formatLabel: '视频体验',
    uses: 103,
    likes: 389,
    views: 1890,
    price: 198,
    isHot: false,
    isNew: false,
    featured: true,
  },
  {
    id: 'cyber_punk',
    title: '赛博朋克夜',
    cover: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    creator: '东京未来社',
    creatorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    restaurant: '表参道 · 樱华亭',
    restaurantCity: '东京',
    tags: ['节日', '赛博'],
    format: 'template',
    formatLabel: '模板组合',
    uses: 67,
    likes: 178,
    views: 890,
    price: 158,
    isHot: false,
    isNew: true,
    featured: false,
  },
  {
    id: 'spring_festival',
    title: '春满人间 · 新春宴',
    cover: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
    creator: '东方美学馆',
    creatorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    restaurant: '豫园 · 海上宴',
    restaurantCity: '上海',
    tags: ['春节', '东方'],
    format: 'web',
    formatLabel: '网页体验',
    uses: 234,
    likes: 567,
    views: 3456,
    price: 168,
    isHot: true,
    isNew: false,
    featured: false,
  },
  {
    id: 'birthday_party',
    title: '星光生日宴',
    cover: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=400&fit=crop',
    creator: '派对策划师',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    restaurant: 'SoHo · 创意厨房',
    restaurantCity: '纽约',
    tags: ['生日', '浪漫'],
    format: 'template',
    formatLabel: '模板组合',
    uses: 145,
    likes: 289,
    views: 1678,
    price: 128,
    isHot: false,
    isNew: false,
    featured: false,
  },
  {
    id: 'anniversary',
    title: '金婚纪念日',
    cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    creator: '永恒瞬间',
    creatorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    restaurant: '玛黑区 · 烛光轩',
    restaurantCity: '巴黎',
    tags: ['纪念日', '浪漫'],
    format: 'video',
    formatLabel: '视频体验',
    uses: 89,
    likes: 345,
    views: 1234,
    price: 288,
    isHot: false,
    isNew: false,
    featured: false,
  },
  {
    id: 'tea_ceremony',
    title: '禅茶一味',
    cover: 'https://images.unsplash.com/photo-1546975490-e8b92a360b24?w=600&h=400&fit=crop',
    creator: '茶道生活家',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    restaurant: '宽窄巷子 · 茶韵阁',
    restaurantCity: '成都',
    tags: ['节日', '东方', '治愈'],
    format: 'web',
    formatLabel: '网页体验',
    uses: 178,
    likes: 456,
    views: 2345,
    price: 98,
    isHot: false,
    isNew: true,
    featured: false,
  },
]

// 筛选标签
const filterTags = {
 节日: ['全部', '圣诞节', '情人节', '春节', '生日', '纪念日'],
 风格: ['全部', '赛博', '东方', '浪漫', '治愈'],
  城市: ['全部', '上海', '东京', '巴黎', '纽约', '成都'],
}

// 格式配置
const formatConfig = {
  video: { icon: Play, color: 'from-purple-600 to-purple-800', label: '视频体验' },
  web: { icon: Globe, color: 'from-cyan-600 to-blue-600', label: '网页体验' },
  template: { icon: Layout, color: 'from-green-600 to-emerald-600', label: '模板组合' },
}

type SortType = 'hot' | 'new' | 'price'

export default function CreatorHallPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({
    节日: '全部',
    风格: '全部',
    城市: '全部',
  })
  const [sortBy, setSortBy] = useState<SortType>('hot')
  const [showFilters, setShowFilters] = useState(false)

  // 筛选作品
  const filteredWorks = creatorWorks.filter((work) => {
    // 搜索过滤
    if (searchQuery && !work.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    // 标签过滤
    for (const [category, selected] of Object.entries(selectedTags)) {
      if (selected !== '全部') {
        if (category === '城市' && work.restaurantCity !== selected) return false
        if (!work.tags.includes(selected)) return false
      }
    }
    return true
  })

  // 排序
  const sortedWorks = [...filteredWorks].sort((a, b) => {
    switch (sortBy) {
      case 'hot':
        return b.views - a.views
      case 'new':
        return b.isNew ? 1 : -1
      case 'price':
        return a.price - b.price
      default:
        return 0
    }
  })

  // 精选作品
  const featuredWorks = sortedWorks.filter((w) => w.featured)
  const regularWorks = sortedWorks.filter((w) => !w.featured)

  const activeFilterCount = Object.values(selectedTags).filter((v) => v !== '全部').length

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-900/30 border border-purple-500/30 rounded-full text-purple-400 text-sm mb-6">
              <Wand2 className="w-4 h-4" />
              <span>创作者大厅</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              探索精彩餐桌体验
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              来自全球认证创作者的沉浸式用餐体验设计，每一场都是独一无二的艺术作品
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索创作者体验..."
                className="w-full pl-12 pr-4 py-4 bg-gray-900/80 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full flex items-center justify-between px-4 py-3 bg-gray-900 border border-white/10 rounded-xl text-white mb-4"
            >
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span>筛选</span>
                {activeFilterCount > 0 && (
                  <span className="px-2 py-0.5 bg-purple-600 text-white text-xs rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
            </button>

            <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              {/* Sort */}
              <div>
                <h3 className="text-white font-semibold mb-3">排序方式</h3>
                <div className="space-y-2">
                  {[
                    { id: 'hot', label: '🔥 热门', icon: Flame },
                    { id: 'new', label: '✨ 最新', icon: Sparkles },
                    { id: 'price', label: '💰 价格', icon: Gift },
                  ].map((sort) => {
                    const Icon = sort.icon
                    return (
                      <button
                        key={sort.id}
                        onClick={() => setSortBy(sort.id as SortType)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                          sortBy === sort.id
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-900/50 text-gray-400 hover:text-white hover:bg-gray-800'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{sort.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tag Filters */}
              {Object.entries(filterTags).map(([category, tags]) => (
                <div key={category}>
                  <h3 className="text-white font-semibold mb-3">{category}</h3>
                  <div className="space-y-1">
                    {tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTags({ ...selectedTags, [category]: tag })}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                          selectedTags[category] === tag
                            ? 'bg-purple-600/30 text-purple-300'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Clear Filters */}
              {activeFilterCount > 0 && (
                <button
                  onClick={() => setSelectedTags({ 节日: '全部', 风格: '全部', 城市: '全部' })}
                  className="w-full py-2 text-sm text-gray-500 hover:text-white border border-dashed border-gray-700 rounded-lg"
                >
                  清除所有筛选
                </button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-gray-400">
                找到 <span className="text-white font-medium">{sortedWorks.length}</span> 个体验
              </div>
              <Link
                to="/creator"
                className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
              >
                <Wand2 className="w-4 h-4" />
                成为创作者
              </Link>
            </div>

            {/* Featured Works */}
            {featuredWorks.length > 0 && searchQuery === '' && (
              <div className="mb-12">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  精选推荐
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredWorks.map((work) => (
                    <WorkCard key={work.id} work={work} featured />
                  ))}
                </div>
              </div>
            )}

            {/* Regular Works */}
            {regularWorks.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  {searchQuery ? '搜索结果' : '更多体验'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularWorks.map((work) => (
                    <WorkCard key={work.id} work={work} />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {sortedWorks.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">没有找到相关体验</h3>
                <p className="text-gray-500 mb-6">试试调整筛选条件或搜索关键词</p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedTags({ 节日: '全部', 风格: '全部', 城市: '全部' })
                  }}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors"
                >
                  清除筛选
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// 作品卡片组件
function WorkCard({ work, featured = false }: { work: typeof creatorWorks[0]; featured?: boolean }) {
  const FormatIcon = formatConfig[work.format as keyof typeof formatConfig].icon
  const formatColor = formatConfig[work.format as keyof typeof formatConfig].color

  return (
    <Link
      to={`/work/${work.id}`}
      className={`group block bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-900/10 ${
        featured ? 'md:col-span-2 lg:col-span-1' : ''
      }`}
    >
      {/* Cover */}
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
          {work.isNew && (
            <span className="px-2 py-1 bg-green-600 text-white text-xs font-bold rounded flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              新作
            </span>
          )}
        </div>

        {/* Format Badge */}
        <div className={`absolute top-3 right-3 px-2 py-1 bg-gradient-to-r ${formatColor} text-white text-xs font-medium rounded flex items-center gap-1`}>
          <FormatIcon className="w-3 h-3" />
          {formatConfig[work.format as keyof typeof formatConfig].label}
        </div>

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-green-400 font-bold rounded-lg">
            ¥{work.price}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
          {work.title}
        </h3>

        {/* Creator */}
        <div className="flex items-center gap-2 mb-3">
          <img src={work.creatorAvatar} alt={work.creator} className="w-6 h-6 rounded-full object-cover" />
          <span className="text-sm text-gray-400">{work.creator}</span>
        </div>

        {/* Restaurant */}
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="w-3 h-3" />
          <span>{work.restaurant}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {work.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {work.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {work.likes}
            </span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  )
}

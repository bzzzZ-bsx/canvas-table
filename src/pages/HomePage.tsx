import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Globe, Search, MapPin, Play, Heart, Users, Clock, ChevronRight, ChefHat, Gift, Eye, Map, Wand2, Star, TrendingUp, ArrowRight, Store } from 'lucide-react'

// 模拟视频流数据
const streamVideos = [
  {
    id: 1,
    restaurant: '外滩三号 · 黄浦轩',
    city: '上海',
    theme: '赛博龙年',
    creator: '@Alice',
    creatorAvatar: '👩‍💼',
    duration: 18,
    aspectRatio: '9:16',
    likes: 2340,
    views: 15600,
    isLive: false,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=800&fit=crop',
    landmark: '东方明珠',
  },
  {
    id: 2,
    restaurant: '表参道 · 樱华亭',
    city: '东京',
    theme: '樱花飘落',
    creator: '@Kenji',
    creatorAvatar: '👨‍🎨',
    duration: 22,
    aspectRatio: '9:16',
    likes: 1890,
    views: 12300,
    isLive: false,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=800&fit=crop',
    landmark: '东京塔',
  },
  {
    id: 3,
    restaurant: '宽窄巷子 · 茶韵阁',
    city: '成都',
    theme: '茶桌光影',
    creator: '@LiWei',
    creatorAvatar: '👨‍🍳',
    duration: 25,
    aspectRatio: '16:9',
    likes: 3450,
    views: 28900,
    isLive: false,
    sceneType: 'tea',
    image: 'https://images.unsplash.com/photo-1546975490-e8b92a360b24?w=800&h=450&fit=crop',
    landmark: '339电视塔',
  },
  {
    id: 4,
    restaurant: '玛黑区 · 烛光轩',
    city: '巴黎',
    theme: '法式浪漫',
    creator: '@Marie',
    creatorAvatar: '👩‍🎭',
    duration: 15,
    aspectRatio: '9:16',
    likes: 4120,
    views: 35600,
    isLive: false,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=800&fit=crop',
    landmark: '埃菲尔铁塔',
  },
  {
    id: 5,
    restaurant: 'SoHo · 创意厨房',
    city: '纽约',
    theme: '都市霓虹',
    creator: '@David',
    creatorAvatar: '👨‍💻',
    duration: 20,
    aspectRatio: '16:9',
    likes: 2780,
    views: 19400,
    isLive: false,
    sceneType: 'kids',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=450&fit=crop',
    landmark: '帝国大厦',
  },
  {
    id: 6,
    restaurant: '豫园 · 海上宴',
    city: '上海',
    theme: '春江花月',
    creator: '@Zhang',
    creatorAvatar: '👨‍🎓',
    duration: 28,
    aspectRatio: '9:16',
    likes: 5670,
    views: 48200,
    isLive: false,
    sceneType: 'round',
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=800&fit=crop',
    landmark: '豫园九曲桥',
  },
  {
    id: 7,
    restaurant: '维多利亚港 · 海景阁',
    city: '香港',
    theme: '璀璨维港',
    creator: '@Wendy',
    creatorAvatar: '👩‍🚀',
    duration: 19,
    aspectRatio: '16:9',
    likes: 6230,
    views: 52100,
    isLive: true,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&h=450&fit=crop',
    landmark: '维多利亚港',
  },
  {
    id: 8,
    restaurant: '银座 · 怀石庵',
    city: '东京',
    theme: '禅意留白',
    creator: '@Yuki',
    creatorAvatar: '👩‍🎋',
    duration: 24,
    aspectRatio: '9:16',
    likes: 3890,
    views: 31200,
    isLive: false,
    sceneType: 'tea',
    image: 'https://images.unsplash.com/photo-1570069416704-2c8c8b6a1a1c?w=600&h=800&fit=crop',
    landmark: '银座大街',
  },
  {
    id: 9,
    restaurant: '陆家嘴 · 天际会',
    city: '上海',
    theme: '星空晚宴',
    creator: '@Michelle',
    creatorAvatar: '👩‍💼',
    duration: 16,
    aspectRatio: '9:16',
    likes: 4510,
    views: 38900,
    isLive: false,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=800&fit=crop',
    landmark: '上海中心',
  },
  {
    id: 10,
    restaurant: '太古里 · 融合坊',
    city: '成都',
    theme: '新派川味',
    creator: '@Chen',
    creatorAvatar: '👨‍🎨',
    duration: 21,
    aspectRatio: '16:9',
    likes: 2980,
    views: 24500,
    isLive: false,
    sceneType: 'round',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&h=450&fit=crop',
    landmark: '太古里大慈寺',
  },
  {
    id: 11,
    restaurant: '新天地 · 亲子乐园',
    city: '上海',
    theme: '童话王国',
    creator: '@Emma',
    creatorAvatar: '👩‍👧',
    duration: 17,
    aspectRatio: '9:16',
    likes: 7820,
    views: 67800,
    isLive: false,
    sceneType: 'kids',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=800&fit=crop',
    landmark: '中共一大会址',
  },
  {
    id: 12,
    restaurant: '天空树 · 观景台',
    city: '东京',
    theme: '云端之上',
    creator: '@Takeshi',
    creatorAvatar: '👨‍✈️',
    duration: 23,
    aspectRatio: '16:9',
    likes: 5340,
    views: 44500,
    isLive: false,
    sceneType: 'western',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=450&fit=crop',
    landmark: '东京天空树',
  },
]

// 场景类型映射
const sceneIcons: Record<string, string> = {
  tea: '🍵',
  western: '🍷',
  round: '🥢',
  kids: '🎈',
}

function VideoCard({ video, onHover, onLeave, isHovered, index }: {
  video: typeof streamVideos[0];
  onHover: () => void;
  onLeave: () => void;
  isHovered: boolean;
  index: number;
}) {
  const isVertical = video.aspectRatio === '9:16'

  return (
    <div
      className={`relative group rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${
        isVertical ? 'aspect-[9/16]' : 'aspect-video'
      } ${isHovered ? 'scale-[1.02] z-10' : ''}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Video/Image Background */}
      <img
        src={video.image}
        alt={video.restaurant}
        className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : ''}`}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Live Badge */}
      {video.isLive && (
        <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 rounded-full flex items-center gap-2 animate-pulse">
          <span className="w-2 h-2 bg-white rounded-full" />
          <span className="text-xs font-bold text-white">LIVE</span>
        </div>
      )}

      {/* Duration Badge */}
      <div className="absolute top-4 right-4 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md flex items-center gap-1">
        <Clock className="w-3 h-3 text-white/80" />
        <span className="text-xs text-white/80">{video.duration}秒</span>
      </div>

      {/* Scene Type Badge */}
      <div className="absolute bottom-4 left-4 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md">
        <span className="text-sm">{sceneIcons[video.sceneType]}</span>
      </div>

      {/* Hover Overlay */}
      <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-4xl">{sceneIcons[video.sceneType]}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{video.restaurant}</h3>
          <p className="text-sm text-gray-300">
            {video.city} · {video.theme}
          </p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <span className="text-lg">{video.creatorAvatar}</span>
            <span className="text-sm text-gray-400">{video.creator}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            to="/booking"
            className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-medium hover:from-red-500 hover:to-red-600 transition-all"
          >
            预订此桌
          </Link>
          <button className="px-6 py-2 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-all">
            查看谱系
          </button>
        </div>
      </div>

      {/* Bottom Info (always visible) */}
      <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
        isHovered ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            <span className="text-sm text-white/90">{video.likes.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/60">{video.views.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [viewMode, setViewMode] = useState<'stream' | 'map'>('stream')
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedScene, setSelectedScene] = useState<string | null>(null)
  const [showMap, setShowMap] = useState(false)
  const streamRef = useRef<HTMLDivElement>(null)

  const sceneFilters = [
    { id: 'all', label: '全部', icon: '🌐' },
    { id: 'tea', label: '茶道', icon: '🍵' },
    { id: 'western', label: '西餐', icon: '🍷' },
    { id: 'round', label: '圆桌', icon: '🥢' },
    { id: 'kids', label: '亲子', icon: '🎈' },
  ]

  const filteredVideos = streamVideos.filter((video) => {
    const matchesSearch = searchQuery === '' ||
      video.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.theme.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesScene = selectedScene === null || video.sceneType === selectedScene
    return matchesSearch && matchesScene
  })

  return (
    <div className="min-h-screen bg-black">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center shadow-lg">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">CanvasTable</h1>
                <p className="text-xs text-red-400/80">AI造物餐厅</p>
              </div>
            </Link>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="搜索餐厅、城市或主题..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-colors"
                />
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-white/5 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('stream')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'stream'
                      ? 'bg-red-700 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  流光视图
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    viewMode === 'map'
                      ? 'bg-red-700 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Map className="w-4 h-4" />
                  地图视图
                </button>
              </div>

              {/* 创作者入口 */}
              <Link
                to="/admin/creator"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-purple-900/50 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-900/70 transition-colors text-sm"
              >
                <Wand2 className="w-4 h-4" />
                创作者后台
              </Link>

              {/* 商家入口 */}
              <Link
                to="/admin/merchant"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-900/50 border border-emerald-500/30 text-emerald-400 rounded-lg hover:bg-emerald-900/70 transition-colors text-sm"
              >
                <Store className="w-4 h-4" />
                商家后台
              </Link>

              <Link
                to="/profile"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl hover:bg-white/20 transition-colors"
              >
                👤
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {viewMode === 'stream' ? (
          <>
            {/* Hero Banner */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-red-950/80 to-black/60 z-10" />
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&h=600&fit=crop"
                alt="Hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="max-w-7xl mx-auto px-6 w-full">
                  <div className="max-w-2xl">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                      坐在餐桌前<br />
                      <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
                        刷餐桌
                      </span>
                    </h2>
                    <p className="text-lg text-gray-300 mb-6">
                      透过屏幕窥视全球餐桌的流光溢彩<br />
                      选一个时空，开启你的创作之旅
                    </p>
                    <Link
                      to="/booking"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-500 hover:to-red-600 transition-all shadow-lg shadow-red-900/50"
                    >
                      <Play className="w-5 h-5" />
                      开始创作你的餐迹
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene Filters */}
            <div className="sticky top-[73px] z-40 bg-black/90 backdrop-blur-lg border-b border-white/10 py-4">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {sceneFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setSelectedScene(filter.id === 'all' ? null : filter.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                        (filter.id === 'all' && !selectedScene) || selectedScene === filter.id
                          ? 'bg-gradient-to-r from-red-700 to-red-800 text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{filter.icon}</span>
                      <span>{filter.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Waterfall Stream Grid */}
            <div className="max-w-7xl mx-auto px-6 py-8" ref={streamRef}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredVideos.map((video, index) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    index={index}
                    onHover={() => setHoveredVideo(video.id)}
                    onLeave={() => setHoveredVideo(null)}
                    isHovered={hoveredVideo === video.id}
                  />
                ))}
              </div>

              {/* Load More */}
              <div className="mt-12 text-center">
                <button className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-medium hover:bg-white/10 transition-all">
                  正在加载更多...
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Map View */}
            <div className="h-[calc(100vh-73px)] relative">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                {/* Simplified World Map SVG */}
                <svg className="w-full h-full opacity-20" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
                  <path
                    d="M100,200 Q200,150 300,200 T500,180 T700,220 T900,200"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="2"
                  />
                  <path
                    d="M50,300 Q150,280 250,300 T450,280 T650,320 T850,290 T950,310"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="2"
                  />
                </svg>

                {/* City Points */}
                {[
                  { name: '上海', x: 75, y: 35, count: 28 },
                  { name: '东京', x: 82, y: 32, count: 15 },
                  { name: '香港', x: 76, y: 40, count: 12 },
                  { name: '成都', x: 70, y: 38, count: 8 },
                  { name: '纽约', x: 22, y: 35, count: 12 },
                  { name: '巴黎', x: 48, y: 28, count: 6 },
                  { name: '伦敦', x: 46, y: 24, count: 4 },
                ].map((city) => (
                  <div
                    key={city.name}
                    className="absolute group cursor-pointer"
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  >
                    {/* City Glow */}
                    <div
                      className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/30 blur-xl animate-pulse"
                      style={{ animationDuration: `${2 + Math.random() * 2}s` }}
                    />
                    {/* City Point */}
                    <div className="relative w-4 h-4 -translate-x-1/2 -translate-y-1/2">
                      <div className="absolute inset-0 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                      <div className="relative w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg shadow-red-500/50" />
                    </div>
                    {/* Label */}
                    <div className="absolute left-1/2 -translate-x-1/2 mt-4 px-3 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      <div className="text-sm font-bold text-white">{city.name}</div>
                      <div className="text-xs text-red-400">{city.count}桌在线</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Controls */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setViewMode('stream')}
                    className="flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-xl text-white hover:bg-black/70 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    返回流光视图
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 bg-black/50 backdrop-blur-sm rounded-xl text-sm text-gray-400">
                    当前视角：全球
                  </div>
                </div>
              </div>

              {/* Bottom City Cards */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                <div className="max-w-7xl mx-auto">
                  <div className="flex gap-4 overflow-x-auto pb-4">
                    {[
                      { name: '上海', restaurants: 28, highlight: '外滩三号 · 赛博龙年', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=150&fit=crop' },
                      { name: '东京', restaurants: 15, highlight: '表参道 · 樱花飘落', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=150&fit=crop' },
                      { name: '香港', restaurants: 12, highlight: '维多利亚港 · 璀璨夜景', image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=300&h=150&fit=crop' },
                      { name: '纽约', restaurants: 12, highlight: 'SoHo · 都市霓虹', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=150&fit=crop' },
                      { name: '巴黎', restaurants: 6, highlight: '玛黑区 · 烛光法餐', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=150&fit=crop' },
                    ].map((city) => (
                      <div
                        key={city.name}
                        className="flex-shrink-0 w-64 bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-colors cursor-pointer group"
                      >
                        <div className="relative h-32">
                          <img src={city.image} alt={city.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-3 left-3">
                            <h3 className="text-lg font-bold text-white">{city.name}</h3>
                            <p className="text-sm text-red-400">{city.restaurants}桌在线</p>
                          </div>
                        </div>
                        <div className="p-3">
                          <p className="text-sm text-gray-400 mb-3">{city.highlight}</p>
                          <Link
                            to="/booking"
                            className="block w-full py-2 text-center bg-red-700/80 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                          >
                            立即预订
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* 创作者精选 Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-purple-400 text-sm font-medium">CREATOR WORKS</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">创作者精选体验</h2>
              <p className="text-gray-400 max-w-xl">
                来自全球顶级创作者的餐桌体验设计，将美食与数字艺术完美融合
              </p>
            </div>
            <Link
              to="/admin/creator"
              className="hidden md:flex items-center gap-2 px-6 py-3 border border-purple-500/50 text-purple-400 rounded-xl hover:bg-purple-500/10 transition-all"
            >
              <span>进入创作者后台</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Creator Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: '认证创作者', value: '128', icon: Wand2, color: 'text-purple-400' },
              { label: '作品总数', value: '1,256', icon: Sparkles, color: 'text-pink-400' },
              { label: '累计使用', value: '28,960', icon: TrendingUp, color: 'text-green-400' },
              { label: '创作者收益', value: '¥2.4M', icon: Gift, color: 'text-yellow-400' },
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="bg-gradient-to-br from-gray-900/80 to-black/50 rounded-2xl p-5 border border-white/5">
                  <Icon className={`w-5 h-5 ${stat.color} mb-3`} />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              )
            })}
          </div>

          {/* Creator Works Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Featured Work */}
            <div className="md:row-span-2 group cursor-pointer" onClick={() => {}}>
              <div className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-red-900/50 to-black/50 border border-white/10 hover:border-red-500/50 transition-all">
                <img
                  src="https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=800&fit=crop"
                  alt="Featured Work"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Featured Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-red-600 to-yellow-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    本周精选
                  </span>
                </div>

                {/* Creator Info */}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-white/20">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" className="w-6 h-6 rounded-full object-cover" />
                    <span className="text-white text-sm">星厨创作社</span>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-red-600/80 text-white text-xs rounded">圣诞节</span>
                    <span className="px-2 py-0.5 bg-purple-600/80 text-white text-xs rounded">赛博</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">
                    赛博朋克圣诞夜
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">外滩三号 · 黄浦轩</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        2.3k
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        456
                      </span>
                    </div>
                    <div className="text-green-400 font-bold">¥89</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Regular Works */}
            {[
              {
                image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
                title: '水墨丹青宴',
                restaurant: '豫园 · 海上宴',
                creator: '水墨轩主',
                creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
                tags: ['春节', '东方'],
                views: '1.8k',
                likes: 234,
                price: 128,
              },
              {
                image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
                title: '星河邂逅 · 浪漫晚餐',
                restaurant: '玛黑区 · 烛光轩',
                creator: '巴黎之恋',
                creatorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
                tags: ['情人节', '浪漫'],
                views: '3.2k',
                likes: 567,
                price: 198,
              },
              {
                image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
                title: '春江花月夜',
                restaurant: '豫园 · 海上宴',
                creator: '东方美学馆',
                creatorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
                tags: ['茶道', '东方'],
                views: '2.1k',
                likes: 345,
                price: 168,
              },
            ].map((work) => (
              <div key={work.title} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900/80 to-black/50 border border-white/10 hover:border-purple-500/50 transition-all">
                  <div className="aspect-video">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Creator Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full border border-white/10">
                      <img src={work.creatorAvatar} className="w-5 h-5 rounded-full object-cover" />
                      <span className="text-white text-xs">{work.creator}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="absolute top-3 left-3 flex gap-1">
                    {work.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-purple-600/80 text-white text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{work.restaurant}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {work.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {work.likes}
                        </span>
                      </div>
                      <div className="text-green-400 font-bold">¥{work.price}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              to="/admin/creator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-900/30"
            >
              <Wand2 className="w-5 h-5" />
              成为创作者，开始你的创作之旅
            </Link>
            <p className="mt-4 text-sm text-gray-500">
              创作餐桌体验，获得 20% 收益分成
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

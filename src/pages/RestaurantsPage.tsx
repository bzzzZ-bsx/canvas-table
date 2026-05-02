import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Search, Filter, MapPin, Star, Users, ChevronRight, X, Wand2, Play, Eye, Heart } from 'lucide-react'

// 餐厅数据
const restaurants = [
  {
    id: 1,
    name: '外滩三号 · 黄浦轩',
    type: 'N',
    typeLabel: '社区餐厅',
    location: '上海 · 外滩',
    rating: 4.9,
    reviews: 328,
    tables: 8,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    // 该餐厅支持的创作者作品
    works: [
      {
        id: 'xmas_cyber',
        title: '赛博朋克圣诞夜',
        cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
        creator: '星厨创作社',
        price: 89,
        uses: 89,
        likes: 234,
        tags: ['圣诞节', '赛博'],
      },
      {
        id: 'new_year',
        title: '新春庆典',
        cover: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
        creator: '东方美学馆',
        price: 128,
        uses: 156,
        likes: 456,
        tags: ['春节', '东方'],
      },
    ],
  },
  {
    id: 2,
    name: '表参道 · 樱华亭',
    type: 'I',
    typeLabel: '创新实验室',
    location: '东京 · 涩谷',
    rating: 4.8,
    reviews: 256,
    tables: 5,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop',
    works: [
      {
        id: 'cyber_punk',
        title: '赛博朋克夜',
        cover: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
        creator: '东京未来社',
        price: 158,
        uses: 67,
        likes: 178,
        tags: ['赛博'],
      },
    ],
  },
  {
    id: 3,
    name: '玛黑区 · 烛光轩',
    type: 'E',
    typeLabel: '精英私厨',
    location: '巴黎 · 玛黑区',
    rating: 5.0,
    reviews: 189,
    tables: 3,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    works: [
      {
        id: 'romantic_starry',
        title: '星河邂逅',
        cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
        creator: '巴黎之恋',
        price: 198,
        uses: 103,
        likes: 389,
        tags: ['情人节', '浪漫'],
      },
      {
        id: 'anniversary',
        title: '金婚纪念日',
        cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
        creator: '永恒瞬间',
        price: 288,
        uses: 89,
        likes: 345,
        tags: ['纪念日'],
      },
    ],
  },
  {
    id: 4,
    name: '豫园 · 海上宴',
    type: 'N',
    typeLabel: '社区餐厅',
    location: '上海 · 豫园',
    rating: 4.9,
    reviews: 412,
    tables: 10,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
    works: [
      {
        id: 'spring_ink',
        title: '水墨丹青宴',
        cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
        creator: '水墨轩主',
        price: 128,
        uses: 156,
        likes: 456,
        tags: ['春节', '东方'],
      },
      {
        id: 'spring_festival',
        title: '春满人间',
        cover: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
        creator: '东方美学馆',
        price: 168,
        uses: 234,
        likes: 567,
        tags: ['春节'],
      },
    ],
  },
  {
    id: 5,
    name: 'SoHo · 创意厨房',
    type: 'C',
    typeLabel: '连锁品牌',
    location: '纽约 · SoHo',
    rating: 4.7,
    reviews: 512,
    tables: 12,
    isActive: false,
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&h=400&fit=crop',
    works: [
      {
        id: 'birthday_party',
        title: '星光生日宴',
        cover: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=400&fit=crop',
        creator: '派对策划师',
        price: 128,
        uses: 145,
        likes: 289,
        tags: ['生日'],
      },
    ],
  },
  {
    id: 6,
    name: '宽窄巷子 · 茶韵阁',
    type: 'I',
    typeLabel: '创新实验室',
    location: '成都 · 宽窄巷子',
    rating: 4.6,
    reviews: 278,
    tables: 6,
    isActive: true,
    image: 'https://images.unsplash.com/photo-1546975490-e8b92a360b24?w=600&h=400&fit=crop',
    works: [
      {
        id: 'tea_ceremony',
        title: '禅茶一味',
        cover: 'https://images.unsplash.com/photo-1546975490-e8b92a360b24?w=600&h=400&fit=crop',
        creator: '茶道生活家',
        price: 98,
        uses: 178,
        likes: 456,
        tags: ['治愈', '东方'],
      },
    ],
  },
]

const typeFilters = [
  { type: 'all', label: '全部', color: 'bg-white/10 text-white' },
  { type: 'N', label: '社区餐厅', color: 'bg-red-900/50 text-red-300' },
  { type: 'I', label: '创新实验室', color: 'bg-green-900/50 text-green-300' },
  { type: 'C', label: '连锁品牌', color: 'bg-yellow-900/50 text-yellow-300' },
  { type: 'E', label: '精英私厨', color: 'bg-purple-900/50 text-purple-300' },
]

export default function RestaurantsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRestaurant, setSelectedRestaurant] = useState<typeof restaurants[0] | null>(null)
  const [activeWorkTab, setActiveWorkTab] = useState<'featured' | 'all'>('featured')

  const filteredRestaurants = restaurants.filter((r) => {
    const matchesType = activeFilter === 'all' || r.type === activeFilter
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         r.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-red-950/20 to-black py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">全球餐厅地图</h1>
          <p className="text-xl text-gray-400">探索CanvasTable网络中的精品餐厅，体验创作者设计的沉浸式用餐</p>
        </div>
      </div>

      {/* World Map Visualization */}
      <div className="bg-black py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-950 border border-white/10 aspect-[21/9]">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNDB2NDBoLTQweiIvPjxwYXRoIGQ9Ik0yMCAyMGwzMCAzIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjxwYXRoIGQ9Ik0zMCAzTDAgMzAiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9nPjwvc3ZnPg==')] opacity-20" />

            {/* Simplified world outline */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="xMidYMid slice">
              <path d="M10,20 Q20,15 30,18 T50,15 T70,20 T90,18"
                    fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
              <path d="M5,30 Q15,28 25,32 T45,28 T65,33 T85,30"
                    fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
            </svg>

            {/* Points */}
            {[
              { name: '上海', x: 75, y: 35, count: 2 },
              { name: '东京', x: 82, y: 32, count: 1 },
              { name: '巴黎', x: 48, y: 28, count: 2 },
              { name: '纽约', x: 22, y: 35, count: 1 },
              { name: '成都', x: 70, y: 38, count: 1 },
            ].map((point, i) => (
              <div
                key={i}
                className="absolute group cursor-pointer"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-black/80 border border-white/20 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {point.name} · {point.count}家餐厅
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-black py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {typeFilters.map((filter) => (
                <button
                  key={filter.type}
                  onClick={() => setActiveFilter(filter.type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeFilter === filter.type
                      ? filter.color
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="搜索餐厅或城市..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="group rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-950 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedRestaurant(restaurant)}>
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      restaurant.type === 'N' ? 'bg-red-900/80 text-red-200' :
                      restaurant.type === 'I' ? 'bg-green-900/80 text-green-200' :
                      restaurant.type === 'C' ? 'bg-yellow-900/80 text-yellow-200' :
                      'bg-purple-900/80 text-purple-200'
                    }`}>
                      {restaurant.type} · {restaurant.typeLabel}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      restaurant.isActive
                        ? 'bg-green-900/80 text-green-200'
                        : 'bg-gray-800/80 text-gray-300'
                    }`}>
                      {restaurant.isActive ? '● 可预订' : '○ 已约满'}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-semibold text-white mb-1">{restaurant.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <MapPin className="w-4 h-4" />
                      <span>{restaurant.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white font-medium">{restaurant.rating}</span>
                      <span className="text-gray-500 text-sm">({restaurant.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{restaurant.tables}桌位</span>
                    </div>
                  </div>

                  {/* Creator Works Section */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Wand2 className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-400">创作者作品</span>
                        <span className="text-white font-medium">{restaurant.works.length}</span>
                      </div>
                      <button
                        onClick={() => setSelectedRestaurant(restaurant)}
                        className="text-sm text-purple-400 hover:text-purple-300"
                      >
                        查看全部 →
                      </button>
                    </div>

                    <div className="space-y-2">
                      {restaurant.works.slice(0, 2).map((work) => (
                        <Link
                          key={work.id}
                          to={`/work/${work.id}`}
                          className="flex items-center gap-3 p-2 bg-black/30 rounded-lg hover:bg-black/50 transition-colors group/work"
                        >
                          <img
                            src={work.cover}
                            alt={work.title}
                            className="w-12 h-8 object-cover rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-white font-medium truncate group-hover/work:text-purple-400 transition-colors">
                              {work.title}
                            </div>
                            <div className="text-xs text-gray-500">{work.creator}</div>
                          </div>
                          <div className="text-sm text-green-400 font-medium">¥{work.price}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Restaurant Detail Modal */}
      {selectedRestaurant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedRestaurant(null)}>
          <div className="bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10" onClick={(e) => e.stopPropagation()}>
            {/* Header Image */}
            <div className="relative h-64">
              <img src={selectedRestaurant.image} alt={selectedRestaurant.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedRestaurant(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className={`px-3 py-1 rounded-full text-xs font-medium mb-2 inline-block ${
                  selectedRestaurant.type === 'N' ? 'bg-red-900/80 text-red-200' :
                  selectedRestaurant.type === 'I' ? 'bg-green-900/80 text-green-200' :
                  selectedRestaurant.type === 'C' ? 'bg-yellow-900/80 text-yellow-200' :
                  'bg-purple-900/80 text-purple-200'
                }`}>
                  {selectedRestaurant.type} · {selectedRestaurant.typeLabel}
                </span>
                <h2 className="text-2xl font-bold text-white">{selectedRestaurant.name}</h2>
                <div className="flex items-center gap-2 text-gray-300 mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedRestaurant.location}</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl font-bold text-white">{selectedRestaurant.rating}</div>
                  <div className="text-xs text-gray-400">评分</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl font-bold text-white">{selectedRestaurant.tables}</div>
                  <div className="text-xs text-gray-400">可用桌位</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-2xl font-bold text-white">{selectedRestaurant.works.length}</div>
                  <div className="text-xs text-gray-400">创作者作品</div>
                </div>
              </div>

              {/* Creator Works */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-purple-400" />
                    创作者作品
                  </h3>
                  <Link
                    to="/creator-hall"
                    className="text-sm text-purple-400 hover:text-purple-300"
                  >
                    浏览更多 →
                  </Link>
                </div>

                {/* Work Tabs */}
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setActiveWorkTab('featured')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeWorkTab === 'featured'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    精选作品
                  </button>
                  <button
                    onClick={() => setActiveWorkTab('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeWorkTab === 'all'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    全部作品
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedRestaurant.works.map((work) => (
                    <Link
                      key={work.id}
                      to={`/work/${work.id}`}
                      className="group bg-black/30 rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all"
                    >
                      <div className="relative aspect-video">
                        <img src={work.cover} alt={work.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">
                          ¥{work.price}
                        </div>
                      </div>
                      <div className="p-3">
                        <div className="text-white font-medium mb-1 group-hover:text-purple-400 transition-colors">
                          {work.title}
                        </div>
                        <div className="text-xs text-gray-500 mb-2">{work.creator}</div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {work.uses}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {work.likes}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Link
                  to="/booking"
                  className="flex-1 py-4 bg-gradient-to-r from-red-700 to-red-800 text-white text-center rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all"
                >
                  立即预订
                </Link>
                <Link
                  to={`/work/${selectedRestaurant.works[0]?.id}`}
                  className="flex-1 py-4 bg-purple-600 text-white text-center rounded-xl font-semibold hover:bg-purple-500 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  预览体验
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

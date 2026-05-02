import { useState } from 'react'
import {
  ChefHat, Upload, DollarSign, Eye, TrendingUp, Users, Star, Play,
  Plus, Settings, BarChart3, FileVideo, Globe, Layout, Calendar,
  Tag, Edit3, Trash2, Copy, Check, ArrowRight, Layers, Sparkles,
  Heart, MessageCircle, Share2, Bookmark, Filter, Search, MoreVertical
} from 'lucide-react'

// 创作者数据
const creatorProfile = {
  name: '星厨创作社',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  totalWorks: 12,
  totalUses: 348,
  totalEarnings: 24860,
  rating: 4.9,
  followers: 1256,
}

// 创作者作品数据
const creatorWorks = [
  {
    id: 'w1',
    title: '赛博朋克圣诞夜',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop',
    restaurant: '外滩三号 · 黄浦轩',
    format: 'web',
    formatLabel: '网页体验',
    formatIcon: Globe,
    tags: ['圣诞节', '赛博'],
    uses: 89,
    earnings: 7120,
    likes: 234,
    createdAt: '2024-12-01',
    status: 'published',
    menuNodes: [
      { dish: '迎宾分子料理', type: 'intro' },
      { dish: '黑松露浓汤', type: 'transition' },
      { dish: '战斧牛排', type: 'climax' },
      { dish: '星际甜品', type: 'release' },
    ],
  },
  {
    id: 'w2',
    title: '水墨丹青宴',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    restaurant: '豫园 · 海上宴',
    format: 'video',
    formatLabel: '视频体验',
    formatIcon: FileVideo,
    tags: ['春节', '东方'],
    uses: 156,
    earnings: 12480,
    likes: 456,
    createdAt: '2024-11-15',
    status: 'published',
    menuNodes: [
      { dish: '迎客茶', type: 'intro' },
      { dish: '松茸土瓶蒸', type: 'transition' },
      { dish: '蟹粉狮子头', type: 'climax' },
      { dish: '抹茶提拉米苏', type: 'release' },
    ],
  },
  {
    id: 'w3',
    title: '星河邂逅 · 浪漫晚餐',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    restaurant: '玛黑区 · 烛光轩',
    format: 'template',
    formatLabel: '模板体验',
    formatIcon: Layout,
    tags: ['情人节', '浪漫'],
    uses: 103,
    earnings: 5150,
    likes: 389,
    createdAt: '2024-10-20',
    status: 'published',
    menuNodes: [
      { dish: '玫瑰香槟', type: 'intro' },
      { dish: '法式鹅肝', type: 'transition' },
      { dish: '澳洲和牛', type: 'climax' },
      { dish: '心形甜品', type: 'release' },
    ],
  },
]

// 餐厅菜单数据（供创建体验时选择）
const restaurantMenus = [
  {
    id: 'r1',
    name: '外滩三号 · 黄浦轩',
    location: '上海',
    menu: [
      { name: '迎宾分子料理', type: 'intro', description: '开胃小点' },
      { name: '鹅肝/沙拉', type: 'choice', description: '二选一' },
      { name: '黑松露浓汤', type: 'main', description: '汤品' },
      { name: '战斧牛排/龙虾', type: 'choice', description: '主菜二选一' },
      { name: '星际甜品', type: 'dessert', description: '收尾甜品' },
    ],
  },
  {
    id: 'r2',
    name: '豫园 · 海上宴',
    location: '上海',
    menu: [
      { name: '迎客茶 + 时令鲜果', type: 'intro', description: '开场' },
      { name: '春笋造/海蜇凉拌', type: 'choice', description: '二选一' },
      { name: '松茸土瓶蒸', type: 'main', description: '汤品' },
      { name: 'A5和牛/银鳕鱼', type: 'choice', description: '主菜二选一' },
      { name: '抹茶提拉米苏', type: 'dessert', description: '惊喜甜品' },
    ],
  },
  {
    id: 'r3',
    name: '玛黑区 · 烛光轩',
    location: '巴黎',
    menu: [
      { name: '玫瑰香槟', type: 'intro', description: '开场' },
      { name: '法式鹅肝', type: 'main', description: '前菜' },
      { name: '松露意面', type: 'transition', description: '过渡' },
      { name: '澳洲和牛/深海鲈鱼', type: 'choice', description: '主菜' },
      { name: '心形甜品', type: 'dessert', description: '收尾' },
    ],
  },
]

// 内容格式说明
const contentFormats = [
  {
    id: 'video',
    name: '视频体验',
    icon: FileVideo,
    description: '上传预制动画视频，自动播放，无需交互',
    color: 'from-purple-600 to-purple-800',
    acceptedFormats: '.mp4, .webm, 最大 100MB',
  },
  {
    id: 'web',
    name: '网页体验',
    icon: Globe,
    description: 'HTML5/Canvas/WebGL，支持复杂交互和动画',
    color: 'from-cyan-600 to-blue-600',
    acceptedFormats: '.zip (包含 index.html)',
  },
  {
    id: 'template',
    name: '模板体验',
    icon: Layout,
    description: '使用平台预设模板，快速生成标准化体验',
    color: 'from-green-600 to-emerald-600',
    acceptedFormats: '选择模板后自定义参数',
  },
]

// 主题标签
const themeTags = [
  { id: 'christmas', name: '圣诞节', color: 'bg-red-600' },
  { id: 'valentine', name: '情人节', color: 'bg-pink-600' },
  { id: 'spring', name: '春节', color: 'bg-yellow-600' },
  { id: 'birthday', name: '生日', color: 'bg-purple-600' },
  { id: 'anniversary', name: '纪念日', color: 'bg-rose-600' },
  { id: 'cyber', name: '赛博', color: 'bg-cyan-600' },
  { id: 'eastern', name: '东方', color: 'bg-amber-600' },
  { id: 'romantic', name: '浪漫', color: 'bg-pink-500' },
  { id: 'healing', name: '治愈', color: 'bg-green-500' },
]

type TabType = 'works' | 'create' | 'analytics'
type CreateStep = 1 | 2 | 3 | 4

export default function CreatorCenterPage() {
  const [activeTab, setActiveTab] = useState<TabType>('works')
  const [createStep, setCreateStep] = useState<CreateStep>(1)
  const [selectedWork, setSelectedWork] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [previewContent, setPreviewContent] = useState<typeof creatorWorks[0] | null>(null)

  // 创建体验状态
  const [newExperience, setNewExperience] = useState({
    title: '',
    description: '',
    selectedRestaurant: null as typeof restaurantMenus[0] | null,
    selectedFormat: null as typeof contentFormats[0] | null,
    menuBindings: {} as Record<string, { contentType: 'video' | 'web' | 'template'; contentId?: string; customConfig?: Record<string, any> }>,
    selectedTags: [] as string[],
    coverImage: '',
  })

  const handleCreateNext = () => {
    if (createStep < 4) {
      setCreateStep((createStep + 1) as CreateStep)
    }
  }

  const handleCreatePrev = () => {
    if (createStep > 1) {
      setCreateStep((createStep - 1) as CreateStep)
    }
  }

  const handlePublish = () => {
    alert('体验发布成功！等待平台审核...')
    setActiveTab('works')
    setCreateStep(1)
    setNewExperience({
      title: '',
      description: '',
      selectedRestaurant: null,
      selectedFormat: null,
      menuBindings: {},
      selectedTags: [],
      coverImage: '',
    })
  }

  const openPreview = (work: typeof creatorWorks[0]) => {
    setPreviewContent(work)
    setShowPreview(true)
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-yellow-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={creatorProfile.avatar}
                alt={creatorProfile.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-red-600/50 shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-black flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{creatorProfile.name}</h1>
                <span className="px-3 py-1 bg-gradient-to-r from-red-600 to-yellow-600 text-white text-xs font-medium rounded-full">
                  认证创作者
                </span>
              </div>
              <div className="flex items-center gap-6 text-gray-400">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-medium">{creatorProfile.rating}</span>
                  <span>评分</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span className="text-white font-medium">{creatorProfile.followers}</span>
                  <span>粉丝</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2">
                <Settings className="w-4 h-4" />
                设置
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="border-b border-white/10 bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            <div className="py-6 px-8 text-center">
              <div className="text-3xl font-bold text-white mb-1">{creatorProfile.totalWorks}</div>
              <div className="text-gray-400 text-sm">作品数量</div>
            </div>
            <div className="py-6 px-8 text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">{creatorProfile.totalUses}</div>
              <div className="text-gray-400 text-sm">使用次数</div>
            </div>
            <div className="py-6 px-8 text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">¥{creatorProfile.totalEarnings.toLocaleString()}</div>
              <div className="text-gray-400 text-sm">累计收益</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2 border-b border-white/10">
          <button
            onClick={() => setActiveTab('works')}
            className={`px-6 py-3 font-medium transition-all relative ${
              activeTab === 'works' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            我的作品
            {activeTab === 'works' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-yellow-500" />
            )}
          </button>
          <button
            onClick={() => { setActiveTab('create'); setCreateStep(1); }}
            className={`px-6 py-3 font-medium transition-all relative flex items-center gap-2 ${
              activeTab === 'create' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Plus className="w-4 h-4" />
            创建体验
            {activeTab === 'create' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-yellow-500" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-3 font-medium transition-all relative ${
              activeTab === 'analytics' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            数据分析
            {activeTab === 'analytics' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-yellow-500" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6">
        {/* 我的作品 */}
        {activeTab === 'works' && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="搜索作品..."
                    className="pl-10 pr-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 w-64"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <div className="flex gap-2">
                    {['全部', '视频', '网页', '模板'].map((filter) => (
                      <button
                        key={filter}
                        className="px-3 py-1 text-sm bg-gray-900/50 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-white/20 transition-all"
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-gray-500 text-sm">
                共 {creatorWorks.length} 件作品
              </div>
            </div>

            {/* Works Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creatorWorks.map((work) => {
                const FormatIcon = work.formatIcon
                return (
                  <div
                    key={work.id}
                    className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/30 transition-all hover:shadow-xl hover:shadow-red-900/10"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={work.cover}
                        alt={work.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Format Badge */}
                      <div className={`absolute top-3 left-3 px-3 py-1 bg-gradient-to-r ${contentFormats.find(f => f.id === work.format)?.color} rounded-full text-xs font-medium text-white flex items-center gap-1`}>
                        <FormatIcon className="w-3 h-3" />
                        {work.formatLabel}
                      </div>

                      {/* Play Button */}
                      <button
                        onClick={() => openPreview(work)}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                          <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                      </button>

                      {/* Status Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 bg-green-600/80 text-white text-xs rounded">
                          已发布
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-400 transition-colors">
                            {work.title}
                          </h3>
                          <p className="text-sm text-gray-500">{work.restaurant}</p>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {work.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-red-900/30 text-red-400 text-xs rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {work.uses}
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            {work.likes}
                          </div>
                        </div>
                        <div className="text-green-400 font-medium">
                          ¥{work.earnings}
                        </div>
                      </div>

                      {/* Menu Preview */}
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2 mb-2">
                          <Layers className="w-4 h-4 text-gray-500" />
                          <span className="text-xs text-gray-500">菜品节点</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {work.menuNodes.slice(0, 3).map((node, i) => (
                            <span key={i} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                              {node.dish}
                            </span>
                          ))}
                          {work.menuNodes.length > 3 && (
                            <span className="px-2 py-0.5 text-gray-500 text-xs">
                              +{work.menuNodes.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* 创建体验 */}
        {activeTab === 'create' && (
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="mb-12">
              <div className="flex items-center justify-between">
                {[1, 2, 3, 4].map((step, i) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      createStep >= step
                        ? 'bg-gradient-to-br from-red-600 to-yellow-500 text-white'
                        : 'bg-gray-800 text-gray-500'
                    }`}>
                      {createStep > step ? <Check className="w-5 h-5" /> : step}
                    </div>
                    <div className="ml-3 hidden md:block">
                      <div className={`text-sm font-medium ${createStep >= step ? 'text-white' : 'text-gray-500'}`}>
                        {step === 1 && '选择餐厅'}
                        {step === 2 && '选择格式'}
                        {step === 3 && '绑定内容'}
                        {step === 4 && '发布设置'}
                      </div>
                    </div>
                    {i < 3 && (
                      <div className={`w-16 md:w-32 h-0.5 mx-4 ${
                        createStep > step ? 'bg-gradient-to-r from-red-600 to-yellow-500' : 'bg-gray-800'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 1: 选择餐厅 */}
            {createStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">选择餐厅</h2>
                  <p className="text-gray-400">选择要设计体验的餐厅，读取其菜单结构</p>
                </div>

                <div className="grid gap-4">
                  {restaurantMenus.map((restaurant) => (
                    <button
                      key={restaurant.id}
                      onClick={() => setNewExperience({ ...newExperience, selectedRestaurant: restaurant })}
                      className={`p-6 rounded-2xl border-2 transition-all text-left ${
                        newExperience.selectedRestaurant?.id === restaurant.id
                          ? 'border-red-500 bg-red-900/20'
                          : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">{restaurant.name}</h3>
                          <p className="text-gray-400 text-sm">{restaurant.location}</p>
                        </div>
                        {newExperience.selectedRestaurant?.id === restaurant.id && (
                          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>

                      {newExperience.selectedRestaurant?.id === restaurant.id && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <div className="text-sm text-gray-400 mb-2">菜单结构 ({restaurant.menu.length} 道)</div>
                          <div className="flex flex-wrap gap-2">
                            {restaurant.menu.map((dish, i) => (
                              <span key={i} className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-lg">
                                {dish.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex justify-end pt-6">
                  <button
                    onClick={handleCreateNext}
                    disabled={!newExperience.selectedRestaurant}
                    className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-medium hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    下一步：选择内容格式
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: 选择格式 */}
            {createStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">选择内容格式</h2>
                  <p className="text-gray-400">选择体验内容的制作格式</p>
                </div>

                <div className="grid gap-4">
                  {contentFormats.map((format) => {
                    const Icon = format.icon
                    return (
                      <button
                        key={format.id}
                        onClick={() => setNewExperience({ ...newExperience, selectedFormat: format })}
                        className={`p-6 rounded-2xl border-2 transition-all text-left ${
                          newExperience.selectedFormat?.id === format.id
                            ? 'border-red-500 bg-red-900/20'
                            : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${format.color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-white mb-1">{format.name}</h3>
                            <p className="text-gray-400 text-sm mb-3">{format.description}</p>
                            <div className="text-xs text-gray-500">
                              支持格式：{format.acceptedFormats}
                            </div>
                          </div>
                          {newExperience.selectedFormat?.id === format.id && (
                            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleCreatePrev}
                    className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all"
                  >
                    上一步
                  </button>
                  <button
                    onClick={handleCreateNext}
                    disabled={!newExperience.selectedFormat}
                    className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-medium hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    下一步：绑定内容
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: 绑定内容 */}
            {createStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">绑定菜品节点</h2>
                  <p className="text-gray-400">为每道菜绑定对应的体验内容</p>
                </div>

                <div className="bg-gray-900/50 rounded-2xl border border-white/10 p-6">
                  <div className="text-sm text-gray-400 mb-4">
                    餐厅：{newExperience.selectedRestaurant?.name}
                  </div>

                  <div className="space-y-4">
                    {newExperience.selectedRestaurant?.menu.map((dish, i) => {
                      const nodeTypes: Record<string, { label: string; color: string }> = {
                        intro: { label: '开场', color: 'bg-blue-600' },
                        transition: { label: '过渡', color: 'bg-purple-600' },
                        main: { label: '主菜', color: 'bg-red-600' },
                        choice: { label: '选择', color: 'bg-yellow-600' },
                        dessert: { label: '甜品', color: 'bg-pink-600' },
                      }
                      const nodeInfo = nodeTypes[dish.type] || { label: '其他', color: 'bg-gray-600' }

                      return (
                        <div
                          key={i}
                          className="flex items-center gap-4 p-4 bg-black/30 rounded-xl border border-white/5"
                        >
                          <div className={`w-16 text-center py-1 rounded-lg text-xs font-medium ${nodeInfo.color} text-white`}>
                            {nodeInfo.label}
                          </div>
                          <div className="flex-1">
                            <div className="text-white font-medium">{dish.name}</div>
                            <div className="text-xs text-gray-500">{dish.description}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            {newExperience.selectedFormat?.id === 'template' ? (
                              <select className="px-3 py-2 bg-gray-800 border border-white/20 rounded-lg text-white text-sm">
                                <option>选择动画模板</option>
                                <option>粒子飘落</option>
                                <option>波纹扩散</option>
                                <option>光影渐变</option>
                              </select>
                            ) : (
                              <button className="px-4 py-2 bg-gray-800 border border-dashed border-white/30 rounded-lg text-gray-400 text-sm hover:border-white/50 hover:text-white transition-all flex items-center gap-2">
                                <Upload className="w-4 h-4" />
                                上传内容
                              </button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {newExperience.selectedFormat?.id === 'web' && (
                    <div className="mt-6 p-4 bg-cyan-900/20 border border-cyan-800/30 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-400 text-sm font-medium">网页体验优势</span>
                      </div>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li>• 支持复杂交互（点击、拖拽、触摸）</li>
                        <li>• 可集成 WebGL/Three.js 3D 效果</li>
                        <li>• 支持根据菜品自动切换状态</li>
                        <li>• 提供统一投影运行容器 (Projection Runtime Container)</li>
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleCreatePrev}
                    className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all"
                  >
                    上一步
                  </button>
                  <button
                    onClick={handleCreateNext}
                    className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-medium hover:from-red-500 hover:to-red-600 transition-all flex items-center gap-2"
                  >
                    下一步：发布设置
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: 发布设置 */}
            {createStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">发布设置</h2>
                  <p className="text-gray-400">设置作品信息和标签</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-white font-medium mb-2">作品标题</label>
                    <input
                      type="text"
                      value={newExperience.title}
                      onChange={(e) => setNewExperience({ ...newExperience, title: e.target.value })}
                      placeholder="例如：赛博朋克圣诞夜"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">作品描述</label>
                    <textarea
                      value={newExperience.description}
                      onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                      placeholder="描述你的创作理念..."
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-3">选择标签</label>
                    <div className="flex flex-wrap gap-2">
                      {themeTags.map((tag) => (
                        <button
                          key={tag.id}
                          onClick={() => {
                            const tags = newExperience.selectedTags.includes(tag.id)
                              ? newExperience.selectedTags.filter(t => t !== tag.id)
                              : [...newExperience.selectedTags, tag.id]
                            setNewExperience({ ...newExperience, selectedTags: tags })
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            newExperience.selectedTags.includes(tag.id)
                              ? `${tag.color} text-white`
                              : 'bg-gray-800 text-gray-400 hover:text-white'
                          }`}
                        >
                          {tag.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">封面图片</label>
                    <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-white/40 transition-colors cursor-pointer">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                          <Upload className="w-6 h-6 text-gray-500" />
                        </div>
                        <div className="text-gray-400">
                          <span className="text-red-400">点击上传</span> 或拖拽图片
                        </div>
                        <div className="text-xs text-gray-500">建议尺寸 1200x630，支持 JPG、PNG</div>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Info */}
                  <div className="bg-gradient-to-r from-gray-900/80 to-black/50 rounded-xl p-6 border border-white/10">
                    <h4 className="text-white font-medium mb-4 flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-400" />
                      收益分成
                    </h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-black/30 rounded-lg">
                        <div className="text-2xl font-bold text-white mb-1">70%</div>
                        <div className="text-xs text-gray-500">餐厅</div>
                      </div>
                      <div className="p-3 bg-black/30 rounded-lg border-2 border-red-500/50">
                        <div className="text-2xl font-bold text-red-400 mb-1">20%</div>
                        <div className="text-xs text-gray-500">创作者（您）</div>
                      </div>
                      <div className="p-3 bg-black/30 rounded-lg">
                        <div className="text-2xl font-bold text-gray-400 mb-1">10%</div>
                        <div className="text-xs text-gray-500">平台</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleCreatePrev}
                    className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all"
                  >
                    上一步
                  </button>
                  <button
                    onClick={handlePublish}
                    disabled={!newExperience.title}
                    className="px-8 py-3 bg-gradient-to-r from-red-600 to-yellow-600 text-white rounded-xl font-bold hover:from-red-500 hover:to-yellow-500 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-red-900/30"
                  >
                    <Sparkles className="w-5 h-5" />
                    发布体验
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 数据分析 */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">数据概览</h2>
              <select className="px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white text-sm">
                <option>最近30天</option>
                <option>最近90天</option>
                <option>全部时间</option>
              </select>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: '总浏览量', value: '12,580', change: '+12%', icon: Eye, color: 'text-blue-400' },
                { label: '总使用次数', value: '348', change: '+8%', icon: Play, color: 'text-green-400' },
                { label: '总收益', value: '¥24,860', change: '+15%', icon: DollarSign, color: 'text-yellow-400' },
                { label: '转化率', value: '2.8%', change: '+0.3%', icon: TrendingUp, color: 'text-purple-400' },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                      <span className="text-xs text-green-400">{stat.change}</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                )
              })}
            </div>

            {/* Chart Placeholder */}
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-white">收益趋势</h3>
                <div className="flex gap-2">
                  {['收益', '订单', '浏览'].map((tab) => (
                    <button key={tab} className="px-3 py-1 text-sm text-gray-400 hover:text-white">
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-64 flex items-end justify-around gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-red-600 to-yellow-500 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-gray-500">
                <span>1月</span><span>2月</span><span>3月</span><span>4月</span>
                <span>5月</span><span>6月</span><span>7月</span><span>8月</span>
                <span>9月</span><span>10月</span><span>11月</span><span>12月</span>
              </div>
            </div>

            {/* Top Works */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-medium text-white mb-4">热门作品</h3>
              <div className="space-y-4">
                {creatorWorks.sort((a, b) => b.uses - a.uses).map((work, i) => (
                  <div key={work.id} className="flex items-center gap-4 p-4 bg-black/30 rounded-xl">
                    <div className="w-8 h-8 bg-red-600/20 text-red-400 rounded-lg flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <img src={work.cover} alt={work.title} className="w-16 h-12 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="text-white font-medium">{work.title}</div>
                      <div className="text-xs text-gray-500">{work.restaurant}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-medium">¥{work.earnings}</div>
                      <div className="text-xs text-gray-500">{work.uses} 次使用</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {showPreview && previewContent && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden border border-white/20">
            <div className="relative aspect-video bg-black">
              <img
                src={previewContent.cover}
                alt={previewContent.title}
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 cursor-pointer hover:bg-white/30 transition-colors">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{previewContent.title}</h3>
                  <p className="text-gray-400">{previewContent.restaurant}</p>
                </div>
                <div className={`px-3 py-1 bg-gradient-to-r ${contentFormats.find(f => f.id === previewContent.format)?.color} rounded-full text-sm text-white`}>
                  {previewContent.formatLabel}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {previewContent.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-red-900/30 text-red-400 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mb-6">
                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  菜品节点
                </h4>
                <div className="space-y-2">
                  {previewContent.menuNodes.map((node, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                      <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs text-white">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="text-white text-sm">{node.dish}</div>
                      </div>
                      <div className={`px-2 py-0.5 text-xs rounded ${
                        node.type === 'intro' ? 'bg-blue-600/30 text-blue-400' :
                        node.type === 'climax' ? 'bg-red-600/30 text-red-400' :
                        node.type === 'release' ? 'bg-pink-600/30 text-pink-400' :
                        'bg-gray-600/30 text-gray-400'
                      }`}>
                        {node.type === 'intro' ? '开场' :
                         node.type === 'climax' ? '高潮' :
                         node.type === 'release' ? '释放' : '过渡'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {previewContent.uses} 次使用
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {previewContent.likes}
                  </div>
                </div>
                <div className="text-green-400 font-bold text-xl">
                  ¥{previewContent.earnings}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

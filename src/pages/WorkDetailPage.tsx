import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Wand2, ArrowLeft, Play, Pause, Maximize2, Volume2, VolumeX,
  Heart, Share2, Bookmark, Gift, MapPin, Clock, Users, Star,
  Check, ChevronRight, Layers, Globe, Layout, Calendar,
  Eye, MessageCircle
} from 'lucide-react'
import ProjectionRuntimeContainer, { type ExperienceContent } from '../components/ProjectionRuntimeContainer'

// 作品数据（应该从API获取，这里用模拟数据）
const worksData: Record<string, {
  id: string
  title: string
  creator: string
  creatorAvatar: string
  creatorVerified: boolean
  restaurant: string
  restaurantCity: string
  cover: string
  description: string
  tags: string[]
  format: 'video' | 'web' | 'template'
  uses: number
  likes: number
  views: number
  price: number
  nodeCount: number
  duration: number
  content: ExperienceContent
  menuNodes: Array<{
    name: string
    type: string
    visual: string
  }>
}> = {
  xmas_cyber: {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    creator: '星厨创作社',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    creatorVerified: true,
    restaurant: '外滩三号 · 黄浦轩',
    restaurantCity: '上海',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=1200&h=675&fit=crop',
    description: '将传统圣诞元素与赛博朋克视觉风格融合，创造独特的东方赛博圣诞体验。金色粒子与霓虹光效交织，呈现未来感与传统节日的碰撞。在菜品呈现的每一刻，都伴随着精心设计的投影效果，让用餐变成一场沉浸式的视觉盛宴。',
    tags: ['圣诞节', '赛博'],
    format: 'template',
    uses: 89,
    likes: 234,
    views: 1256,
    price: 89,
    nodeCount: 4,
    duration: 90,
    content: {
      id: 'xmas_cyber',
      title: '赛博朋克圣诞夜',
      nodes: [
        { id: 'n1', dish: '迎宾分子料理', type: 'intro', content: { type: 'template', templateId: 'particles' } },
        { id: 'n2', dish: '黑松露浓汤', type: 'transition', content: { type: 'template', templateId: 'ripple' } },
        { id: 'n3', dish: '战斧牛排', type: 'climax', content: { type: 'template', templateId: 'particles' } },
        { id: 'n4', dish: '星际甜品', type: 'release', content: { type: 'template', templateId: 'aurora' } },
      ],
    },
    menuNodes: [
      { name: '迎宾分子料理', type: '开场', visual: '粒子飘落' },
      { name: '黑松露浓汤', type: '过渡', visual: '波纹扩散' },
      { name: '战斧牛排', type: '高潮', visual: '粒子爆发' },
      { name: '星际甜品', type: '释放', visual: '极光流动' },
    ],
  },
  spring_ink: {
    id: 'spring_ink',
    title: '水墨丹青宴',
    creator: '水墨轩主',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    creatorVerified: true,
    restaurant: '豫园 · 海上宴',
    restaurantCity: '上海',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&h=675&fit=crop',
    description: '以中国传统水墨画为灵感，将山水意境融入餐桌投影。光影渐变营造出「山不在高，水不在深」的禅意氛围。每一道菜的呈现都如同一幅流动的水墨画，让用餐者沉浸在东方美学的意境之中。',
    tags: ['春节', '东方'],
    format: 'web',
    uses: 156,
    likes: 456,
    views: 2341,
    price: 128,
    nodeCount: 4,
    duration: 120,
    content: {
      id: 'spring_ink',
      title: '水墨丹青宴',
      nodes: [
        { id: 'n1', dish: '迎客茶', type: 'intro', content: { type: 'template', templateId: 'gradient' } },
        { id: 'n2', dish: '松茸土瓶蒸', type: 'transition', content: { type: 'template', templateId: 'ripple' } },
        { id: 'n3', dish: '蟹粉狮子头', type: 'main', content: { type: 'template', templateId: 'gradient' } },
        { id: 'n4', dish: '抹茶提拉米苏', type: 'dessert', content: { type: 'template', templateId: 'aurora' } },
      ],
    },
    menuNodes: [
      { name: '迎客茶', type: '开场', visual: '光影渐变' },
      { name: '松茸土瓶蒸', type: '过渡', visual: '波纹扩散' },
      { name: '蟹粉狮子头', type: '主菜', visual: '光影渐变' },
      { name: '抹茶提拉米苏', type: '甜品', visual: '极光流动' },
    ],
  },
  romantic_starry: {
    id: 'romantic_starry',
    title: '星河邂逅 · 浪漫晚餐',
    creator: '巴黎之恋',
    creatorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    creatorVerified: true,
    restaurant: '玛黑区 · 烛光轩',
    restaurantCity: '巴黎',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&h=675&fit=crop',
    description: '星空主题浪漫晚餐体验，在璀璨星光下享受法式美食。适合纪念日、求婚等特别场合，让爱意在星光中绽放。',
    tags: ['情人节', '浪漫'],
    format: 'video',
    uses: 103,
    likes: 389,
    views: 1890,
    price: 198,
    nodeCount: 5,
    duration: 150,
    content: {
      id: 'romantic_starry',
      title: '星河邂逅',
      nodes: [
        { id: 'n1', dish: '玫瑰香槟', type: 'intro', content: { type: 'template', templateId: 'particles' } },
        { id: 'n2', dish: '法式鹅肝', type: 'transition', content: { type: 'template', templateId: 'gradient' } },
        { id: 'n3', dish: '松露意面', type: 'main', content: { type: 'template', templateId: 'aurora' } },
        { id: 'n4', dish: '澳洲和牛', type: 'climax', content: { type: 'template', templateId: 'particles' } },
        { id: 'n5', dish: '心形甜品', type: 'release', content: { type: 'template', templateId: 'aurora' } },
      ],
    },
    menuNodes: [
      { name: '玫瑰香槟', type: '开场', visual: '粒子飘落' },
      { name: '法式鹅肝', type: '过渡', visual: '光影渐变' },
      { name: '松露意面', type: '主菜', visual: '极光流动' },
      { name: '澳洲和牛', type: '高潮', visual: '粒子爆发' },
      { name: '心形甜品', type: '释放', visual: '极光流动' },
    ],
  },
}

// 默认作品数据
const defaultWork = worksData.xmas_cyber

export default function WorkDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showFullscreen, setShowFullscreen] = useState(false)

  // 获取作品数据
  const work = worksData[id || ''] || defaultWork

  // 格式配置
  const formatConfig = {
    video: { icon: Play, color: 'from-purple-600 to-purple-800', label: '视频体验' },
    web: { icon: Globe, color: 'from-cyan-600 to-blue-600', label: '网页体验' },
    template: { icon: Layout, color: 'from-green-600 to-emerald-600', label: '模板组合' },
  }

  const FormatIcon = formatConfig[work.format].icon

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Back Navigation */}
      <div className="border-b border-white/10 bg-black/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            to="/creator-hall"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回创作者大厅
          </Link>
        </div>
      </div>

      {/* Experience Embed Area */}
      <div className="relative">
        <div className={`transition-all duration-500 ${showFullscreen ? 'fixed inset-4 z-50' : ''}`}>
          {/* Experience Player */}
          <div className="relative aspect-video bg-black overflow-hidden">
            {/* Experience Content via Projection Runtime Container */}
            <ProjectionRuntimeContainer
              content={work.content}
              autoPlay={isPlaying}
              aspectRatio="16:9"
              showControls={true}
            />

            {/* Fullscreen Toggle */}
            <button
              onClick={() => setShowFullscreen(!showFullscreen)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-black/70 transition-colors z-10"
            >
              <Maximize2 className="w-5 h-5" />
            </button>

            {/* Experience Label */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-sm font-medium rounded-lg flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                体验预览
              </span>
            </div>
          </div>

          {/* Experience Controls Bar */}
          <div className="bg-gray-900 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? '暂停' : '播放'}
                  </button>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      约{work.duration}分钟
                    </span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full" />
                    <span className="flex items-center gap-1">
                      <Layers className="w-4 h-4" />
                      {work.nodeCount}个节点
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 bg-gradient-to-r ${formatConfig[work.format].color} text-white text-sm rounded-full flex items-center gap-1`}>
                    <FormatIcon className="w-3 h-3" />
                    {formatConfig[work.format].label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Exit Overlay */}
      {showFullscreen && (
        <button
          onClick={() => setShowFullscreen(false)}
          className="fixed top-4 right-4 z-[60] w-12 h-12 bg-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black transition-colors"
        >
          ✕
        </button>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Creator */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 bg-gradient-to-r ${formatConfig[work.format].color} text-white text-sm rounded-full flex items-center gap-1`}>
                  <FormatIcon className="w-3 h-3" />
                  {formatConfig[work.format].label}
                </span>
                {work.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-red-900/30 text-red-400 text-sm rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {work.title}
              </h1>

              {/* Creator */}
              <div className="flex items-center gap-4">
                <img
                  src={work.creatorAvatar}
                  alt={work.creator}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">{work.creator}</span>
                    {work.creatorVerified && (
                      <span className="px-2 py-0.5 bg-blue-600/30 text-blue-400 text-xs rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        已认证
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-500">创作者</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
              <h2 className="text-lg font-bold text-white mb-4">关于这个体验</h2>
              <p className="text-gray-300 leading-relaxed">
                {work.description}
              </p>
            </div>

            {/* Menu Nodes */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                菜品节点配置
              </h2>
              <div className="space-y-3">
                {work.menuNodes.map((node, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-black/30 rounded-xl">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${
                      node.type === '开场' ? 'bg-blue-600' :
                      node.type === '高潮' ? 'bg-red-600' :
                      node.type === '释放' || node.type === '甜品' ? 'bg-pink-600' :
                      'bg-purple-600'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium">{node.name}</div>
                      <div className="text-xs text-gray-500">{node.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-purple-400">{node.visual}</div>
                      <div className="text-xs text-gray-500">视觉效果</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-white/10">
                <Eye className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{work.views}</div>
                <div className="text-sm text-gray-500">浏览</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-white/10">
                <Heart className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{work.likes}</div>
                <div className="text-sm text-gray-500">喜欢</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-xl border border-white/10">
                <Users className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{work.uses}</div>
                <div className="text-sm text-gray-500">使用</div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400">体验价格</span>
                <div className="text-3xl font-bold text-green-400">¥{work.price}</div>
              </div>

              {/* Restaurant Info */}
              <div className="p-4 bg-black/30 rounded-xl mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>适用餐厅</span>
                </div>
                <div className="text-white font-medium">{work.restaurant}</div>
                <div className="text-sm text-gray-500">{work.restaurantCity}</div>
              </div>

              {/* Action Buttons */}
              <Link
                to="/booking"
                className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold text-center hover:from-red-500 hover:to-red-600 transition-all flex items-center justify-center gap-2 mb-3"
              >
                <Gift className="w-5 h-5" />
                立即预订
              </Link>

              <div className="flex gap-3">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                    isLiked
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
                  {isLiked ? '已喜欢' : '喜欢'}
                </button>
                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                    isBookmarked
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
                  {isBookmarked ? '已收藏' : '收藏'}
                </button>
              </div>

              <button className="w-full py-3 mt-3 bg-gray-800 text-gray-400 rounded-xl font-medium hover:text-white transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                分享
              </button>

              {/* Creator CTA */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-sm text-gray-500 mb-3">喜欢这个体验？</p>
                <Link
                  to="/creator"
                  className="block w-full py-3 text-center border border-purple-500/50 text-purple-400 rounded-xl font-medium hover:bg-purple-500/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-4 h-4" />
                  成为创作者
                </Link>
              </div>
            </div>

            {/* Related Works */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">相关体验</h3>
              <div className="space-y-4">
                {Object.values(worksData)
                  .filter((w) => w.id !== work.id)
                  .slice(0, 2)
                  .map((relatedWork) => (
                    <Link
                      key={relatedWork.id}
                      to={`/work/${relatedWork.id}`}
                      className="flex gap-3 group"
                    >
                      <img
                        src={relatedWork.cover}
                        alt={relatedWork.title}
                        className="w-20 h-14 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium text-sm truncate group-hover:text-purple-400 transition-colors">
                          {relatedWork.title}
                        </div>
                        <div className="text-xs text-gray-500">{relatedWork.creator}</div>
                        <div className="text-sm text-green-400">¥{relatedWork.price}</div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles, Play, Pause, Wand2, ArrowRight, Eye, Heart,
  Users, Star, Check, Layers, FileVideo, Globe, Layout,
  Menu, ChevronRight, Gift, Share2, Bookmark, MessageCircle
} from 'lucide-react'
import ProjectionRuntimeContainer, { type ExperienceContent } from '../components/ProjectionRuntimeContainer'

// 创作者示例体验数据
const creatorExamples: ExperienceContent[] = [
  {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    nodes: [
      { id: 'n1', dish: '迎宾分子料理', type: 'intro', content: { type: 'template', templateId: 'particles' } },
      { id: 'n2', dish: '黑松露浓汤', type: 'transition', content: { type: 'template', templateId: 'ripple' } },
      { id: 'n3', dish: '战斧牛排', type: 'climax', content: { type: 'template', templateId: 'particles' } },
      { id: 'n4', dish: '星际甜品', type: 'release', content: { type: 'template', templateId: 'aurora' } },
    ],
  },
  {
    id: 'spring_ink',
    title: '水墨丹青宴',
    nodes: [
      { id: 'n1', dish: '迎客茶', type: 'intro', content: { type: 'template', templateId: 'gradient' } },
      { id: 'n2', dish: '松茸土瓶蒸', type: 'transition', content: { type: 'template', templateId: 'ripple' } },
      { id: 'n3', dish: '蟹粉狮子头', type: 'main', content: { type: 'template', templateId: 'gradient' } },
      { id: 'n4', dish: '抹茶提拉米苏', type: 'dessert', content: { type: 'template', templateId: 'aurora' } },
    ],
  },
]

// 创作者示例详情
const exampleDetails = [
  {
    id: 'xmas_cyber',
    title: '赛博朋克圣诞夜',
    creator: '星厨创作社',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    restaurant: '外滩三号 · 黄浦轩',
    cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=1200&h=675&fit=crop',
    tags: ['圣诞节', '赛博'],
    description: '将传统圣诞元素与赛博朋克视觉风格融合，创造独特的东方赛博圣诞体验。金色粒子与霓虹光效交织，呈现未来感与传统节日的碰撞。',
    format: 'template',
    formatLabel: '模板组合',
    uses: 89,
    likes: 234,
    price: 89,
    nodeCount: 4,
    menuStructure: [
      { name: '迎宾分子料理', type: '开场', visual: '粒子飘落' },
      { name: '黑松露浓汤', type: '过渡', visual: '波纹扩散' },
      { name: '战斧牛排', type: '高潮', visual: '粒子爆发' },
      { name: '星际甜品', type: '释放', visual: '极光流动' },
    ],
  },
  {
    id: 'spring_ink',
    title: '水墨丹青宴',
    creator: '水墨轩主',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    restaurant: '豫园 · 海上宴',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&h=675&fit=crop',
    tags: ['春节', '东方'],
    description: '以中国传统水墨画为灵感，将山水意境融入餐桌投影。光影渐变营造出「山不在高，水不在深」的禅意氛围。',
    format: 'web',
    formatLabel: '网页体验',
    uses: 156,
    likes: 456,
    price: 128,
    nodeCount: 4,
    menuStructure: [
      { name: '迎客茶', type: '开场', visual: '光影渐变' },
      { name: '松茸土瓶蒸', type: '过渡', visual: '波纹扩散' },
      { name: '蟹粉狮子头', type: '主菜', visual: '光影渐变' },
      { name: '抹茶提拉米苏', type: '甜品', visual: '极光流动' },
    ],
  },
]

// 创作者可用的效果模板
const availableEffects = [
  { id: 'particles', name: '粒子飘落', icon: '✨', color: 'from-yellow-400 to-amber-500' },
  { id: 'ripple', name: '波纹扩散', icon: '💧', color: 'from-blue-400 to-cyan-500' },
  { id: 'gradient', name: '光影渐变', icon: '🎨', color: 'from-orange-400 to-pink-500' },
  { id: 'aurora', name: '极光流动', icon: '🌌', color: 'from-green-400 to-purple-500' },
]

export default function ProjectionDemoPage() {
  const [activeExample, setActiveExample] = useState(0)
  const [showPreview, setShowPreview] = useState(false)
  const currentExample = exampleDetails[activeExample]
  const currentContent = creatorExamples[activeExample]

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-900/30 border border-purple-500/30 rounded-full text-purple-400 text-sm mb-6">
              <Wand2 className="w-4 h-4" />
              <span>创作者体验示例</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              看看创作者能做什么
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              以下展示的是平台认证创作者设计的餐桌体验。每一种效果、每一次切换、每一个惊喜，都是创作者的心血结晶。
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white">128</div>
              <div className="text-sm text-gray-500">认证创作者</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-purple-400">1,256</div>
              <div className="text-sm text-gray-500">精彩作品</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-green-400">28,960</div>
              <div className="text-sm text-gray-500">体验次数</div>
            </div>
          </div>
        </div>
      </div>

      {/* Example Selection Tabs */}
      <div className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {exampleDetails.map((example, i) => (
              <button
                key={example.id}
                onClick={() => setActiveExample(i)}
                className={`px-6 py-4 font-medium transition-all relative flex items-center gap-3 ${
                  activeExample === i ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${
                  activeExample === i ? 'bg-purple-500' : 'bg-gray-600'
                }`} />
                {example.title}
                {activeExample === i && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Experience Preview */}
          <div className="lg:col-span-3 space-y-6">
            {/* Experience Player */}
            <div className="bg-gray-900/50 rounded-2xl border border-white/10 overflow-hidden">
              <div className="relative aspect-video bg-black">
                <ProjectionRuntimeContainer
                  content={currentContent}
                  autoPlay={false}
                  aspectRatio="16:9"
                  showControls={true}
                />
              </div>
            </div>

            {/* Interactive Preview CTA */}
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">
                    在 Projection Runtime Container 中运行
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    这是创作者上传的体验内容，系统会自动加载并按照菜品节点顺序播放。
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-purple-600/30 text-purple-300 text-xs rounded-full">
                      Canvas 渲染
                    </span>
                    <span className="px-3 py-1 bg-blue-600/30 text-blue-300 text-xs rounded-full">
                      节点切换
                    </span>
                    <span className="px-3 py-1 bg-green-600/30 text-green-300 text-xs rounded-full">
                      实时控制
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Nodes Visualization */}
            <div className="bg-gray-900/50 rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Menu className="w-5 h-5 text-purple-400" />
                菜品节点配置
              </h3>
              <div className="space-y-3">
                {currentExample.menuStructure.map((node, i) => (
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
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Example Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Creator Info Card */}
            <div className="bg-gray-900/50 rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={currentExample.creatorAvatar}
                  alt={currentExample.creator}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <div>
                  <div className="text-white font-bold">{currentExample.creator}</div>
                  <div className="text-sm text-gray-500">创作者</div>
                </div>
                <div className="ml-auto">
                  <span className="px-3 py-1 bg-green-600/30 text-green-400 text-sm rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    已认证
                  </span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">{currentExample.title}</h2>
              <p className="text-gray-400 text-sm mb-4">{currentExample.restaurant}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {currentExample.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-red-900/30 text-red-400 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
                <span className="px-3 py-1 bg-purple-900/30 text-purple-400 text-sm rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {currentExample.formatLabel}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {currentExample.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-black/30 rounded-xl">
                  <Eye className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                  <div className="text-white font-bold">{currentExample.uses}</div>
                  <div className="text-xs text-gray-500">使用</div>
                </div>
                <div className="text-center p-3 bg-black/30 rounded-xl">
                  <Heart className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                  <div className="text-white font-bold">{currentExample.likes}</div>
                  <div className="text-xs text-gray-500">喜欢</div>
                </div>
                <div className="text-center p-3 bg-black/30 rounded-xl">
                  <Layers className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                  <div className="text-white font-bold">{currentExample.nodeCount}</div>
                  <div className="text-xs text-gray-500">节点</div>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-xl border border-green-500/20">
                <div>
                  <div className="text-sm text-gray-400">体验价格</div>
                  <div className="text-2xl font-bold text-green-400">¥{currentExample.price}</div>
                </div>
                <Link
                  to="/booking"
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-medium hover:from-red-500 hover:to-red-600 transition-all flex items-center gap-2"
                >
                  <Gift className="w-4 h-4" />
                  立即预订
                </Link>
              </div>
            </div>

            {/* Effect Templates Used */}
            <div className="bg-gray-900/50 rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-bold text-white mb-4">使用的效果模板</h3>
              <div className="grid grid-cols-2 gap-3">
                {availableEffects.map((effect) => (
                  <div
                    key={effect.id}
                    className={`p-4 rounded-xl bg-gradient-to-br ${effect.color} bg-opacity-10 border border-white/10`}
                  >
                    <div className="text-2xl mb-2">{effect.icon}</div>
                    <div className="text-white font-medium text-sm">{effect.name}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">
                创作者可以组合使用多种效果模板，为不同菜品节点设计独特的视觉体验。
              </p>
            </div>

            {/* Become Creator CTA */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-center">
              <Wand2 className="w-10 h-10 text-white mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">
                你也可以创作这样的体验
              </h3>
              <p className="text-white/70 text-sm mb-4">
                加入创作者计划，获得 20% 收益分成
              </p>
              <Link
                to="/creator"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-xl font-bold hover:bg-white/90 transition-all"
              >
                前往创作者中心
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Share & Save */}
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors">
                <Share2 className="w-4 h-4" />
                分享
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors">
                <Bookmark className="w-4 h-4" />
                收藏
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors">
                <MessageCircle className="w-4 h-4" />
                评论
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* How Creators Build This */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              创作者如何构建体验
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              只需要四步，你就能将普通餐厅变成沉浸式艺术空间
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                icon: Globe,
                title: '选择餐厅',
                description: '从平台合作的餐厅列表中选择，读取该餐厅的菜单结构',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                step: 2,
                icon: Layout,
                title: '选择格式',
                description: '视频体验、网页体验或模板组合，根据需求选择',
                color: 'from-purple-500 to-pink-500',
              },
              {
                step: 3,
                icon: Layers,
                title: '绑定菜品',
                description: '为每道菜选择或上传对应的投影内容，设置节点类型',
                color: 'from-orange-500 to-red-500',
              },
              {
                step: 4,
                icon: Sparkles,
                title: '发布收益',
                description: '设置价格和标签，审核通过后即可被用户预订',
                color: 'from-green-500 to-emerald-500',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="relative bg-gray-900/50 rounded-2xl p-6 border border-white/10"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute top-4 right-4 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/creator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-900/30"
            >
              <Wand2 className="w-5 h-5" />
              开始创建你的第一个体验
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

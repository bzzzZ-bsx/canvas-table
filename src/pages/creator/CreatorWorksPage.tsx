import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Wand2, Play, Eye, Heart, DollarSign, Filter, Search, MoreVertical,
  Layers, Plus, Edit3, Trash2, Copy, Check, ArrowRight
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
    tags: ['圣诞节', '赛博'],
    uses: 89,
    earnings: 7120,
    likes: 234,
    createdAt: '2024-12-01',
    status: 'published',
  },
  {
    id: 'w2',
    title: '水墨丹青宴',
    cover: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop',
    restaurant: '豫园 · 海上宴',
    format: 'video',
    formatLabel: '视频体验',
    tags: ['春节', '东方'],
    uses: 156,
    earnings: 12480,
    likes: 456,
    createdAt: '2024-11-15',
    status: 'published',
  },
  {
    id: 'w3',
    title: '星河邂逅 · 浪漫晚餐',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    restaurant: '玛黑区 · 烛光轩',
    format: 'template',
    formatLabel: '模板体验',
    tags: ['情人节', '浪漫'],
    uses: 103,
    earnings: 5150,
    likes: 389,
    createdAt: '2024-10-20',
    status: 'published',
  },
  {
    id: 'w4',
    title: '星际漫游',
    cover: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
    restaurant: '表参道 · 樱华亭',
    format: 'web',
    formatLabel: '网页体验',
    tags: ['节日', '科技'],
    uses: 67,
    earnings: 5360,
    likes: 178,
    createdAt: '2024-09-10',
    status: 'draft',
  },
]

const formatColors: Record<string, string> = {
  video: 'from-purple-600 to-purple-800',
  web: 'from-cyan-600 to-blue-600',
  template: 'from-green-600 to-emerald-600',
}

export default function CreatorWorksPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterFormat, setFilterFormat] = useState('全部')

  const filteredWorks = creatorWorks.filter((work) => {
    if (filterFormat !== '全部' && work.formatLabel !== filterFormat) return false
    if (searchQuery && !work.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="pt-24 pb-20">
      {/* Stats Bar */}
      <div className="bg-gradient-to-r from-gray-900/80 to-black/80 border-b border-purple-900/30">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-6 mb-6">
            <img
              src={creatorProfile.avatar}
              alt={creatorProfile.name}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-purple-600/50"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-white">{creatorProfile.name}</h1>
                <span className="px-2 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-medium rounded-full">
                  认证创作者
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span> {creatorProfile.rating} 评分
                </span>
                <span>{creatorProfile.followers} 粉丝</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/10">
            <div className="px-4 text-center">
              <div className="text-3xl font-bold text-white mb-1">{creatorProfile.totalWorks}</div>
              <div className="text-gray-400 text-sm">作品数量</div>
            </div>
            <div className="px-4 text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">{creatorProfile.totalUses}</div>
              <div className="text-gray-400 text-sm">使用次数</div>
            </div>
            <div className="px-4 text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">¥{creatorProfile.totalEarnings.toLocaleString()}</div>
              <div className="text-gray-400 text-sm">累计收益</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索作品..."
                className="pl-10 pr-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 w-64"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <div className="flex gap-2">
                {['全部', '视频体验', '网页体验', '模板体验'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setFilterFormat(filter)}
                    className={`px-3 py-1 text-sm rounded-lg transition-all ${
                      filterFormat === filter
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-900/50 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="text-gray-500 text-sm">
            共 {filteredWorks.length} 件作品
          </div>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorks.map((work) => (
            <div
              key={work.id}
              className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-900/10"
            >
              <div className="relative aspect-video">
                <img
                  src={work.cover}
                  alt={work.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Format Badge */}
                <div className={`absolute top-3 left-3 px-3 py-1 bg-gradient-to-r ${formatColors[work.format]} rounded-full text-xs font-medium text-white flex items-center gap-1`}>
                  {work.formatLabel}
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 text-xs rounded ${
                    work.status === 'published' ? 'bg-green-600/80 text-white' : 'bg-yellow-600/80 text-white'
                  }`}>
                    {work.status === 'published' ? '已发布' : '草稿'}
                  </span>
                </div>

                {/* Play Button */}
                <Link
                  to={`/work/${work.id}`}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </div>
                </Link>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-sm text-gray-500">{work.restaurant}</p>
                  </div>
                  <div className="relative">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {work.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-purple-900/30 text-purple-400 text-xs rounded">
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
                    ¥{work.earnings.toLocaleString()}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/work/${work.id}`}
                    className="flex-1 py-2 text-center bg-gray-800 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    预览
                  </Link>
                  <button className="flex-1 py-2 text-center bg-gray-800 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-1">
                    <Edit3 className="w-3 h-3" />
                    编辑
                  </button>
                  <button className="px-3 py-2 bg-gray-800 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors">
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredWorks.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">暂无作品</h3>
            <p className="text-gray-500 mb-6">开始创建你的第一个沉浸式餐桌体验</p>
            <Link
              to="/creator/create"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:from-purple-500 hover:to-purple-600 transition-all"
            >
              <Plus className="w-5 h-5" />
              创建作品
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

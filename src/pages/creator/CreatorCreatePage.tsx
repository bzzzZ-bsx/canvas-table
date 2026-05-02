import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Wand2, Upload, DollarSign, Eye, Users, Star, Play,
  Plus, Settings, BarChart3, FileVideo, Globe, Layout, Calendar,
  Tag, Edit3, Trash2, Copy, Check, ArrowRight, ArrowLeft,
  Layers, Sparkles, ChevronRight, Search, MapPin
} from 'lucide-react'

// 餐厅菜单数据
const restaurantMenus = [
  {
    id: 'r1',
    name: '外滩三号 · 黄浦轩',
    location: '上海',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&h=400&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    menu: [
      { name: '玫瑰香槟', type: 'intro', description: '开场' },
      { name: '法式鹅肝', type: 'main', description: '前菜' },
      { name: '松露意面', type: 'transition', description: '过渡' },
      { name: '澳洲和牛/深海鲈鱼', type: 'choice', description: '主菜' },
      { name: '心形甜品', type: 'dessert', description: '收尾' },
    ],
  },
]

// 内容格式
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

type CreateStep = 1 | 2 | 3 | 4

export default function CreatorCreatePage() {
  const [createStep, setCreateStep] = useState<CreateStep>(1)

  // 创建状态
  const [newExperience, setNewExperience] = useState({
    title: '',
    description: '',
    selectedRestaurant: null as typeof restaurantMenus[0] | null,
    selectedFormat: null as typeof contentFormats[0] | null,
    selectedTags: [] as string[],
    coverImage: '',
    menuBindings: {} as Record<number, { type: string; contentId?: string }>,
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
    alert('作品发布成功！等待餐厅审核...')
    setCreateStep(1)
    setNewExperience({
      title: '',
      description: '',
      selectedRestaurant: null,
      selectedFormat: null,
      selectedTags: [],
      coverImage: '',
      menuBindings: {},
    })
  }

  const nodeTypes: Record<string, { label: string; color: string }> = {
    intro: { label: '开场', color: 'bg-blue-600' },
    transition: { label: '过渡', color: 'bg-purple-600' },
    main: { label: '主菜', color: 'bg-red-600' },
    choice: { label: '选择', color: 'bg-yellow-600' },
    dessert: { label: '甜品', color: 'bg-pink-600' },
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/creator"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回我的作品
          </Link>
          <h1 className="text-3xl font-bold text-white">创建新作品</h1>
          <p className="text-gray-400 mt-1">设计独特的沉浸式餐桌体验</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {[
              { step: 1, label: '选择餐厅' },
              { step: 2, label: '选择格式' },
              { step: 3, label: '绑定内容' },
              { step: 4, label: '发布设置' },
            ].map((item, i) => (
              <div key={item.step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    createStep >= item.step
                      ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white'
                      : 'bg-gray-800 text-gray-500'
                  }`}>
                    {createStep > item.step ? <Check className="w-5 h-5" /> : item.step}
                  </div>
                  <div className={`mt-2 text-xs ${createStep >= item.step ? 'text-white' : 'text-gray-500'}`}>
                    {item.label}
                  </div>
                </div>
                {i < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    createStep > item.step ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-800'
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
                  onClick={() => setNewExperience({ ...newExperience, selectedRestaurant: restaurant, menuBindings: {} })}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    newExperience.selectedRestaurant?.id === restaurant.id
                      ? 'border-purple-500 bg-purple-900/20'
                      : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                  }`}
                >
                  <div className="flex gap-4">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-24 h-18 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">{restaurant.name}</h3>
                          <p className="text-gray-400 text-sm flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {restaurant.location}
                          </p>
                        </div>
                        {newExperience.selectedRestaurant?.id === restaurant.id && (
                          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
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
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-6">
              <button
                onClick={handleCreateNext}
                disabled={!newExperience.selectedRestaurant}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:from-purple-500 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                下一步：选择内容格式
                <ChevronRight className="w-4 h-4" />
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
                        ? 'border-purple-500 bg-purple-900/20'
                        : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${format.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-white mb-1">{format.name}</h3>
                            <p className="text-gray-400 text-sm mb-2">{format.description}</p>
                            <p className="text-xs text-gray-500">支持格式：{format.acceptedFormats}</p>
                          </div>
                          {newExperience.selectedFormat?.id === format.id && (
                            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex justify-between pt-6">
              <button
                onClick={handleCreatePrev}
                className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                上一步
              </button>
              <button
                onClick={handleCreateNext}
                disabled={!newExperience.selectedFormat}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:from-purple-500 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                下一步：绑定内容
                <ChevronRight className="w-4 h-4" />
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
              <div className="flex items-center gap-3 mb-6 p-4 bg-black/30 rounded-xl">
                <img
                  src={newExperience.selectedRestaurant?.image}
                  alt=""
                  className="w-16 h-12 object-cover rounded-lg"
                />
                <div>
                  <div className="text-white font-medium">{newExperience.selectedRestaurant?.name}</div>
                  <div className="text-xs text-gray-500">{newExperience.selectedRestaurant?.menu.length} 道菜品</div>
                </div>
              </div>

              <div className="space-y-4">
                {newExperience.selectedRestaurant?.menu.map((dish, i) => {
                  const nodeInfo = nodeTypes[dish.type] || { label: '其他', color: 'bg-gray-600' }
                  const binding = newExperience.menuBindings[i]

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
                          <select
                            value={binding?.contentId || ''}
                            onChange={(e) => setNewExperience({
                              ...newExperience,
                              menuBindings: { ...newExperience.menuBindings, [i]: { type: 'template', contentId: e.target.value } }
                            })}
                            className="px-3 py-2 bg-gray-800 border border-white/20 rounded-lg text-white text-sm"
                          >
                            <option value="">选择动画模板</option>
                            <option value="particles">粒子飘落</option>
                            <option value="ripple">波纹扩散</option>
                            <option value="gradient">光影渐变</option>
                            <option value="aurora">极光流动</option>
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
                  </ul>
                </div>
              )}
            </div>

            <div className="flex justify-between pt-6">
              <button
                onClick={handleCreatePrev}
                className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                上一步
              </button>
              <button
                onClick={handleCreateNext}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:from-purple-500 hover:to-purple-600 transition-all flex items-center gap-2"
              >
                下一步：发布设置
                <ChevronRight className="w-4 h-4" />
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
                  className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">作品描述</label>
                <textarea
                  value={newExperience.description}
                  onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                  placeholder="描述你的创作理念..."
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none"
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
                      <span className="text-purple-400">点击上传</span> 或拖拽图片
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
                  <div className="p-3 bg-black/30 rounded-lg border-2 border-purple-500/50">
                    <div className="text-2xl font-bold text-purple-400 mb-1">20%</div>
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
                className="px-6 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                上一步
              </button>
              <button
                onClick={handlePublish}
                disabled={!newExperience.title}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-500 hover:to-pink-500 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-purple-900/30"
              >
                <Sparkles className="w-5 h-5" />
                发布作品
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

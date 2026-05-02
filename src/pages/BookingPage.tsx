import { useState, useEffect } from 'react'
import { Calendar, Clock, Users, ChevronRight, MapPin, Check, Sparkles, ArrowLeft, Play, Video, Gift, Camera, Music, Star, Heart, Zap, Eye, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'

// 五幕剧结构数据
const storyCourses = [
  {
    id: 'spring_river',
    name: '春江花月夜',
    description: '茶道套餐 · 豫园限定',
    duration: 90,
    price: 588,
    acts: [
      { act: 0, name: '序章', dish: '迎客茶 + 时令鲜果', visual: '水墨晕染 + 宾客姓氏', isFixed: true },
      { act: 1, name: '第一幕', dish: '春笋造 / 海蜇凉拌', visual: '竹林生长 / 海浪波纹', isFixed: false, choice: true },
      { act: 2, name: '第二幕', dish: '松茸土瓶蒸', visual: '云雾缭绕', isFixed: true },
      { act: 3, name: '第三幕', dish: 'A5和牛 / 银鳕鱼', visual: '火焰粒子 / 深海波纹', isFixed: false, choice: true, isKey: true },
      { act: 4, name: '第四幕', dish: '樱花虾饭 / 菌菇饭', visual: '樱花飘落 / 金色麦田', isFixed: false, choice: true },
      { act: 5, name: '终章', dish: '抹茶提拉米苏', visual: '惊喜结算动画', isFixed: true, hasSurprise: true },
    ],
  },
  {
    id: 'cyber_punk',
    name: '赛博朋克夜',
    description: '西餐套餐 · 外滩限定',
    duration: 120,
    price: 888,
    acts: [
      { act: 0, name: '序章', dish: '分子料理开胃', visual: '霓虹脉冲入场', isFixed: true },
      { act: 1, name: '第一幕', dish: '鹅肝 / 沙拉', visual: '金色粒子 / 绿色藤蔓', isFixed: false, choice: true },
      { act: 2, name: '第二幕', dish: '黑松露浓汤', visual: '数据流涌动', isFixed: true },
      { act: 3, name: '第三幕', dish: '战斧牛排 / 龙虾', visual: '电光火石 / 海洋脉冲', isFixed: false, choice: true, isKey: true },
      { act: 4, name: '第四幕', dish: '星空甜品', visual: '银河倾泻', isFixed: true },
      { act: 5, name: '终章', dish: '特调饮品', visual: '惊喜揭晓', isFixed: true, hasSurprise: true },
    ],
  },
  {
    id: 'romantic_night',
    name: '星河邂逅',
    description: '情侣套餐 · 纪念日推荐',
    duration: 100,
    price: 1288,
    acts: [
      { act: 0, name: '序章', dish: '玫瑰香槟', visual: '花瓣缓缓飘落', isFixed: true },
      { act: 1, name: '第一幕', dish: '法式鹅肝', visual: '烛光摇曳', isFixed: true },
      { act: 2, name: '第二幕', dish: '松露意面', visual: '星光流转', isFixed: true },
      { act: 3, name: '第三幕', dish: '澳洲和牛 / 深海鲈鱼', visual: '火焰/海洋', isFixed: false, choice: true, isKey: true },
      { act: 4, name: '第四幕', dish: '心形甜品', visual: '爱心汇聚', isFixed: true },
      { act: 5, name: '终章', dish: '定制惊喜', visual: '高光时刻', isFixed: true, hasSurprise: true },
    ],
  },
]

// 惊喜类型
const surpriseTypes = [
  { id: 'capsule', name: '时光胶囊', icon: '🎁', description: '第X道菜上桌时，桌面裂开升起礼盒', price: 99 },
  { id: 'voice', name: '语音咒语', icon: '🎤', description: '说出关键词触发烟花/花瓣特效', price: 99 },
  { id: 'remote', name: '远程共在', icon: '📱', description: '异地朋友扫码输入祝福', price: 149 },
  { id: 'hidden', name: '隐藏菜单', icon: '🕵️', description: '服务员特定手势触发秘密菜品', price: 199 },
]

// 投影背景
const canvasThemes = [
  { id: 'ink', name: '水墨流动', icon: '🖌️', color: 'from-gray-700 to-gray-900' },
  { id: 'star', name: '星空旋转', icon: '✨', color: 'from-blue-900 to-purple-900' },
  { id: 'cyber', name: '赛博脉冲', icon: '🤖', color: 'from-cyan-600 to-pink-600' },
  { id: 'flower', name: '花海飘落', icon: '🌸', color: 'from-pink-500 to-rose-600' },
  { id: 'zen', name: '禅意留白', icon: '🎋', color: 'from-green-800 to-stone-900' },
  { id: 'aurora', name: '极光流动', icon: '🌌', color: 'from-green-500 to-purple-600' },
]

export default function BookingPage() {
  const [act, setAct] = useState(0)
  const [selectedRestaurant, setSelectedRestaurant] = useState<{ name: string; location: string; image: string; landmark: string } | null>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [selectedCourse, setSelectedCourse] = useState<typeof storyCourses[0] | null>(null)
  const [selectedCanvas, setSelectedCanvas] = useState<typeof canvasThemes[0] | null>(null)
  const [choices, setChoices] = useState<Record<number, number>>({})
  const [selectedSurprise, setSelectedSurprise] = useState<typeof surpriseTypes[0] | null>(null)
  const [surpriseTrigger, setSurpriseTrigger] = useState('3')
  const [showPreview, setShowPreview] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const maxActs = 5

  const handleChoice = (actNum: number, choiceIndex: number) => {
    setChoices({ ...choices, [actNum]: choiceIndex })
  }

  const getCurrentActData = () => {
    if (!selectedCourse) return null
    return selectedCourse.acts[act]
  }

  if (isComplete) {
    return (
      <div className="min-h-screen pt-20 bg-black flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-2xl shadow-amber-900/50 animate-pulse">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">宴席已就绪！</h1>
          <p className="text-gray-400 mb-8">
            你的专属创作已锁定<br />
            期待与你共创独特的数字餐迹
          </p>

          <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-3xl p-8 border border-white/10 mb-8 text-left">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
              <img
                src={selectedRestaurant?.image}
                alt={selectedRestaurant?.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedRestaurant?.name}</h3>
                <p className="text-sm text-gray-400">{selectedRestaurant?.location}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <span className="text-white">{selectedDate}</span>
                <Clock className="w-5 h-5 text-gray-500 ml-4" />
                <span className="text-white">{selectedTime}</span>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-500" />
                <span className="text-white">{guests}人</span>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">套餐</span>
                  <span className="text-white font-medium">{selectedCourse?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">主题</span>
                  <span className="text-red-400">{selectedCanvas?.icon} {selectedCanvas?.name}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-900/30 to-amber-900/30 rounded-2xl p-6 border border-yellow-800/30 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <Gift className="w-6 h-6 text-yellow-400" />
              <span className="text-lg font-semibold text-white">已配置惊喜时刻</span>
            </div>
            <p className="text-sm text-gray-400">
              {selectedSurprise?.name} · 第{surpriseTrigger}道菜触发
            </p>
          </div>

          <Link
            to="/projection"
            className="block w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-500 hover:to-red-600 transition-all mb-4"
          >
            <Sparkles className="w-5 h-5 inline mr-2" />
            预览投影效果
          </Link>
          <Link
            to="/"
            className="block w-full py-4 border border-white/20 text-white rounded-xl font-semibold hover:bg-white/5 transition-all"
          >
            返回首页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-black">
      {/* Progress Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => act > 0 && setAct(act - 1)}
              className={`p-2 rounded-lg transition-colors ${act > 0 ? 'bg-white/5 hover:bg-white/10 text-white' : 'text-gray-600'}`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {['序幕', '第一幕', '第二幕', '第三幕', '第四幕', '终章'].map((label, i) => (
                <div key={i} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    act === i
                      ? 'bg-red-600 text-white scale-110'
                      : act > i
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-800 text-gray-500'
                  }`}>
                    {act > i ? '✓' : i}
                  </div>
                  {i < 5 && <div className={`w-8 h-0.5 ${act > i ? 'bg-green-600' : 'bg-gray-800'}`} />}
                </div>
              ))}
            </div>

            <div className="w-10" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                {act === 0 ? '序幕：选时空' :
                 act === maxActs ? '终幕：预演与确认' :
                 `第${['一', '二', '三', '四'][act - 1]}幕`}
              </h1>
              <p className="text-sm text-gray-400">
                {selectedCourse ? `${selectedCourse.name} · ${selectedCourse.duration}分钟` : '选择你的套餐'}
              </p>
            </div>

            {selectedCourse && (
              <div className="text-right">
                <div className="text-2xl font-bold text-white">¥{selectedCourse.price}</div>
                <div className="text-sm text-gray-400">/位</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* 序幕：选择餐厅和套餐 */}
        {act === 0 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-medium text-gray-400 mb-4">选择餐厅</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: '外滩三号 · 黄浦轩', location: '上海 · 外滩', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop', landmark: '东方明珠' },
                  { name: '表参道 · 樱华亭', location: '东京 · 涩谷', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop', landmark: '东京塔' },
                  { name: '玛黑区 · 烛光轩', location: '巴黎 · 玛黑区', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop', landmark: '埃菲尔铁塔' },
                  { name: '豫园 · 海上宴', location: '上海 · 豫园', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=300&fit=crop', landmark: '豫园九曲桥' },
                ].map((restaurant) => (
                  <button
                    key={restaurant.name}
                    onClick={() => setSelectedRestaurant(restaurant)}
                    className={`relative rounded-2xl overflow-hidden border-2 transition-all text-left ${
                      selectedRestaurant?.name === restaurant.name
                        ? 'border-red-500 shadow-lg shadow-red-500/20'
                        : 'border-transparent hover:border-white/20'
                    }`}
                  >
                    <img src={restaurant.image} alt={restaurant.name} className="w-full h-40 object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-lg font-bold text-white">{restaurant.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <MapPin className="w-4 h-4" />
                        <span>{restaurant.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-red-400 mt-1">
                        <Star className="w-3 h-3" />
                        <span>窗外：{restaurant.landmark}</span>
                      </div>
                    </div>
                    {selectedRestaurant?.name === restaurant.name && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-gray-400 mb-4">选择套餐故事</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {storyCourses.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      selectedCourse?.id === course.id
                        ? 'bg-red-900/30 border-red-500'
                        : 'bg-gray-900/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">{course.name}</h3>
                      <span className="text-2xl">✨</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{course.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">⏱️ {course.duration}分钟</span>
                      <span className="text-yellow-400 font-bold">¥{course.price}/位</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="text-xs text-gray-500 mb-2">包含 {course.acts.filter(a => !a.choice).length} 道固定 + {course.acts.filter(a => a.choice).length} 道选择</div>
                      <div className="flex flex-wrap gap-1">
                        {course.acts.map((a, i) => (
                          <span key={i} className={`px-2 py-0.5 rounded text-xs ${a.choice ? 'bg-yellow-900/50 text-yellow-300' : 'bg-gray-800 text-gray-400'}`}>
                            {a.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-gray-400 mb-4">选择日期和时间</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">日期</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-red-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">时间</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-red-500/50"
                  >
                    <option value="">选择时间</option>
                    {['11:30', '12:00', '12:30', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">人数</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-12 h-12 bg-gray-900/50 border border-white/10 rounded-xl text-white text-xl hover:bg-gray-800">-</button>
                    <div className="flex-1 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-center text-xl font-bold text-white">{guests}</div>
                    <button onClick={() => setGuests(Math.min(20, guests + 1))} className="w-12 h-12 bg-gray-900/50 border border-white/10 rounded-xl text-white text-xl hover:bg-gray-800">+</button>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setAct(1)}
              disabled={!selectedRestaurant || !selectedCourse || !selectedDate || !selectedTime}
              className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              进入第一幕：选择投影主题 →
            </button>
          </div>
        )}

        {/* 第一幕：定主题 */}
        {act === 1 && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-3xl overflow-hidden border border-white/10">
              <div className="relative h-80 bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-3xl animate-pulse" />
                </div>
                <div className="relative text-center">
                  <div className="text-6xl mb-4">{selectedCanvas?.icon || '✨'}</div>
                  <h2 className="text-3xl font-bold text-white">{selectedCanvas?.name || '选择主题'}</h2>
                  <p className="text-gray-300 mt-2">实时预览桌面投影效果</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-gray-400 mb-4">选择投影画布</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {canvasThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedCanvas(theme)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedCanvas?.id === theme.id
                        ? 'border-red-500 bg-red-900/20'
                        : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                    }`}
                  >
                    <div className="text-3xl mb-2">{theme.icon}</div>
                    <div className="text-sm font-medium text-white">{theme.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-900/30 to-purple-900/30 rounded-2xl p-6 border border-cyan-800/30">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-cyan-400" />
                <span className="text-lg font-semibold text-white">窗景联动预览</span>
              </div>
              <div className="flex items-center gap-4">
                <img src={selectedRestaurant?.image} alt="" className="w-24 h-24 rounded-xl object-cover opacity-50" />
                <div>
                  <p className="text-sm text-gray-400">窗外景观</p>
                  <p className="text-white font-medium">{selectedRestaurant?.landmark}</p>
                  <p className="text-xs text-gray-500 mt-1">将与投影效果虚化融合</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setAct(2)}
              disabled={!selectedCanvas}
              className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50"
            >
              进入第二幕：配置菜品 →
            </button>
          </div>
        )}

        {/* 第二幕到第四幕：分叉选择 */}
        {act >= 2 && act < maxActs && selectedCourse && (
          <div className="space-y-8">
            {(() => {
              const actData = selectedCourse.acts[act]
              const isChoice = actData?.choice
              const choiceOptions = isChoice ? actData.dish.split(' / ') : []
              const choiceVisuals = isChoice ? actData.visual.split(' / ') : []
              const currentChoice = choices[act]

              return (
                <>
                  {/* Progress */}
                  <div className="bg-gray-900/50 rounded-2xl p-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">当前：{actData?.name}</span>
                      <span className="text-white">{act}/5</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all" style={{ width: `${(act / maxActs) * 100}%` }} />
                    </div>
                  </div>

                  {/* Dish Card */}
                  <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-3xl overflow-hidden border border-white/10">
                    <div className="relative h-64 bg-gradient-to-br from-amber-900/30 to-orange-900/30 flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 blur-3xl animate-pulse" />
                      </div>
                      <div className="relative text-center">
                        <div className="text-5xl mb-3">
                          {isChoice && currentChoice !== undefined
                            ? ['🥩', '🐟'][currentChoice]
                            : '🍽️'}
                        </div>
                        <h2 className="text-2xl font-bold text-white">
                          {isChoice && currentChoice !== undefined
                            ? choiceOptions[currentChoice]
                            : actData?.dish}
                        </h2>
                        {isChoice && (
                          <p className="text-sm text-gray-400 mt-2">
                            投影效果：{currentChoice !== undefined ? choiceVisuals[currentChoice] : '请选择'}
                          </p>
                        )}
                        {!isChoice && (
                          <p className="text-sm text-gray-400 mt-2">
                            投影效果：{actData?.visual}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Choice Options */}
                    {isChoice && (
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">请选择</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {choiceOptions.map((option, index) => (
                            <button
                              key={index}
                              onClick={() => handleChoice(act, index)}
                              className={`p-6 rounded-2xl border-2 transition-all text-left ${
                                currentChoice === index
                                  ? 'border-red-500 bg-red-900/20 shadow-lg shadow-red-500/20'
                                  : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-4xl">{index === 0 ? '🥩' : '🐟'}</span>
                                {currentChoice === index && (
                                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                                    <Check className="w-5 h-5 text-white" />
                                  </div>
                                )}
                              </div>
                              <h4 className="text-xl font-bold text-white mb-2">{option}</h4>
                              <p className="text-sm text-gray-400">
                                投影：{choiceVisuals[index]}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setAct(act + 1)}
                      disabled={isChoice && currentChoice === undefined}
                      className="flex-1 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-500 hover:to-red-600 transition-all disabled:opacity-50"
                    >
                      {act < maxActs - 1 ? `进入${['第二幕', '第三幕', '第四幕', '终章'][act - 1]} →` : '进入终章：配置惊喜 →'}
                    </button>
                  </div>
                </>
              )
            })()}
          </div>
        )}

        {/* 终章：惊喜配置 */}
        {act === maxActs && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-yellow-900/30 to-amber-900/30 rounded-3xl p-8 border border-yellow-800/30 text-center">
              <div className="text-6xl mb-4">🎁</div>
              <h2 className="text-3xl font-bold text-white mb-2">设计你的惊喜时刻</h2>
              <p className="text-gray-400">在用餐过程中埋下一个难忘的彩蛋</p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-400 mb-4">选择惊喜类型</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {surpriseTypes.map((surprise) => (
                  <button
                    key={surprise.id}
                    onClick={() => setSelectedSurprise(surprise)}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      selectedSurprise?.id === surprise.id
                        ? 'border-yellow-500 bg-yellow-900/20'
                        : 'border-white/10 bg-gray-900/50 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-4xl">{surprise.icon}</span>
                      <span className="text-yellow-400 font-bold">+¥{surprise.price}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{surprise.name}</h4>
                    <p className="text-sm text-gray-400">{surprise.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {selectedSurprise && (
              <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">惊喜触发时机</h3>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400">在第</span>
                  <select
                    value={surpriseTrigger}
                    onChange={(e) => setSurpriseTrigger(e.target.value)}
                    className="px-4 py-2 bg-gray-800 border border-white/20 rounded-lg text-white"
                  >
                    {[1, 2, 3, 4, 5].map(n => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <span className="text-gray-400">道菜上桌时触发</span>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-purple-400" />
                    <span className="text-white font-medium">预览效果</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    当服务员端上第 {surpriseTrigger} 道菜时，<br />
                    {selectedSurprise.description}
                  </p>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">宴席预览</h3>
              <div className="space-y-3">
                {selectedCourse?.acts.map((a, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        a.choice ? 'bg-yellow-600 text-white' : 'bg-gray-700 text-gray-300'
                      }`}>
                        {i + 1}
                      </span>
                      <div>
                        <span className="text-white">{a.name}</span>
                        <span className="text-gray-500 mx-2">·</span>
                        <span className="text-sm text-gray-400">
                          {a.choice && choices[i] !== undefined
                            ? a.dish.split(' / ')[choices[i]]
                            : a.dish}
                        </span>
                      </div>
                    </div>
                    {a.hasSurprise && (
                      <span className="px-2 py-1 bg-yellow-900/50 text-yellow-300 rounded text-xs">
                        🎁 惊喜
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsComplete(true)}
              className="w-full py-5 bg-gradient-to-r from-yellow-600 to-amber-600 text-white rounded-xl font-semibold text-lg hover:from-yellow-500 hover:to-amber-500 transition-all shadow-2xl shadow-amber-900/50"
            >
              <Sparkles className="w-5 h-5 inline mr-2" />
              确认创作 · 锁定时空
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

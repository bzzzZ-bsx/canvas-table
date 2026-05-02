import { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Maximize2, Settings, Layers, RefreshCw } from 'lucide-react'

// 内容节点类型
interface MenuNode {
  id: string
  dish: string
  type: 'intro' | 'transition' | 'main' | 'choice' | 'dessert' | 'climax' | 'release'
  content: ContentBinding
}

// 内容绑定类型
interface ContentBinding {
  type: 'video' | 'web' | 'template'
  src?: string  // 视频URL或网页URL
  templateId?: string  // 模板ID
  config?: Record<string, any>  // 自定义配置
}

// 体验内容类型
interface ExperienceContent {
  id: string
  title: string
  nodes: MenuNode[]
  defaultDuration?: number
}

// 模板预设
const TEMPLATES = {
  particles: {
    name: '粒子飘落',
    colors: ['#DC2626', '#16A34A', '#F59E0B', '#ffffff'],
    effect: 'particles',
  },
  ripple: {
    name: '波纹扩散',
    colors: ['#0ea5e9', '#8b5cf6'],
    effect: 'ripple',
  },
  gradient: {
    name: '光影渐变',
    colors: ['#f97316', '#ec4899', '#8b5cf6'],
    effect: 'gradient',
  },
  aurora: {
    name: '极光流动',
    colors: ['#22c55e', '#06b6d4', '#8b5cf6'],
    effect: 'aurora',
  },
}

type RuntimeMode = 'loading' | 'ready' | 'playing' | 'paused' | 'completed'

interface ProjectionRuntimeContainerProps {
  content: ExperienceContent
  autoPlay?: boolean
  aspectRatio?: '16:9' | '4:3' | '1:1'
  showControls?: boolean
  onNodeChange?: (node: MenuNode, index: number) => void
  onComplete?: () => void
}

export default function ProjectionRuntimeContainer({
  content,
  autoPlay = false,
  aspectRatio = '16:9',
  showControls = true,
  onNodeChange,
  onComplete,
}: ProjectionRuntimeContainerProps) {
  const [mode, setMode] = useState<RuntimeMode>('loading')
  const [currentNodeIndex, setCurrentNodeIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])

  const currentNode = content.nodes[currentNodeIndex]

  // 粒子类
  class Particle {
    x: number
    y: number
    vx: number
    vy: number
    size: number
    color: string
    alpha: number
    life: number

    constructor(canvas: HTMLCanvasElement, colors: string[]) {
      this.x = Math.random() * canvas.width
      this.y = Math.random() * canvas.height
      this.vx = (Math.random() - 0.5) * 2
      this.vy = Math.random() * 2 + 0.5
      this.size = Math.random() * 4 + 2
      this.color = colors[Math.floor(Math.random() * colors.length)]
      this.alpha = 1
      this.life = 1
    }

    update(canvas: HTMLCanvasElement) {
      this.x += this.vx
      this.y += this.vy
      this.life -= 0.005
      this.alpha = this.life

      if (this.y > canvas.height) {
        this.y = -10
        this.life = 1
        this.alpha = 1
      }
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.save()
      ctx.globalAlpha = this.alpha
      ctx.fillStyle = this.color
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  // 初始化
  useEffect(() => {
    if (mode === 'loading') {
      setTimeout(() => setMode('ready'), 1000)
    }
  }, [mode])

  // 动画循环
  useEffect(() => {
    if (mode !== 'playing' || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // 设置canvas尺寸
    canvas.width = canvas.offsetWidth * window.devicePixelRatio
    canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // 获取当前模板或内容配置
    let colors = ['#DC2626', '#16A34A', '#F59E0B', '#ffffff']
    let templateId = 'particles'

    if (currentNode?.content.type === 'template' && currentNode.content.templateId) {
      templateId = currentNode.content.templateId
    }

    const template = TEMPLATES[templateId as keyof typeof TEMPLATES]
    if (template) {
      colors = template.colors
    }

    // 初始化粒子
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 100; i++) {
        particlesRef.current.push(new Particle(canvas, colors))
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // 绘制背景渐变
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#0a0a0a')
      gradient.addColorStop(1, '#1a1a1a')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // 更新和绘制粒子
      particlesRef.current.forEach((particle) => {
        particle.update(canvas)
        particle.draw(ctx)
      })

      // 更新进度
      setProgress((prev) => {
        const newProgress = prev + 0.1
        if (newProgress >= 100) {
          return 100
        }
        return newProgress
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mode, currentNodeIndex])

  const handlePlay = () => {
    setMode('playing')
  }

  const handlePause = () => {
    setMode('paused')
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
  }

  const handleNext = () => {
    if (currentNodeIndex < content.nodes.length - 1) {
      const newIndex = currentNodeIndex + 1
      setCurrentNodeIndex(newIndex)
      setProgress(0)
      particlesRef.current = []
      onNodeChange?.(content.nodes[newIndex], newIndex)
    } else {
      setMode('completed')
      onComplete?.()
    }
  }

  const handlePrev = () => {
    if (currentNodeIndex > 0) {
      const newIndex = currentNodeIndex - 1
      setCurrentNodeIndex(newIndex)
      setProgress(0)
      particlesRef.current = []
      onNodeChange?.(content.nodes[newIndex], newIndex)
    }
  }

  const handleRestart = () => {
    setCurrentNodeIndex(0)
    setProgress(0)
    setMode('ready')
    particlesRef.current = []
  }

  // 响应式尺寸
  const aspectRatioClass = {
    '16:9': 'aspect-video',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
  }[aspectRatio]

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-black border border-white/10">
      {/* Canvas 区域 */}
      <div className={`relative ${aspectRatioClass} bg-gradient-to-br from-gray-900 to-black`}>
        {/* 加载状态 */}
        {mode === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
              <div className="text-white font-medium">正在加载体验内容...</div>
            </div>
          </div>
        )}

        {/* 准备状态 */}
        {mode === 'ready' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-600 to-yellow-500 flex items-center justify-center">
                <Play className="w-10 h-10 text-white fill-white ml-1" />
              </div>
              <div className="text-center">
                <div className="text-white text-2xl font-bold mb-2">{content.title}</div>
                <div className="text-gray-400">点击播放开始体验</div>
              </div>
              {currentNode && (
                <div className="px-4 py-2 bg-white/10 rounded-lg text-gray-300 text-sm">
                  当前菜品：{currentNode.dish}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full ${mode === 'playing' ? 'block' : 'hidden'}`}
        />

        {/* 播放中覆盖 */}
        {mode === 'playing' && (
          <div className="absolute inset-0 pointer-events-none">
            {/* 菜品信息 */}
            <div className="absolute top-6 left-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  currentNode?.type === 'intro' ? 'bg-blue-600' :
                  currentNode?.type === 'climax' ? 'bg-red-600' :
                  currentNode?.type === 'release' ? 'bg-pink-600' :
                  'bg-purple-600'
                }`}>
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">
                    第 {currentNodeIndex + 1} / {content.nodes.length} 幕
                  </div>
                  <div className="text-white font-bold text-lg">
                    {currentNode?.dish || '等待开始'}
                  </div>
                </div>
              </div>
            </div>

            {/* 进度条 */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-yellow-500 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* 完成状态 */}
        {mode === 'completed' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Play className="w-10 h-10 text-white fill-white" />
              </div>
              <div className="text-center">
                <div className="text-white text-2xl font-bold mb-2">体验完成</div>
                <div className="text-gray-400">感谢您的用餐体验</div>
              </div>
            </div>
          </div>
        )}

        {/* 点击播放/暂停 */}
        {(mode === 'ready' || mode === 'paused') && (
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={mode === 'ready' ? handlePlay : undefined}
          />
        )}

        {mode === 'paused' && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer"
            onClick={handlePlay}
          >
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
              <Play className="w-10 h-10 text-white fill-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* 控制栏 */}
      {showControls && mode !== 'loading' && (
        <div className="p-4 bg-gray-900/80 backdrop-blur-sm border-t border-white/10">
          <div className="flex items-center justify-between">
            {/* 左侧 - 播放控制 */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={currentNodeIndex === 0}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-30"
              >
                <SkipBack className="w-5 h-5 text-white" />
              </button>

              {mode === 'playing' ? (
                <button
                  onClick={handlePause}
                  className="p-3 bg-gradient-to-r from-red-600 to-red-700 rounded-full hover:from-red-500 hover:to-red-600 transition-all"
                >
                  <Pause className="w-5 h-5 text-white" />
                </button>
              ) : (
                <button
                  onClick={handlePlay}
                  className="p-3 bg-gradient-to-r from-red-600 to-red-700 rounded-full hover:from-red-500 hover:to-red-600 transition-all"
                >
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </button>
              )}

              <button
                onClick={handleNext}
                disabled={currentNodeIndex === content.nodes.length - 1 && mode === 'completed'}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-30"
              >
                <SkipForward className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* 中间 - 节点指示器 */}
            <div className="flex items-center gap-1">
              {content.nodes.map((node, i) => (
                <button
                  key={node.id}
                  onClick={() => {
                    setCurrentNodeIndex(i)
                    setProgress(0)
                    particlesRef.current = []
                    onNodeChange?.(node, i)
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentNodeIndex
                      ? 'bg-red-500 w-6'
                      : i < currentNodeIndex
                      ? 'bg-green-500'
                      : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            {/* 右侧 - 其他控制 */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-gray-400" />
                ) : (
                  <Volume2 className="w-5 h-5 text-white" />
                )}
              </button>

              <button
                onClick={handleRestart}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <RefreshCw className="w-5 h-5 text-white" />
              </button>

              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 投影系统标识 */}
      <div className="absolute bottom-20 right-4 px-2 py-1 bg-black/50 rounded text-xs text-gray-500">
        Projection Runtime Container v1.0
      </div>
    </div>
  )
}

// 导出模板供创作者使用
export { TEMPLATES, type ExperienceContent, type MenuNode, type ContentBinding }

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store'
import { signInWithGoogle, isFirebaseConfigured } from '@/services/firebaseAuth'
import { mockDemoLogin } from '@/services/mockApi'

export default function AuthPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const login = useAuthStore((s) => s.login)
  const firebaseReady = isFirebaseConfigured()

  const handleGoogleLogin = async () => {
    setError('')
    setLoading(true)
    try {
      const result = await signInWithGoogle()
      if (result) {
        const { user, token } = result
        login(
          {
            id: user.uid,
            name: user.displayName || 'OOTD用户',
            email: user.email || '',
            avatar: user.photoURL || '',
            city: '北京市',
            zodiac: '双子座',
            style: [],
            isPro: false,
          },
          token
        )
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '登录失败，请重试'
      if (msg.includes('popup-closed-by-user') || msg.includes('cancelled')) {
        setLoading(false)
        return
      }
      if (msg.includes('internal-error') || msg.includes('Firebase')) {
        console.warn('[Auth] Firebase 出错，降级到演示模式:', msg)
        handleDemoLogin()
        return
      }
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    const { user, token } = mockDemoLogin()
    login(user, token)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding/Hero (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#4d6328]/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#657c3e]/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#735c00]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-[#4d6328] rounded-full animate-pulse" />
              <span className="text-sm text-white/70">AI驱动的穿搭革命</span>
            </div>
            
            <h1 className="text-5xl font-serif font-light leading-tight mb-6">
              你的每日穿搭<br />
              <span className="bg-gradient-to-r from-[#4d6328] via-[#657c3e] to-[#b6d088] bg-clip-text text-transparent">由AI重新定义</span>
            </h1>
            
            <p className="text-lg text-white/60 leading-relaxed max-w-md">
              基于星座运势、天气状况和个人风格，AI为你量身定制每日穿搭方案。让每一次出门都充满信心。
            </p>
          </div>
          
          {/* Features preview */}
          <div className="space-y-4">
            {[
              { icon: '✨', text: '智能穿搭推荐' },
              { icon: '🔮', text: '星座运势分析' },
              { icon: '🎨', text: '色彩搭配指导' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-4 text-white/80">
                <div className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                  <span>{f.icon}</span>
                </div>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
          
          {/* Social proof */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center gap-8">
              <div>
                <div className="text-3xl font-serif font-light text-white">50K+</div>
                <div className="text-sm text-white/50">活跃用户</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <div className="text-3xl font-serif font-light text-white">4.9</div>
                <div className="text-sm text-white/50">App Store评分</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <div className="text-3xl font-serif font-light text-white">100K+</div>
                <div className="text-sm text-white/50">每日推荐</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-[#fcf9f2] to-[#f1eee7] dark:from-[#0a0a0a] dark:via-[#141414] dark:to-[#1a1a1a]">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4d6328] to-[#657c3e] shadow-xl mb-4">
              <span className="text-3xl">👗</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#4d6328] to-[#657c3e] bg-clip-text text-transparent">OOTD Generator</h1>
          </div>
          
          {/* Card */}
          <div className="bg-white/80 dark:bg-[#1a1a1a]/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-[#e5e2db] dark:border-white/10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif font-light text-[#1c1c18] dark:text-white mb-2">欢迎回来</h2>
              <p className="text-[#45483f] dark:text-white/60 text-sm">
                登录以开启你的AI穿搭之旅
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            {/* Google 登录按钮 */}
            <Button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full h-12 text-base bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 shadow-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              )}
              {loading ? '登录中...' : '使用 Google 账号登录'}
            </Button>

            {/* 分隔线 */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-[#c5c8bc] dark:bg-white/10" />
              <span className="text-xs text-[#45483f] dark:text-white/40">或</span>
              <div className="flex-1 h-px bg-[#c5c8bc] dark:bg-white/10" />
            </div>

            {/* 演示模式登录 */}
            {!firebaseReady && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <p className="text-xs text-amber-700 dark:text-amber-400">
                  🔧 Firebase 未配置，使用演示模式登录
                </p>
              </div>
            )}
            <Button
              onClick={handleDemoLogin}
              variant="outline"
              className="w-full h-12 text-base border-[#c5c8bc] dark:border-white/20 text-[#1c1c18] dark:text-white hover:bg-[#f1eee7] dark:hover:bg-white/5"
            >
              演示模式登录
            </Button>

            <p className="text-center text-xs text-[#45483f] dark:text-white/40 mt-6">
              登录即表示同意我们的服务条款和隐私政策
            </p>
          </div>
          
          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[#45483f] dark:text-white/40">
              © 2025 OOTD Generator. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

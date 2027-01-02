import { useState } from 'react'
import { Link } from 'react-router'
import { Check, Eye, EyeOff } from 'lucide-react'
import AuthIllustration from '../components/AuthIllustration'
import { useAuth } from '../../hooks/useAuth'

const PAGE_BG = 'linear-gradient(125deg, #c7d2fe 0%, #dce2ff 38%, #f1def2 72%, #f8d7dc 100%)'
const INPUT_BASE = 'w-full h-11 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 transition-all outline-none border'
const INPUT_OK = 'bg-[#f1f3f9] border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
const INPUT_ERR = 'bg-red-50/50 border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, isSubmitting, errors, onLoginSubmit, rememberMe } = useAuth()
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-10" style={{ background: PAGE_BG }}>
            <div className="w-full max-w-[1000px] rounded-[34px] bg-white/35 p-2.5 sm:p-3.5 backdrop-blur-md shadow-[0_30px_80px_-15px_rgba(67,56,202,0.28)] border border-white/60">
                <div className="relative w-full bg-white rounded-[26px] overflow-hidden shadow-sm lg:grid lg:grid-cols-12 lg:min-h-[580px]">
                    <div className="relative h-56 sm:h-64 w-full lg:hidden">
                        <AuthIllustration compact />
                    </div>

                    <div className="relative z-10 -mt-7 rounded-t-[28px] bg-white px-6 pt-8 pb-9 sm:px-10 sm:py-10 lg:mt-0 lg:rounded-none lg:col-span-5 lg:flex lg:items-center lg:px-12 lg:py-12">
                        <div className="w-full max-w-[340px] mx-auto">
                            <h1 className="text-center text-[22px] sm:text-2xl font-bold tracking-tight text-slate-900 mb-7">
                                Sign In to your Account
                            </h1>

                            <form onSubmit={handleSubmit(onLoginSubmit)} noValidate className="space-y-4">
                                <div>
                                    <label htmlFor="email" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="Enter Email"
                                        aria-invalid={Boolean(errors.email)}
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address' },
                                        })}
                                        className={`${INPUT_BASE} px-4 ${errors.email ? INPUT_ERR : INPUT_OK}`}
                                    />
                                    {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email.message}</p>}
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-[13px] font-semibold text-slate-800 mb-1.5">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="current-password"
                                            placeholder="Enter Password"
                                            aria-invalid={Boolean(errors.password)}
                                            {...register('password', {
                                                required: 'Password is required',
                                                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                                            })}
                                            className={`${INPUT_BASE} pl-4 pr-11 ${errors.password ? INPUT_ERR : INPUT_OK}`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((p) => !p)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.password.message}</p>}
                                </div>

                                <label htmlFor="rememberMe" className="inline-flex items-center gap-2.5 pt-0.5 cursor-pointer select-none group">
                                    <input id="rememberMe" type="checkbox" {...register('rememberMe')} className="sr-only" />
                                    <span className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${rememberMe ? 'bg-[#3b49df] border-[#3b49df] text-white' : 'bg-white border-slate-300 group-hover:border-indigo-400'}`}>
                                        {rememberMe && <Check className="w-3 h-3" strokeWidth={3} />}
                                    </span>
                                    <span className="text-xs font-medium text-slate-600">Remember me</span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-11 mt-1 rounded-lg bg-gradient-to-r from-[#3f4ee8] to-[#3440d4] hover:from-[#3644db] hover:to-[#2b36c4] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white text-xs font-semibold tracking-widest uppercase shadow-[0_10px_24px_-6px_rgba(59,73,223,0.65)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    SIGN IN
                                </button>
                            </form>

                            <p className="mt-7 text-center text-xs text-slate-500">
                                Not registered yet?{' '}
                                <Link to="/register" className="font-semibold text-[#3b49df] hover:text-indigo-700 hover:underline">
                                    Create an account
                                </Link>
                            </p>
                        </div>
                    </div>

                    <div className="hidden lg:block lg:col-span-7 relative overflow-hidden">
                        <div className="absolute -top-[16%] -bottom-[16%] left-2 right-[-28%] rounded-l-full overflow-hidden shadow-[-16px_0_40px_rgba(49,46,129,0.12)]">
                            <div className="w-[78%] h-full">
                                <AuthIllustration />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login

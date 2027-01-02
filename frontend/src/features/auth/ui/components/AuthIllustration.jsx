import { Link2, Mail, Megaphone, PhoneCall, Send, TrendingUp } from 'lucide-react'

const ORBS = [
    {
        Icon: Send,
        pos: 'left-[12%] top-[30%]',
        size: 'w-13 h-13',
        ring: 'from-sky-300/40 to-indigo-400/25 border-white/45 shadow-[0_10px_28px_rgba(56,189,248,0.38)]',
        inner: 'bg-white',
        iconClass: 'text-indigo-600 -translate-x-0.5 translate-y-0.5',
    },
    {
        Icon: Mail,
        pos: 'right-[10%] top-[19%]',
        size: 'w-15 h-15',
        ring: 'from-amber-300/50 to-orange-500/40 border-amber-200/60 shadow-[0_10px_28px_rgba(245,158,11,0.42)]',
        inner: 'bg-gradient-to-br from-amber-50 to-orange-100',
        iconClass: 'text-orange-500',
    },
    {
        Icon: TrendingUp,
        pos: 'right-[4%] top-[49%]',
        size: 'w-15 h-15',
        ring: 'from-yellow-300/50 to-amber-500/40 border-yellow-200/60 shadow-[0_10px_28px_rgba(234,179,8,0.42)]',
        inner: 'bg-gradient-to-br from-yellow-50 to-amber-100',
        iconClass: 'text-amber-600',
    },
    {
        Icon: Megaphone,
        pos: 'left-[14%] bottom-[15%]',
        size: 'w-15 h-15',
        ring: 'from-fuchsia-300/45 to-purple-500/35 border-pink-200/50 shadow-[0_10px_28px_rgba(217,70,239,0.38)]',
        inner: 'bg-gradient-to-br from-fuchsia-50 to-purple-100',
        iconClass: 'text-purple-600',
    },
    {
        Icon: PhoneCall,
        pos: 'left-[58%] bottom-[4%] -translate-x-1/2',
        size: 'w-12 h-12',
        ring: 'from-rose-400/50 to-red-500/40 border-rose-200/60 shadow-[0_10px_28px_rgba(244,63,94,0.42)]',
        inner: 'bg-gradient-to-br from-rose-500 to-red-500',
        iconClass: 'text-white',
    },
]

const LINES = [
    [175, 78, 96, 152], [175, 78, 296, 120], [96, 152, 205, 188],
    [296, 120, 205, 188], [205, 188, 318, 232], [205, 188, 108, 278],
    [205, 188, 236, 334], [96, 152, 108, 278], [296, 120, 318, 232],
    [108, 278, 236, 334], [318, 232, 236, 334],
]

const AuthIllustration = ({ compact = false }) => (
    <div
        className="relative w-full h-full overflow-hidden select-none flex items-center justify-center"
        style={{
            background:
                'radial-gradient(circle at 38% 36%, #5c6cff 0%, #3d4be0 46%, #262ea3 82%, #1a1f73 100%)',
        }}
        aria-hidden="true"
    >
        <div className="pointer-events-none absolute -top-12 left-1/4 h-56 w-56 rounded-full bg-indigo-300/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-6 right-1/4 h-48 w-48 rounded-full bg-violet-400/20 blur-3xl" />

        {/* Tropical corner foliage silhouettes */}
        <svg viewBox="0 0 220 220" className="pointer-events-none absolute -top-4 -right-4 w-44 h-44 xl:w-56 xl:h-56 text-[#1b227b]/65" fill="currentColor">
            <path d="M210 10C155 15 108 42 84 86c16-4 32-4 46 1-20 8-37 22-49 41 18-3 36-1 51 6-18 11-31 28-38 48 27-6 53-20 75-42 33-33 48-78 41-130Z" />
        </svg>
        <svg viewBox="0 0 220 220" className="pointer-events-none absolute -bottom-6 -right-4 w-48 h-48 xl:w-60 xl:h-60 text-[#181e6f]/70" fill="currentColor">
            <path d="M205 205c-5-55-26-102-64-135-16-14-35-23-56-26 11 16 16 33 15 51-16-12-35-19-55-20 14 15 24 33 27 53-18-8-38-10-58-4 22 28 53 51 90 66 33 14 68 19 101 15Z" />
        </svg>
        {compact && (
            <svg viewBox="0 0 180 180" className="pointer-events-none absolute -bottom-5 -left-6 w-28 h-28 text-[#1c237e]/60" fill="currentColor">
                <path d="M12 170c4-46 22-86 52-114 14-12 30-20 48-22-9 14-13 28-12 43 14-10 30-16 46-16-12 13-20 28-23 45 15-7 32-9 49-4-19 24-45 43-76 56-28 11-57 16-84 12Z" />
            </svg>
        )}

        {/* Network canvas */}
        <div
            className={`relative w-[360px] h-[380px] xl:w-[395px] xl:h-[405px] shrink-0 transition-transform ${
                compact ? 'scale-[0.58] sm:scale-[0.68] -translate-y-2' : ''
            }`}
        >
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" fill="none">
                <defs>
                    <linearGradient id="syncLineGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
                    </linearGradient>
                </defs>
                <g stroke="url(#syncLineGlow)" strokeWidth="1.5">
                    {LINES.map(([x1, y1, x2, y2], idx) => (
                        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />
                    ))}
                </g>
                <circle cx="175" cy="78" r="3" fill="#fff" opacity="0.9" />
                <circle cx="205" cy="188" r="3.5" fill="#e0e7ff" opacity="0.9" />
                <circle cx="152" cy="134" r="2" fill="#fff" opacity="0.7" />
                <circle cx="255" cy="162" r="2" fill="#fff" opacity="0.7" />
            </svg>

            {/* Glowing top Team Sync emblem */}
            <div className="absolute left-[44%] top-[9%] -translate-x-1/2 w-14 h-14 flex items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/45 shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                <Link2 className="w-7 h-7 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]" strokeWidth={2.4} />
            </div>

            {ORBS.map((orb, idx) => {
                const OrbIcon = orb.Icon
                return (
                    <div
                        key={idx}
                        className={`absolute ${orb.pos} ${orb.size} flex items-center justify-center rounded-full bg-gradient-to-br ${orb.ring} p-1.5 backdrop-blur-md border`}
                    >
                        <div className={`w-full h-full rounded-full ${orb.inner} flex items-center justify-center shadow-inner`}>
                            <OrbIcon className={`w-5 h-5 ${orb.iconClass}`} strokeWidth={2.2} />
                        </div>
                    </div>
                )
            })}

            {/* Central stylized character */}
            <svg viewBox="0 0 240 280" className="absolute inset-0 m-auto w-[62%] h-[74%] drop-shadow-[0_18px_28px_rgba(15,23,90,0.45)]" fill="none">
                <defs>
                    <linearGradient id="shirtG" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e0e7ff" />
                        <stop offset="100%" stopColor="#a5b4fc" />
                    </linearGradient>
                    <linearGradient id="vestG" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#312e81" />
                        <stop offset="100%" stopColor="#1e1b4b" />
                    </linearGradient>
                    <linearGradient id="pantsG" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#312e81" />
                    </linearGradient>
                    <linearGradient id="skinG" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fed7aa" />
                        <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                </defs>
                <ellipse cx="132" cy="252" rx="34" ry="8" fill="#171b6b" opacity="0.45" />
                <path d="M114 108 C94 94, 82 74, 84 48" stroke="url(#shirtG)" strokeWidth="15" strokeLinecap="round" />
                <circle cx="84" cy="44" r="7" fill="url(#skinG)" />
                <path d="M148 112 C164 128, 170 144, 166 164" stroke="url(#shirtG)" strokeWidth="14" strokeLinecap="round" />
                <circle cx="165" cy="168" r="6.5" fill="url(#skinG)" />
                <path d="M120 166 L108 210 L114 242" stroke="url(#pantsG)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M138 164 L154 202 L168 232" stroke="url(#pantsG)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="104" y="238" width="22" height="10" rx="5" fill="#f8fafc" />
                <rect x="160" y="228" width="22" height="10" rx="5" fill="#f8fafc" />
                <path d="M112 104 C112 94, 148 94, 150 106 L146 164 C146 172, 114 172, 114 162 Z" fill="url(#vestG)" />
                <path d="M122 98 C128 106, 134 106, 140 98" stroke="#e0e7ff" strokeWidth="4" strokeLinecap="round" />
                <rect x="125" y="84" width="12" height="14" rx="6" fill="url(#skinG)" />
                <circle cx="131" cy="72" r="15" fill="url(#skinG)" />
                <path d="M115 71 C115 57, 130 52, 143 59 C149 63, 148 73, 143 76 C140 67, 128 65, 119 72 Z" fill="#1e1b4b" />
            </svg>
        </div>
    </div>
)

export default AuthIllustration

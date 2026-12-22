import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import { useToast } from '../../../context/ToastContext'
import type { ComponentType } from 'react'
import {
  type IconProps,
  SparklesIcon,
  SearchIcon,
  LayersIcon,
  UserIcon,
  StarIcon,
  LockIcon,
  HeartIcon,
  LogOutIcon,
} from '../Icons/Icons'
// ajusta la ruta a tu archivo
type NavItem = {
  to: string
  label: string
  icon: ComponentType<IconProps>
  locked: boolean
}

export default function Header() {
  const { user, isLoggedIn, logout } = useAuth()
  const { showToast } = useToast()
  const location = useLocation()
  const navigate = useNavigate()
  const navItems: NavItem[] = [
    { to: '/', label: 'Inicio', icon: SparklesIcon, locked: false },
    { to: '/explorar', label: 'Explorar', icon: SearchIcon, locked: false },
    { to: '/editor', label: 'Editor', icon: LayersIcon, locked: !isLoggedIn },
    { to: '/dashboard', label: 'Mi Panel', icon: UserIcon, locked: !isLoggedIn },
    { to: '/checkout', label: 'Planes', icon: StarIcon, locked: false },
  ]
  const handleLogout = () => {
    logout()
    navigate('/')
    showToast('Has cerrado sesión.')
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 ring-1 ring-rose-200/70">
              <HeartIcon className="h-5 w-5 fill-[#E11D48] text-[#E11D48]" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[#111827]">
              Vow<span className="text-[#E11D48]">Studio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full bg-slate-100/90 p-1 md:flex">
            {navItems.map(item => {
              const active = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${active ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'}`}
                >
                  <span>{item.label}</span>
                  {item.locked && <LockIcon className="h-3 w-3 text-slate-400" />}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {user?.name || user?.email}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#6B7280] hover:bg-slate-50"
                >
                  <LogOutIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Salir</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-slate-50 sm:inline-flex"
                >
                  Iniciar sesión
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-700"
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Barra inferior solo para móvil. Va fuera del <header> porque
          backdrop-blur haría que "fixed" se posicione respecto al header. */}
      <nav
        aria-label="Navegación principal"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid grid-cols-5">
          {navItems.map(item => {
            const active = location.pathname === item.to
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center gap-1 py-2 text-[11px] font-semibold ${active ? 'text-[#E11D48]' : 'text-[#6B7280]'}`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" />
                  {item.locked && (
                    <LockIcon className="absolute -right-2 -top-1 h-3 w-3 text-slate-400" />
                  )}
                </span>
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
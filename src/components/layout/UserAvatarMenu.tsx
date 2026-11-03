'use client'

import Link from 'next/link'
import { Crown, LogOut, Settings, User, UserCog, FolderDown } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { logout } from '@/lib/actions/auth'

interface UserAvatarMenuProps {
  userName: string
  userEmail: string
  isAdmin: boolean
}

export function UserAvatarMenu({ userName, userEmail, isAdmin }: UserAvatarMenuProps) {
  const initial = (userName || userEmail || 'A').charAt(0).toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Menú de cuenta"
        className="rounded-full outline-none transition-transform duration-150 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-coral-500 active:scale-95"
      >
        <Avatar className="ring-1 ring-white/15">
          <AvatarFallback
            className={
              isAdmin
                ? 'bg-coral-500 text-[#08090c] font-semibold text-[13px]'
                : 'bg-white/[0.10] text-ink-100 font-semibold text-[13px]'
            }
          >
            {initial}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-64 p-1.5"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-ink-50 truncate">{userName}</span>
              {isAdmin && <Crown className="w-3.5 h-3.5 text-coral-400 shrink-0" fill="currentColor" />}
            </div>
            <span className="block mt-0.5 truncate font-mono text-[11px] font-medium text-ink-400">{userEmail}</span>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="bg-white/[0.08]" />

          <DropdownMenuItem render={<Link href="/settings/profile" />} className="flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-200 focus:bg-white/[0.08] focus:text-ink-50">
            <User className="size-4 text-ink-400" />
            <span className="text-[13px] font-medium">Mi perfil</span>
          </DropdownMenuItem>

          <DropdownMenuItem render={<Link href="/my-materials" />} className="flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-200 focus:bg-white/[0.08] focus:text-ink-50">
            <FolderDown className="size-4 text-ink-400" />
            <span className="text-[13px] font-medium">Material de clase</span>
          </DropdownMenuItem>

          {isAdmin && (
            <DropdownMenuItem render={<Link href="/admin/users" />} className="flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-200 focus:bg-white/[0.08] focus:text-ink-50">
              <UserCog className="size-4 text-ink-400" />
              <span className="text-[13px] font-medium">Gestionar usuarios</span>
            </DropdownMenuItem>
          )}

          <DropdownMenuItem render={<Link href="/settings/profile" />} className="flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-200 focus:bg-white/[0.08] focus:text-ink-50">
            <Settings className="size-4 text-ink-400" />
            <span className="text-[13px] font-medium">Configuración</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-white/[0.08]" />

        <DropdownMenuItem className="cursor-pointer rounded-[8px] p-0 focus:bg-rose-500/10">
          <form action={logout} className="w-full">
            <button type="submit" className="flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-left">
              <LogOut className="w-4 h-4 text-rose-400" />
              <span className="text-[13px] font-semibold text-rose-400">Cerrar sesión</span>
            </button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

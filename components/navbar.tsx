'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { NotificationBell } from '@/components/notification-bell'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BookOpen, LogOut, Home, FileText, Plus, StickyNote } from 'lucide-react'

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground hidden sm:block">ScholarVault</h1>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="ghost" className="gap-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Button>
            </Link>
            
            <Link href="/papers">
              <Button variant="ghost" className="gap-2">
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Browse</span>
              </Button>
            </Link>

            <Link href="/notes">
              <Button variant="ghost" className="gap-2">
                <StickyNote className="w-4 h-4" />
                <span className="hidden sm:inline">My Notes</span>
              </Button>
            </Link>

            <Link href="/publish">
              <Button className="bg-accent hover:bg-accent/90 text-primary gap-2">
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Publish</span>
              </Button>
            </Link>

            <NotificationBell />

            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>

        {/* Welcome message */}
        {user && (
          <div className="mt-4 text-sm text-muted-foreground">
            Welcome, <span className="font-semibold text-foreground">{user.name}</span>
          </div>
        )}
      </div>
    </nav>
  )
}

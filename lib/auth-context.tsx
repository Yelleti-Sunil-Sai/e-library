'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, Paper, AuthContextType } from './types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [papers, setPapers] = useState<Paper[]>([])

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const storedPapers = localStorage.getItem('userPapers')
    
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error('Failed to parse stored user')
      }
    }

    if (storedPapers) {
      try {
        const parsed = JSON.parse(storedPapers)
        setPapers(parsed.map((p: any) => ({
          ...p,
          createdAt: new Date(p.createdAt),
          updatedAt: new Date(p.updatedAt),
        })))
      } catch (e) {
        console.error('Failed to parse stored papers')
      }
    }

    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Validate against static credentials
      if (email === 'sai@gmail.com' && password === 'hello@1') {
        const newUser: User = {
          id: 'sai-user-001',
          email: 'sai@gmail.com',
          name: 'Sai',
        }
        
        setUser(newUser)
        localStorage.setItem('user', JSON.stringify(newUser))
      } else {
        throw new Error('Invalid credentials. Use email: sai@gmail.com, password: hello@1')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (email: string, password: string, name: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Only allow registration with static credentials
      if (email === 'sai@gmail.com' && password === 'hello@1') {
        const newUser: User = {
          id: 'sai-user-001',
          email: 'sai@gmail.com',
          name: name || 'Sai',
        }
        
        setUser(newUser)
        localStorage.setItem('user', JSON.stringify(newUser))
      } else {
        throw new Error('Invalid credentials. Use email: sai@gmail.com, password: hello@1')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('userPapers')
    setPapers([])
  }

  const addPaper = (paper: Paper) => {
    const newPapers = [...papers, paper]
    setPapers(newPapers)
    localStorage.setItem('userPapers', JSON.stringify(newPapers))
  }

  const updatePaper = (id: string, updates: Partial<Paper>) => {
    const newPapers = papers.map(p => 
      p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
    )
    setPapers(newPapers)
    localStorage.setItem('userPapers', JSON.stringify(newPapers))
  }

  const deletePaper = (id: string) => {
    const newPapers = papers.filter(p => p.id !== id)
    setPapers(newPapers)
    localStorage.setItem('userPapers', JSON.stringify(newPapers))
  }

  return (
    <AuthContext.Provider 
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        papers,
        addPaper,
        updatePaper,
        deletePaper,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

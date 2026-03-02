'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, Paper, Note, ResearchNote, AuthContextType } from './types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [papers, setPapers] = useState<Paper[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [researchNotes, setResearchNotes] = useState<ResearchNote[]>([])

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const storedPapers = localStorage.getItem('userPapers')
    const storedNotes = localStorage.getItem('userNotes')
    const storedResearchNotes = localStorage.getItem('researchNotes')
    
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

    if (storedNotes) {
      try {
        const parsed = JSON.parse(storedNotes)
        setNotes(parsed.map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt),
          updatedAt: new Date(n.updatedAt),
        })))
      } catch (e) {
        console.error('Failed to parse stored notes')
      }
    }

    if (storedResearchNotes) {
      try {
        const parsed = JSON.parse(storedResearchNotes)
        setResearchNotes(parsed.map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt),
          updatedAt: new Date(n.updatedAt),
        })))
      } catch (e) {
        console.error('Failed to parse stored research notes')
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
    localStorage.removeItem('userNotes')
    localStorage.removeItem('researchNotes')
    setPapers([])
    setNotes([])
    setResearchNotes([])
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
    // Also delete notes associated with the paper
    const newNotes = notes.filter(n => n.paperId !== id)
    setNotes(newNotes)
    localStorage.setItem('userNotes', JSON.stringify(newNotes))
  }

  const addNote = (note: Note) => {
    const newNotes = [...notes, note]
    setNotes(newNotes)
    localStorage.setItem('userNotes', JSON.stringify(newNotes))
  }

  const updateNote = (id: string, content: string) => {
    const newNotes = notes.map(n => 
      n.id === id ? { ...n, content, updatedAt: new Date() } : n
    )
    setNotes(newNotes)
    localStorage.setItem('userNotes', JSON.stringify(newNotes))
  }

  const deleteNote = (id: string) => {
    const newNotes = notes.filter(n => n.id !== id)
    setNotes(newNotes)
    localStorage.setItem('userNotes', JSON.stringify(newNotes))
  }

  const getNotesByPaper = (paperId: string) => {
    return notes.filter(n => n.paperId === paperId)
  }

  const addResearchNote = (note: ResearchNote) => {
    const newResearchNotes = [...researchNotes, note]
    setResearchNotes(newResearchNotes)
    localStorage.setItem('researchNotes', JSON.stringify(newResearchNotes))
  }

  const updateResearchNote = (id: string, updates: Partial<ResearchNote>) => {
    const newResearchNotes = researchNotes.map(n => 
      n.id === id ? { ...n, ...updates, updatedAt: new Date() } : n
    )
    setResearchNotes(newResearchNotes)
    localStorage.setItem('researchNotes', JSON.stringify(newResearchNotes))
  }

  const deleteResearchNote = (id: string) => {
    const newResearchNotes = researchNotes.filter(n => n.id !== id)
    setResearchNotes(newResearchNotes)
    localStorage.setItem('researchNotes', JSON.stringify(newResearchNotes))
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
        notes,
        addNote,
        updateNote,
        deleteNote,
        getNotesByPaper,
        researchNotes,
        addResearchNote,
        updateResearchNote,
        deleteResearchNote,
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

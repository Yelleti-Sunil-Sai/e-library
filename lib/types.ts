export interface User {
  id: string
  email: string
  name: string
}

export interface Paper {
  id: string
  title: string
  abstract: string
  keywords: string[]
  content: string
  author: string
  authorId?: string
  createdAt: Date
  updatedAt: Date
  status: 'draft' | 'published'
}

export interface Note {
  id: string
  paperId: string
  content: string
  createdAt: Date
  updatedAt: Date
  userId: string
  color?: string
}

export interface ResearchNote {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  userId: string
  tags?: string[]
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  papers: Paper[]
  addPaper: (paper: Paper) => void
  updatePaper: (id: string, paper: Partial<Paper>) => void
  deletePaper: (id: string) => void
  notes: Note[]
  addNote: (note: Note) => void
  updateNote: (id: string, content: string) => void
  deleteNote: (id: string) => void
  getNotesByPaper: (paperId: string) => Note[]
  researchNotes: ResearchNote[]
  addResearchNote: (note: ResearchNote) => void
  updateResearchNote: (id: string, updates: Partial<ResearchNote>) => void
  deleteResearchNote: (id: string) => void
}

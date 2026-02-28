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
}

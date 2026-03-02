'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StickyNote, Search, Edit2, Trash2, Save, X, ExternalLink, Calendar, Plus, Lightbulb, BookOpen } from 'lucide-react'
import { format } from 'date-fns'
import { useToast } from '@/hooks/use-toast'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { mockPapers } from '@/lib/mock-papers'
import { ResearchNote } from '@/lib/types'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export default function NotesPage() {
  const { user, notes, papers, updateNote, deleteNote, researchNotes, addResearchNote, updateResearchNote, deleteResearchNote } = useAuth()
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState('')
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [editingContent, setEditingContent] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null)
  
  // Research notes state
  const [isAddingResearch, setIsAddingResearch] = useState(false)
  const [newResearchTitle, setNewResearchTitle] = useState('')
  const [newResearchContent, setNewResearchContent] = useState('')
  const [editingResearchId, setEditingResearchId] = useState<string | null>(null)
  const [editingResearchTitle, setEditingResearchTitle] = useState('')
  const [editingResearchContent, setEditingResearchContent] = useState('')
  const [deleteResearchDialogOpen, setDeleteResearchDialogOpen] = useState(false)
  const [researchToDelete, setResearchToDelete] = useState<string | null>(null)

  // Get paper title for a note
  const getPaperTitle = (paperId: string) => {
    const userPaper = papers.find(p => p.id === paperId)
    if (userPaper) return userPaper.title
    
    const mockPaper = mockPapers.find(p => p.id === paperId)
    return mockPaper?.title || 'Unknown Paper'
  }

  // Filter notes by search query
  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes

    const query = searchQuery.toLowerCase()
    return notes.filter(note => {
      const paperTitle = getPaperTitle(note.paperId).toLowerCase()
      const noteContent = note.content.toLowerCase()
      return paperTitle.includes(query) || noteContent.includes(query)
    })
  }, [notes, searchQuery, papers])

  // Sort notes by most recent
  const sortedNotes = useMemo(() => {
    return [...filteredNotes].sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
  }, [filteredNotes])

  const handleEditNote = (noteId: string) => {
    if (!editingContent.trim()) {
      toast({
        title: 'Error',
        description: 'Note content cannot be empty',
        variant: 'destructive',
      })
      return
    }

    updateNote(noteId, editingContent)
    setEditingNoteId(null)
    setEditingContent('')
    toast({
      title: 'Note Updated',
      description: 'Your note has been updated successfully',
    })
  }

  const handleDeleteNote = () => {
    if (noteToDelete) {
      deleteNote(noteToDelete)
      toast({
        title: 'Note Deleted',
        description: 'Your note has been deleted',
      })
    }
    setDeleteDialogOpen(false)
    setNoteToDelete(null)
  }

  const startEdit = (noteId: string, content: string) => {
    setEditingNoteId(noteId)
    setEditingContent(content)
  }

  const cancelEdit = () => {
    setEditingNoteId(null)
    setEditingContent('')
  }

  const confirmDelete = (noteId: string) => {
    setNoteToDelete(noteId)
    setDeleteDialogOpen(true)
  }

  // Research Notes Functions
  const sortedResearchNotes = useMemo(() => {
    return [...researchNotes].sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
  }, [researchNotes])

  const handleAddResearchNote = () => {
    if (!newResearchTitle.trim() || !newResearchContent.trim()) {
      toast({
        title: 'Error',
        description: 'Title and content are required',
        variant: 'destructive',
      })
      return
    }

    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to add research notes',
        variant: 'destructive',
      })
      return
    }

    const researchNote: ResearchNote = {
      id: `research-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: newResearchTitle,
      content: newResearchContent,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: user.id,
    }

    addResearchNote(researchNote)
    setNewResearchTitle('')
    setNewResearchContent('')
    setIsAddingResearch(false)
    toast({
      title: 'Research Note Added',
      description: 'Your research idea has been saved',
    })
  }

  const handleEditResearchNote = (id: string) => {
    if (!editingResearchTitle.trim() || !editingResearchContent.trim()) {
      toast({
        title: 'Error',
        description: 'Title and content are required',
        variant: 'destructive',
      })
      return
    }

    updateResearchNote(id, {
      title: editingResearchTitle,
      content: editingResearchContent,
    })
    setEditingResearchId(null)
    setEditingResearchTitle('')
    setEditingResearchContent('')
    toast({
      title: 'Research Note Updated',
      description: 'Your research idea has been updated',
    })
  }

  const handleDeleteResearchNote = () => {
    if (researchToDelete) {
      deleteResearchNote(researchToDelete)
      toast({
        title: 'Research Note Deleted',
        description: 'Your research idea has been deleted',
      })
    }
    setDeleteResearchDialogOpen(false)
    setResearchToDelete(null)
  }

  const startEditResearch = (note: ResearchNote) => {
    setEditingResearchId(note.id)
    setEditingResearchTitle(note.title)
    setEditingResearchContent(note.content)
  }

  const cancelEditResearch = () => {
    setEditingResearchId(null)
    setEditingResearchTitle('')
    setEditingResearchContent('')
  }

  const confirmDeleteResearch = (noteId: string) => {
    setResearchToDelete(noteId)
    setDeleteResearchDialogOpen(true)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <StickyNote className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-foreground">My Notes</h1>
            <p className="text-muted-foreground">Paper notes and research ideas</p>
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-3xl font-bold">{notes.length}</div>
              <p className="text-sm text-muted-foreground">Paper Notes</p>
            </div>
            <div>
              <div className="text-3xl font-bold">{researchNotes.length}</div>
              <p className="text-sm text-muted-foreground">Research Ideas</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{new Set(notes.map(n => n.paperId)).size}</div>
              <p className="text-sm text-muted-foreground">Papers with Notes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Paper Notes vs Research Journal */}
      <Tabs defaultValue="research" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="research" className="gap-2">
            <Lightbulb className="h-4 w-4" />
            Research Journal
          </TabsTrigger>
          <TabsTrigger value="papers" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Paper Notes
          </TabsTrigger>
        </TabsList>

        {/* Research Journal Tab */}
        <TabsContent value="research" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Research Ideas</CardTitle>
                  <CardDescription>
                    Write down your research ideas, thoughts, and insights
                  </CardDescription>
                </div>
                {!isAddingResearch && (
                  <Button
                    onClick={() => setIsAddingResearch(true)}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    New Idea
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add New Research Note Form */}
              {isAddingResearch && (
                <div className="space-y-3 p-4 border border-border rounded-lg bg-muted/50">
                  <Input
                    placeholder="Title your research idea..."
                    value={newResearchTitle}
                    onChange={(e) => setNewResearchTitle(e.target.value)}
                    autoFocus
                  />
                  <Textarea
                    placeholder="Describe your research idea, hypothesis, or thoughts..."
                    value={newResearchContent}
                    onChange={(e) => setNewResearchContent(e.target.value)}
                    className="min-h-32"
                  />
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsAddingResearch(false)
                        setNewResearchTitle('')
                        setNewResearchContent('')
                      }}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleAddResearchNote}
                      className="gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Idea
                    </Button>
                  </div>
                </div>
              )}

              {/* Research Notes List */}
              {sortedResearchNotes.length === 0 && !isAddingResearch ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Lightbulb className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-medium mb-2">No research ideas yet</p>
                  <p className="text-sm mb-4">Start documenting your research thoughts and ideas</p>
                  <Button onClick={() => setIsAddingResearch(true)} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Your First Idea
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedResearchNotes.map((note) => (
                    <Card key={note.id} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          {editingResearchId === note.id ? (
                            <Input
                              value={editingResearchTitle}
                              onChange={(e) => setEditingResearchTitle(e.target.value)}
                              className="font-semibold"
                            />
                          ) : (
                            <div className="flex-1">
                              <CardTitle className="text-xl">{note.title}</CardTitle>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                <Calendar className="w-3 h-3" />
                                {format(new Date(note.updatedAt), 'MMM d, yyyy • h:mm a')}
                              </div>
                            </div>
                          )}
                          {editingResearchId !== note.id && (
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => startEditResearch(note)}
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                onClick={() => confirmDeleteResearch(note.id)}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {editingResearchId === note.id ? (
                          <div className="space-y-2">
                            <Textarea
                              value={editingResearchContent}
                              onChange={(e) => setEditingResearchContent(e.target.value)}
                              className="min-h-32"
                              autoFocus
                            />
                            <div className="flex gap-2 justify-end">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={cancelEditResearch}
                              >
                                <X className="w-4 h-4 mr-1" />
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleEditResearchNote(note.id)}
                                className="gap-2"
                              >
                                <Save className="w-4 h-4" />
                                Save
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm whitespace-pre-wrap leading-relaxed text-muted-foreground">
                            {note.content}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Paper Notes Tab */}
        <TabsContent value="papers" className="space-y-4">
          {/* Search Bar */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search notes by paper title or content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Notes List */}
          {sortedNotes.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <StickyNote className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  {notes.length === 0 ? (
                    <>
                      <p className="text-lg font-medium mb-2">No notes yet</p>
                      <p className="text-sm mb-4">Start adding notes to your papers to see them here</p>
                      <Link href="/papers">
                        <Button>Browse Papers</Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <p className="text-lg font-medium mb-2">No notes found</p>
                      <p className="text-sm">Try adjusting your search query</p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sortedNotes.map((note) => (
                <Card key={note.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <Link 
                          href={`/papers/${note.paperId}#notes`}
                          className="hover:underline"
                        >
                          <CardTitle className="text-lg flex items-center gap-2">
                            {getPaperTitle(note.paperId)}
                            <ExternalLink className="w-4 h-4 text-muted-foreground" />
                          </CardTitle>
                        </Link>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(note.updatedAt), 'MMM d, yyyy • h:mm a')}
                        </div>
                      </div>
                      {editingNoteId !== note.id && (
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => startEdit(note.id, note.content)}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            onClick={() => confirmDelete(note.id)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {editingNoteId === note.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                          className="min-h-25"
                          autoFocus
                        />
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={cancelEdit}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleEditNote(note.id)}
                            className="gap-2"
                          >
                            <Save className="w-4 h-4" />
                            Save
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-wrap leading-relaxed text-muted-foreground">
                        {note.content}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialogs */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this paper note? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteNote} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={deleteResearchDialogOpen} onOpenChange={setDeleteResearchDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Research Idea</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this research idea? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteResearchNote} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

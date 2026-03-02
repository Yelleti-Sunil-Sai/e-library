'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Note } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Edit2, Trash2, Save, X, StickyNote } from 'lucide-react'
import { format } from 'date-fns'
import { useToast } from '@/hooks/use-toast'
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

interface PaperNotesProps {
  paperId: string
}

export function PaperNotes({ paperId }: PaperNotesProps) {
  const { user, getNotesByPaper, addNote, updateNote, deleteNote } = useAuth()
  const { toast } = useToast()
  const [isAdding, setIsAdding] = useState(false)
  const [newNoteContent, setNewNoteContent] = useState('')
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [editingContent, setEditingContent] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null)

  const notes = getNotesByPaper(paperId)

  const handleAddNote = () => {
    if (!newNoteContent.trim()) {
      toast({
        title: 'Error',
        description: 'Note content cannot be empty',
        variant: 'destructive',
      })
      return
    }

    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to add notes',
        variant: 'destructive',
      })
      return
    }

    const note: Note = {
      id: `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      paperId,
      content: newNoteContent,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: user.id,
    }

    addNote(note)
    setNewNoteContent('')
    setIsAdding(false)
    toast({
      title: 'Note Added',
      description: 'Your note has been saved successfully',
    })
  }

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

  const startEdit = (note: Note) => {
    setEditingNoteId(note.id)
    setEditingContent(note.content)
  }

  const cancelEdit = () => {
    setEditingNoteId(null)
    setEditingContent('')
  }

  const confirmDelete = (noteId: string) => {
    setNoteToDelete(noteId)
    setDeleteDialogOpen(true)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StickyNote className="w-5 h-5 text-primary" />
              <CardTitle>Notes</CardTitle>
            </div>
            {!isAdding && (
              <Button
                size="sm"
                className="gap-2"
                onClick={() => setIsAdding(true)}
              >
                <Plus className="w-4 h-4" />
                Add Note
              </Button>
            )}
          </div>
          <CardDescription>
            Personal notes for this paper ({notes.length})
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add New Note Form */}
          {isAdding && (
            <div className="space-y-2 p-4 border border-border rounded-lg bg-muted/50">
              <Textarea
                placeholder="Write your note here..."
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                className="min-h-25"
                autoFocus
              />
              <div className="flex gap-2 justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsAdding(false)
                    setNewNoteContent('')
                  }}
                >
                  <X className="w-4 h-4 mr-1" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleAddNote}
                  className="gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Note
                </Button>
              </div>
            </div>
          )}

          {/* Notes List */}
          {notes.length === 0 && !isAdding ? (
            <div className="text-center py-8 text-muted-foreground">
              <StickyNote className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No notes yet. Add your first note to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 border border-border rounded-lg bg-card hover:bg-muted/30 transition-colors"
                >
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
                    <>
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(note.updatedAt), 'MMM d, yyyy • h:mm a')}
                        </p>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => startEdit(note)}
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
                      </div>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">
                        {note.content}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this note? This action cannot be undone.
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
    </>
  )
}

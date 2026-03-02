'use client'

import { useMemo, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { mockPapers } from '@/lib/mock-papers'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  ArrowLeft, Calendar, User, Download, Share2, Edit2, Trash2, 
  Users, UserPlus, Quote, Heart, Bookmark, MessageCircle 
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { PaperVersionHistory } from '@/components/paper-version-history'
import { PaperNotes } from '@/components/paper-notes'
import Link from 'next/link'
import { format } from 'date-fns'
import { useToast } from '@/hooks/use-toast'

export default function PaperDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { papers, deletePaper } = useAuth()
  const { toast } = useToast()
  const paperId = params.id as string

  // Collaboration state
  const [collaboratorEmail, setCollaboratorEmail] = useState('')
  const [collaborators, setCollaborators] = useState<string[]>([])
  const [isCollabDialogOpen, setIsCollabDialogOpen] = useState(false)

  // Citation state
  const [isCitationDialogOpen, setIsCitationDialogOpen] = useState(false)

  // Interaction state
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likesCount, setLikesCount] = useState(Math.floor(Math.random() * 50) + 10)
  const [isFollowing, setIsFollowing] = useState(false)

  const handleExportPDF = () => {
    toast({
      title: 'Exporting...',
      description: 'Your paper is being exported to PDF',
    })
    // In a real app, this would trigger PDF generation
    setTimeout(() => {
      toast({
        title: 'Success',
        description: 'Paper exported successfully',
      })
    }, 2000)
  }

  const paper = useMemo(() => {
    // Check user's papers first
    const userPaper = papers.find(p => p.id === paperId)
    if (userPaper) return userPaper
    
    // Then check mock papers
    return mockPapers.find(p => p.id === paperId)
  }, [paperId, papers])

  const isUserPaper = papers.some(p => p.id === paperId)

  const handleAddCollaborator = () => {
    if (collaboratorEmail && collaboratorEmail.includes('@')) {
      setCollaborators([...collaborators, collaboratorEmail])
      toast({
        title: 'Collaborator Added',
        description: `Invitation sent to ${collaboratorEmail}`,
      })
      setCollaboratorEmail('')
      setIsCollabDialogOpen(false)
    } else {
      toast({
        title: 'Error',
        description: 'Please enter a valid email',
        variant: 'destructive',
      })
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
    toast({
      title: isFollowing ? 'Unfollowed' : 'Following',
      description: isFollowing 
        ? `You unfollowed ${paper?.author}` 
        : `You are now following ${paper?.author}`,
    })
  }

  const getCitationText = () => {
    if (!paper) return ''
    return `${paper.author}. "${paper.title}". ${format(new Date(paper.updatedAt), 'yyyy')}. ScholarVault.`
  }

  if (!paper) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Paper not found</h1>
          <Link href="/papers">
            <Button>Back to Papers</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this paper?')) {
      deletePaper(paperId)
      router.push('/my-papers')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        className="gap-2 -ml-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Button>

      {/* Paper Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <h1 className="text-4xl font-bold text-foreground">{paper.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Avatar className="w-8 h-8 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {paper.author.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium">{paper.author}</span>
              </div>
              {!isUserPaper && (
                <Button
                  size="sm"
                  variant={isFollowing ? 'outline' : 'default'}
                  className="gap-1"
                  onClick={handleFollow}
                >
                  <UserPlus className="w-3 h-3" />
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
              )}
            </div>
          </div>
          <Badge 
            variant={paper.status === 'published' ? 'default' : 'secondary'}
            className="text-sm"
          >
            {paper.status}
          </Badge>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Published {format(new Date(paper.updatedAt), 'MMMM d, yyyy')}
          </div>
          <div className="flex items-center gap-2">
            Keywords: {paper.keywords.join(', ')}
          </div>
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center gap-6 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
            <span className="font-medium">{likesCount} likes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="w-4 h-4" />
            <span>{Math.floor(Math.random() * 20) + 5} comments</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Quote className="w-4 h-4" />
            <span>{Math.floor(Math.random() * 30) + 10} citations</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {isUserPaper ? (
        <div className="flex flex-wrap gap-2">
          <Link href={`/my-papers/${paperId}/edit`}>
            <Button className="gap-2 bg-primary hover:bg-primary/90 text-white">
              <Edit2 className="w-4 h-4" />
              Edit
            </Button>
          </Link>
          
          <Dialog open={isCollabDialogOpen} onOpenChange={setIsCollabDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Users className="w-4 h-4" />
                Collaborate ({collaborators.length})
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Collaborators</DialogTitle>
                <DialogDescription>
                  Add researchers to collaborate on this paper
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter email address"
                    value={collaboratorEmail}
                    onChange={(e) => setCollaboratorEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCollaborator()}
                  />
                  <Button onClick={handleAddCollaborator}>
                    <UserPlus className="w-4 h-4" />
                  </Button>
                </div>
                {collaborators.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Current Collaborators:</p>
                    {collaborators.map((email, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm">{email}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setCollaborators(collaborators.filter((_, i) => i !== idx))}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <PaperVersionHistory paperId={paperId} paperTitle={paper.title} />

          <Button 
            variant="outline" 
            className="gap-2"
            onClick={handleExportPDF}
          >
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
          
          <Button
            variant="destructive"
            className="gap-2"
            onClick={handleDelete}
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={isLiked ? 'default' : 'outline'}
            className="gap-2"
            onClick={handleLike}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            {isLiked ? 'Liked' : 'Like'}
          </Button>
          
          <Button 
            variant={isSaved ? 'default' : 'outline'}
            className="gap-2"
            onClick={() => {
              setIsSaved(!isSaved)
              toast({
                title: isSaved ? 'Removed from saved' : 'Saved',
                description: isSaved ? 'Paper removed from your library' : 'Paper saved to your library',
              })
            }}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          
          <Dialog open={isCitationDialogOpen} onOpenChange={setIsCitationDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Quote className="w-4 h-4" />
                Cite
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Citation</DialogTitle>
                <DialogDescription>
                  Copy the citation in your preferred format
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded text-sm">
                  {getCitationText()}
                </div>
                <Button 
                  className="w-full"
                  onClick={() => {
                    navigator.clipboard.writeText(getCitationText())
                    toast({
                      title: 'Copied',
                      description: 'Citation copied to clipboard',
                    })
                  }}
                >
                  Copy Citation
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button 
            className="gap-2 bg-primary hover:bg-primary/90 text-white"
            onClick={handleExportPDF}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>
      )}

      {/* Abstract Card */}
      <Card>
        <CardHeader>
          <CardTitle>Abstract</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {paper.abstract}
          </p>
        </CardContent>
      </Card>

      {/* Keywords Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Keywords</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {paper.keywords.map(keyword => (
              <Badge key={keyword} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Content Card */}
      <Card>
        <CardHeader>
          <CardTitle>Full Content</CardTitle>
          <CardDescription>
            Preview of the paper content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
            <p>
              {paper.content}
            </p>
            <p>
              This is a preview of the paper. The full content would be displayed here in a production environment.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
              et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
              aliquip ex ea commodo consequat.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Notes Section */}
      <div id="notes">
        <PaperNotes paperId={paperId} />
      </div>

      {/* Related Papers (if not a user paper) */}
      {!isUserPaper && (
        <Card>
          <CardHeader>
            <CardTitle>Related Papers</CardTitle>
            <CardDescription>
              Papers with similar keywords
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockPapers
                .filter(p => 
                  p.id !== paper.id && 
                  p.keywords.some(k => paper.keywords.includes(k))
                )
                .slice(0, 3)
                .map(relatedPaper => (
                  <Link 
                    key={relatedPaper.id}
                    href={`/papers/${relatedPaper.id}`}
                    className="block p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="font-medium text-primary hover:underline">
                      {relatedPaper.title}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      by {relatedPaper.author}
                    </div>
                  </Link>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

'use client'

import { Paper } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Calendar, Send, Pencil, StickyNote } from 'lucide-react'
import { format } from 'date-fns'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/use-toast'

interface PaperCardWithActionsProps {
  paper: Paper
  showAuthor?: boolean
}

export function PaperCardWithActions({ paper, showAuthor = true }: PaperCardWithActionsProps) {
  const { updatePaper } = useAuth()
  const { toast } = useToast()

  const handlePublish = () => {
    updatePaper(paper.id, { status: 'published', updatedAt: new Date() })
    toast({
      title: 'Success',
      description: 'Paper published successfully!',
    })
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <Link href={`/papers/${paper.id}`}>
              <CardTitle className="line-clamp-2 hover:text-primary cursor-pointer transition-colors">
                {paper.title}
              </CardTitle>
            </Link>
            {showAuthor && (
              <CardDescription className="text-sm">{paper.author}</CardDescription>
            )}
          </div>
          <Badge 
            variant={paper.status === 'published' ? 'default' : 'secondary'}
            className="shrink-0"
          >
            {paper.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Abstract */}
        <p className="text-sm text-muted-foreground line-clamp-3">
          {paper.abstract}
        </p>

        {/* Keywords */}
        <div className="flex flex-wrap gap-2">
          {paper.keywords.slice(0, 3).map((keyword) => (
            <Badge key={keyword} variant="outline" className="text-xs">
              {keyword}
            </Badge>
          ))}
          {paper.keywords.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{paper.keywords.length - 3}
            </Badge>
          )}
        </div>

        {/* Date and Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            {format(new Date(paper.updatedAt), 'MMM d, yyyy')}
          </div>
          <div className="flex gap-2">
            {paper.status === 'draft' && (
              <Button 
                size="sm" 
                variant="default" 
                className="gap-1 bg-accent hover:bg-accent/90 text-primary"
                onClick={handlePublish}
              >
                <Send className="w-3 h-3" />
                Publish
              </Button>
            )}
            <Link href={`/papers/${paper.id}#notes`}>
              <Button size="sm" variant="outline" className="gap-1">
                <StickyNote className="w-3 h-3" />
                Notes
              </Button>
            </Link>
            <Link href={`/papers/${paper.id}`}>
              <Button size="sm" variant="ghost" className="gap-1">
                View
                <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

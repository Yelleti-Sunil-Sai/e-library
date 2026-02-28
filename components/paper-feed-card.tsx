'use client'

import { useState } from 'react'
import { Paper } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import Link from 'next/link'
import { 
  Heart, Bookmark, Share2, MessageCircle, MoreHorizontal, 
  BookmarkPlus, Users, Flag, ExternalLink, Mail, UserPlus,
  FileText, TrendingUp
} from 'lucide-react'
import { format } from 'date-fns'
import { useToast } from '@/hooks/use-toast'

interface PaperFeedCardProps {
  paper: Paper
}

export function PaperFeedCard({ paper }: PaperFeedCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likes, setLikes] = useState(Math.floor(Math.random() * 100) + 10)
  const { toast } = useToast()

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    toast({
      title: isSaved ? 'Removed from saved' : 'Saved',
      description: isSaved ? 'Paper removed from your library' : 'Paper saved to your library',
    })
  }

  const handleCollaborate = () => {
    toast({
      title: 'Collaboration Request Sent',
      description: `You've requested to collaborate with ${paper.author}`,
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/papers/${paper.id}`)
    toast({
      title: 'Link Copied',
      description: 'Paper link copied to clipboard',
    })
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  // Mock author data - in real app, this would come from API
  const authorData = {
    name: paper.author,
    title: 'Senior Researcher',
    institution: 'Stanford University',
    papers: Math.floor(Math.random() * 50) + 10,
    citations: Math.floor(Math.random() * 500) + 100,
    followers: Math.floor(Math.random() * 1000) + 200,
    bio: 'Passionate about advancing research in cutting-edge technologies and scientific discoveries.',
  }

  return (
    <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow duration-300">
      {/* Header - Author Info */}
      <div className="p-4 flex items-center justify-between">
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="flex items-center gap-3 cursor-pointer">
              <Avatar className="w-10 h-10 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {getInitials(paper.author)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm hover:text-primary transition-colors">{paper.author}</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(paper.updatedAt), 'MMM d, yyyy')}
                </p>
              </div>
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80" align="start">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Avatar className="w-14 h-14 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                    {getInitials(authorData.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <h4 className="font-semibold text-base">{authorData.name}</h4>
                  <p className="text-sm text-muted-foreground">{authorData.title}</p>
                  <p className="text-xs text-muted-foreground">{authorData.institution}</p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {authorData.bio}
              </p>
              
              <div className="grid grid-cols-3 gap-4 py-2 border-t border-border">
                <div className="text-center">
                  <div className="font-semibold text-sm">{authorData.papers}</div>
                  <div className="text-xs text-muted-foreground">Papers</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-sm">{authorData.citations}</div>
                  <div className="text-xs text-muted-foreground">Citations</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-sm">{authorData.followers}</div>
                  <div className="text-xs text-muted-foreground">Followers</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 gap-1">
                  <UserPlus className="w-3 h-3" />
                  Follow
                </Button>
                <Button size="sm" variant="outline" className="flex-1 gap-1">
                  <Mail className="w-3 h-3" />
                  Message
                </Button>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSave} className="cursor-pointer">
              <BookmarkPlus className="w-4 h-4 mr-2" />
              {isSaved ? 'Remove from saved' : 'Save paper'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleCollaborate} className="cursor-pointer">
              <Users className="w-4 h-4 mr-2" />
              Request collaboration
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleShare} className="cursor-pointer">
              <Share2 className="w-4 h-4 mr-2" />
              Share paper
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href={`/papers/${paper.id}`} target="_blank">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in new tab
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="cursor-pointer text-destructive focus:text-destructive"
              onClick={() => {
                toast({
                  title: 'Report Submitted',
                  description: 'Thank you for helping us maintain quality',
                })
              }}
            >
              <Flag className="w-4 h-4 mr-2" />
              Report paper
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Main Content */}
      <Link href={`/papers/${paper.id}`}>
        <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 p-8 cursor-pointer hover:from-primary/10 hover:via-accent/10 hover:to-primary/10 transition-colors">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-bold text-foreground line-clamp-2 flex-1">
                {paper.title}
              </h3>
              <Badge 
                variant={paper.status === 'published' ? 'default' : 'secondary'}
                className="flex-shrink-0"
              >
                {paper.status}
              </Badge>
            </div>
            
            <p className="text-muted-foreground line-clamp-3 leading-relaxed">
              {paper.abstract}
            </p>
          </div>
        </div>
      </Link>

      {/* Action Buttons */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 hover:text-red-500 transition-colors"
              onClick={handleLike}
            >
              <Heart
                className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
              />
              <span className="text-sm font-medium">{likes}</span>
            </Button>
            
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">
                {Math.floor(Math.random() * 20) + 1}
              </span>
            </Button>
            
            <Button variant="ghost" size="sm" className="gap-2" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSave}
            className="hover:text-primary transition-colors"
          >
            <Bookmark
              className={`w-5 h-5 ${isSaved ? 'fill-primary text-primary' : ''}`}
            />
          </Button>
        </div>

        {/* Keywords */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
          {paper.keywords.map((keyword) => (
            <Badge key={keyword} variant="secondary" className="text-xs">
              #{keyword}
            </Badge>
          ))}
        </div>
      </div>

      <CardContent>
      </CardContent>
    </Card>
  )
}

'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PaperCard } from '@/components/paper-card'
import { mockPapers } from '@/lib/mock-papers'
import Link from 'next/link'
import { BarChart3, FileText, BookOpen, TrendingUp, Plus, Sparkles, TrendingUpIcon } from 'lucide-react'

export default function DashboardPage() {
  const { user, papers } = useAuth()
  const publishedPapers = papers.filter(p => p.status === 'published')
  const draftPapers = papers.filter(p => p.status === 'draft')

  // Get recommended papers based on user's paper keywords
  const recommendedPapers = (() => {
    const userKeywords = new Set<string>()
    papers.forEach(paper => paper.keywords.forEach(k => userKeywords.add(k)))
    
    return mockPapers
      .filter(paper => {
        // Match papers with similar keywords
        return paper.keywords.some(k => userKeywords.has(k))
      })
      .slice(0, 3)
  })()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Here's an overview of your research papers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Papers</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{papers.length}</div>
            <p className="text-xs text-muted-foreground">In your vault</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
            <TrendingUp className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{publishedPapers.length}</div>
            <p className="text-xs text-muted-foreground">Ready to share</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drafts</CardTitle>
            <BookOpen className="w-4 h-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{draftPapers.length}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
            <BarChart3 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Average</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Papers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Your Papers</h2>
            <p className="text-sm text-muted-foreground">Manage your research collection</p>
          </div>
          <Link href="/publish">
            <Button className="bg-accent hover:bg-accent/90 text-primary gap-2">
              <Plus className="w-4 h-4" />
              Add Paper
            </Button>
          </Link>
        </div>

        {papers.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="space-y-4">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-semibold">No papers yet</h3>
                <p className="text-sm text-muted-foreground">Start by publishing your first paper</p>
              </div>
              <Link href="/publish">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  Publish Your First Paper
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {papers.slice(0, 6).map((paper) => (
              <PaperCard key={paper.id} paper={paper} showAuthor={false} />
            ))}
          </div>
        )}

        {papers.length > 6 && (
          <div className="text-center pt-4">
            <Link href="/my-papers">
              <Button variant="outline">View All Papers</Button>
            </Link>
          </div>
        )}
      </div>

      {/* Recommendations Section */}
      {recommendedPapers.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <div>
              <h2 className="text-2xl font-bold">Recommended for You</h2>
              <p className="text-sm text-muted-foreground">Based on your research interests</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedPapers.map((paper) => (
              <PaperCard key={paper.id} paper={paper} showAuthor={true} />
            ))}
          </div>

          <div className="text-center pt-2">
            <Link href="/papers">
              <Button variant="outline" className="gap-2">
                <BookOpen className="w-4 h-4" />
                Explore More Papers
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Trending Topics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUpIcon className="w-5 h-5 text-primary" />
            Trending Topics
          </CardTitle>
          <CardDescription>Popular research areas this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {['deep learning', 'quantum computing', 'climate change', 'AI ethics', 'neuroscience', 'renewable energy'].map((topic) => (
              <Link key={topic} href={`/papers?keyword=${encodeURIComponent(topic)}`}>
                <Badge 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-primary hover:text-white transition-colors text-sm py-1.5 px-3"
                >
                  #{topic}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

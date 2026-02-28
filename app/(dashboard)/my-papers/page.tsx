'use client'

import { useState, useMemo } from 'react'
import { useAuth } from '@/lib/auth-context'
import { PaperCardWithActions } from '@/components/paper-card-with-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Link from 'next/link'
import { Plus, Search, FileText } from 'lucide-react'

export default function MyPapersPage() {
  const { papers } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all')
  const [sortBy, setSortBy] = useState('recent')

  const filteredPapers = useMemo(() => {
    let results = papers

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.abstract.toLowerCase().includes(query)
      )
    }

    // Filter by status
    if (statusFilter !== 'all') {
      results = results.filter(p => p.status === statusFilter)
    }

    // Sort
    if (sortBy === 'recent') {
      results.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    } else if (sortBy === 'title') {
      results.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'oldest') {
      results.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime())
    }

    return results
  }, [papers, searchQuery, statusFilter, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">My Papers</h1>
        <p className="text-muted-foreground">Manage and organize your research papers</p>
      </div>

      {/* Filters and Actions */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search your papers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Status Filter */}
          <Select 
            value={statusFilter} 
            onValueChange={(value: any) => setStatusFilter(value)}
          >
            <SelectTrigger className="w-full md:w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Papers</SelectItem>
              <SelectItem value="draft">Drafts</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="title">Title (A-Z)</SelectItem>
            </SelectContent>
          </Select>

          {/* Add Paper Button */}
          <Link href="/publish">
            <Button className="bg-accent hover:bg-accent/90 text-primary gap-2 w-full md:w-auto">
              <Plus className="w-4 h-4" />
              Add Paper
            </Button>
          </Link>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredPapers.length} paper{filteredPapers.length !== 1 ? 's' : ''}
          </p>
          
          {(searchQuery || statusFilter !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery('')
                setStatusFilter('all')
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Papers Grid */}
      <div className="space-y-6">
        {filteredPapers.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="space-y-4">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-semibold">
                  {papers.length === 0 ? 'No papers yet' : 'No papers match your filters'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {papers.length === 0 
                    ? 'Start by publishing your first paper'
                    : 'Try adjusting your search or filters'
                  }
                </p>
              </div>
              {papers.length === 0 && (
                <Link href="/publish">
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Publish Your First Paper
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPapers.map(paper => (
              <PaperCardWithActions key={paper.id} paper={paper} showAuthor={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

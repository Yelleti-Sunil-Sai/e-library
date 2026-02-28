'use client'

import { useState, useMemo } from 'react'
import { mockPapers } from '@/lib/mock-papers'
import { PaperFeedCard } from '@/components/paper-feed-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X, Grid, List } from 'lucide-react'

export default function PapersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKeyword, setSelectedKeyword] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed')

  // Get unique keywords from all papers
  const allKeywords = useMemo(() => {
    const keywords = new Set<string>()
    mockPapers.forEach(paper => {
      paper.keywords.forEach(k => keywords.add(k))
    })
    return Array.from(keywords).sort()
  }, [])

  // Filter and sort papers
  const filteredPapers = useMemo(() => {
    let results = mockPapers

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.abstract.toLowerCase().includes(query) ||
          p.author.toLowerCase().includes(query)
      )
    }

    // Filter by keyword
    if (selectedKeyword) {
      results = results.filter(p => p.keywords.includes(selectedKeyword))
    }

    // Sort
    if (sortBy === 'recent') {
      results.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    } else if (sortBy === 'title') {
      results.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'author') {
      results.sort((a, b) => a.author.localeCompare(b.author))
    }

    return results
  }, [searchQuery, selectedKeyword, sortBy])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Discover Research</h1>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'feed' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('feed')}
                className="gap-2"
              >
                <List className="w-4 h-4" />
                Feed
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="gap-2"
              >
                <Grid className="w-4 h-4" />
                Grid
              </Button>
            </div>
          </div>
          
          {/* Search and Sort */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search papers, authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Recent</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="author">Author</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Keywords Filter Tabs */}
      <div className="border-b border-border sticky top-[120px] z-30 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <Tabs value={selectedKeyword || 'all'} onValueChange={(val) => setSelectedKeyword(val === 'all' ? '' : val)}>
            <TabsList className="w-full justify-start h-auto bg-transparent border-b-0 overflow-x-auto flex-nowrap">
              <TabsTrigger value="all" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                All
              </TabsTrigger>
              {allKeywords.slice(0, 8).map(keyword => (
                <TabsTrigger 
                  key={keyword} 
                  value={keyword}
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none whitespace-nowrap"
                >
                  {keyword}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredPapers.length} {filteredPapers.length === 1 ? 'paper' : 'papers'}
          </p>
        </div>
        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredPapers.length} {filteredPapers.length === 1 ? 'paper' : 'papers'}
          </p>
        </div>

        {/* Papers Feed/Grid */}
        {filteredPapers.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-muted-foreground mb-2">No papers found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'feed' ? (
          <div className="space-y-6">
            {filteredPapers.map(paper => (
              <PaperFeedCard key={paper.id} paper={paper} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPapers.map(paper => (
              <PaperFeedCard key={paper.id} paper={paper} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

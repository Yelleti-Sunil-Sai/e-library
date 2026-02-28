'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/use-toast'
import { mockPapers } from '@/lib/mock-papers'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { optimizeContent, checkPlagiarism, generateKeywords } from '@/lib/ai-utils'
import { CheckCircle2, AlertCircle, Loader2, Zap, Shield, Sparkles, AlertTriangle, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function PublishPage() {
  const router = useRouter()
  const { addPaper, user } = useAuth()
  const { toast } = useToast()

  // Form state
  const [title, setTitle] = useState('')
  const [abstract, setAbstract] = useState('')
  const [content, setContent] = useState('')
  const [keywords, setKeywords] = useState<string[]>([])
  const [newKeyword, setNewKeyword] = useState('')
  const [status, setStatus] = useState<'draft' | 'published'>('draft')

  // AI Features state
  const [optimizing, setOptimizing] = useState(false)
  const [checking, setChecking] = useState(false)
  const [generatingKeywords, setGeneratingKeywords] = useState(false)

  // AI Results
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [qualityScore, setQualityScore] = useState(0)
  const [plagiarismScore, setPlagiarismScore] = useState(0)
  const [plagiarismMatches, setPlagiarismMatches] = useState<Array<{ source: string; percentage: number }>>([])

  // Check for similar papers
  const similarPapers = useMemo(() => {
    if (!title.trim() || title.length < 10) return []
    
    const titleLower = title.toLowerCase()
    const titleWords = titleLower.split(' ').filter(w => w.length > 3)
    
    const allPapers = [...mockPapers]
    
    return allPapers
      .map(paper => {
        const paperTitleLower = paper.title.toLowerCase()
        const matchedWords = titleWords.filter(word => paperTitleLower.includes(word))
        const similarity = titleWords.length > 0 ? (matchedWords.length / titleWords.length) * 100 : 0
        
        // Also check keywords
        const keywordMatches = keywords.filter(k => paper.keywords.includes(k)).length
        const keywordSimilarity = keywords.length > 0 ? (keywordMatches / keywords.length) * 100 : 0
        
        const totalSimilarity = (similarity + keywordSimilarity) / 2
        
        return { paper, similarity: totalSimilarity }
      })
      .filter(item => item.similarity > 30)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 3)
  }, [title, keywords])
  const handleAddKeyword = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newKeyword.trim()) {
      e.preventDefault()
      if (!keywords.includes(newKeyword.trim())) {
        setKeywords([...keywords, newKeyword.trim()])
        setNewKeyword('')
      }
    }
  }

  const handleRemoveKeyword = (keyword: string) => {
    setKeywords(keywords.filter(k => k !== keyword))
  }

  const handleOptimize = async () => {
    if (!content.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter content to optimize',
        variant: 'destructive',
      })
      return
    }

    setOptimizing(true)
    try {
      const result = await optimizeContent(content)
      setSuggestions(result.suggestions)
      setQualityScore(result.qualityScore)
      toast({
        title: 'Success',
        description: `Content analyzed. Quality score: ${result.qualityScore}%`,
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to optimize content',
        variant: 'destructive',
      })
    } finally {
      setOptimizing(false)
    }
  }

  const handleCheckPlagiarism = async () => {
    if (!content.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter content to check',
        variant: 'destructive',
      })
      return
    }

    setChecking(true)
    try {
      const result = await checkPlagiarism(content)
      setPlagiarismScore(result.similarityScore)
      setPlagiarismMatches(result.matches)

      if (result.similarityScore > 70) {
        toast({
          title: 'Warning',
          description: `Similarity score: ${result.similarityScore.toFixed(1)}%. Please review`,
          variant: 'destructive',
        })
      } else {
        toast({
          title: 'Good News',
          description: `Low similarity detected: ${result.similarityScore.toFixed(1)}%`,
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to check plagiarism',
        variant: 'destructive',
      })
    } finally {
      setChecking(false)
    }
  }

  const handleGenerateKeywords = async () => {
    if (!title.trim() || !abstract.trim()) {
      toast({
        title: 'Error',
        description: 'Please fill in title and abstract first',
        variant: 'destructive',
      })
      return
    }

    setGeneratingKeywords(true)
    try {
      const generated = await generateKeywords(title, abstract)
      setKeywords(prev => {
        const combined = [...prev, ...generated]
        return [...new Set(combined)]
      })
      toast({
        title: 'Success',
        description: 'Keywords generated and added',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to generate keywords',
        variant: 'destructive',
      })
    } finally {
      setGeneratingKeywords(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !abstract.trim() || !content.trim()) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      })
      return
    }

    try {
      const newPaper = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        abstract,
        content,
        keywords,
        author: user?.name || 'Anonymous',
        authorId: user?.id,
        createdAt: new Date(),
        updatedAt: new Date(),
        status,
      }

      addPaper(newPaper)
      toast({
        title: 'Success',
        description: `Paper ${status === 'published' ? 'published' : 'saved as draft'} successfully!`,
      })

      router.push('/dashboard')
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save paper',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Publish a Paper</h1>
        <p className="text-muted-foreground">Submit your research with AI-powered optimization</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Paper Information</CardTitle>
            <CardDescription>Basic details about your research</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title *</label>
              <Input
                placeholder="Enter paper title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Similar Papers Warning */}
            {similarPapers.length > 0 && (
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <AlertTitle className="text-yellow-800">Similar Papers Found</AlertTitle>
                <AlertDescription className="text-yellow-700">
                  <p className="mb-2">We found papers with similar titles or keywords:</p>
                  <div className="space-y-2">
                    {similarPapers.map(({ paper, similarity }) => (
                      <Link
                        key={paper.id}
                        href={`/papers/${paper.id}`}
                        target="_blank"
                        className="flex items-start justify-between p-2 bg-white rounded border border-yellow-200 hover:border-yellow-300 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm text-yellow-900 flex items-center gap-1">
                            {paper.title}
                            <ExternalLink className="w-3 h-3" />
                          </div>
                          <div className="text-xs text-yellow-600">by {paper.author}</div>
                        </div>
                        <Badge variant="outline" className="text-xs ml-2">
                          {similarity.toFixed(0)}% similar
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Abstract *</label>
              <Textarea
                placeholder="Enter paper abstract"
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Content *</label>
              <Textarea
                placeholder="Enter paper content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Keywords</span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleGenerateKeywords}
                disabled={generatingKeywords}
                className="gap-2"
              >
                {generatingKeywords && <Loader2 className="w-3 h-3 animate-spin" />}
                <Sparkles className="w-3 h-3" />
                Auto-Generate
              </Button>
            </CardTitle>
            <CardDescription>Add keywords for better discoverability</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Type keyword and press Enter"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={handleAddKeyword}
              />
              <Button
                type="button"
                onClick={() => {
                  if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
                    setKeywords([...keywords, newKeyword.trim()])
                    setNewKeyword('')
                  }
                }}
              >
                Add
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {keywords.map(keyword => (
                <Badge
                  key={keyword}
                  variant="secondary"
                  className="cursor-pointer hover:bg-secondary/80"
                  onClick={() => handleRemoveKeyword(keyword)}
                >
                  {keyword} ×
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Features Tabs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              AI Optimization
            </CardTitle>
            <CardDescription>
              Use our AI tools to improve your paper before publishing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="optimize" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="optimize" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  Optimize
                </TabsTrigger>
                <TabsTrigger value="plagiarism" className="gap-2">
                  <Shield className="w-4 h-4" />
                  Plagiarism Check
                </TabsTrigger>
              </TabsList>

              {/* Optimize Tab */}
              <TabsContent value="optimize" className="space-y-4">
                <Button
                  type="button"
                  onClick={handleOptimize}
                  disabled={optimizing}
                  className="w-full gap-2"
                >
                  {optimizing && <Loader2 className="w-4 h-4 animate-spin" />}
                  {optimizing ? 'Analyzing...' : 'Analyze Content'}
                </Button>

                {qualityScore > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-medium">Quality Score: {qualityScore}%</span>
                    </div>
                    {suggestions.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Suggestions:</p>
                        <ul className="space-y-2">
                          {suggestions.map((suggestion, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                              <span className="text-primary">•</span>
                              {suggestion}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>

              {/* Plagiarism Tab */}
              <TabsContent value="plagiarism" className="space-y-4">
                <Button
                  type="button"
                  onClick={handleCheckPlagiarism}
                  disabled={checking}
                  className="w-full gap-2"
                >
                  {checking && <Loader2 className="w-4 h-4 animate-spin" />}
                  {checking ? 'Checking...' : 'Check for Plagiarism'}
                </Button>

                {plagiarismScore > 0 && (
                  <div className="space-y-4">
                    <div className={`flex items-center gap-2 p-3 rounded-lg ${
                      plagiarismScore > 70 ? 'bg-red-50' : 'bg-green-50'
                    }`}>
                      {plagiarismScore > 70 ? (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                      <span className={`text-sm font-medium ${
                        plagiarismScore > 70 ? 'text-red-700' : 'text-green-700'
                      }`}>
                        Similarity: {plagiarismScore.toFixed(1)}%
                      </span>
                    </div>

                    {plagiarismMatches.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Matches Found:</p>
                        <ul className="space-y-2">
                          {plagiarismMatches.map((match, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground p-2 border border-border rounded">
                              <div className="flex justify-between items-center">
                                <span>{match.source}</span>
                                <Badge variant="outline">{match.percentage.toFixed(1)}%</Badge>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Publication Status */}
        <Card>
          <CardHeader>
            <CardTitle>Publication Status</CardTitle>
            <CardDescription>Choose how to save your paper</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={status} onValueChange={(value: any) => setStatus(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Save as Draft</SelectItem>
                <SelectItem value="published">Publish Now</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-4">
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90 text-white h-11"
          >
            {status === 'published' ? 'Publish Paper' : 'Save Draft'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

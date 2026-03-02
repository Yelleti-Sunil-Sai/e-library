'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageCircle, X, Send, Sparkles, FileText, Upload, Search, BookOpen, StickyNote } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useRouter } from 'next/navigation'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  suggestions?: string[]
}

const suggestedQuestions = [
  'How do I publish a paper?',
  'Find papers on deep learning',
  'Show me my notes',
  'What are the requirements for publishing?',
]

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your research assistant. I can help you with:\n\n• Publishing papers\n• Finding research papers\n• Managing your publications\n• Answering questions about the platform\n\nHow can I help you today?",
      role: 'assistant',
      timestamp: new Date(),
      suggestions: suggestedQuestions,
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getStaticResponse = (userMessage: string): { content: string; suggestions?: string[] } => {
    const message = userMessage.toLowerCase()

    // Publishing help
    if (message.includes('publish') || message.includes('submit') || message.includes('upload')) {
      return {
        content: "📝 **Publishing a Paper**\n\nTo publish a paper on ScholarVault:\n\n1. Click the **'Publish'** button in the navigation\n2. Fill in the required information:\n   • Title of your paper\n   • Abstract (summary)\n   • Keywords (for discoverability)\n   • Full content\n3. Review your submission\n4. Click **'Publish'** to make it live\n\nYou can also save as draft and publish later. Would you like me to take you to the publish page?",
        suggestions: ['Take me to publish page', 'Tell me about drafts', 'How to edit published papers'],
      }
    }

    // Search/Find papers
    if (message.includes('find') || message.includes('search') || message.includes('look for') || message.includes('papers on')) {
      const topic = message.match(/(?:find|search|papers on|about)\s+(.+)/)?.[1] || 'your topic'
      return {
        content: `🔍 **Finding Papers**\n\nI can help you search for papers! Currently, we have papers on:\n\n• Deep Learning & AI\n• Quantum Computing\n• Climate Change & Marine Biology\n• Renewable Energy & Materials Science\n• AI Ethics & Responsible AI\n• Neuroscience & Brain Research\n\nYou can browse all papers in the **Papers** section. Use the search bar to filter by title, keywords, or author.\n\nWould you like to explore the papers library?`,
        suggestions: ['Show me all papers', 'Find AI papers', 'Search by keyword'],
      }
    }

    // My papers
    if (message.includes('my papers') || message.includes('my publications')) {
      return {
        content: "📚 **Your Papers**\n\nTo view and manage your papers:\n\n• Go to **'My Papers'** in the navigation\n• Here you can:\n  - View all your published papers\n  - Edit or delete papers\n  - Track versions and changes\n  - Add collaborators\n  - Export to PDF\n\nWould you like to go to your papers?",
        suggestions: ['Take me to my papers', 'How to edit papers', 'How to add collaborators'],
      }
    }

    // Collaboration
    if (message.includes('collaborat') || message.includes('co-author') || message.includes('work together')) {
      return {
        content: "👥 **Collaboration Features**\n\nCollaborate with other researchers:\n\n1. Open any of your papers\n2. Click the **'Collaborate'** button\n3. Enter the email of your collaborator\n4. They'll receive an invitation\n\nCollaborators can:\n• Edit the paper\n• View version history\n• Add comments\n• Co-author publications",
        suggestions: ['How to remove collaborators', 'Tell me about version history', 'Show my papers'],
      }
    }

    // Citations
    if (message.includes('cite') || message.includes('citation') || message.includes('reference')) {
      return {
        content: "📖 **Citations**\n\nTo cite a paper:\n\n1. Open the paper you want to cite\n2. Click the **'Cite'** button\n3. Copy the citation in your preferred format\n\nCitations include:\n• Author name\n• Paper title\n• Publication year\n• Platform name\n\nYou can paste this into your bibliography or reference manager.",
        suggestions: ['Find papers to cite', 'Show all papers', 'How to export papers'],
      }
    }

    // Notes
    if (message.includes('note') || message.includes('annotate')) {
      return {
        content: "📝 **Notes Feature**\n\nAdd personal notes to any paper:\n\n**On a paper:**\n1. Open a paper\n2. Scroll to the **'Notes'** section\n3. Click **'Add Note'**\n4. Write your thoughts, observations, or reminders\n5. Edit or delete notes anytime\n\n**View all notes:**\n• Go to **'My Notes'** in the navigation\n• See all your notes in one place\n• Search and filter notes\n• Quick links to papers\n\nNotes are private and only visible to you. Perfect for:\n• Research insights\n• Questions\n• Follow-up ideas\n• Key takeaways",
        suggestions: ['Take me to my notes', 'Show me papers', 'How to organize notes'],
      }
    }

    // Version history
    if (message.includes('version') || message.includes('history') || message.includes('changes')) {
      return {
        content: "⏱️ **Version History**\n\nTrack changes to your papers:\n\n1. Open one of your papers\n2. Click **'Version History'**\n3. See all revisions with:\n   • Date and time\n   • What changed\n   • Who made changes\n   • Compare versions\n\nYou can restore previous versions if needed.",
        suggestions: ['Show my papers', 'How to restore versions', 'Tell me about collaboration'],
      }
    }

    // Export/Download
    if (message.includes('export') || message.includes('download') || message.includes('pdf')) {
      return {
        content: "💾 **Export Papers**\n\nDownload papers as PDF:\n\n1. Open any paper\n2. Click **'Export PDF'** or **'Download PDF'**\n3. The paper will be formatted and downloaded\n\nYou can export:\n• Your own papers\n• Any published paper (for reading)\n• Include citations and formatting",
        suggestions: ['Show all papers', 'How to publish', 'Tell me about search'],
      }
    }

    // Follow authors
    if (message.includes('follow') || message.includes('author')) {
      return {
        content: "👤 **Following Authors**\n\nStay updated with researchers:\n\n1. Open a paper by an author you're interested in\n2. Click the **'Follow'** button near their name\n3. Get notified when they publish new papers\n\nYou can unfollow anytime by clicking the button again.",
        suggestions: ['Find papers by author', 'Show all papers', 'What else can you help with'],
      }
    }

    // Requirements
    if (message.includes('requirement') || message.includes('need') || message.includes('should')) {
      return {
        content: "✅ **Publishing Requirements**\n\nTo publish a paper you need:\n\n**Required:**\n• Title (descriptive and clear)\n• Abstract (150-300 words)\n• Keywords (3-10 relevant terms)\n• Full content\n\n**Optional but recommended:**\n• References\n• Figures/diagrams\n• Author bio\n• Acknowledgments\n\n**Best practices:**\n• Write clear, concise abstracts\n• Use relevant keywords for discovery\n• Proofread before publishing\n• Add collaborators if applicable",
        suggestions: ['Take me to publish page', 'How to edit after publishing', 'Tell me about collaboration'],
      }
    }

    // Drafts
    if (message.includes('draft')) {
      return {
        content: "📄 **Draft Papers**\n\nWork on papers before publishing:\n\n1. Start publishing a paper\n2. Save as **'Draft'** instead of publishing\n3. Access drafts in **'My Papers'**\n4. Continue editing anytime\n5. Publish when ready\n\nDrafts are private and won't appear in search results until published.",
        suggestions: ['Take me to publish page', 'Show my papers', 'How to publish from draft'],
      }
    }

    // Edit papers
    if (message.includes('edit') && (message.includes('paper') || message.includes('publication'))) {
      return {
        content: "✏️ **Editing Papers**\n\nTo edit a published paper:\n\n1. Go to **'My Papers'**\n2. Click on the paper you want to edit\n3. Click the **'Edit'** button\n4. Make your changes\n5. Save or republish\n\n**Note:** Edits are tracked in version history. Previous versions remain accessible.",
        suggestions: ['Show my papers', 'Tell me about version history', 'How to delete papers'],
      }
    }

    // Default response
    return {
      content: "I'm here to help! I can assist you with:\n\n🔍 **Searching** - Find papers on any topic\n📝 **Publishing** - Submit and manage your papers\n👥 **Collaboration** - Work with other researchers\n📚 **Organization** - Manage your library and notes\n📖 **Citations** - Get proper citations\n💾 **Exports** - Download papers as PDF\n\nWhat would you like to know more about?",
      suggestions: suggestedQuestions,
    }
  }

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || inputValue.trim()
    if (!content) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Handle navigation requests
    if (content.toLowerCase().includes('take me to publish') || content.toLowerCase().includes('go to publish')) {
      setTimeout(() => {
        router.push('/publish')
        setIsTyping(false)
        const response: Message = {
          id: (Date.now() + 1).toString(),
          content: "Taking you to the publish page... 🚀",
          role: 'assistant',
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, response])
      }, 500)
      return
    }

    if (content.toLowerCase().includes('take me to my papers') || content.toLowerCase().includes('go to my papers')) {
      setTimeout(() => {
        router.push('/my-papers')
        setIsTyping(false)
        const response: Message = {
          id: (Date.now() + 1).toString(),
          content: "Opening your papers... 📚",
          role: 'assistant',
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, response])
      }, 500)
      return
    }

    if (content.toLowerCase().includes('show me all papers') || content.toLowerCase().includes('explore papers') || content.toLowerCase().includes('papers library')) {
      setTimeout(() => {
        router.push('/papers')
        setIsTyping(false)
        const response: Message = {
          id: (Date.now() + 1).toString(),
          content: "Opening the papers library... 🔍",
          role: 'assistant',
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, response])
      }, 500)
      return
    }

    if (content.toLowerCase().includes('take me to my notes') || content.toLowerCase().includes('go to my notes') || content.toLowerCase().includes('show my notes')) {
      setTimeout(() => {
        router.push('/notes')
        setIsTyping(false)
        const response: Message = {
          id: (Date.now() + 1).toString(),
          content: "Opening your notes... 📝",
          role: 'assistant',
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, response])
      }, 500)
      return
    }

    // Simulate typing delay
    setTimeout(() => {
      const responseData = getStaticResponse(content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: responseData.content,
        role: 'assistant',
        timestamp: new Date(),
        suggestions: responseData.suggestions,
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 800)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-50 bg-primary hover:bg-primary/90"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-100 h-150 shadow-2xl z-50 flex flex-col">
          <CardHeader className="border-b bg-primary text-primary-foreground py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Research Assistant</CardTitle>
                  <CardDescription className="text-primary-foreground/80 text-xs">
                    Always here to help
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-0 overflow-hidden flex flex-col">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id}>
                    <div
                      className={`flex gap-3 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <Avatar className="h-8 w-8 border-2 border-primary/20">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            <Sparkles className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`rounded-lg px-4 py-2 max-w-[80%] ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">
                          {message.content}
                        </p>
                      </div>
                      {message.role === 'user' && (
                        <Avatar className="h-8 w-8 border-2 border-primary/20">
                          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                            U
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>

                    {/* Suggestions */}
                    {message.role === 'assistant' && message.suggestions && (
                      <div className="ml-11 mt-2 flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="cursor-pointer hover:bg-muted transition-colors text-xs"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        <Sparkles className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg px-4 py-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="border-t px-4 py-2 bg-muted/30">
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-1 text-xs"
                  onClick={() => handleSuggestionClick('How do I publish a paper?')}
                >
                  <Upload className="h-3 w-3" />
                  Publish
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-1 text-xs"
                  onClick={() => handleSuggestionClick('Find papers')}
                >
                  <Search className="h-3 w-3" />
                  Search
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-1 text-xs"
                  onClick={() => handleSuggestionClick('Show my notes')}
                >
                  <StickyNote className="h-3 w-3" />
                  My Notes
                </Button>
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSendMessage()
                }}
                className="flex gap-2"
              >
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

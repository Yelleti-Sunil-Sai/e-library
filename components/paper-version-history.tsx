'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { History, Clock } from 'lucide-react'
import { format } from 'date-fns'

interface Version {
  id: string
  version: string
  date: Date
  changes: string
  author: string
}

interface PaperVersionHistoryProps {
  paperId: string
  paperTitle: string
}

const mockVersions: Version[] = [
  {
    id: '1',
    version: 'v3.0',
    date: new Date('2024-03-15'),
    changes: 'Major revision: Updated methodology section and added new results',
    author: 'You',
  },
  {
    id: '2',
    version: 'v2.1',
    date: new Date('2024-02-20'),
    changes: 'Minor fixes: Corrected typos and formatting issues',
    author: 'You',
  },
  {
    id: '3',
    version: 'v2.0',
    date: new Date('2024-02-10'),
    changes: 'Added abstract and keywords optimization based on AI suggestions',
    author: 'You',
  },
  {
    id: '4',
    version: 'v1.0',
    date: new Date('2024-01-15'),
    changes: 'Initial version published',
    author: 'You',
  },
]

export function PaperVersionHistory({ paperId, paperTitle }: PaperVersionHistoryProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <History className="w-4 h-4" />
          Version History
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Version History</DialogTitle>
          <DialogDescription>
            Track changes and revisions to "{paperTitle}"
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {mockVersions.map((version, idx) => (
            <div
              key={version.id}
              className="relative pl-6 pb-4 border-l-2 border-border last:border-l-0 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
              
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={idx === 0 ? 'default' : 'secondary'}>
                      {version.version}
                    </Badge>
                    {idx === 0 && (
                      <Badge variant="outline" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {format(version.date, 'MMM d, yyyy')}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  {version.changes}
                </p>
                
                <p className="text-xs text-muted-foreground">
                  by {version.author}
                </p>
                
                {idx < mockVersions.length - 1 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-xs h-7"
                  >
                    Restore this version
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

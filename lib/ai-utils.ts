// Simulated AI utility functions for the demo

export async function optimizeContent(content: string): Promise<{
  suggestions: string[]
  improvedContent: string
  qualityScore: number
}> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  const suggestions = [
    'Consider adding more technical details in the introduction',
    'The conclusion could be strengthened with future research directions',
    'Some sentences could be simplified for better clarity',
    'Consider adding more recent citations',
  ]

  const improvedContent = content.replace(/\b([a-z])/g, (match) => {
    // Simulate improvements by capitalization
    return Math.random() > 0.8 ? match.toUpperCase() : match
  })

  // Generate a quality score between 70-95
  const qualityScore = Math.floor(Math.random() * 25) + 70

  return {
    suggestions: suggestions.slice(0, Math.floor(Math.random() * 2) + 2),
    improvedContent,
    qualityScore,
  }
}

export async function checkPlagiarism(content: string): Promise<{
  similarityScore: number
  matches: Array<{
    source: string
    percentage: number
  }>
}> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Simple string matching simulation
  const sampleTexts = [
    'deep learning neural networks',
    'machine learning algorithms',
    'artificial intelligence applications',
    'data science methods',
    'research methodology framework',
  ]

  // Calculate similarity based on word overlap
  const contentLower = content.toLowerCase()
  const matches = sampleTexts
    .map(text => {
      const words = text.split(' ')
      const matchedWords = words.filter(word => contentLower.includes(word))
      const percentage = (matchedWords.length / words.length) * 100
      return { source: `Academic Database ${Math.floor(Math.random() * 100)}`, percentage }
    })
    .filter(m => m.percentage > 0)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3)

  const averageSimilarity = matches.length > 0
    ? matches.reduce((sum, m) => sum + m.percentage, 0) / matches.length
    : 0

  return {
    similarityScore: Math.min(averageSimilarity, 100),
    matches,
  }
}

export async function generateKeywords(title: string, content: string): Promise<string[]> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  const commonKeywords = [
    'research',
    'analysis',
    'methodology',
    'framework',
    'evaluation',
    'optimization',
    'implementation',
    'performance',
    'effectiveness',
    'application',
  ]

  const titleWords = title
    .toLowerCase()
    .split(' ')
    .filter(word => word.length > 4)

  const suggestions = [
    ...titleWords.slice(0, 2),
    ...commonKeywords.slice(0, 3),
  ].filter(Boolean)

  return suggestions
}

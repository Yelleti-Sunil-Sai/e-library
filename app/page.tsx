'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { BookOpen, CheckCircle2, Zap, Lock, Sparkles, Users, TrendingUp, ArrowRight, Globe, Search } from 'lucide-react'

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/dashboard')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">ScholarVault</h1>
          </Link>
          
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8">
            <Badge variant="secondary" className="text-sm px-4 py-1.5">
              <Sparkles className="w-3 h-3 mr-1 inline" />
              AI-Powered Research Platform
            </Badge>
            
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
                Your Research,
                <br />
                <span className="text-primary">Amplified</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover, publish, and share groundbreaking research. Connect with scholars worldwide 
                and accelerate innovation with AI-powered tools.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white w-full sm:w-auto text-lg h-12 px-8">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/papers">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8">
                  <Search className="w-4 h-4 mr-2" />
                  Browse Papers
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8">
              <div>
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Papers Published</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5K+</div>
                <div className="text-sm text-muted-foreground">Researchers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Universities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Everything You Need</h3>
            <p className="text-lg text-muted-foreground">
              Powerful tools for modern researchers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-2xl font-semibold">Smart Organization</h4>
              <p className="text-muted-foreground leading-relaxed">
                Manage all your research papers with powerful search, filtering, and AI-powered categorization.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-accent/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                <Zap className="w-7 h-7 text-accent" />
              </div>
              <h4 className="text-2xl font-semibold">AI Optimization</h4>
              <p className="text-muted-foreground leading-relaxed">
                Get intelligent writing suggestions and content optimization powered by advanced AI models.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Lock className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-2xl font-semibold">Plagiarism Check</h4>
              <p className="text-muted-foreground leading-relaxed">
                Verify originality with advanced plagiarism detection before publishing your research.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-accent/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                <Users className="w-7 h-7 text-accent" />
              </div>
              <h4 className="text-2xl font-semibold">Collaboration</h4>
              <p className="text-muted-foreground leading-relaxed">
                Share your work and collaborate with researchers worldwide in real-time.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-2xl font-semibold">Global Network</h4>
              <p className="text-muted-foreground leading-relaxed">
                Connect with scholars from top universities and institutions around the world.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-gradient-to-br from-accent/5 to-transparent rounded-2xl border border-border p-8 space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-accent" />
              </div>
              <h4 className="text-2xl font-semibold">Impact Metrics</h4>
              <p className="text-muted-foreground leading-relaxed">
                Track your research impact with detailed analytics and citation metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="space-y-16">
          {[
            {
              title: "Improve Writing Quality",
              description: "Get real-time AI suggestions to enhance clarity, academic rigor, and impact. Our intelligent system helps you craft compelling research narratives.",
              icon: CheckCircle2
            },
            {
              title: "Accelerate Publication",
              description: "Streamline your workflow from drafting to publication. Format, review, and submit your research faster with automated tools.",
              icon: CheckCircle2
            },
            {
              title: "Build Your Network",
              description: "Connect with researchers in your field. Share insights, receive feedback, and collaborate on groundbreaking projects.",
              icon: CheckCircle2
            }
          ].map((benefit, idx) => (
            <div key={idx} className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="text-2xl font-semibold mb-3">{benefit.title}</h4>
                <p className="text-lg text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-4 mb-24">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-12 md:p-16 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] -z-0" />
          <div className="relative z-10 text-center space-y-8">
            <h3 className="text-4xl md:text-5xl font-bold">Ready to Transform Your Research?</h3>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of researchers using ScholarVault to amplify their academic impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg h-12 px-8 w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/papers">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg h-12 px-8 w-full sm:w-auto">
                  Explore Papers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-bold">ScholarVault</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering researchers to share their groundbreaking work with the world.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/papers" className="hover:text-foreground transition-colors">Browse Papers</Link></li>
                <li><Link href="/register" className="hover:text-foreground transition-colors">Get Started</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 ScholarVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

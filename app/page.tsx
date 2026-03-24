'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap, Globe } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-2">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Brilliance</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <a href="#features" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#contact" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent">
                  ✨ Welcome to the future of design
                </div>
                <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-balance text-foreground">
                  Illuminate Your <span className="text-primary">Potential</span>
                </h1>
                <p className="text-xl text-foreground/60 text-balance">
                  Discover the power of modern design and innovation. Transform your vision into reality with our cutting-edge solutions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative h-96 sm:h-full min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 rounded-3xl"></div>
              <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
              <div className="relative h-full flex items-center justify-center p-8">
                <div className="bg-white/80 backdrop-blur rounded-2xl p-8 shadow-2xl max-w-sm w-full">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-foreground">Innovation</h3>
                      <p className="text-foreground/60">Experience design at its finest with our revolutionary approach.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-primary/10 p-4">
                        <Zap className="h-6 w-6 text-primary mb-2" />
                        <p className="text-sm font-medium text-foreground">Fast</p>
                      </div>
                      <div className="rounded-lg bg-accent/10 p-4">
                        <Globe className="h-6 w-6 text-accent mb-2" />
                        <p className="text-sm font-medium text-foreground">Global</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-xl text-foreground/60 text-balance">
              Everything you need to succeed in one beautiful platform
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Beautiful Design',
                description: 'Stunning visuals that captivate and engage your audience with modern aesthetics.',
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Optimized performance that keeps your users happy with instant load times.',
              },
              {
                icon: Globe,
                title: 'Global Scale',
                description: 'Reach customers worldwide with our globally distributed infrastructure.',
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="group rounded-2xl border border-border bg-white/60 backdrop-blur p-8 hover:shadow-lg transition-all hover:border-primary/50"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-primary/90 to-accent/90 p-12 text-center space-y-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-accent-foreground">
              Ready to Transform?
            </h2>
            <p className="text-xl text-accent-foreground/90 text-balance max-w-2xl mx-auto">
              Join thousands of satisfied users who have already revolutionized their workflow with our platform.
            </p>
            <Button
              size="lg"
              className="bg-accent-foreground hover:bg-accent-foreground/90 text-primary font-semibold"
            >
              Start Free Trial Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-border bg-secondary/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-4 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary p-2">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">Brilliance</span>
              </div>
              <p className="text-sm text-foreground/60">
                Transforming ideas into reality with beautiful design and innovation.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2026 Brilliance. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

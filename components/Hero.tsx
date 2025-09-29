import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Play } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white px-6 pt-24 pb-16 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <Badge variant="secondary" className="mb-8 px-4 py-2 text-sm font-medium">
          Building Nigeria&apos;s Talent Infrastructure
        </Badge>
        
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
          From Potential
          <span className="block text-blue-600">to Economic Power</span>
        </h1>
        
        <p className="mt-8 text-lg leading-8 text-gray-600 max-w-2xl mx-auto text-balance">
          We&apos;re creating the platform that connects Nigerian talent with global opportunity at scale. 
          Join us as a foundational partner in building Africa&apos;s most powerful talent ecosystem.
        </p>
        
        <div className="mt-10 flex items-center justify-center gap-x-6 flex-col sm:flex-row gap-y-4">
          <Button size="lg" className="px-8 text-base font-semibold">
            Begin the Conversation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          
          <Button variant="ghost" size="lg" className="px-8 text-base font-semibold">
            <Play className="mr-2 h-4 w-4" />
            Watch Overview
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="text-3xl font-bold text-gray-900">1.7M+</div>
            <div className="text-sm text-gray-600">Youths Entering Job Market Yearly</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">$50B+</div>
            <div className="text-sm text-gray-600">Annual Talent Economy Opportunity</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">100+</div>
            <div className="text-sm text-gray-600">Foundational Partner Slots Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}
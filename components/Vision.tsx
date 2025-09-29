import { Card, CardContent } from '@/components/ui/card'
import { Globe, Target, Users } from 'lucide-react'

const features = [
  {
    name: 'National Scale',
    description: 'Addressing the core infrastructure gap between 1.7 million annual youth entrants and meaningful economic opportunity.',
    icon: Globe,
  },
  {
    name: 'Strategic Focus',
    description: 'Building the pipes, not just another app. We enable corporations, governments, and institutions to access vetted talent.',
    icon: Target,
  },
  {
    name: 'Ecosystem Approach',
    description: 'Creating a virtuous cycle where talent development, opportunity matching, and economic growth reinforce each other.',
    icon: Users,
  },
]

export default function Vision() {
  return (
    <section id="vision" className="py-24 bg-gray-50 px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The Vision for Nigeria&apos;s Future
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We see a future where Nigerian talent is the most sought-after resource in the global economy, 
            and where opportunity is limited only by ambition, not access.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.name} className="border-0 shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="rounded-lg w-12 h-12 bg-blue-100 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">{feature.name}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'

const steps = [
  {
    title: 'Talent Infrastructure',
    description: 'Building the underlying platform that identifies, verifies, and matches Nigerian talent with global opportunities at scale.',
  },
  {
    title: 'Strategic Partnerships',
    description: 'Working with forward-thinking corporations, governments, and institutions as foundational partners to shape the ecosystem.',
  },
  {
    title: 'Data Intelligence',
    description: 'Leveraging deep insights into talent distribution, skill gaps, and economic opportunities to drive strategic decisions.',
  },
  {
    title: 'Sustainable Impact',
    description: 'Creating a self-reinforcing economic engine where success fuels more opportunity and development.',
  },
]

export default function Approach() {
  return (
    <section id="approach" className="py-24 bg-white px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Strategic Approach
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            This isn&apos;t another job board. We&apos;re building the fundamental infrastructure for Nigeria&apos;s talent economy.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {steps.map((step, index) => (
            <Card key={step.title} className="border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
                  </div>
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
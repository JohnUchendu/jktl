import { Card, CardContent } from '@/components/ui/card'
import { Building2, Shield, Users } from 'lucide-react'

const benefits = [
  {
    icon: Building2,
    title: 'Corporate Innovation',
    description: 'Access to Nigeria\'s most promising talent pipeline for your digital transformation and growth initiatives.',
  },
  {
    icon: Shield,
    title: 'Strategic Advantage',
    description: 'First-mover access to talent intelligence and market insights that will shape the future of work in Africa.',
  },
  {
    icon: Users,
    title: 'Ecosystem Leadership',
    description: 'Position your organization at the forefront of solving Nigeria\'s most critical economic challenge.',
  },
]

export default function Partnership() {
  return (
    <section id="partnership" className="py-24 bg-gray-900 px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Foundational Partnership
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            We&apos;re selecting a limited number of visionary organizations to help shape this platform from the ground up.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border-0 bg-gray-800 text-white">
              <CardContent className="p-6">
                <div className="rounded-lg w-12 h-12 bg-blue-600 flex items-center justify-center">
                  <benefit.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-gray-300">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold">Limited Availability</h3>
            <p className="mt-2 text-blue-100">
              Only 100 foundational partner slots available. Priority access ends October 30th.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
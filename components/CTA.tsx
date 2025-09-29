import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Phone, Calendar } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 bg-white px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-gray-900 to-blue-900 text-white">
          <CardContent className="p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Build the Future Together?
              </h2>
              <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                Schedule a confidential conversation about becoming a foundational partner in Nigeria&apos;s talent infrastructure.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-semibold">Send an Email</h3>
                <p className="mt-2 text-sm text-gray-300">john@jktl.com.ng</p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-semibold">Call Direct</h3>
                <p className="mt-2 text-sm text-gray-300">+234 XXX XXX XXXX</p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-semibold">Book a Meeting</h3>
                <p className="mt-2 text-sm text-gray-300">30-min strategy session</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button size="lg" variant="secondary" className="px-12 text-base font-semibold">
                Request Partnership Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
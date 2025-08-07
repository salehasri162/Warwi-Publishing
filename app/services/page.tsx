import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function Services() {
  const services = [
    'Book formatting and cover design (print & eBook)',
    'ISBN guidance and metadata optimization',
    'Account setup and publishing support',
    'Publishing under my professional dashboard (for those without Amazon accounts)',
    'Royalty management and transparent financial handling',
    'Author retains 100% ownership'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              End-to-End Publishing Support
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              With You Every Step of the Way
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              I specialize in helping authors publish professionally through Amazon and other self-publishing platforms. 
              My comprehensive approach ensures your book reaches readers while you maintain complete control and ownership.
            </p>

            <div className="grid gap-4 mb-10">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/#contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
                  Work With Me
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

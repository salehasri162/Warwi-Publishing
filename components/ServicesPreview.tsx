import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Image
              src="/warwi-publishing-logo.png"
              alt="Warwi Publishing Logo"
              width={80}
              height={80}
              className="mx-auto mb-6"
            />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Hi, I'm Youssef Souaid — Your Publishing Partner
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              I'm a book designer and publishing assistant helping authors bring their work to market 
              through Amazon and other platforms. I handle everything from formatting and design to 
              publishing logistics and royalty management — all with full transparency and author ownership.
            </p>
            <Link href="/services">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

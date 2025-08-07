import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function AuthorsSection() {
  const authors = [
    {
      name: 'Laura Sebell',
      description: 'A dedicated educator who partnered with me to publish self-help books for her students on Amazon.',
      image: '/laura-sebell-teacher-profile.png'
    },
    {
      name: 'D. Jonathan Bale',
      description: 'An entrepreneur who needed support publishing his business guides while maintaining full ownership of his content.',
      image: '/d-jonathan-bale-profile.png'
    },
    {
      name: 'Michael Thompson',
      description: 'A fiction author who required professional assistance to publish his novel through Apple Books.',
      image: '/professional-writer-author-man.png'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Authors I've Helped So Far
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {authors.map((author, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center transition-all duration-300 hover:shadow-xl hover:transform hover:scale-105">
              <Image
                src={author.image || "/placeholder.svg"}
                alt={author.name}
                width={200}
                height={200}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{author.name}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm">{author.description}</p>
              <Link href="/authors">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300">
                  Read More
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

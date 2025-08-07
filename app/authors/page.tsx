import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function Authors() {
  const authors = [
    {
      name: 'Laura Sebell',
      role: 'Dedicated Educator & Self-Help Author',
      description: 'Laura Sebell is a dedicated educator with a passion for student development and lifelong learning. She envisioned creating a series of self-help and personal growth books tailored to support her students\' emotional well-being, motivation, and study habits. However, lacking the technical knowledge and design expertise to publish books independently on Amazon, she partnered with me to bring her ideas to life.',
      services: [
        'Format and design her manuscript for print and eBook distribution',
        'Create a professional, engaging cover',
        'Handle the full publishing process under my Amazon account',
        'Manage royalty disbursement transparently, with her consent'
      ],
      note: 'Laura retains full authorship and ownership of her content. My role is strictly to support the publishing and distribution process on her behalf as part of my professional publishing services.',
      image: '/laura-sebell-teacher-profile.png'
    },
    {
      name: 'D. Jonathan Bale',
      role: 'Independent Entrepreneur & Content Creator',
      description: 'D. Jonathan Bale is an independent entrepreneur and content creator who developed a series of specialized business and motivational guides aimed at small business owners and aspiring professionals. While Jonathan had strong content ideas and expertise, he lacked the time and technical knowledge to navigate the complexities of self-publishing on Amazon.',
      services: [
        'Organize and format his manuscripts for both print and digital editions',
        'Design compelling book covers aligned with his brand',
        'Handle Amazon publishing logistics, ensuring compliance and quality',
        'Provide ongoing royalty management and financial reporting with full transparency'
      ],
      note: 'Jonathan maintains full intellectual property rights and ownership of all his work. My role is to facilitate a smooth publishing process and maximize the reach of his books through professional publishing services.',
      image: '/d-jonathan-bale-profile.png'
    },
    {
      name: 'Michael Thompson',
      role: 'Independent Fiction Author',
      description: 'Michael Thompson is an independent author who sought to publish his fiction novel through Apple Books. While he developed the manuscript independently, he required professional assistance to prepare the book for digital publication on Apple\'s platform.',
      services: [
        'Formatting the manuscript to meet Apple Books\' specifications',
        'Designing the cover and interior layout for optimal digital display',
        'Managing the Apple Books publishing process on his behalf',
        'Overseeing royalty collection and distribution with full transparency and his consent'
      ],
      note: 'Michael retains full rights and ownership of his work. My role is to facilitate the technical and administrative aspects of publishing to ensure his book reaches readers seamlessly.',
      image: '/professional-writer-author-man.png'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Author Success Stories
            </h1>
            <p className="text-xl text-gray-600">
              Real authors, real results, real partnerships
            </p>
          </div>

          <div className="grid gap-12 mb-16">
            {authors.map((author, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3 relative">
                    <Image
                      src={author.image || "/placeholder.svg"}
                      alt={author.name}
                      width={300}
                      height={300}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-8 md:p-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{author.name}</h2>
                    <p className="text-blue-600 font-semibold mb-4">{author.role}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{author.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Services Provided:</h3>
                      <ul className="space-y-2">
                        {author.services.map((service, serviceIndex) => (
                          <li key={serviceIndex} className="flex items-start gap-2">
                            <span className="text-blue-600 mt-1">•</span>
                            <span className="text-gray-600 text-sm">{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg mb-6">
                      <p className="text-sm text-gray-700 italic">{author.note}</p>
                    </div>
                    
                    <Link href="/#contact">
                      <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300">
                        Contact Youssef
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

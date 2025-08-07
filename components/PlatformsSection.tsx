import Image from 'next/image'

export default function PlatformsSection() {
  const platforms = [
    { name: 'Amazon', logo: '/amazon-logo.png' },
    { name: 'Apple Books', logo: '/generic-book-logo.png' },
    { name: 'IngramSpark', logo: '/ingramspark-logo.png' },
    { name: 'Kobo', logo: '/generic-ebook-reader-logo.png' },
    { name: 'Barnes & Noble Press', logo: '/barnes-noble-press-logo.png' }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Where I Publish
          </h2>
          <p className="text-lg text-gray-600">
            Professional publishing across all major platforms
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
          {platforms.map((platform, index) => (
            <div key={index} className="flex justify-center">
              <Image
                src={platform.logo || "/placeholder.svg"}
                alt={platform.name}
                width={120}
                height={60}
                className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

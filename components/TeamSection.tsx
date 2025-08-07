import Image from 'next/image'

export default function TeamSection() {
  const team = [
    {
      name: 'Ahmed Souaid',
      role: 'Advertising & Promotion Specialist',
      description: 'Handles marketing strategy and book promotion support across channels.',
      image: '/ahmed-souaid-profile.png'
    },
    {
      name: 'Sarah Elman',
      role: 'Publishing Project Manager',
      description: 'Coordinates publishing timelines, author communications, and logistics.',
      image: '/professional-project-manager-woman.png'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="text-center mb-8">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20250806_2050_Transparent%20Logo%20Design_remix_01k20eq73tf3vrc5s2s40b0178-cbzAwMHq0OPEao3jwyyr3TXuEXqPew.png"
          alt="Warwi Publishing Logo"
          width={400}
          height={120}
          className="mx-auto h-20 w-auto object-contain"
          priority
        />
      </div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet the Team
          </h2>
          <p className="text-lg text-gray-600">
            Experienced professionals dedicated to your publishing success
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center transition-all duration-300 hover:shadow-xl">
              <Image
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                width={300}
                height={300}
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
              <p className="text-gray-600 leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import ServicesPreview from '@/components/ServicesPreview'
import AuthorsSection from '@/components/AuthorsSection'
import PlatformsSection from '@/components/PlatformsSection'
import TeamSection from '@/components/TeamSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero />
      <ServicesPreview />
      <AuthorsSection />
      <PlatformsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

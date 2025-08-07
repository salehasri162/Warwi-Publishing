'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20250806_2050_Transparent%20Logo%20Design_remix_01k20eq73tf3vrc5s2s40b0178-Qe9qmkRBG0GkBv1z0SqHP7YyU3VBhD.png"
              alt="Warwi Publishing Logo"
              width={120}
              height={40}
              className="w-auto h-8"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-blue-600 transition-colors">
              My Services
            </Link>
            <Link href="/authors" className="text-gray-700 hover:text-blue-600 transition-colors">
              Authors I've Helped
            </Link>
            <Link href="/#contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
                Contact
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-blue-600 transition-colors">
                My Services
              </Link>
              <Link href="/authors" className="text-gray-700 hover:text-blue-600 transition-colors">
                Authors I've Helped
              </Link>
              <Link href="/#contact">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-fit">
                  Contact
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

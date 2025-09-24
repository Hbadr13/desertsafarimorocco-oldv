// components/navigation/TopInfoBar.tsx
"use client"

import Link from "next/link"
import { Phone, Mail, Facebook, Instagram, Twitter, MapPin } from "lucide-react"
import { LanguageSwitcher } from "./LanguageSwitcher"

interface TopInfoBarProps {
  contactInfo: {
    phone: string
    email: string
    address: string
  }
  socialLinks: {
    facebook: string
    instagram: string
    twitter: string
  }
}

export function TopInfoBar({ contactInfo, socialLinks }: TopInfoBarProps) {
  return (
    <div className="w-full bg-black/45 backdrop-blur-md border-b border-white/20 py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between text-sm text-white">
          {/* Contact Information */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3" />
              <span className="hidden sm:inline">{contactInfo.phone}</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Mail className="h-3 w-3" />
              <span>{contactInfo.email}</span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <MapPin className="h-3 w-3" />
              <span>{contactInfo.address}</span>
            </div>
          </div>

          {/* Social Media and Language */}
          <div className="flex items-center gap-4">
            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <Link 
                href={socialLinks.facebook} 
                className="hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-3 w-3" />
              </Link>
              <Link 
                href={socialLinks.instagram} 
                className="hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-3 w-3" />
              </Link>
              <Link 
                href={socialLinks.twitter} 
                className="hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-3 w-3" />
              </Link>
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </div>
  )
}
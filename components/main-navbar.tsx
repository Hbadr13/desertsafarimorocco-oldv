// components/navigation/MainNavbar.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"

interface NavItem {
  label: string
  url: string
  icon?: React.ReactNode
  children?: NavItem[]
}

interface MainNavbarProps {
  logo: {
    text: string
    url: string
  }
  navItems: NavItem[]
  categories: NavItem[]
  ctaButton: {
    label: string
    url: string
  }
}

export function MainNavbar({ logo, navItems, categories, ctaButton }: MainNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const isMobile = useMobile()

  return (
    <nav className="w-full bg-black/35 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href={logo.url} 
            className="font-bold text-xl text-white hover:text-primary transition-colors"
          >
            {logo.text}
          </Link>

          {/* Desktop Navigation */}
          {!isMobile && (
            <div className="hidden md:flex items-center gap-8">
              {/* Main navigation items */}
              <div className="flex items-center gap-6">
                {navItems.map((item) => (
                  <div key={item.label} className="relative group">
                    {item.children ? (
                      <>
                        <button
                          className="text-white hover:text-primary transition-colors font-medium flex items-center gap-1"
                          onMouseEnter={() => setOpenDropdown(item.label)}
                        >
                          {item.icon && <span className="mr-1">{item.icon}</span>}
                          {item.label}
                          <ChevronDown className="h-4 w-4" />
                        </button>
                        
                        {/* Dropdown menu */}
                        <AnimatePresence>
                          {openDropdown === item.label && (
                            <motion.div 
                              className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-white/20 py-2"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              onMouseLeave={() => setOpenDropdown(null)}
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.url}
                                  className="block px-4 py-2 text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors"
                                >
                                  {child.icon && <span className="mr-2">{child.icon}</span>}
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.url}
                        className="text-white hover:text-primary transition-colors font-medium"
                      >
                        {item.icon && <span className="mr-1">{item.icon}</span>}
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* Categories dropdown */}
              <div className="relative group">
                <button className="text-white hover:text-primary transition-colors font-medium flex items-center gap-1">
                  Categories
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                <motion.div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-white/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="py-2">
                    {categories.map((category) => (
                      <Link
                        key={category.label}
                        href={category.url}
                        className="block px-4 py-2 text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {category.icon && <span className="mr-2">{category.icon}</span>}
                        {category.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Call to action button */}
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href={ctaButton.url}>
                  {ctaButton.label}
                </Link>
              </Button>
            </div>
          )}

          {/* Mobile menu button */}
          {isMobile && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden text-white"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          )}
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobile && isMenuOpen && (
            <motion.div
              className="md:hidden absolute left-0 right-0 bg-white/95 backdrop-blur-md border-t border-white/20 shadow-lg"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="px-4 py-4 space-y-4">
                {/* Main navigation items */}
                <div className="space-y-2">
                  {navItems.map((item) => (
                    <div key={item.label}>
                      {item.children ? (
                        <div>
                          <button
                            className="w-full text-left text-gray-700 hover:text-primary transition-colors py-2 font-medium flex items-center justify-between"
                            onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                          >
                            <span>
                              {item.icon && <span className="mr-2">{item.icon}</span>}
                              {item.label}
                            </span>
                            <ChevronDown 
                              className={`h-4 w-4 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} 
                            />
                          </button>
                          
                          <AnimatePresence>
                            {openDropdown === item.label && (
                              <motion.div
                                className="pl-4 space-y-2"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                              >
                                {item.children.map((child) => (
                                  <Link
                                    key={child.label}
                                    href={child.url}
                                    className="block text-gray-600 hover:text-primary transition-colors py-1"
                                    onClick={() => setIsMenuOpen(false)}
                                  >
                                    {child.icon && <span className="mr-2">{child.icon}</span>}
                                    {child.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.url}
                          className="block text-gray-700 hover:text-primary transition-colors py-2 font-medium"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.icon && <span className="mr-2">{item.icon}</span>}
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                {/* Categories section */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="text-sm font-semibold text-primary mb-3">
                    Categories
                  </div>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <Link
                        key={category.label}
                        href={category.url}
                        className="block text-gray-600 hover:text-primary transition-colors py-1 text-sm"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {category.icon && <span className="mr-2">{category.icon}</span>}
                        {category.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Contact info for mobile */}
                <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>+1 239 537 5059</span>
                  </div>
                </div>

                {/* Call to action button */}
                <div className="pt-4 border-t border-gray-200">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <Link href={ctaButton.url} onClick={() => setIsMenuOpen(false)}>
                      {ctaButton.label}
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
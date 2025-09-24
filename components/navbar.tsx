// components/navigation/index.tsx
"use client"

import { MainNavbar } from "./main-navbar"
import { TopInfoBar } from "./top-navbar"


// Define your navigation data
const contactInfo = {
  phone: "+1 239 537 5059",
  email: "info@moroccodeserttours.com",
  address: "Marrakech, Morocco"
}

const socialLinks = {
  facebook: "#",
  instagram: "#",
  twitter: "#"
}

const logo = {
  text: "Desert Safari Morocco",
  url: "/"
}

const navItems = [
  {
    label: "Home",
    url: "/",
    icon: null
  },
  {
    label: "About",
    url: "/about",
    icon: null
  },
  {
    label: "Contact",
    url: "/contact",
    icon: null
  }
]

const categories = [
  {
    label: "Desert Safaris",
    url: "/categories/desert-safaris",
    icon: null
  },
  {
    label: "Camel Ride",
    url: "/categories/camel-ride",
    icon: null
  },
  {
    label: "Overnight Desert Camp",
    url: "/categories/overnight-camp",
    icon: null
  },
  {
    label: "Jeep Safaris",
    url: "/categories/jeep-safaris",
    icon: null
  },
  {
    label: "Dunes Bashing",
    url: "/categories/dunes-bashing",
    icon: null
  },
  {
    label: "Desert Activity",
    url: "/categories/desert-activity",
    icon: null
  },
  {
    label: "Desert Off Road",
    url: "/categories/desert-off-road",
    icon: null
  }
]

const ctaButton = {
  label: "Book Now",
  url: "/booking"
}

export function Navigation() {
  return (
    <>
      {/* Show both navbars on desktop */}
      <div className="  hidden md:block fixed w-full  z-30">
        <TopInfoBar contactInfo={contactInfo} socialLinks={socialLinks} />
        <MainNavbar 
          logo={logo}
          navItems={navItems}
          categories={categories}
          ctaButton={ctaButton}
        />
      </div>

      {/* Show only main navbar on mobile (includes contact info) */}
      <div className="md:hidden fixed w-full  z-30">
        <MainNavbar 
          logo={logo}
          navItems={navItems}
          categories={categories}
          ctaButton={ctaButton}
        />
      </div>
    </>
  )
}


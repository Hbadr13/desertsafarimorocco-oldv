"use client"

import { motion } from "framer-motion"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { KeyFeatures } from "@/components/key-features"
import { MostPopularSection } from "@/components/most-popular-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navbar"
import BestDeals from "@/components/bestDeals"

export default function Home() {
  return (
    <motion.main
      className="min-h-screen "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navigation/>
      <HeroSection />
      <CategoriesSection />
      <MostPopularSection />
      <BestDeals/>  
      <KeyFeatures />
      <Footer />
    </motion.main>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useTranslation } from "@/hooks/use-translation"
import { Play, Star, ChevronDown } from "lucide-react"

export function HeroSection() {
  const { translations, isRTL } = useTranslation()

  return (
    <section className="relative h-[70vh] md:h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/moroccan-desert-landscape-with-sand-dunes-and-came.jpg')`,
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/10" />
      </div>

      <div className={`relative z-10 text-center text-white max-w-4xl mx-auto px-4 ${isRTL ? "rtl:text-right" : ""}`}>
        
        <motion.div
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-sm font-medium">Rated 4.9/5 by 2,000+ travelers</span>
        </motion.div>

        <motion.h1
          className="text-2xl md:text-4xl lg:text-6xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Discover The Magic Of{" "}
          <span className="text-amber-400">Moroccan Deserts</span>
        </motion.h1>

        <motion.p
          className=" text-lg md:text-xl mb-10 max-w-2xl mx-auto text-white/90 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Experience unforgettable adventures in the heart of Sahara with expert guides and authentic cultural experiences
        </motion.p>

        <motion.div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${isRTL ? "rtl:flex-row-reverse" : ""}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button 
            size="lg" 
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25"
          >
            Explore Desert Tours
          </Button>
        
        </motion.div>
      </div>
    </section>
  )
}
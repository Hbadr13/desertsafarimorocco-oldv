"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence, type PanInfo } from "framer-motion"
import { useTranslation } from "@/hooks/use-translation"

export function ActivitiesSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const { translations, isRTL } = useTranslation()
  const timerRef = useRef<NodeJS.Timeout>()

  const activities = [
    {
      title: translations.activities.desert.title,
      description: translations.activities.desert.description,
      image: "/moroccan-desert-safari-with-4x4-vehicles-in-sand-d.jpg",
    },
    {
      title: translations.activities.camel.title,
      description: translations.activities.camel.description,
      image: "/camel-caravan-in-moroccan-desert-with-riders-at-su.jpg",
    },
    {
      title: translations.activities.overnight.title,
      description: translations.activities.overnight.description,
      image: "/luxury-desert-camp-with-traditional-berber-tents-u.jpg",
    },
    {
      title: translations.activities.jeep.title,
      description: translations.activities.jeep.description,
      image: "/4x4-jeep-adventure-in-moroccan-mountains-and-deser.jpg",
    },
  ]

  useEffect(() => {
    if (isAutoplay && !isPaused) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % activities.length)
      }, 5000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isAutoplay, isPaused, activities.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activities.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activities.length) % activities.length)
  }

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 50
    if (info.offset.x > threshold) {
      prevSlide()
    } else if (info.offset.x < -threshold) {
      nextSlide()
    }
  }

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-balance ${isRTL ? "rtl:text-right" : ""}`}>
            {translations.activities.title}
          </h2>
          <p className={`text-muted-foreground text-lg max-w-2xl mx-auto text-pretty ${isRTL ? "rtl:text-right" : ""}`}>
            Choose from our carefully curated selection of authentic Moroccan experiences
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className={`flex justify-center mb-4 ${isRTL ? "rtl:flex-row-reverse" : ""}`}>
            <Button variant="outline" size="sm" onClick={() => setIsPaused(!isPaused)} className="gap-2">
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {isPaused ? "Play" : "Pause"}
            </Button>
          </div>

          <motion.div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    className={`grid md:grid-cols-2 gap-0 ${isRTL ? "md:grid-flow-col-dense" : ""}`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                    whileDrag={{ cursor: "grabbing" }}
                  >
                    <div className={`relative h-64 md:h-96 ${isRTL ? "md:order-2" : ""}`}>
                      <motion.img
                        src={activities[currentSlide].image || "/placeholder.svg"}
                        alt={activities[currentSlide].title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <div
                      className={`p-8 md:p-12 flex flex-col justify-center ${isRTL ? "md:order-1 rtl:text-right" : ""}`}
                    >
                      <motion.h3
                        className="text-2xl md:text-3xl font-bold mb-4 text-balance"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {activities[currentSlide].title}
                      </motion.h3>
                      <motion.p
                        className="text-muted-foreground mb-6 leading-relaxed text-pretty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {activities[currentSlide].description}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(13, 59, 102, 0.3)" }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button className="w-fit">Learn More</Button>
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
              onClick={nextSlide}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </motion.div>

          <div className={`flex justify-center mt-6 gap-2 ${isRTL ? "rtl:flex-row-reverse" : ""}`}>
            {activities.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => setCurrentSlide(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

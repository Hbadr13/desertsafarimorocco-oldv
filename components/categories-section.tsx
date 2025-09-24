// components/sections/categories-section.tsx
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/hooks/use-translation"
import { getTranslation, isRTL } from "@/lib/translations"
import { Swiper } from "./ui/swiper"

interface CategoryItem {
  title: string
  description: string
  image: string
  url: string
}

export function CategoriesSection() {
  const { language } = useTranslation()
  const t = getTranslation(language)
  const rtl = isRTL(language)

  const categories: CategoryItem[] = [
    {
      title: "Desert Safaris",
      description: "Experience the vast Sahara Desert with our expert guides",
      image: "/desert-safari-from-marrakech-with-camels-and-sand-.jpg",
      url: "/categories/desert-safaris",
    },
    {
      title: "Camel Ride",
      description: "Traditional camel rides through golden sand dunes",
      image: "/camel-ride-in-marrakech-palmeraie-at-sunset.jpg",
      url: "/categories/camel-ride",
    },
    {
      title: "Overnight Desert Camp",
      description: "Sleep under the stars in authentic Berber camps",
      image: "/luxury-desert-camp-with-traditional-berber-tents-u.jpg",
      url: "/categories/overnight-desert-camp",
    },
    {
      title: "Jeep Safaris",
      description: "Thrilling 4x4 adventures across desert landscapes",
      image: "/4x4-jeep-adventure-in-moroccan-mountains-and-deser.jpg",
      url: "/categories/jeep-safaris",
    },
    {
      title: "Dunes Bashing",
      description: "Adrenaline-pumping dune bashing adventures",
      image: "/moroccan-desert-safari-with-4x4-vehicles-in-sand-d.jpg",
      url: "/categories/dunes-bashing",
    },
    {
      title: "Desert Activity",
      description: "Unique desert experiences and cultural activities",
      image: "/moroccan-desert-landscape-with-sand-dunes-and-came.jpg",
      url: "/categories/desert-activity",
    },
    {
      title: "Desert Off Road",
      description: "Off-road adventures through remote desert areas",
      image: "/off-road-vehicle-climbing-steep-sand-dunes-in-moro.jpg",
      url: "/categories/desert-off-road",
    },
  ]

  // Convert categories to swiper items
  const swiperItems = categories.map((category, index) => (
    <Card key={index} className="p-0 overflow-hidden cursor-pointer h-full" onClick={() => (window.location.href = category.url)}>
      <CardContent className="p-0 flex flex-col h-full">
        <div className="h-48 w-full overflow-hidden">
          <img
            src={category.image}
            alt={category.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-primary mb-2">{category.title}</h3>
          <p className="text-sm text-muted-foreground mb-4 flex-grow">{category.description}</p>
          <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
            {t.common?.viewActivities || "View Activities"}
          </Button>
        </div>
      </CardContent>
    </Card>
  ))

  return (
    <section className="py-16 px-4 bg-muted/30" dir={rtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto">
        <div className="text-xl font-semibold text-blue-950">
          Discover Morocco’s Desert
        </div>

        <Swiper
          items={swiperItems}
          cardWidth={300}
          cardGap={16}
          showNavigation={!true}
          showPagination={true}
        />
      </div>
    </section>
  )
}
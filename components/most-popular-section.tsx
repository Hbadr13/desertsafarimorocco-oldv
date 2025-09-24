import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { url } from "inspector"
import { Star, Clock, Users } from "lucide-react"
import { Swiper } from "./ui/swiper"

const popularTours = [
  {
    title: "Desert Safari from Marrakech",
    description: "3-day adventure through the Sahara Desert with camel trekking and luxury camp",
    image: "/desert-safari-from-marrakech-with-camels-and-sand-.jpg",
    duration: "3 Days",
    groupSize: "2-12 People",
    rating: 4.9,
    price: "$299",
    url:'#'

  },
  {
    title: "Buggy Biking in Marrakech",
    description: "Thrilling off-road buggy adventure through palm groves and desert landscapes",
    image: "/buggy-biking-adventure-in-marrakech-palm-groves.jpg",
    duration: "4 Hours",
    groupSize: "2-8 People",
    rating: 4.8,
    price: "$89",
    url:'#'

  },
  {
    title: "Camel Ride in Marrakech",
    description: "Traditional camel trek through the Palmeraie with sunset views",
    image: "/camel-ride-in-marrakech-palmeraie-at-sunset.jpg",
    duration: "2 Hours",
    groupSize: "2-15 People",
    rating: 4.7,
    price: "$45",
    url:'#'

  },
  {
    title: "Dinner Show in Marrakech",
    description: "Authentic Moroccan dinner with traditional music and belly dancing",
    image: "/traditional-moroccan-dinner-show-with-belly-dancin.jpg",
    duration: "3 Hours",
    groupSize: "2-50 People",
    rating: 4.6,
    price: "$65",
    url:'#'

  },
  {
    title: "Marrakech Sightseeing",
    description: "Comprehensive city tour covering major attractions and hidden gems",
    image: "/marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
    duration: "Full Day",
    groupSize: "2-20 People",
    rating: 4.8,
    price: "$55",
    url:'#'

  },
  {
    title: "Horseback Riding in Marrakech",
    description: "Scenic horseback riding through the Atlas Mountains foothills",
    image: "/horseback-riding-in-atlas-mountains-near-marrakech.jpg",
    duration: "3 Hours",
    groupSize: "2-10 People",
    rating: 4.5,
    price: "$75",
    url:'#'

  },
  {
    title: "Quad Biking in Marrakech",
    description: "Exciting quad bike adventure through desert trails and Berber villages",
    image: "/quad-biking-adventure-in-moroccan-desert-near-marr.jpg",
    duration: "3 Hours",
    groupSize: "2-12 People",
    rating: 4.7,
    price: "$69",
    url:'#'

  },
  {
    title: "Day Tours from Marrakech",
    description: "Various day trip options to Atlas Mountains, coastal cities, and desert towns",
    image: "/day-tour-from-marrakech-to-atlas-mountains.jpg",
    duration: "Full Day",
    groupSize: "2-16 People",
    rating: 4.9,
    price: "$85",
    url:'#'
  },
]
const swiperItems = popularTours.map((tour, index) => (
    <Card key={index} className="p-0 overflow-hidden cursor-pointer h-full shadow-md" onClick={() => (window.location.href = tour.url)}>
      <CardContent className="p-0 flex flex-col h-full">
        <div key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-48 object-cover" />
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-semibold">
                  {tour.price}
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-balance">{tour.title}</CardTitle>
                <p className="text-sm text-muted-foreground text-pretty">{tour.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {tour.groupSize}
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{tour.rating}</span>
                  <span className="text-sm text-muted-foreground">(Reviews)</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className="w-full">Book Now</Button>
              </CardFooter>
            </div>
      </CardContent>
    </Card>
  ))
export function MostPopularSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Most Popular Tours</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Discover our most loved experiences, carefully selected by thousands of travelers
          </p>
        </div>
      <Swiper 
          items={swiperItems} 
          cardWidth={300}
          cardGap={16}
          showNavigation={!true}
          showPagination={true}
        />
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {popularTours.map((tour, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-48 object-cover" />
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-semibold">
                  {tour.price}
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-balance">{tour.title}</CardTitle>
                <p className="text-sm text-muted-foreground text-pretty">{tour.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {tour.groupSize}
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{tour.rating}</span>
                  <span className="text-sm text-muted-foreground">(Reviews)</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button className="w-full">Book Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div> */}
      </div>
    </section>
  )
}

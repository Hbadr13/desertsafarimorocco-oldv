import { CheckCircle, DollarSign, Calendar, Users, Star } from "lucide-react"
import { Card, CardContent } from "./ui/card"
import { Swiper } from "./ui/swiper"

const features = [
  {
    icon: CheckCircle,
    title: "Guaranteed Departure",
    description: "All tours are guaranteed to depart as scheduled",
  },
  {
    icon: DollarSign,
    title: "Lowest Price Guarantee",
    description: "Best prices guaranteed or we'll match any competitor",
  },
  {
    icon: Calendar,
    title: "Flexible Cancellation",
    description: "Free cancellation up to 24 hours before departure",
  },
  {
    icon: Users,
    title: "Local Expertise",
    description: "Expert local guides with deep cultural knowledge",
  },
  {
    icon: Star,
    title: "Customer Reviews",
    description: "5-star rated experiences from thousands of travelers",
  },
]
export function KeyFeatures() {
  const swiperItems = features.map((feature, index) => (
    <Card key={index} className="p-0 overflow-hidden h-full">
      <CardContent className="p-0 flex flex-col h-full">
      

          <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  
                {feature.icon && (
                    <feature.icon className="h-8 w-8 text-primary" />
                  )}
                </div>
                <h3 className="font-semibold mb-2 text-balance">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            </CardContent>
    </Card>
    ))
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Morocco Tours</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            We're committed to providing exceptional experiences with unmatched service
          </p>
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

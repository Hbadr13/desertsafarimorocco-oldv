"use client";
import { useState } from "react";
import { Clock, Calendar, Users, User } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Swiper } from "./ui/swiper";

const bestDeals = [
    {
      "category": "Desert Safari",
      "title": "Desert safari from Marrakech to Zagora (2 Days / 1 Night)",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "2 Days / 1 Night",
      "departure": "08:00 AM",
      "shareTrip": "120 Euro",
      "privateTrip": "180 Euro",
      "button": "BOOK NOW",
      "description": "Explore Zagora desert on a 2-day journey across the Atlas mountains, Ait Ben Haddou, Ouarzazate and more.",
    "url":"#"
    },
    {
      "category": "Desert Safari",
      "title": "Desert safari from Marrakech to Merzouga (3 Days / 2 Nights)",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "3 Days / 2 Nights",
      "departure": "08:00 AM",
      "shareTrip": "150 Euro",
      "privateTrip": "250 Euro",
      "button": "BOOK NOW",
      "description": "Discover the dunes of Merzouga with a 3-day desert trip including camel trekking and overnight in Berber camps.",
    "url":"#"
    },
    {
      "category": "Desert Safari",
      "title": "Desert safari from Marrakech to Merzouga (4 Days / 3 Nights)",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "4 Days / 3 Nights",
      "departure": "08:00 AM",
      "shareTrip": "170 Euro",
      "privateTrip": "350 Euro",
      "button": "BOOK NOW",
      "description": "Extended 4-day tour through the Atlas mountains, Dades gorges, and Merzouga desert experience.",
    "url":"#"
    },
    {
      "category": "Desert Safari",
      "title": "Desert safari from Marrakech to Merzouga (5 Days / 4 Nights)",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "5 Days / 4 Nights",
      "departure": "08:00 AM",
      "shareTrip": "250 Euro",
      "privateTrip": "750 Euro",
      "button": "BOOK NOW",
      "description": "A full 5-day desert adventure from Marrakech through Zagora and Merzouga with authentic desert experiences.",
    "url":"#"
    },
    {
      "category": "Buggy Biking",
      "title": "Buggy biking in Marrakech (2h30 in palm grove)",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "2h30",
      "departure": "Flexible",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Adventure through the rocky desert and palm groves of Marrakech with professional guides.",
    "url":"#"
    },
    {
      "category": "Buggy Biking",
      "title": "Buggy biking half day in Marrakech palm grove",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "Half Day",
      "departure": "Flexible",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Ride across Marrakech’s Palmeraie and enjoy a unique buggy experience with safety instructions included.",
    "url":"#"
    },
    {
      "category": "Dinners & Experiences",
      "title": "Moroccan folklore evening at Chez Ali",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "Evening",
      "departure": "08:00 PM",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Enjoy Moroccan cuisine with traditional music, horse and rifle shows at Chez Ali’s Fantasia.",
    "url":"#"
    },
    {
      "category": "Dinners & Experiences",
      "title": "Dinner at a terrace in Marrakech Medina",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "Evening",
      "departure": "Flexible",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Spend the evening in a traditional Moroccan palace in the medina with authentic cuisine.",
    "url":"#"
    },
    {
      "category": "Dinners & Experiences",
      "title": "Fantasia dinner & Moroccan folklore show",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "Evening",
      "departure": "08:00 PM",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Traditional Moroccan folklore dinner and show at the spectacular Chez Ali venue.",
    "url":"#"
    },
    {
      "category": "Dinners & Experiences",
      "title": "Marrakech tajine cookery class",
      "image": "marrakech-sightseeing-tour-with-koutoubia-mosque.jpg",
      "duration": "Half Day",
      "departure": "Morning",
      "shareTrip": "On request",
      "privateTrip": "On request",
      "button": "BOOK NOW",
      "description": "Learn Moroccan cooking, shop at local markets, and cook your own tajine in a fun class.",
    "url":"#"
    }
  ]


export default function BestDeals() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(bestDeals.map((d) => d.category))];

  const swiperItems = bestDeals.map((deal, index) => (
    <Card key={index} className="p-0 overflow-hidden cursor-pointer h-full" onClick={() => (window.location.href = deal.url)}>
      <CardContent className="p-0 flex flex-col h-full">
          <div
            key={index}
            className="bg-white rounded-2xl  overflow-hidden  transition"
          >
            <img
              src={deal.image}
              alt={deal.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl font-semibold mb-2">{deal.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{deal.description}</p>
                <ul className="text-sm text-gray-700 space-y-2 mb-4">
                  <li className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-red-600" />
                    <span>Duration: {deal.duration}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-red-600" />
                    <span>Departure: {deal.departure}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-red-600" />
                    <span>Shared: {deal.shareTrip}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <User className="w-4 h-4 text-red-600" />
                    <span>Private: {deal.privateTrip}</span>
                  </li>
                </ul>
              </div>
              <button className="mt-auto bg-red-600 text-white px-4 py-2 rounded-lg w-full hover:bg-red-700 transition">
                {deal.button}
              </button>
            </div>
          </div>
    </CardContent>
    </Card>))
        
  return (
    <section className="py-12 px-6 md:px-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">
         Best Deals in Marrakech
      </h2>



              <Swiper 
                items={swiperItems} 
                cardWidth={300}
                cardGap={16}
                showNavigation={!true}
                showPagination={true}
              />
              {/* <div className="px-3 w-max bg-blue-600 rounded-xl text-white ">See more</div> */}
    </section>
  );
}

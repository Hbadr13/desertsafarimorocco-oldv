export type Language = "en" | "ar" | "es" | "de"

export interface Translations {
  // Navigation
  nav: {
    home: string
    activities: string
    tours: string
    about: string
    contact: string
    phone: string
  }
  // Hero Section
  hero: {
    title: string
    subtitle: string
    cta: string
  }
  // Categories and Activities
  categories: {
    title: string
    subtitle: string
    items: {
      desertSafaris: {
        title: string
        description: string
        activities: string[]
      }
      camelRide: {
        title: string
        description: string
        activities: string[]
      }
      overnightCamp: {
        title: string
        description: string
        activities: string[]
      }
      jeepSafaris: {
        title: string
        description: string
        activities: string[]
      }
      dunesBashing: {
        title: string
        description: string
        activities: string[]
      }
      desertActivity: {
        title: string
        description: string
        activities: string[]
      }
      desertOffRoad: {
        title: string
        description: string
        activities: string[]
      }
    }
  }
  // Features
  features: {
    title: string
    expert: {
      title: string
      description: string
    }
    authentic: {
      title: string
      description: string
    }
    comfort: {
      title: string
      description: string
    }
  }
  // Marrakech
  marrakech: {
    title: string
    description: string
    cta: string
    modal: {
      title: string
      tours: {
        medina: string
        gardens: string
        souks: string
        palaces: string
      }
    }
  }
  // Popular Tours
  popular: {
    title: string
    tours: {
      sahara: {
        title: string
        description: string
        duration: string
        price: string
      }
      atlas: {
        title: string
        description: string
        duration: string
        price: string
      }
      coastal: {
        title: string
        description: string
        duration: string
        price: string
      }
    }
    book: string
  }
  // Footer
  footer: {
    company: string
    about: string
    services: string
    contact: string
    follow: string
    rights: string
  }
  // Common
  common: {
    viewActivities: string
    closeActivities: string
    bookNow: string
  }
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      activities: "Activities",
      tours: "Tours",
      about: "About",
      contact: "Contact",
      phone: "+1 239 537 5059",
    },
    hero: {
      title: "Discover the Magic of Morocco",
      subtitle:
        "Experience authentic desert adventures, cultural tours, and unforgettable journeys through the heart of Morocco",
      cta: "Start Your Adventure",
    },
    categories: {
      title: "Explore Our Categories",
      subtitle: "Choose from our wide range of authentic Moroccan experiences",
      items: {
        desertSafaris: {
          title: "Desert Safaris",
          description: "Experience the vast Sahara Desert with our expert guides",
          activities: [
            "Desert safari from Marrakech",
            "Buggy biking in Marrakech",
            "Camel Ride in Marrakech",
            "Dinner show in Marrakech",
            "Marrakech Sightseeing",
            "Horseback Riding in Marrakech",
            "Quad biking in Marrakech",
            "Day tours from Marrakech",
          ],
        },
        camelRide: {
          title: "Camel Ride",
          description: "Traditional camel rides through golden sand dunes",
          activities: [
            "Camel ride in Merzouga",
            "Camel ride in Zagora",
            "Camel ride in Mhamid",
            "Camel ride in Chegaga",
          ],
        },
        overnightCamp: {
          title: "Overnight Desert Camp",
          description: "Sleep under the stars in authentic Berber camps",
          activities: ["Overnight Desert Camp", "Nomad Camp", "Private Camp", "Mobile Camp", "Luxury Camp"],
        },
        jeepSafaris: {
          title: "Jeep Safaris",
          description: "Thrilling 4x4 adventures across desert landscapes",
          activities: [
            "Jeep Safari in Merzouga",
            "Jeep Safari in Zagora",
            "Jeep Safari in Erfoud",
            "Jeep Safari in Erg Chibi",
            "Jeep Safari in Mhamid",
            "Jeep Safari in Erg Chigaga",
          ],
        },
        dunesBashing: {
          title: "Dunes Bashing",
          description: "Adrenaline-pumping dune bashing adventures",
          activities: ["Jeep Dune bashing", "Buggy Dune bashing", "Quad Dune bashing", "Motorcycle Dune bashing"],
        },
        desertActivity: {
          title: "Desert Activity",
          description: "Unique desert experiences and cultural activities",
          activities: ["Sandboard in the desert", "Yoga in the desert", "The Dune Climb", "Henna & costume"],
        },
        desertOffRoad: {
          title: "Desert Off Road",
          description: "Off-road adventures through remote desert areas",
          activities: [
            "Camel safari in Merzouga",
            "Camel safari in Zagora",
            "Camel safari in Mhamid",
            "Camel safari in Chegaga",
          ],
        },
      },
    },
    features: {
      title: "Why Choose Us",
      expert: {
        title: "Expert Guides",
        description: "Local guides with deep knowledge of Moroccan culture",
      },
      authentic: {
        title: "Authentic Experiences",
        description: "Genuine cultural immersion and traditional activities",
      },
      comfort: {
        title: "Comfort & Safety",
        description: "Modern amenities with traditional Moroccan hospitality",
      },
    },
    marrakech: {
      title: "Explore Marrakech",
      description:
        "Discover the imperial city of Marrakech with its vibrant souks, stunning architecture, and rich history",
      cta: "Discover Marrakech",
      modal: {
        title: "Marrakech Tours & Activities",
        tours: {
          medina: "Medina Walking Tour",
          gardens: "Majorelle Gardens Visit",
          souks: "Traditional Souks Experience",
          palaces: "Historical Palaces Tour",
        },
      },
    },
    popular: {
      title: "Most Popular Tours",
      tours: {
        sahara: {
          title: "3-Day Sahara Desert Tour",
          description: "Complete desert experience with camel trekking and overnight camping",
          duration: "3 Days / 2 Nights",
          price: "From $299",
        },
        atlas: {
          title: "Atlas Mountains Adventure",
          description: "Hiking and cultural tours in the High Atlas Mountains",
          duration: "2 Days / 1 Night",
          price: "From $199",
        },
        coastal: {
          title: "Coastal Morocco Tour",
          description: "Explore the beautiful Atlantic coast and coastal cities",
          duration: "4 Days / 3 Nights",
          price: "From $399",
        },
      },
      book: "Book Now",
    },
    footer: {
      company: "Moroccan Tourism",
      about: "About Us",
      services: "Our Services",
      contact: "Contact Info",
      follow: "Follow Us",
      rights: "© 2024 Moroccan Tourism. All rights reserved.",
    },
    common: {
      viewActivities: "View Activities",
      closeActivities: "Close Activities",
      bookNow: "Book Now",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      activities: "الأنشطة",
      tours: "الجولات",
      about: "حولنا",
      contact: "اتصل بنا",
      phone: "+1 239 537 5059",
    },
    hero: {
      title: "اكتشف سحر المغرب",
      subtitle: "استمتع بمغامرات الصحراء الأصيلة والجولات الثقافية والرحلات التي لا تُنسى عبر قلب المغرب",
      cta: "ابدأ مغامرتك",
    },
    categories: {
      title: "استكشف فئاتنا",
      subtitle: "اختر من مجموعتنا الواسعة من التجارب المغربية الأصيلة",
      items: {
        desertSafaris: {
          title: "رحلات الصحراء",
          description: "استكشف الصحراء الكبرى مع مرشدينا الخبراء",
          activities: [
            "رحلة الصحراء من مراكش",
            "ركوب الدراجات الرباعية في مراكش",
            "ركوب الجمال في مراكش",
            "عرض العشاء في مراكش",
            "جولة مراكش السياحية",
            "ركوب الخيل في مراكش",
            "ركوب الكواد في مراكش",
            "جولات يومية من مراكش",
          ],
        },
        camelRide: {
          title: "ركوب الجمال",
          description: "رحلات الجمال التقليدية عبر الكثبان الرملية الذهبية",
          activities: [
            "ركوب الجمال في مرزوقة",
            "ركوب الجمال في زاكورة",
            "ركوب الجمال في محاميد",
            "ركوب الجمال في شقاقة",
          ],
        },
        overnightCamp: {
          title: "مخيم الصحراء الليلي",
          description: "نم تحت النجوم في مخيمات بربرية أصيلة",
          activities: ["مخيم الصحراء الليلي", "مخيم البدو", "مخيم خاص", "مخيم متنقل", "مخيم فاخر"],
        },
        jeepSafaris: {
          title: "رحلات الجيب",
          description: "مغامرات مثيرة بسيارات الدفع الرباعي عبر المناظر الصحراوية",
          activities: [
            "رحلة الجيب في مرزوقة",
            "رحلة الجيب في زاكورة",
            "رحلة الجيب في أرفود",
            "رحلة الجيب في عرق الشبي",
            "رحلة الجيب في محاميد",
            "رحلة الجيب في عرق الشقاقة",
          ],
        },
        dunesBashing: {
          title: "تحطيم الكثبان",
          description: "مغامرات تحطيم الكثبان المثيرة للأدرينالين",
          activities: [
            "تحطيم الكثبان بالجيب",
            "تحطيم الكثبان بالدراجة الرباعية",
            "تحطيم الكثبان بالكواد",
            "تحطيم الكثبان بالدراجة النارية",
          ],
        },
        desertActivity: {
          title: "أنشطة الصحراء",
          description: "تجارب صحراوية فريدة وأنشطة ثقافية",
          activities: [
            "التزلج على الرمال في الصحراء",
            "اليوغا في الصحراء",
            "تسلق الكثبان",
            "الحناء والأزياء التقليدية",
          ],
        },
        desertOffRoad: {
          title: "الطرق الوعرة الصحراوية",
          description: "مغامرات الطرق الوعرة عبر المناطق الصحراوية النائية",
          activities: [
            "رحلة الجمال في مرزوقة",
            "رحلة الجمال في زاكورة",
            "رحلة الجمال في محاميد",
            "رحلة الجمال في شقاقة",
          ],
        },
      },
    },
    features: {
      title: "لماذا تختارنا",
      expert: {
        title: "مرشدون خبراء",
        description: "مرشدون محليون بمعرفة عميقة بالثقافة المغربية",
      },
      authentic: {
        title: "تجارب أصيلة",
        description: "انغماس ثقافي حقيقي وأنشطة تقليدية",
      },
      comfort: {
        title: "الراحة والأمان",
        description: "وسائل راحة حديثة مع الضيافة المغربية التقليدية",
      },
    },
    marrakech: {
      title: "استكشف مراكش",
      description:
        "اكتشف المدينة الإمبراطورية مراكش بأسواقها النابضة بالحياة وهندستها المعمارية المذهلة وتاريخها الغني",
      cta: "اكتشف مراكش",
      modal: {
        title: "جولات وأنشطة مراكش",
        tours: {
          medina: "جولة سيرًا في المدينة القديمة",
          gardens: "زيارة حدائق ماجوريل",
          souks: "تجربة الأسواق التقليدية",
          palaces: "جولة القصور التاريخية",
        },
      },
    },
    popular: {
      title: "الجولات الأكثر شعبية",
      tours: {
        sahara: {
          title: "جولة الصحراء 3 أيام",
          description: "تجربة صحراوية كاملة مع رحلة الجمال والتخييم الليلي",
          duration: "3 أيام / ليلتان",
          price: "من 299 دولار",
        },
        atlas: {
          title: "مغامرة جبال الأطلس",
          description: "رحلات المشي والجولات الثقافية في جبال الأطلس الكبير",
          duration: "يومان / ليلة واحدة",
          price: "من 199 دولار",
        },
        coastal: {
          title: "جولة المغرب الساحلي",
          description: "استكشف الساحل الأطلسي الجميل والمدن الساحلية",
          duration: "4 أيام / 3 ليال",
          price: "من 399 دولار",
        },
      },
      book: "احجز الآن",
    },
    footer: {
      company: "السياحة المغربية",
      about: "حولنا",
      services: "خدماتنا",
      contact: "معلومات الاتصال",
      follow: "تابعنا",
      rights: "© 2024 السياحة المغربية. جميع الحقوق محفوظة.",
    },
    common: {
      viewActivities: "عرض الأنشطة",
      closeActivities: "إغلاق الأنشطة",
      bookNow: "احجز الآن",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      activities: "Actividades",
      tours: "Tours",
      about: "Acerca de",
      contact: "Contacto",
      phone: "+1 239 537 5059",
    },
    hero: {
      title: "Descubre la Magia de Marruecos",
      subtitle:
        "Experimenta auténticas aventuras en el desierto, tours culturales y viajes inolvidables por el corazón de Marruecos",
      cta: "Comienza tu Aventura",
    },
    categories: {
      title: "Explora Nuestras Categorías",
      subtitle: "Elige de nuestra amplia gama de experiencias marroquíes auténticas",
      items: {
        desertSafaris: {
          title: "Safaris en el Desierto",
          description: "Experimenta el vasto Desierto del Sahara con nuestros guías expertos",
          activities: [
            "Safari en el desierto desde Marrakech",
            "Paseo en buggy en Marrakech",
            "Paseo en camello en Marrakech",
            "Espectáculo con cena en Marrakech",
            "Turismo en Marrakech",
            "Paseo a caballo en Marrakech",
            "Paseo en quad en Marrakech",
            "Tours de día desde Marrakech",
          ],
        },
        camelRide: {
          title: "Paseo en Camello",
          description: "Paseos tradicionales en camello por dunas de arena dorada",
          activities: [
            "Paseo en camello en Merzouga",
            "Paseo en camello en Zagora",
            "Paseo en camello en Mhamid",
            "Paseo en camello en Chegaga",
          ],
        },
        overnightCamp: {
          title: "Campamento Nocturno en el Desierto",
          description: "Duerme bajo las estrellas en auténticos campamentos bereberes",
          activities: [
            "Campamento Nocturno en el Desierto",
            "Campamento Nómada",
            "Campamento Privado",
            "Campamento Móvil",
            "Campamento de Lujo",
          ],
        },
        jeepSafaris: {
          title: "Safaris en Jeep",
          description: "Emocionantes aventuras en 4x4 por paisajes desérticos",
          activities: [
            "Safari en Jeep en Merzouga",
            "Safari en Jeep en Zagora",
            "Safari en Jeep en Erfoud",
            "Safari en Jeep en Erg Chibi",
            "Safari en Jeep en Mhamid",
            "Safari en Jeep en Erg Chigaga",
          ],
        },
        dunesBashing: {
          title: "Golpeo de Dunas",
          description: "Aventuras de golpeo de dunas llenas de adrenalina",
          activities: [
            "Golpeo de dunas en Jeep",
            "Golpeo de dunas en Buggy",
            "Golpeo de dunas en Quad",
            "Golpeo de dunas en Motocicleta",
          ],
        },
        desertActivity: {
          title: "Actividad en el Desierto",
          description: "Experiencias únicas en el desierto y actividades culturales",
          activities: [
            "Sandboard en el desierto",
            "Yoga en el desierto",
            "Escalada de dunas",
            "Henna y trajes tradicionales",
          ],
        },
        desertOffRoad: {
          title: "Todoterreno en el Desierto",
          description: "Aventuras todoterreno por áreas desérticas remotas",
          activities: [
            "Safari en camello en Merzouga",
            "Safari en camello en Zagora",
            "Safari en camello en Mhamid",
            "Safari en camello en Chegaga",
          ],
        },
      },
    },
    features: {
      title: "Por Qué Elegirnos",
      expert: {
        title: "Guías Expertos",
        description: "Guías locales con profundo conocimiento de la cultura marroquí",
      },
      authentic: {
        title: "Experiencias Auténticas",
        description: "Inmersión cultural genuina y actividades tradicionales",
      },
      comfort: {
        title: "Comodidad y Seguridad",
        description: "Comodidades modernas con hospitalidad marroquí tradicional",
      },
    },
    marrakech: {
      title: "Explora Marrakech",
      description:
        "Descubre la ciudad imperial de Marrakech con sus vibrantes souks, arquitectura impresionante e historia rica",
      cta: "Descubre Marrakech",
      modal: {
        title: "Tours y Actividades de Marrakech",
        tours: {
          medina: "Tour a Pie por la Medina",
          gardens: "Visita a los Jardines Majorelle",
          souks: "Experiencia en Zocos Tradicionales",
          palaces: "Tour de Palacios Históricos",
        },
      },
    },
    popular: {
      title: "Tours Más Populares",
      tours: {
        sahara: {
          title: "Tour del Desierto del Sahara 3 Días",
          description: "Experiencia completa del desierto con trekking en camello y campamento nocturno",
          duration: "3 Días / 2 Noches",
          price: "Desde $299",
        },
        atlas: {
          title: "Aventura en las Montañas del Atlas",
          description: "Senderismo y tours culturales en las Montañas del Alto Atlas",
          duration: "2 Días / 1 Noche",
          price: "Desde $199",
        },
        coastal: {
          title: "Tour del Marruecos Costero",
          description: "Explora la hermosa costa atlántica y ciudades costeras",
          duration: "4 Días / 3 Noches",
          price: "Desde $399",
        },
      },
      book: "Reservar Ahora",
    },
    footer: {
      company: "Turismo Marroquí",
      about: "Acerca de Nosotros",
      services: "Nuestros Servicios",
      contact: "Información de Contacto",
      follow: "Síguenos",
      rights: "© 2024 Turismo Marroquí. Todos los derechos reservados.",
    },
    common: {
      viewActivities: "Ver Actividades",
      closeActivities: "Cerrar Actividades",
      bookNow: "Reservar Ahora",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      activities: "Aktivitäten",
      tours: "Touren",
      about: "Über uns",
      contact: "Kontakt",
      phone: "+1 239 537 5059",
    },
    hero: {
      title: "Entdecke die Magie Marokkos",
      subtitle: "Erlebe authentische Wüstenabenteuer, Kulturtouren und unvergessliche Reisen durch das Herz Marokkos",
      cta: "Starte dein Abenteuer",
    },
    categories: {
      title: "Entdecke Unsere Kategorien",
      subtitle: "Wähle aus unserem breiten Angebot authentischer marokkanischer Erfahrungen",
      items: {
        desertSafaris: {
          title: "Wüstensafaris",
          description: "Erlebe die weite Sahara-Wüste mit unseren erfahrenen Führern",
          activities: [
            "Wüstensafari von Marrakesch",
            "Buggy-Fahren in Marrakesch",
            "Kamelritt in Marrakesch",
            "Dinner-Show in Marrakesch",
            "Marrakesch Sightseeing",
            "Reiten in Marrakesch",
            "Quad-Fahren in Marrakesch",
            "Tagestouren von Marrakesch",
          ],
        },
        camelRide: {
          title: "Kamelritt",
          description: "Traditionelle Kamelritte durch goldene Sanddünen",
          activities: ["Kamelritt in Merzouga", "Kamelritt in Zagora", "Kamelritt in Mhamid", "Kamelritt in Chegaga"],
        },
        overnightCamp: {
          title: "Übernachtung im Wüstencamp",
          description: "Schlafe unter den Sternen in authentischen Berber-Camps",
          activities: ["Übernachtung im Wüstencamp", "Nomaden-Camp", "Privates Camp", "Mobiles Camp", "Luxus-Camp"],
        },
        jeepSafaris: {
          title: "Jeep-Safaris",
          description: "Aufregende 4x4-Abenteuer durch Wüstenlandschaften",
          activities: [
            "Jeep-Safari in Merzouga",
            "Jeep-Safari in Zagora",
            "Jeep-Safari in Erfoud",
            "Jeep-Safari in Erg Chibi",
            "Jeep-Safari in Mhamid",
            "Jeep-Safari in Erg Chigaga",
          ],
        },
        dunesBashing: {
          title: "Dünen-Bashing",
          description: "Adrenalingeladene Dünen-Bashing-Abenteuer",
          activities: ["Jeep Dünen-Bashing", "Buggy Dünen-Bashing", "Quad Dünen-Bashing", "Motorrad Dünen-Bashing"],
        },
        desertActivity: {
          title: "Wüstenaktivität",
          description: "Einzigartige Wüstenerfahrungen und kulturelle Aktivitäten",
          activities: ["Sandboarding in der Wüste", "Yoga in der Wüste", "Dünen-Klettern", "Henna & Kostüme"],
        },
        desertOffRoad: {
          title: "Wüsten-Offroad",
          description: "Offroad-Abenteuer durch abgelegene Wüstengebiete",
          activities: [
            "Kamel-Safari in Merzouga",
            "Kamel-Safari in Zagora",
            "Kamel-Safari in Mhamid",
            "Kamel-Safari in Chegaga",
          ],
        },
      },
    },
    features: {
      title: "Warum uns wählen",
      expert: {
        title: "Erfahrene Führer",
        description: "Lokale Führer mit tiefem Wissen über die marokkanische Kultur",
      },
      authentic: {
        title: "Authentische Erfahrungen",
        description: "Echtes kulturelles Eintauchen und traditionelle Aktivitäten",
      },
      comfort: {
        title: "Komfort & Sicherheit",
        description: "Moderne Annehmlichkeiten mit traditioneller marokkanischer Gastfreundschaft",
      },
    },
    marrakech: {
      title: "Erkunde Marrakesch",
      description:
        "Entdecke die Kaiserstadt Marrakesch mit ihren lebendigen Souks, atemberaubender Architektur und reicher Geschichte",
      cta: "Entdecke Marrakesch",
      modal: {
        title: "Marrakesch Touren & Aktivitäten",
        tours: {
          medina: "Medina Rundgang",
          gardens: "Majorelle Gärten Besuch",
          souks: "Traditionelle Souks Erfahrung",
          palaces: "Historische Paläste Tour",
        },
      },
    },
    popular: {
      title: "Beliebteste Touren",
      tours: {
        sahara: {
          title: "3-Tage Sahara Wüstentour",
          description: "Komplette Wüstenerfahrung mit Kameltrekking und Übernachtung im Camp",
          duration: "3 Tage / 2 Nächte",
          price: "Ab $299",
        },
        atlas: {
          title: "Atlas Gebirge Abenteuer",
          description: "Wandern und Kulturtouren im Hohen Atlas Gebirge",
          duration: "2 Tage / 1 Nacht",
          price: "Ab $199",
        },
        coastal: {
          title: "Küsten-Marokko Tour",
          description: "Erkunde die wunderschöne Atlantikküste und Küstenstädte",
          duration: "4 Tage / 3 Nächte",
          price: "Ab $399",
        },
      },
      book: "Jetzt Buchen",
    },
    footer: {
      company: "Marokkanischer Tourismus",
      about: "Über Uns",
      services: "Unsere Dienstleistungen",
      contact: "Kontaktinformationen",
      follow: "Folge Uns",
      rights: "© 2024 Marokkanischer Tourismus. Alle Rechte vorbehalten.",
    },
    common: {
      viewActivities: "Aktivitäten anzeigen",
      closeActivities: "Aktivitäten schließen",
      bookNow: "Jetzt Buchen",
    },
  },
}

export const getTranslation = (language: Language): Translations => {
  return translations[language] || translations.en
}

export const isRTL = (language: Language): boolean => {
  return language === "ar"
}

export type Project = {
 title: string; category: string; description: string; image: string; tags: string[];
 categories: string[]; githubUrl?: string; demoUrl?: string; details?: string; detailHref?: string; illustration?: boolean; stockPhoto?: boolean; imageAlt?: string;
};
export const projectCategories = ["All", "Web App", "Mobile App", "Backend", "Website", "Booking Platform", "Mobile Game", "Healthcare Software", "Enterprise Software", "AI/Research"] as const;
export const projects: Project[] = [
  {
    "title": "Professional Laboratory Information System (LIS)",
    "category": "Healthcare Software",
    "description": "Independently developed healthcare software for clinical and diagnostic laboratories in Sri Lanka, connecting patient registration, orders, specimens, analyzer integration, clinical approval and PDF reporting.",
    "image": "/images/lis-project-photo.webp",
    "tags": [
      "C#",
      "ASP.NET Core / .NET 9",
      "SQL Server",
      "Dapper",
      "HL7 / ASTM"
    ],
    "categories": [
      "Healthcare Software",
      "Enterprise Software",
      "Backend"
    ],
    "details": "Architecture, backend APIs, SQL Server persistence, transactions, concurrency management, role-based access and laboratory integration. Ongoing independent development since January 2026.",
    "detailHref": "#lis",
    "stockPhoto": true,
    "imageAlt": "Laboratory professionals working beside a microscope and specimen tubes in a clean clinical laboratory; illustrative stock photograph."
  },
  {
    "title": "IntelliX – Real-Time Intelligent Road Safety Monitoring System",
    "category": "AI/Research",
    "description": "Collaborative final-year research into computer-vision accident detection, incident verification and emergency response prioritization.",
    "image": "/images/intellix-project-photo.webp",
    "tags": [
      "Python",
      "YOLOv11",
      "Computer Vision",
      "Machine Learning",
      "GPS / SOS"
    ],
    "categories": [
      "AI/Research"
    ],
    "githubUrl": "https://github.com/DinuthRashmika/Road_Safety_Monitoring-_System",
    "details": "My contributions include YOLOv11 accident detection, parallel fire/smoke verification, six-parameter triage and GPS-enabled SOS alerts. June 2025–June 2026.",
    "detailHref": "#research",
    "stockPhoto": true,
    "imageAlt": "Aerial photograph of vehicles moving through a highway interchange and signal-controlled urban roads; illustrative stock photograph."
  },
  {
    "title": "Restaurant Management System",
    "category": "Enterprise Software",
    "description": "Restaurant operations, reservations and order management through a Spring Boot backend, RESTful APIs and role-based access.",
    "image": "/images/restaurant-project-photo.webp",
    "tags": [
      "Java",
      "Spring Boot",
      "MongoDB",
      "Docker",
      "Azure Container Apps"
    ],
    "categories": [
      "Enterprise Software",
      "Backend",
      "Web App"
    ],
    "githubUrl": "https://github.com/DinuthRashmika/Restaurant-System",
    "details": "Contributed backend services and secure REST APIs, with Docker containerization and Azure Container Apps delivery. Separate repository from the original Online Food Ordering / Fast-Food project.",
    "stockPhoto": true,
    "imageAlt": "Restaurant server presenting a handheld point-of-sale device to guests at a table; illustrative stock photograph."
  },
  {
    "title": "Taxi App",
    "category": "Mobile App",
    "description": "Full-featured taxi booking app with real-time tracking, driver matching, and payment integration.",
    "image": "/images/taxi-app-real.png",
    "githubUrl": "https://github.com/DinuthRashmika/Taxi_K",
    "tags": [
      "React Native",
      "Node.js",
      "MongoDB"
    ],
    "categories": [
      "Mobile App"
    ]
  },
  {
    "title": "Online Food Ordering",
    "category": "Web App",
    "description": "Complete food delivery platform with restaurant management, order tracking, and secure payment.",
    "image": "/images/food-ordering-real.png",
    "githubUrl": "https://github.com/DinuthRashmika/Fast-Food",
    "tags": [
      "React",
      "Spring Boot",
      "MongoDB"
    ],
    "categories": [
      "Web App"
    ]
  },
  {
    "title": "Eco Graw",
    "category": "Mobile App",
    "description": "Sustainable agriculture app promoting eco-friendly farming with real-time monitoring.",
    "image": "/images/eco-graw-real.png",
    "githubUrl": "https://github.com/kavishka286/EcoApp",
    "tags": [
      "React Native",
      "Firebase"
    ],
    "categories": [
      "Mobile App"
    ]
  },
  {
    "title": "Simple Game",
    "category": "Mobile Game",
    "description": "Interactive mobile game with engaging gameplay mechanics and smooth UX design.",
    "image": "/images/simple-game-real.png",
    "githubUrl": "https://github.com/kavishka286/Game-Mad",
    "tags": [
      "Kotlin"
    ],
    "categories": [
      "Mobile Game"
    ]
  },
  {
    "title": "Fabric Management System",
    "category": "Web App",
    "description": "Comprehensive system for managing fabric inventory, orders, and textile business operations.",
    "image": "/images/fabric-management-real.png",
    "githubUrl": "https://github.com/kavishka286/Fammy-",
    "tags": [
      "React",
      "Node.js",
      "MongoDB",
      "Express.js"
    ],
    "categories": [
      "Web App"
    ]
  },
  {
    "title": "Medicare System",
    "category": "Web App",
    "description": "Healthcare management platform for patient records, appointments, and medical data.",
    "image": "/images/medicare-system-real.png",
    "githubUrl": "https://github.com/kavishka286/Medicare",
    "tags": [
      "React",
      "Node.js",
      "MongoDB",
      "Express.js"
    ],
    "categories": [
      "Web App",
      "Healthcare Software"
    ]
  },
  {
    "title": "Eco Pro",
    "category": "Website",
    "description": "Modern agricultural website promoting sustainable farming and eco-friendly solutions.",
    "image": "/images/eco-pro-real.png",
    "githubUrl": "https://github.com/Dushxn/EcoPro",
    "tags": [
      "React",
      "MongoDB",
      "Express.js",
      "Node.js"
    ],
    "categories": [
      "Website"
    ]
  },
  {
    "title": "Finance Management",
    "category": "Backend",
    "description": "Robust API for financial data management, transaction processing, and secure authentication.",
    "image": "/images/finance-management-real.png",
    "githubUrl": "https://github.com/kavishka286/Finance-management-system",
    "tags": [
      "Node.js",
      "Express.js",
      "REST API",
      "Auth"
    ],
    "categories": [
      "Backend"
    ]
  },
  {
    "title": "Online Banking System",
    "category": "Web App",
    "description": "Secure banking platform with transaction management, account services, and financial operations.",
    "image": "/images/banking-system-real.png",
    "githubUrl": "https://github.com/kavishka286/Online_banking_system",
    "tags": [
      "Java",
      "SQL"
    ],
    "categories": [
      "Web App"
    ]
  },
  {
    "title": "EVCS Booking Platform",
    "category": "Booking Platform",
    "description": "Mobile and web app for booking EV charging stations with real-time availability.",
    "image": "/images/car.jpg",
    "githubUrl": "https://github.com/DinuthRashmika/Evcs-booking-platform",
    "tags": [
      "React",
      "C#",
      "Kotlin",
      "MongoDB"
    ],
    "categories": [
      "Booking Platform"
    ]
  }
];

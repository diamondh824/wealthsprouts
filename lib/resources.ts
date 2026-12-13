export const directoryGroups = [
  "Louisiana Academic Resources",
  "National Learning Resources",
  "Math Learning Websites",
  "Homework Help",
  "Interactive Learning Tools",
  "Subject-Specific Resources",
] as const

export const hubCategories = [
  "Math & Academic Learning Resources",
  "The Math Behind the Money",
  "Financial Education Resources",
  "Workforce Readiness Resources",
  "Louisiana Learning Resources",
  "National Learning Resources",
] as const

export type DirectoryGroup = (typeof directoryGroups)[number]
export type HubCategory = (typeof hubCategories)[number]

export type Resource = {
  title: string
  provider: string
  description: string
  audience?: string
  cost?: "Free" | "Free for Louisiana residents"
  href: string
  external: boolean
  status?: "In Development" | "Coming Soon"
  directory?: DirectoryGroup[]
  hub: HubCategory[]
}

export const resources: Resource[] = [
  {
    title: "Grade-Level Math Reference Guides",
    provider: "The Earning Curve",
    description:
      "Planned reference guides organized by grade level, with topic explanations, visual references, and worked examples students can return to.",
    audience: "Students and families",
    href: "/math-academic-learning#reference-guides",
    external: false,
    status: "In Development",
    hub: ["Math & Academic Learning Resources"],
  },
  {
    title: "Downloadable Math Learning Resources",
    provider: "The Earning Curve",
    description:
      "Planned reference sheets, practice materials, and printable learning tools for reviewing and practicing math concepts.",
    audience: "Students and families",
    href: "/math-academic-learning#downloadable-resources",
    external: false,
    status: "In Development",
    hub: ["Math & Academic Learning Resources"],
  },
  {
    title: "The Math Behind the Money Video Series",
    provider: "The Earning Curve",
    description:
      "An educational video series exploring the math behind paychecks, savings, spending, credit, cars, housing, taxes, and business.",
    audience: "Students",
    href: "/math-academic-learning#math-behind-the-money",
    external: false,
    status: "Coming Soon",
    hub: ["The Math Behind the Money"],
  },
  {
    title: "Homework Louisiana",
    provider: "State Library of Louisiana",
    description:
      "Live online tutoring and homework help with vetted tutors in a wide range of subjects, plus test preparation support.",
    audience: "K\u201312 students, college students, and adult learners in Louisiana",
    cost: "Free for Louisiana residents",
    href: "https://www.homeworkla.org",
    external: true,
    directory: ["Louisiana Academic Resources", "Homework Help"],
    hub: ["Louisiana Learning Resources", "Math & Academic Learning Resources"],
  },
  {
    title: "Louisiana Department of Education",
    provider: "Louisiana Department of Education",
    description:
      "Statewide information for families, including at-home literacy and math activities, state testing guides, and school search tools.",
    audience: "Louisiana students and families",
    href: "https://doe.louisiana.gov",
    external: true,
    directory: ["Louisiana Academic Resources"],
    hub: ["Louisiana Learning Resources"],
  },
  {
    title: "State Library of Louisiana",
    provider: "State Library of Louisiana",
    description: "Statewide library services and online learning resources available to Louisiana residents.",
    audience: "Louisiana residents",
    href: "https://www.state.lib.la.us",
    external: true,
    directory: ["Louisiana Academic Resources"],
    hub: ["Louisiana Learning Resources"],
  },
  {
    title: "Louisiana Workforce Commission",
    provider: "State of Louisiana",
    description: "Job search tools, career resources, and workforce services for Louisiana job seekers.",
    audience: "Louisiana job seekers",
    href: "https://www.laworks.net",
    external: true,
    hub: ["Louisiana Learning Resources", "Workforce Readiness Resources"],
  },
  {
    title: "Khan Academy",
    provider: "Khan Academy",
    description: "Practice exercises and instructional videos in math, science, and other subjects, organized by course and grade.",
    audience: "Grades K\u201312 and beyond",
    cost: "Free",
    href: "https://www.khanacademy.org",
    external: true,
    directory: ["Math Learning Websites", "National Learning Resources"],
    hub: ["Math & Academic Learning Resources", "National Learning Resources"],
  },
  {
    title: "PBS LearningMedia",
    provider: "PBS",
    description: "Videos, interactives, and lesson materials across subjects, searchable by grade and topic.",
    audience: "PreK\u201312 students and educators",
    cost: "Free",
    href: "https://www.pbslearningmedia.org",
    external: true,
    directory: ["National Learning Resources"],
    hub: ["National Learning Resources"],
  },
  {
    title: "Math is Fun",
    provider: "Math is Fun",
    description: "Plain-language explanations of math topics with examples, illustrations, and practice questions.",
    audience: "Elementary through high school",
    href: "https://www.mathsisfun.com",
    external: true,
    directory: ["Math Learning Websites"],
    hub: ["Math & Academic Learning Resources"],
  },
  {
    title: "Desmos Graphing Calculator",
    provider: "Desmos",
    description: "An online graphing calculator for plotting functions, exploring equations, and visualizing data.",
    audience: "Middle school through college",
    cost: "Free",
    href: "https://www.desmos.com/calculator",
    external: true,
    directory: ["Interactive Learning Tools"],
    hub: ["Math & Academic Learning Resources"],
  },
  {
    title: "GeoGebra",
    provider: "GeoGebra",
    description: "Interactive math apps for geometry, algebra, graphing, and statistics.",
    audience: "Middle school through college",
    cost: "Free",
    href: "https://www.geogebra.org",
    external: true,
    directory: ["Interactive Learning Tools"],
    hub: ["Math & Academic Learning Resources"],
  },
  {
    title: "PhET Interactive Simulations",
    provider: "University of Colorado Boulder",
    description: "Interactive simulations for exploring math and science concepts through hands-on experimentation.",
    audience: "Elementary through college",
    cost: "Free",
    href: "https://phet.colorado.edu",
    external: true,
    directory: ["Interactive Learning Tools"],
    hub: ["Math & Academic Learning Resources", "National Learning Resources"],
  },
  {
    title: "Purdue Online Writing Lab (OWL)",
    provider: "Purdue University",
    description: "Guides on writing, grammar, research, and citation styles for academic and professional writing.",
    audience: "Middle school through college",
    cost: "Free",
    href: "https://owl.purdue.edu",
    external: true,
    directory: ["Subject-Specific Resources", "Homework Help"],
    hub: ["National Learning Resources"],
  },
  {
    title: "NASA STEM Learning Resources",
    provider: "NASA",
    description: "Science, technology, engineering, and math activities and lessons connected to NASA missions.",
    audience: "K\u201312 students and educators",
    cost: "Free",
    href: "https://www.nasa.gov/learning-resources/",
    external: true,
    directory: ["Subject-Specific Resources"],
    hub: ["National Learning Resources"],
  },
  {
    title: "Money Smart for Young People",
    provider: "FDIC",
    description: "Financial education materials covering saving, spending, borrowing, and protecting money.",
    audience: "Grades PreK\u201312, parents, and educators",
    cost: "Free",
    href: "https://www.fdic.gov/consumer-resource-center/money-smart",
    external: true,
    hub: ["Financial Education Resources"],
  },
  {
    title: "Youth Financial Education",
    provider: "Consumer Financial Protection Bureau",
    description: "Activities and tools for building money knowledge, habits, and decision-making skills.",
    audience: "Educators, parents, and young people",
    cost: "Free",
    href: "https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/",
    external: true,
    hub: ["Financial Education Resources"],
  },
  {
    title: "Next Gen Personal Finance",
    provider: "Next Gen Personal Finance",
    description: "Personal finance curriculum, lessons, and activities on budgeting, credit, investing, and careers.",
    audience: "Middle and high school educators and students",
    cost: "Free",
    href: "https://www.ngpf.org",
    external: true,
    hub: ["Financial Education Resources"],
  },
  {
    title: "CareerOneStop",
    provider: "U.S. Department of Labor",
    description: "Career exploration, training search, resume and interview guidance, and job search tools.",
    audience: "Young people and adults exploring careers",
    cost: "Free",
    href: "https://www.careeronestop.org",
    external: true,
    hub: ["Workforce Readiness Resources"],
  },
  {
    title: "My Next Move",
    provider: "U.S. Department of Labor",
    description: "Career exploration by interest, industry, or keyword, with information on skills and education needed.",
    audience: "Students and job seekers",
    cost: "Free",
    href: "https://www.mynextmove.org",
    external: true,
    hub: ["Workforce Readiness Resources"],
  },
]

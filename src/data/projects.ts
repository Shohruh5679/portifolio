export type ProjectCategory = 'Full-Stack' | 'AI / ML' | 'Telegram'
export type ProjectVisual =
  'pos' | 'sofra' | 'teacher' | 'lab' | 'telegram' | 'business'

export interface Project {
  id: string
  title: string
  eyebrow: string
  description: string
  category: ProjectCategory
  technologies: string[]
  features: string[]
  visual: ProjectVisual
  status: 'Project' | 'Experiments' | 'Concept'
  githubUrl?: string
  liveUrl?: string
}

// Add verified repository/demo URLs to the optional fields when available.
export const projects: Project[] = [
  {
    id: 'restaurant-pos',
    title: 'Restaurant POS',
    eyebrow: 'Operations, simplified.',
    description:
      'A Django-based restaurant point-of-sale system for managing tables, food, drinks, orders, employees and receipts.',
    category: 'Full-Stack',
    technologies: ['Python', 'Django', 'PostgreSQL', 'JavaScript'],
    features: [
      '7 tables',
      'Food and drinks',
      'Waiter/admin roles',
      'Orders',
      'Receipts',
      'Weight-based products',
      'Price per kilogram',
      'Stock management',
    ],
    visual: 'pos',
    status: 'Project',
  },
  {
    id: 'sofra-restaurant',
    title: 'Sofra Restaurant',
    eyebrow: 'A better seat at the table.',
    description:
      'Multilingual restaurant platform with menu browsing, ordering and reservations.',
    category: 'Full-Stack',
    technologies: [
      'Python',
      'Django',
      'PostgreSQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    features: [
      'Multilingual interface',
      'Menu browsing',
      'Ordering',
      'Reservations',
    ],
    visual: 'sofra',
    status: 'Project',
  },
  {
    id: 'ai-teacher-xorazm',
    title: 'AI Teacher Xorazm',
    eyebrow: 'Learning, made personal.',
    description:
      'An AI-powered educational concept designed to make learning more personalized and accessible for students.',
    category: 'AI / ML',
    technologies: ['AI', 'Python', 'Web Technologies'],
    features: [
      'Personalized learning concept',
      'Accessible education',
      'AI-assisted student support',
    ],
    visual: 'teacher',
    status: 'Concept',
  },
  {
    id: 'machine-learning-lab',
    title: 'Machine Learning Lab',
    eyebrow: 'Ideas meet experiments.',
    description:
      'A collection of machine learning experiments focused on classical ML algorithms and practical datasets.',
    category: 'AI / ML',
    technologies: ['Python', 'Scikit-learn', 'Machine Learning'],
    features: [
      'KMeans',
      'DBSCAN',
      'PCA',
      'Naive Bayes',
      'SVM',
      'KNN',
      'Random Forest',
      'CIFAR-10',
    ],
    visual: 'lab',
    status: 'Experiments',
  },
  {
    id: 'telegram-web-apps',
    title: 'Telegram Web Apps',
    eyebrow: 'Small apps. Big possibilities.',
    description:
      'Telegram bots and Web Apps built using Python and modern APIs.',
    category: 'Telegram',
    technologies: ['Python', 'aiogram', 'Telegram API', 'HTML', 'JavaScript'],
    features: [
      'Telegram bots',
      'Web Apps',
      'Python integrations',
      'Modern API workflows',
    ],
    visual: 'telegram',
    status: 'Project',
  },
  {
    id: 'ai-business-solutions',
    title: 'AI Business Solutions',
    eyebrow: 'Intelligence with purpose.',
    description:
      'Exploring practical AI concepts for everyday business challenges, from forecasting to automation.',
    category: 'AI / ML',
    technologies: ['AI', 'Python', 'Machine Learning'],
    features: [
      'AI Sales Predictor',
      'AI Finance Assistant',
      'Smart Pricing AI',
      'Smart Inventory',
      'AI Customer Support',
      'OCR Automation',
      'Review Analysis',
      'Computer Vision',
      'Fake Product Detection',
    ],
    visual: 'business',
    status: 'Concept',
  },
]

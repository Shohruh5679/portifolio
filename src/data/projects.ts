import {
  Bot, BrainCircuit, BriefcaseBusiness, Building2, CarFront,
  GraduationCap, MapPinned, Utensils, CloudSun, Globe2, Layers3, Truck
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Project = {
  id: string
  title: string
  category: string
  filter: 'Backend' | 'Frontend' | 'Mobile' | 'AI / ML' | 'Telegram'
  description: string
  stack: string[]
  status: string
  statusTone: 'project' | 'concept' | 'experiment' | 'demo'
  url: string
  demoUrl?: string
  icon: LucideIcon
}

export const projects: Project[] = [
  {
    id: 'restaurant-pos',
    title: 'Restaurant POS',
    category: 'Business software',
    filter: 'Backend',
    description: 'A Django-based point-of-sale project for restaurant operations, including tables, orders, staff roles and receipts.',
    stack: ['Python', 'Django', 'SQLite'],
    status: 'In development',
    statusTone: 'concept',
    url: 'https://github.com/Shohruh5679/restoran_pos',
    icon: Utensils,
  },
  {
    id: 'xiva-taxi',
    title: 'Xiva Taxi',
    category: 'Mobility platform',
    filter: 'Mobile',
    description: 'A local taxi MVP with fare quotes, driver dispatch, ride-state transitions and live GPS/WebSocket updates.',
    stack: ['Django', 'Flutter', 'PostgreSQL'],
    status: 'In development',
    statusTone: 'concept',
    url: 'https://github.com/Shohruh5679/taxi_system',
    icon: CarFront,
  },
  {
    id: 'heritage-voice',
    title: 'Heritage Voice',
    category: 'Cultural tourism',
    filter: 'Mobile',
    description: 'A Khiva heritage pilot with a multilingual monument catalogue, device TTS, QR navigation, tours and local listening history.',
    stack: ['Flutter', 'Dart', 'Supabase'],
    status: 'In development',
    statusTone: 'concept',
    url: 'https://github.com/Shohruh5679/heritage_voise',
    icon: MapPinned,
  },
  {
    id: 'bilim-lms',
    title: 'Bilim — LMS & Billing',
    category: 'Education platform',
    filter: 'Backend',
    description: 'An education management project covering student records, attendance, payment tracking and role-based workflows.',
    stack: ['Django REST', 'Next.js', 'PostgreSQL'],
    status: 'In development',
    statusTone: 'concept',
    url: 'https://github.com/Shohruh5679/LMS_system',
    icon: GraduationCap,
  },
  {
    id: 'karvonboshi',
    title: 'Karvonboshi',
    category: 'Logistics platform',
    filter: 'Backend',
    description: 'A Django logistics MVP with freight and vehicle listings, company membership, deal transitions and private verification documents.',
    stack: ['Django REST', 'PostgreSQL', 'Celery'],
    status: 'In development',
    statusTone: 'concept',
    url: 'https://github.com/Shohruh5679/karvonboshi',
    icon: Truck,
  },
  {
    id: 'wine-classifier',
    title: 'Wine Classifier API',
    category: 'Machine learning',
    filter: 'AI / ML',
    description: 'A machine-learning classification project exposed through a FastAPI service for model inference.',
    stack: ['Python', 'Scikit-learn', 'FastAPI'],
    status: 'Experiment',
    statusTone: 'experiment',
    url: 'https://github.com/Shohruh5679/wine-classifier-fastapi',
    icon: BrainCircuit,
  },
  {
    id: 'xiva-bron',
    title: 'Xiva Bron',
    category: 'Booking interface',
    filter: 'Frontend',
    description: 'A frontend demonstration for discovering local places and exploring a booking-style user experience.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    status: 'Frontend demo',
    statusTone: 'demo',
    url: 'https://github.com/Shohruh5679/booking_system',
    demoUrl: './demos/xiva-bron/index.html',
    icon: Building2,
  },
  {
    id: 'telegram-bots',
    title: 'Telegram Bot Projects',
    category: 'Automation',
    filter: 'Telegram',
    description: 'A collection of Telegram bot experiments for utilities, information access and conversational workflows.',
    stack: ['Python', 'aiogram', 'Telegram API'],
    status: 'Collection',
    statusTone: 'project',
    url: 'https://github.com/Shohruh5679',
    icon: Bot,
  },
  {
    id: 'weather-bot',
    title: 'Weather Bot',
    category: 'Telegram automation',
    filter: 'Telegram',
    description: 'A Telegram bot repository focused on delivering weather information through a chat interface.',
    stack: ['Python', 'aiogram', 'Telegram API'],
    status: 'Experiment',
    statusTone: 'experiment',
    url: 'https://github.com/Shohruh5679/ob-havo-bot',
    icon: CloudSun,
  },
]

export const services = [
  {
    code: '01 / AUTOMATION',
    title: 'Telegram Bots',
    description: 'Bots that help businesses receive requests and organize simple workflows.',
    price: '700,000 UZS',
    icon: Bot,
    features: ['Order and request flows', 'Admin notifications', 'Basic data storage'],
  },
  {
    code: '02 / WEB',
    title: 'Business Websites',
    description: 'Responsive landing pages and small business websites with clear calls to action.',
    price: '650,000 UZS',
    icon: Globe2,
    features: ['Mobile-friendly layout', 'Business information', 'Contact links'],
  },
  {
    code: '03 / BACKEND',
    title: 'Python Backend & API',
    description: 'Backend foundations and API endpoints for web and mobile applications.',
    price: '900,000 UZS',
    icon: BriefcaseBusiness,
    features: ['Django or FastAPI', 'REST API endpoints', 'Database integration'],
  },
  {
    code: '04 / AI',
    title: 'AI API Integration',
    description: 'Connect an existing AI provider to a website, bot or internal workflow.',
    price: '800,000 UZS',
    icon: BrainCircuit,
    features: ['AI API connection', 'Prompt and response flow', 'Basic error handling'],
  },
  {
    code: '05 / DEPLOY',
    title: 'Deployment & Setup',
    description: 'Help prepare a small application for hosting and configure its environment.',
    price: '350,000 UZS',
    icon: Layers3,
    features: ['Environment configuration', 'Basic hosting setup', 'Deployment checks'],
  },
]

import {
  ArrowUpRight,
  BrainCircuit,
  Braces,
  ChartNoAxesCombined,
  Code2,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  MessageSquare,
  Network,
  ScanLine,
  Send,
  Server,
  Sparkles,
  Target,
  Terminal,
  Workflow,
  Wrench,
  Award,
} from 'lucide-react'

const icons = {
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
  location: MapPin,
  focus: Braces,
  student: GraduationCap,
  goal: Target,
  code: Code2,
  server: Server,
  brain: BrainCircuit,
  tools: Wrench,
  automation: Workflow,
  vision: Eye,
  nlp: MessageSquare,
  analytics: ChartNoAxesCombined,
  assistant: Sparkles,
  spark: Sparkles,
  certificate: Award,
  network: Network,
  scan: ScanLine,
  terminal: Terminal,
  arrow: ArrowUpRight,
}

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const Component = icons[name as keyof typeof icons] ?? Sparkles
  return (
    <Component
      size={size}
      strokeWidth={1.65}
      className={className}
      aria-hidden="true"
    />
  )
}

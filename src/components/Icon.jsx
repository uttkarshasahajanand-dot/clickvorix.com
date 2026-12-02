import {
  Search, Share2, Coins, Rocket, Target, Gauge, FlaskConical, Eye, ShieldCheck, Users, Compass, Map,
  Wrench, Zap, TrendingUp, Mail, Clock, MapPin, ArrowRight, Check, Plus, Menu, X, ChevronDown, Sparkles,
  MousePointerClick, Layers, BarChart3, Upload,
} from 'lucide-react'

const map = {
  search: Search, share: Share2, coins: Coins, rocket: Rocket, target: Target, gauge: Gauge, flask: FlaskConical,
  eye: Eye, shield: ShieldCheck, users: Users, compass: Compass, map: Map, wrench: Wrench, zap: Zap,
  trending: TrendingUp, mail: Mail, clock: Clock, pin: MapPin, arrow: ArrowRight, check: Check, plus: Plus,
  menu: Menu, close: X, chevron: ChevronDown, sparkles: Sparkles, click: MousePointerClick, layers: Layers,
  chart: BarChart3, upload: Upload,
}

export default function Icon({ name, className = 'h-5 w-5', ...rest }) {
  const C = map[name] || Sparkles
  return <C className={className} aria-hidden="true" {...rest} />
}

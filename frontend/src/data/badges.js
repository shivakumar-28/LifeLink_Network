import {
  Heart,
  Shield,
  Zap,
  Crown,
  Sparkles,
  Droplets,
  Moon,
  Timer,
  Users,
  Award,
  Brain,
  Star,
} from 'lucide-react'

export const badges = [
  { id: 'first-saver', name: 'First Saver', description: 'Completed your first donation', icon: Heart, color: 'from-red-500 to-rose-500', unlocked: true },
  { id: 'lifeline-hero', name: 'Lifeline Hero', description: 'Saved 5+ lives through donations', icon: Shield, color: 'from-blue-500 to-cyan-500', unlocked: true },
  { id: 'emergency-responder', name: 'Emergency Responder', description: 'Responded to 3 emergency requests', icon: Zap, color: 'from-orange-500 to-red-500', unlocked: true },
  { id: 'platinum-donor', name: 'Platinum Donor', description: '10+ successful donations', icon: Crown, color: 'from-slate-400 to-slate-600', unlocked: false },
  { id: 'organ-hope', name: 'Organ Hope Guardian', description: 'Registered as organ donor', icon: Sparkles, color: 'from-purple-500 to-violet-600', unlocked: true },
  { id: 'rare-blood', name: 'Rare Blood Champion', description: 'Donated rare blood type', icon: Droplets, color: 'from-rose-600 to-red-700', unlocked: false },
  { id: 'night-guardian', name: 'Night Guardian', description: 'Available for night emergencies', icon: Moon, color: 'from-indigo-500 to-purple-600', unlocked: true },
  { id: 'rapid-responder', name: 'Rapid Responder', description: 'Average response under 15 min', icon: Timer, color: 'from-amber-500 to-orange-500', unlocked: true },
  { id: 'community-hero', name: 'Community Hero', description: 'Referred 10+ new donors', icon: Users, color: 'from-emerald-500 to-teal-500', unlocked: false },
  { id: 'golden-heart', name: 'Golden Heart', description: '1 year of consistent donations', icon: Award, color: 'from-yellow-400 to-amber-500', unlocked: false },
  { id: 'ai-match', name: 'AI Match Elite', description: 'Top AI compatibility score', icon: Brain, color: 'from-violet-500 to-fuchsia-500', unlocked: true },
  { id: 'legend', name: 'Life Saver Legend', description: 'Saved 25+ lives — legendary status', icon: Star, color: 'from-red-600 via-amber-500 to-yellow-400', unlocked: false },
]

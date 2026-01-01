'use client'

import { MapPin, Users, Briefcase } from 'lucide-react'

interface BottomNavProps {
  activeTab: 'map' | 'convoy' | 'kitbag'
  onTabChange: (tab: 'map' | 'convoy' | 'kitbag') => void
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-scottish-navy border-t-2 border-beer-gold z-50">
      <div className="flex justify-around items-center h-16">
        <button
          onClick={() => onTabChange('map')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'map'
              ? 'text-beer-gold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <MapPin size={24} />
          <span className="text-xs mt-1 font-medium">Swally Map</span>
        </button>
        
        <button
          onClick={() => onTabChange('convoy')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'convoy'
              ? 'text-beer-gold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Users size={24} />
          <span className="text-xs mt-1 font-medium">The Convoy</span>
        </button>
        
        <button
          onClick={() => onTabChange('kitbag')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
            activeTab === 'kitbag'
              ? 'text-beer-gold'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Briefcase size={24} />
          <span className="text-xs mt-1 font-medium">Kit Bag</span>
        </button>
      </div>
    </nav>
  )
}


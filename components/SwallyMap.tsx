'use client'

import { useEffect, useState } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { MapPin, Star, X } from 'lucide-react'

interface Pub {
  id: string
  name: string
  address: string
  city: string
  latitude: number
  longitude: number
  tartan_rating: number
}

export default function SwallyMap() {
  const [pubs, setPubs] = useState<Pub[]>([])
  const [selectedPub, setSelectedPub] = useState<Pub | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createSupabaseClient()

  useEffect(() => {
    loadPubs()
  }, [])

  const loadPubs = async () => {
    const { data, error } = await supabase
      .from('pubs')
      .select('*')
      .order('city', { ascending: true })

    if (error) {
      console.error('Error loading pubs:', error)
    } else {
      setPubs(data || [])
    }
    setLoading(false)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'fill-beer-gold text-beer-gold' : 'text-white/30'}
      />
    ))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-beer-gold">Loading pubs...</div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-beer-gold mb-2">The Swally Map</h1>
        <p className="text-white/80">
          Find the best pubs in Boston and Miami
        </p>
      </div>

      {/* Simple map representation - using a list view for mobile */}
      <div className="space-y-3">
        {pubs.map((pub) => (
          <div
            key={pub.id}
            onClick={() => setSelectedPub(pub)}
            className="bg-white/10 border border-white/20 rounded-lg p-4 cursor-pointer hover:bg-white/15 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={18} className="text-beer-gold" />
                  <h3 className="font-bold text-white">{pub.name}</h3>
                </div>
                <p className="text-white/70 text-sm mb-2">{pub.address}</p>
                <p className="text-white/60 text-xs mb-2">{pub.city}</p>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-white/80 mr-1">Tartan Rating:</span>
                  {renderStars(pub.tartan_rating)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pub Detail Modal */}
      {selectedPub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-scottish-navy border-2 border-beer-gold rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-beer-gold">{selectedPub.name}</h2>
              <button
                onClick={() => setSelectedPub(null)}
                className="text-white/60 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-3 text-white">
              <div>
                <p className="text-sm text-white/60 mb-1">Address</p>
                <p>{selectedPub.address}</p>
              </div>
              
              <div>
                <p className="text-sm text-white/60 mb-1">City</p>
                <p>{selectedPub.city}</p>
              </div>
              
              <div>
                <p className="text-sm text-white/60 mb-1">Tartan Rating</p>
                <div className="flex items-center gap-1">
                  {renderStars(selectedPub.tartan_rating)}
                  <span className="ml-2 text-sm">({selectedPub.tartan_rating}/5)</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedPub(null)}
              className="mt-6 w-full bg-beer-gold text-scottish-navy font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}


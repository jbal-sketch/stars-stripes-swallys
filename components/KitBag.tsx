'use client'

import { Music, Info } from 'lucide-react'

export default function KitBag() {
  const handleSpotifyClick = () => {
    window.open('https://spotify.com', '_blank')
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-beer-gold mb-2">The Kit Bag</h1>
        <p className="text-white/80">
          Utilities and information for your journey
        </p>
      </div>

      {/* Spotify Playlist Section */}
      <section className="bg-white/10 border border-white/20 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Music className="text-beer-gold" size={24} />
          <h2 className="text-xl font-bold text-white">The 1,500 Mile Anthem</h2>
        </div>
        
        <button
          onClick={handleSpotifyClick}
          className="w-full bg-spotify-green hover:bg-green-600 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors shadow-lg"
        >
          <Music size={24} />
          <span>🔊 Play the Convoy Playlist on Spotify</span>
        </button>
      </section>

      {/* About Section */}
      <section className="bg-white/10 border border-white/20 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Info className="text-beer-gold" size={24} />
          <h2 className="text-xl font-bold text-white">About the App</h2>
        </div>
        
        <div className="text-white/90 leading-relaxed space-y-3">
          <p>
            Welcome to the <span className="font-bold text-beer-gold">1,500 Mile March</span>. The Proclaimers said they&apos;d walk 500 miles, and then 500 more. But to get from the Boston opener to the Brazil game in Miami, we&apos;ve got 1,500 miles of American tarmac to cover.
          </p>
          
          <p>
            This app is here to help you find a convoy, share the petrol, and find the best pubs along the route. No walking required.
          </p>
        </div>
      </section>
    </div>
  )
}


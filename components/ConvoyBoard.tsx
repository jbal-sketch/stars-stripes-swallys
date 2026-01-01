'use client'

import { useEffect, useState } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { Users, Car, Calendar, MapPin, MessageCircle, Plus, X } from 'lucide-react'
import { format } from 'date-fns'

interface ConvoyPost {
  id: string
  user_id: string
  post_type: 'OFFERING' | 'NEEDING'
  origin: string
  destination: string
  travel_date: string
  seats_available: number
  phone_number: string
  created_at: string
  profiles?: {
    username: string
  }
}

interface NewPostForm {
  post_type: 'OFFERING' | 'NEEDING'
  origin: string
  destination: string
  travel_date: string
  seats_available: number
  phone_number: string
}

export default function ConvoyBoard({ userId }: { userId: string }) {
  const [posts, setPosts] = useState<ConvoyPost[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<NewPostForm>({
    post_type: 'OFFERING',
    origin: 'Boston',
    destination: 'Miami',
    travel_date: '',
    seats_available: 1,
    phone_number: '',
  })
  const supabase = createSupabaseClient()

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    // Load posts
    const { data: postsData, error: postsError } = await supabase
      .from('convoy_posts')
      .select('*')
      .order('travel_date', { ascending: true })
      .order('created_at', { ascending: false })

    if (postsError) {
      console.error('Error loading posts:', postsError)
      setLoading(false)
      return
    }

    // Load profiles for all unique user IDs
    const userIds = [...new Set((postsData || []).map((p) => p.user_id))]
    const { data: profilesData } = await supabase
      .from('profiles')
      .select('id, username')
      .in('id', userIds)

    // Map profiles to posts
    const profilesMap = new Map(
      (profilesData || []).map((p) => [p.id, p])
    )

    const postsWithProfiles = (postsData || []).map((post) => ({
      ...post,
      profiles: profilesMap.get(post.user_id),
    }))

    setPosts(postsWithProfiles)
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const { error } = await supabase
      .from('convoy_posts')
      .insert({
        user_id: userId,
        ...formData,
      })

    if (error) {
      alert('Error creating post: ' + error.message)
    } else {
      setShowForm(false)
      setFormData({
        post_type: 'OFFERING',
        origin: 'Boston',
        destination: 'Miami',
        travel_date: '',
        seats_available: 1,
        phone_number: '',
      })
      loadPosts()
    }
  }

  const handleWhatsApp = (phoneNumber: string) => {
    // Remove any non-numeric characters
    const cleanNumber = phoneNumber.replace(/\D/g, '')
    // Add country code if not present (assume US if starts with 1, otherwise add 1)
    const formattedNumber = cleanNumber.startsWith('1') ? cleanNumber : `1${cleanNumber}`
    
    const message = encodeURIComponent(
      "Hi! I saw your post on Stars, Stripes & Swallys about the convoy to Miami. Is that seat still available? Cheers! 🏴󠁧󠁢󠁳󠁣󠁴󠁿"
    )
    
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-beer-gold">Loading convoy posts...</div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-beer-gold mb-2">The Convoy</h1>
          <p className="text-white/80">
            Find or offer a lift for the 1,500 mile journey
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-beer-gold text-scottish-navy p-3 rounded-full hover:bg-yellow-400 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="space-y-3">
        {posts.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <Car size={48} className="mx-auto mb-4 opacity-50" />
            <p>No convoy posts yet. Be the first to post!</p>
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-white/10 border border-white/20 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {post.post_type === 'OFFERING' ? (
                    <Car className="text-beer-gold" size={20} />
                  ) : (
                    <Users className="text-beer-gold" size={20} />
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      post.post_type === 'OFFERING'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {post.post_type === 'OFFERING' ? 'OFFERING' : 'NEEDING'} A LIFT
                  </span>
                </div>
                {post.user_id === userId && (
                  <button
                    onClick={async () => {
                      if (confirm('Delete this post?')) {
                        await supabase
                          .from('convoy_posts')
                          .delete()
                          .eq('id', post.id)
                        loadPosts()
                      }
                    }}
                    className="text-white/60 hover:text-red-400"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-white">
                  <MapPin size={16} className="text-beer-gold" />
                  <span className="font-semibold">{post.origin}</span>
                  <span className="text-white/60">→</span>
                  <span className="font-semibold">{post.destination}</span>
                </div>

                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Calendar size={16} className="text-beer-gold" />
                  <span>
                    {format(new Date(post.travel_date), 'MMM d, yyyy')}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Users size={16} className="text-beer-gold" />
                  <span>
                    {post.post_type === 'OFFERING'
                      ? `${post.seats_available} seat${post.seats_available > 1 ? 's' : ''} available`
                      : `Looking for ${post.seats_available} seat${post.seats_available > 1 ? 's' : ''}`}
                  </span>
                </div>

                <div className="text-white/60 text-xs">
                  Posted by {post.profiles?.username || 'Anonymous'}
                </div>
              </div>

              {post.post_type === 'OFFERING' && (
                <button
                  onClick={() => handleWhatsApp(post.phone_number)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={18} />
                  WhatsApp Driver
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* New Post Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-scottish-navy border-2 border-beer-gold rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-beer-gold">New Convoy Post</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-white/60 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white mb-2">Post Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="OFFERING"
                      checked={formData.post_type === 'OFFERING'}
                      onChange={(e) =>
                        setFormData({ ...formData, post_type: e.target.value as 'OFFERING' })
                      }
                      className="mr-2"
                    />
                    <span className="text-white">Offering a Lift</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="NEEDING"
                      checked={formData.post_type === 'NEEDING'}
                      onChange={(e) =>
                        setFormData({ ...formData, post_type: e.target.value as 'NEEDING' })
                      }
                      className="mr-2"
                    />
                    <span className="text-white">Needing a Lift</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-white mb-2">Origin</label>
                <input
                  type="text"
                  value={formData.origin}
                  onChange={(e) =>
                    setFormData({ ...formData, origin: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-beer-gold"
                  placeholder="Boston"
                />
              </div>

              <div>
                <label className="block text-white mb-2">Destination</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) =>
                    setFormData({ ...formData, destination: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-beer-gold"
                  placeholder="Miami"
                />
              </div>

              <div>
                <label className="block text-white mb-2">Travel Date</label>
                <input
                  type="date"
                  value={formData.travel_date}
                  onChange={(e) =>
                    setFormData({ ...formData, travel_date: e.target.value })
                  }
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-beer-gold"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  {formData.post_type === 'OFFERING'
                    ? 'Seats Available'
                    : 'Seats Needed'}
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.seats_available}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      seats_available: parseInt(e.target.value) || 1,
                    })
                  }
                  required
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-beer-gold"
                />
              </div>

              {formData.post_type === 'OFFERING' && (
                <div>
                  <label className="block text-white mb-2">
                    Your Phone Number (for WhatsApp - will not be displayed)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone_number}
                    onChange={(e) =>
                      setFormData({ ...formData, phone_number: e.target.value })
                    }
                    required
                    placeholder="+1234567890"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-beer-gold"
                  />
                  <p className="text-xs text-white/60 mt-1">
                    This number will only be used for WhatsApp links. It will never be shown publicly.
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-white/10 text-white font-bold py-3 px-6 rounded-lg hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-beer-gold text-scottish-navy font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}


'use client'

import { useState, useEffect } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { User } from 'lucide-react'

interface ProfileSetupProps {
  userId: string
  onComplete: () => void
}

export default function ProfileSetup({ userId, onComplete }: ProfileSetupProps) {
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createSupabaseClient()

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .single()

    if (data?.username) {
      setUsername(data.username)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Check if username is available
    const { data: existing } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username)
      .single()

    if (existing && existing.id !== userId) {
      setError('Username already taken')
      setLoading(false)
      return
    }

    const { error: updateError } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        username,
        updated_at: new Date().toISOString(),
      })

    if (updateError) {
      setError(updateError.message)
    } else {
      onComplete()
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-scottish-navy flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <User className="mx-auto mb-4 text-beer-gold" size={48} />
          <h1 className="text-3xl font-bold text-beer-gold mb-2">
            Set Your Username
          </h1>
          <p className="text-white/80">
            Choose a unique username for your profile
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-white mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))
                setError('')
              }}
              placeholder="tartan_warrior"
              required
              minLength={3}
              maxLength={20}
              pattern="[a-z0-9_]+"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-beer-gold focus:ring-2 focus:ring-beer-gold"
            />
            <p className="text-xs text-white/60 mt-1">
              Letters, numbers, and underscores only (3-20 characters)
            </p>
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || username.length < 3}
            className="w-full bg-beer-gold text-scottish-navy font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  )
}


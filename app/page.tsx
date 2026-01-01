'use client'

import { useEffect, useState } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import BottomNav from '@/components/BottomNav'
import SafetyModal from '@/components/SafetyModal'
import SwallyMap from '@/components/SwallyMap'
import ConvoyBoard from '@/components/ConvoyBoard'
import KitBag from '@/components/KitBag'
import AuthScreen from '@/components/AuthScreen'
import ProfileSetup from '@/components/ProfileSetup'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'map' | 'convoy' | 'kitbag'>('map')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showSafetyModal, setShowSafetyModal] = useState(false)
  const [needsProfileSetup, setNeedsProfileSetup] = useState(false)
  const supabase = createSupabaseClient()

  useEffect(() => {
    // Check auth status
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      
      // Check if user has profile setup
      if (session?.user) {
        checkProfileSetup(session.user.id)
        checkSafetyAcknowledgment(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        checkProfileSetup(session.user.id)
        checkSafetyAcknowledgment(session.user.id)
      } else {
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const checkProfileSetup = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .single()

    if (!data || !data.username || data.username.startsWith('user_')) {
      setNeedsProfileSetup(true)
    }
    setLoading(false)
  }

  const checkSafetyAcknowledgment = async (userId: string) => {
    const { data } = await supabase
      .from('safety_acknowledgments')
      .select('id')
      .eq('user_id', userId)
      .single()

    if (!data) {
      setShowSafetyModal(true)
    }
  }

  const handleSafetyAcknowledge = async () => {
    if (user) {
      await supabase.from('safety_acknowledgments').insert({
        user_id: user.id,
      })
    }
    setShowSafetyModal(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-scottish-navy">
        <div className="text-beer-gold text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <AuthScreen />
  }

  if (needsProfileSetup) {
    return (
      <ProfileSetup
        userId={user.id}
        onComplete={() => setNeedsProfileSetup(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-scottish-navy pb-20">
      <SafetyModal
        isOpen={showSafetyModal}
        onAcknowledge={handleSafetyAcknowledge}
      />
      
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'map' && <SwallyMap />}
        {activeTab === 'convoy' && <ConvoyBoard userId={user.id} />}
        {activeTab === 'kitbag' && <KitBag />}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}


'use client'

import { X } from 'lucide-react'

interface SafetyModalProps {
  isOpen: boolean
  onAcknowledge: () => void
}

export default function SafetyModal({ isOpen, onAcknowledge }: SafetyModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-scottish-navy border-2 border-beer-gold rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-beer-gold">🛑 Safety Warning</h2>
        </div>
        
        <div className="space-y-4 text-white">
          <p className="text-lg font-semibold text-beer-gold">
            The &apos;Dinnae Be Daft&apos; Safety Warning:
          </p>
          
          <p className="leading-relaxed">
            Stars, Stripes & Swallys is a fan-made connection tool. We do not vet drivers, passengers, or pubs. Always meet in public places. Check IDs. Let a mate know your travel plans. Don&apos;t drink and drive. By using this app, you agree that you are traveling totally at your own risk.
          </p>
        </div>
        
        <button
          onClick={onAcknowledge}
          className="mt-6 w-full bg-beer-gold text-scottish-navy font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-colors"
        >
          I Understand
        </button>
      </div>
    </div>
  )
}


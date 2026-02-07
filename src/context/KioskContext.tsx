import React, { createContext, useContext, useState, useCallback } from 'react'

export type ServiceType = 'electricity' | 'gas' | 'water' | 'sanitation' | 'grievances' | null

interface Transaction {
  id: string
  type: string
  amount?: number
  timestamp: string
}

interface KioskContextValue {
  currentService: ServiceType
  setCurrentService: (s: ServiceType) => void
  lastTransaction: Transaction | null
  addTransaction: (t: Omit<Transaction, 'id' | 'timestamp'>) => void
  sessionCount: number
  incrementSession: () => void
}

const KioskContext = createContext<KioskContextValue | null>(null)

export function KioskProvider({ children }: { children: React.ReactNode }) {
  const [currentService, setCurrentService] = useState<ServiceType>(null)
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null)
  const [sessionCount, setSessionCount] = useState(0)

  const addTransaction = useCallback((t: Omit<Transaction, 'id' | 'timestamp'>) => {
    setLastTransaction({
      ...t,
      id: `TXN-${Date.now()}`,
      timestamp: new Date().toISOString(),
    })
  }, [])

  const incrementSession = useCallback(() => {
    setSessionCount((c) => c + 1)
  }, [])

  return (
    <KioskContext.Provider
      value={{
        currentService,
        setCurrentService,
        lastTransaction,
        addTransaction,
        sessionCount,
        incrementSession,
      }}
    >
      {children}
    </KioskContext.Provider>
  )
}

export function useKiosk() {
  const ctx = useContext(KioskContext)
  if (!ctx) throw new Error('useKiosk must be used within KioskProvider')
  return ctx
}

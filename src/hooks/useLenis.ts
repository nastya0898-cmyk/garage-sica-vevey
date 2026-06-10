import { useContext } from 'react'
import { LenisContext } from '@/context/LenisContext'

export function useLenis() {
  const ctx = useContext(LenisContext)
  if (!ctx) throw new Error('useLenis must be used within LenisProvider')
  return ctx
}

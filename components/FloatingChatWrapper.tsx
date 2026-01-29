'use client'

import { usePathname } from 'next/navigation'
import FloatingChat from './FloatingChat'

export default function FloatingChatWrapper() {
  const pathname = usePathname()
  
  // Don't render chat on dashboard page
  if (pathname === '/dashboard') {
    return null
  }
  
  return <FloatingChat />
}

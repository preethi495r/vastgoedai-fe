'use client'

import { useEffect } from 'react'
import Clarity from '@microsoft/clarity'

interface ClarityProviderProps {
  projectId: string
}

export function ClarityProvider({ projectId }: ClarityProviderProps) {
  useEffect(() => {
    Clarity.init(projectId)
  }, [projectId])

  return null
}

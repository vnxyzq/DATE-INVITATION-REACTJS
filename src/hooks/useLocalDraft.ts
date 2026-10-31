import { useCallback, useEffect, useState } from 'react'
import type { InvitationDraft } from '../types/invitation'
import { emptyDraft } from '../types/invitation'
import { DRAFT_STORAGE_KEY } from '../constants'

function load(): InvitationDraft {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY)
    if (!raw) return emptyDraft
    const parsed = JSON.parse(raw) as Partial<InvitationDraft>
    return { ...emptyDraft, ...parsed }
  } catch {
    return emptyDraft
  }
}

export function useLocalDraft() {
  const [draft, setDraft] = useState<InvitationDraft>(load)

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft))
    } catch {
      return
    }
  }, [draft])

  const update = useCallback((patch: Partial<InvitationDraft>) => {
    setDraft(prev => ({ ...prev, ...patch }))
  }, [])

  return { draft, update }
}

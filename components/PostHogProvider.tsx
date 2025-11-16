'use client'

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { initPostHog } from '@/lib/posthog'

export function PostHogProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        initPostHog()
    }, [])

    return <>{children}</>
}

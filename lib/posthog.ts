// lib/posthog.ts
'use client'

import posthog from 'posthog-js'

let initialized = false

export function initPostHog() {
    if (typeof window === 'undefined') return
    if (initialized) return

    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

    if (!key) {
        console.warn('PostHog key not set')
        return
    }

    posthog.init(key, {
        api_host: host,
        capture_pageview: true,
        capture_pageleave: true,
    })

    initialized = true
}

export { posthog }

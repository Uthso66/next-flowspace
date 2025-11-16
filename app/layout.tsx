// app/layout.tsx
import type { Metadata } from 'next'
import { Schibsted_Grotesk, Martian_Mono } from 'next/font/google'
import './globals.css'
import LightRays from '@/components/LightRays'
import Navbar from '@/components/Navbar'
import { PostHogProvider } from '@/components/PostHogProvider'

const schibstedGrotesk = Schibsted_Grotesk({
    variable: '--font-schibsted-grotesk',
    subsets: ['latin'],
})

const martianMono = Martian_Mono({
    variable: '--font-martian-mono',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'Flow Space',
    description: "Hub for every dev event you mustn't miss.",
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
        <body
            className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
        >
        <PostHogProvider>
            <Navbar />
            <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
                <LightRays
                    raysOrigin="top-center-offset"
                    raysColor="B7A3E3"
                    raysSpeed={0.5}
                    lightSpread={0.9}
                    rayLength={1.4}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.0}
                    distortion={0.01}
                />
            </div>
            <main>{children}</main>
        </PostHogProvider>
        </body>
        </html>
    )
}

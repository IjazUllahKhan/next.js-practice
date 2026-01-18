import type { Metadata } from 'next'
import './globals.css'

/**
 * This is the ROOT LAYOUT component
 * 
 * IMPORTANT SSR CONCEPT:
 * - This is a SERVER COMPONENT by default (no 'use client' directive)
 * - Server Components are rendered on the SERVER before being sent to the client
 * - They can directly access databases, file systems, and APIs without exposing secrets
 * - They reduce JavaScript bundle size sent to the client
 * - They run on every request in development, cached in production
 */
export const metadata: Metadata = {
  title: 'Next.js SSR Practice - Understanding Server-Side Rendering',
  description: 'Learn Server-Side Rendering with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // This runs on the SERVER, not in the browser
  // You can see this in the terminal when you run 'npm run dev'
  console.log('🔵 RootLayout rendered on SERVER at:', new Date().toISOString())

  return (
    <html lang="en">
      <body>
        <nav style={{ padding: '1rem', background: '#f0f0f0', marginBottom: '2rem' }}>
          <h2>Next.js SSR Practice</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="/">Home</a>
            <a href="/server-example">Server Component Example</a>
            <a href="/client-example">Client Component Example</a>
            <a href="/data-fetching">Data Fetching</a>
            <a href="/server-actions">Server Actions</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}

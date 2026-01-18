'use client'

/**
 * CLIENT COMPONENT EXAMPLE
 * 
 * This is a CLIENT COMPONENT because:
 * 1. It has 'use client' directive at the top
 * 2. It runs in the BROWSER, not on the server
 * 3. Can use React hooks (useState, useEffect, etc.)
 * 4. Can handle user interactions (onClick, onChange, etc.)
 * 
 * What happens:
 * - This component runs in the BROWSER
 * - Requires JavaScript to be enabled
 * - Can access browser APIs (window, document, localStorage, etc.)
 * - Check your BROWSER CONSOLE (F12) to see client logs
 */

import { useState, useEffect } from 'react'

export default function ClientExample() {
  const [count, setCount] = useState(0)
  const [clientData, setClientData] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  // This runs in the BROWSER
  useEffect(() => {
    console.log('🟢 [CLIENT] ClientExample component mounted in BROWSER')
    setMounted(true)
    
    // Access browser APIs
    const browserInfo = {
      userAgent: navigator.userAgent,
      language: navigator.language,
      timestamp: new Date().toISOString(),
      message: 'This data was fetched in the BROWSER',
    }
    
    setClientData(JSON.stringify(browserInfo, null, 2))
  }, [])

  // This runs in the BROWSER
  const handleClick = () => {
    console.log('🟢 [CLIENT] Button clicked in browser')
    setCount(count + 1)
  }

  if (!mounted) {
    return (
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <h1>Client Component Example 🟢</h1>
        <p>Loading...</p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Client Component Example 🟢</h1>
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#e8f8e8', 
        borderRadius: '8px',
        border: '2px solid #00a000'
      }}>
        <h2>Client-Side Interactivity:</h2>
        <div style={{ marginTop: '1rem' }}>
          <p>Count: <strong>{count}</strong></p>
          <button 
            onClick={handleClick}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              background: '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Click Me! (Client-side)
          </button>
        </div>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#fff4e6', 
        borderRadius: '8px' 
      }}>
        <h2>Browser Data:</h2>
        <pre style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'white', 
          borderRadius: '4px',
          overflow: 'auto'
        }}>
          {clientData}
        </pre>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#ffe6e6', 
        borderRadius: '8px' 
      }}>
        <h2>Key Points:</h2>
        <ul style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>✅ This component rendered in the <strong>BROWSER</strong></li>
          <li>✅ Check your <strong>BROWSER CONSOLE</strong> (F12) to see client logs</li>
          <li>✅ Can use React hooks (<code>useState</code>, <code>useEffect</code>)</li>
          <li>✅ Can handle user interactions (clicks, form inputs, etc.)</li>
          <li>✅ Can access browser APIs (<code>window</code>, <code>document</code>, <code>localStorage</code>)</li>
          <li>⚠️ Requires JavaScript to be enabled</li>
          <li>⚠️ Cannot access server-side APIs directly</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <h2>Server vs Client Comparison:</h2>
        <table style={{ marginTop: '1rem', width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#e0e0e0' }}>
              <th style={{ padding: '0.5rem', border: '1px solid #ccc', textAlign: 'left' }}>Feature</th>
              <th style={{ padding: '0.5rem', border: '1px solid #ccc', textAlign: 'left' }}>Server Component</th>
              <th style={{ padding: '0.5rem', border: '1px solid #ccc', textAlign: 'left' }}>Client Component</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Runs on</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Server (Node.js)</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Browser</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>React Hooks</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>❌ No</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>✅ Yes</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>User Interactions</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>❌ No</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>✅ Yes</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Access Database</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>✅ Yes</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>❌ No (via API)</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>SEO Friendly</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>✅ Yes</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>⚠️ Limited</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>JavaScript Required</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>❌ No</td>
              <td style={{ padding: '0.5rem', border: '1px solid #ccc' }}>✅ Yes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#0070f3' }}>← Back to Home</a>
      </div>
    </main>
  )
}

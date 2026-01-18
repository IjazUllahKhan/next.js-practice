/**
 * SERVER ACTIONS EXAMPLE
 * 
 * Server Actions allow you to execute server-side code from client components
 * 
 * How it works:
 * 1. Define a function with 'use server' directive
 * 2. Call it from a client component
 * 3. The function runs on the server
 * 4. Results are sent back to the client
 * 
 * Use cases:
 * - Form submissions
 * - Database mutations
 * - File uploads
 * - Any server-side operation triggered by user action
 */

'use client'

import { useState } from 'react'
import { submitFormAction, incrementCounterAction } from './actions'

export default function ServerActions() {
  const [result, setResult] = useState<string | null>(null)
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (formData: FormData) => {
    setLoading(true)
    try {
      const response = await submitFormAction(formData)
      setResult(response.message)
    } catch (error) {
      setResult('Error: ' + (error instanceof Error ? error.message : 'Unknown error'))
    } finally {
      setLoading(false)
    }
  }

  const handleIncrement = async () => {
    const newCount = await incrementCounterAction(count)
    setCount(newCount)
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Server Actions Example ⚡</h1>
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#e8f4f8', 
        borderRadius: '8px' 
      }}>
        <h2>Form Submission (Server Action):</h2>
        <form action={handleSubmit} style={{ marginTop: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Name:
            </label>
            <input 
              type="text" 
              name="name"
              required
              style={{
                width: '100%',
                maxWidth: '300px',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Email:
            </label>
            <input 
              type="email" 
              name="email"
              required
              style={{
                width: '100%',
                maxWidth: '300px',
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            style={{
              padding: '0.5rem 1rem',
              background: loading ? '#ccc' : '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem'
            }}
          >
            {loading ? 'Submitting...' : 'Submit (Server Action)'}
          </button>
        </form>
        
        {result && (
          <div style={{ 
            marginTop: '1rem', 
            padding: '1rem', 
            background: '#d4edda', 
            borderRadius: '4px',
            border: '1px solid #c3e6cb'
          }}>
            <strong>Result:</strong> {result}
          </div>
        )}
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#fff4e6', 
        borderRadius: '8px' 
      }}>
        <h2>Counter with Server Action:</h2>
        <div style={{ marginTop: '1rem' }}>
          <p>Count: <strong>{count}</strong></p>
          <button 
            onClick={handleIncrement}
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
            Increment (Server Action)
          </button>
        </div>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#ffe6e6', 
        borderRadius: '8px' 
      }}>
        <h2>Key Points:</h2>
        <ul style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>✅ Server Actions run on the <strong>SERVER</strong></li>
          <li>✅ Can be called from <strong>CLIENT</strong> components</li>
          <li>✅ Check your <strong>TERMINAL</strong> to see server action logs</li>
          <li>✅ Perfect for form submissions and mutations</li>
          <li>✅ Can access databases, file systems, APIs securely</li>
          <li>✅ No need to create API routes manually</li>
          <li>✅ Type-safe with TypeScript</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <h2>How Server Actions Work:</h2>
        <ol style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>Define function with <code>'use server'</code> directive</li>
          <li>Call it from a client component (form action or onClick)</li>
          <li>Next.js sends request to server</li>
          <li>Server executes the function</li>
          <li>Result is sent back to client</li>
          <li>Client updates UI with result</li>
        </ol>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#0070f3' }}>← Back to Home</a>
      </div>
    </main>
  )
}

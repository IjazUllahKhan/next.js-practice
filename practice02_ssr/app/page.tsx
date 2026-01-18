/**
 * HOME PAGE - Understanding Server-Side Rendering (SSR)
 * 
 * This is a SERVER COMPONENT (default in Next.js App Router)
 * Notice: NO 'use client' directive at the top
 */

export default function Home() {
  // This console.log runs on the SERVER
  // Check your terminal (not browser console) to see this!
  console.log('🔵 Home page rendered on SERVER at:', new Date().toISOString())

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Welcome to Next.js SSR Practice! 🚀</h1>
      
      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#f9f9f9', borderRadius: '8px' }}>
        <h2>What is Server-Side Rendering (SSR)?</h2>
        <p style={{ marginTop: '1rem' }}>
          <strong>Server-Side Rendering</strong> means that your React components are rendered on the 
          <strong> server</strong> (Node.js) before being sent to the client's browser.
        </p>
        
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#e8f4f8', borderRadius: '4px' }}>
          <h3>Key Benefits:</h3>
          <ul style={{ marginTop: '0.5rem', marginLeft: '1.5rem' }}>
            <li>✅ <strong>SEO Friendly:</strong> Search engines can read fully rendered HTML</li>
            <li>✅ <strong>Faster Initial Load:</strong> Users see content immediately</li>
            <li>✅ <strong>Secure:</strong> API keys and secrets stay on the server</li>
            <li>✅ <strong>Smaller Bundle:</strong> Less JavaScript sent to the client</li>
            <li>✅ <strong>Better Performance:</strong> Server can access databases directly</li>
          </ul>
        </div>
      </section>

      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#fff4e6', borderRadius: '8px' }}>
        <h2>How Next.js SSR Works:</h2>
        <div style={{ marginTop: '1rem' }}>
          <ol style={{ marginLeft: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Request:</strong> User visits a page
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Server Processing:</strong> Next.js renders React components on the server
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>HTML Generation:</strong> Server generates complete HTML with content
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Send to Client:</strong> Browser receives fully rendered HTML
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Hydration:</strong> React "hydrates" the HTML to make it interactive
            </li>
          </ol>
        </div>
      </section>

      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>Practice Examples:</h2>
        <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
            <h3>1. Server Component Example</h3>
            <p>See how server components work - check your terminal for server logs!</p>
            <a href="/server-example" style={{ color: '#0070f3' }}>→ View Example</a>
          </div>
          
          <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
            <h3>2. Client Component Example</h3>
            <p>Compare with client-side rendering - see the difference!</p>
            <a href="/client-example" style={{ color: '#0070f3' }}>→ View Example</a>
          </div>
          
          <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
            <h3>3. Data Fetching</h3>
            <p>Learn how to fetch data on the server before rendering</p>
            <a href="/data-fetching" style={{ color: '#0070f3' }}>→ View Example</a>
          </div>
          
          <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
            <h3>4. Server Actions</h3>
            <p>Execute server-side functions from client components</p>
            <a href="/server-actions" style={{ color: '#0070f3' }}>→ View Example</a>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#ffe6e6', borderRadius: '8px' }}>
        <h2>💡 Important Note:</h2>
        <p style={{ marginTop: '0.5rem' }}>
          Open your <strong>terminal/console</strong> where you run <code>npm run dev</code> to see 
          server-side logs. These logs appear on the SERVER, not in the browser console!
        </p>
      </section>
    </main>
  )
}

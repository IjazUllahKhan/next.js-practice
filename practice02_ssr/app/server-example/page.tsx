/**
 * SERVER COMPONENT EXAMPLE
 * 
 * This is a SERVER COMPONENT because:
 * 1. No 'use client' directive
 * 2. It's in the app directory (App Router)
 * 3. By default, all components in app/ are server components
 * 
 * What happens:
 * - This component runs on the SERVER
 * - HTML is generated on the server
 * - Complete HTML is sent to the browser
 * - Check your TERMINAL (not browser console) to see server logs
 */

// This function simulates server-side work (like database queries)
function getServerData() {
  // This runs ONLY on the server
  console.log('🔵 [SERVER] Fetching data on server...')
  
  // Simulate some processing time
  const timestamp = new Date().toISOString()
  const serverInfo = {
    timestamp,
    message: 'This data was fetched on the SERVER',
    nodeVersion: process.version,
    platform: process.platform,
  }
  
  return serverInfo
}

export default function ServerExample() {
  // This runs on the SERVER
  console.log('🔵 [SERVER] ServerExample component rendered on SERVER')
  
  // Fetch data on the server
  const serverData = getServerData()

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Server Component Example 🔵</h1>
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#e8f4f8', 
        borderRadius: '8px',
        border: '2px solid #0070f3'
      }}>
        <h2>Server-Side Data:</h2>
        <pre style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'white', 
          borderRadius: '4px',
          overflow: 'auto'
        }}>
          {JSON.stringify(serverData, null, 2)}
        </pre>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#fff4e6', 
        borderRadius: '8px' 
      }}>
        <h2>Key Points:</h2>
        <ul style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>✅ This component rendered on the <strong>SERVER</strong></li>
          <li>✅ Check your <strong>TERMINAL</strong> to see server logs (not browser console)</li>
          <li>✅ The data above was fetched on the server before HTML was sent</li>
          <li>✅ No JavaScript needed to display this content initially</li>
          <li>✅ Server can access <code>process</code> object (Node.js environment)</li>
          <li>✅ API keys and secrets can be used here safely</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#ffe6e6', 
        borderRadius: '8px' 
      }}>
        <h2>🔍 How to Verify:</h2>
        <ol style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>Open your terminal where you ran <code>npm run dev</code></li>
          <li>Look for logs starting with 🔵 [SERVER]</li>
          <li>View page source (Right-click → View Page Source)</li>
          <li>You'll see the data already in the HTML!</li>
        </ol>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#0070f3' }}>← Back to Home</a>
      </div>
    </main>
  )
}

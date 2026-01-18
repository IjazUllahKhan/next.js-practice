/**
 * DATA FETCHING EXAMPLE
 * 
 * This demonstrates how to fetch data on the SERVER before rendering
 * 
 * In Next.js App Router, you can fetch data directly in Server Components:
 * - async/await functions
 * - fetch() API (automatically deduplicated and cached)
 * - Direct database queries
 * - File system access
 */

// Simulate an API call or database query
async function fetchUserData(userId: number) {
  // This runs on the SERVER
  console.log(`🔵 [SERVER] Fetching user data for user ${userId}...`)
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  // In a real app, this would be:
  // - Database query: await db.user.findUnique({ where: { id: userId } })
  // - API call: await fetch('https://api.example.com/users/1')
  // - File read: await fs.readFile('data.json')
  
  return {
    id: userId,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Developer',
    joinedAt: new Date().toISOString(),
  }
}

async function fetchPosts() {
  // This runs on the SERVER
  console.log('🔵 [SERVER] Fetching posts...')
  
  await new Promise(resolve => setTimeout(resolve, 300))
  
  return [
    { id: 1, title: 'Understanding SSR', author: 'John Doe', views: 1234 },
    { id: 2, title: 'Next.js App Router', author: 'Jane Smith', views: 856 },
    { id: 3, title: 'Server Components', author: 'John Doe', views: 2100 },
  ]
}

// This is an async Server Component
export default async function DataFetching() {
  console.log('🔵 [SERVER] DataFetching page rendering on SERVER')
  
  // Fetch data in parallel on the server
  const [userData, posts] = await Promise.all([
    fetchUserData(1),
    fetchPosts(),
  ])

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>Data Fetching Example 📡</h1>
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#e8f4f8', 
        borderRadius: '8px' 
      }}>
        <h2>User Data (Fetched on Server):</h2>
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: 'white', 
          borderRadius: '4px' 
        }}>
          <p><strong>ID:</strong> {userData.id}</p>
          <p><strong>Name:</strong> {userData.name}</p>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Role:</strong> {userData.role}</p>
          <p><strong>Joined:</strong> {userData.joinedAt}</p>
        </div>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#fff4e6', 
        borderRadius: '8px' 
      }}>
        <h2>Posts (Fetched on Server):</h2>
        <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
          {posts.map(post => (
            <div 
              key={post.id}
              style={{ 
                padding: '1rem', 
                background: 'white', 
                borderRadius: '4px',
                border: '1px solid #ddd'
              }}
            >
              <h3>{post.title}</h3>
              <p style={{ color: '#666', marginTop: '0.5rem' }}>
                By {post.author} • {post.views} views
              </p>
            </div>
          ))}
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
          <li>✅ Data is fetched on the <strong>SERVER</strong> before rendering</li>
          <li>✅ Check your <strong>TERMINAL</strong> to see fetch logs</li>
          <li>✅ Data is available immediately when HTML is sent to browser</li>
          <li>✅ No loading states needed - data is ready before render</li>
          <li>✅ Can use <code>async/await</code> directly in Server Components</li>
          <li>✅ Multiple fetches can run in parallel with <code>Promise.all()</code></li>
          <li>✅ Next.js automatically deduplicates and caches fetch requests</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <h2>Real-World Use Cases:</h2>
        <ul style={{ marginTop: '1rem', marginLeft: '1.5rem' }}>
          <li>📊 Fetching user profile data from database</li>
          <li>📝 Loading blog posts or articles</li>
          <li>🛒 Getting product information for e-commerce</li>
          <li>📈 Fetching analytics data</li>
          <li>🔐 Loading authenticated user data</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#0070f3' }}>← Back to Home</a>
      </div>
    </main>
  )
}

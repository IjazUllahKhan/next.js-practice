'use server'

/**
 * SERVER ACTIONS
 * 
 * These functions run on the SERVER when called from client components
 * 
 * Notice the 'use server' directive at the top of this file
 * This tells Next.js these are server actions
 */

export async function submitFormAction(formData: FormData) {
  // This runs on the SERVER
  console.log('🔵 [SERVER ACTION] Form submitted on SERVER')
  
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  
  // Simulate processing (in real app: save to database, send email, etc.)
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  console.log(`🔵 [SERVER ACTION] Processing: ${name} (${email})`)
  
  // In a real app, you might:
  // - Save to database: await db.user.create({ data: { name, email } })
  // - Send email: await sendEmail(email, 'Welcome!')
  // - Validate data: validateEmail(email)
  
  return {
    success: true,
    message: `Form submitted successfully! Received: ${name} (${email})`,
    timestamp: new Date().toISOString(),
  }
}

export async function incrementCounterAction(currentCount: number) {
  // This runs on the SERVER
  console.log(`🔵 [SERVER ACTION] Incrementing counter on SERVER: ${currentCount} -> ${currentCount + 1}`)
  
  // Simulate server-side processing
  await new Promise(resolve => setTimeout(resolve, 300))
  
  // In a real app, you might:
  // - Update database: await db.counter.update({ where: { id }, data: { count: currentCount + 1 } })
  // - Log analytics: await analytics.track('counter_incremented')
  
  return currentCount + 1
}

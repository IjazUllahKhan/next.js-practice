# Next.js SSR Practice Project

Welcome! This project is designed to help you understand **Server-Side Rendering (SSR)** with Next.js.

## 🎯 What You'll Learn

- **Server Components** vs **Client Components**
- **Server-Side Data Fetching**
- **Server Actions**
- How SSR works in Next.js App Router
- When to use server vs client components

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   cd practice02_ssr
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Project Structure

```
practice02_ssr/
├── app/
│   ├── layout.tsx          # Root layout (Server Component)
│   ├── page.tsx             # Home page (Server Component)
│   ├── server-example/      # Server Component demo
│   ├── client-example/      # Client Component demo
│   ├── data-fetching/       # Server-side data fetching
│   └── server-actions/      # Server Actions demo
├── package.json
└── README.md
```

## 🔍 Understanding Server-Side Rendering

### What is SSR?

**Server-Side Rendering** means your React components are rendered on the **server** (Node.js) before being sent to the client's browser.

### Key Benefits:

1. **SEO Friendly** - Search engines can read fully rendered HTML
2. **Faster Initial Load** - Users see content immediately
3. **Secure** - API keys and secrets stay on the server
4. **Smaller Bundle** - Less JavaScript sent to the client
5. **Better Performance** - Server can access databases directly

### How Next.js SSR Works:

1. **Request** - User visits a page
2. **Server Processing** - Next.js renders React components on the server
3. **HTML Generation** - Server generates complete HTML with content
4. **Send to Client** - Browser receives fully rendered HTML
5. **Hydration** - React "hydrates" the HTML to make it interactive

## 📖 Examples in This Project

### 1. Server Component Example (`/server-example`)

- Shows how server components work
- Data is fetched on the server
- Check your **TERMINAL** (not browser console) to see server logs
- HTML is pre-rendered with data

### 2. Client Component Example (`/client-example`)

- Shows how client components work
- Uses React hooks (`useState`, `useEffect`)
- Handles user interactions
- Check your **BROWSER CONSOLE** (F12) to see client logs

### 3. Data Fetching (`/data-fetching`)

- Demonstrates server-side data fetching
- Uses `async/await` in Server Components
- Data is available before HTML is sent
- No loading states needed

### 4. Server Actions (`/server-actions`)

- Execute server-side code from client components
- Perfect for form submissions
- Can access databases and APIs securely
- Type-safe with TypeScript

## 🔑 Key Concepts

### Server Components (Default)

- **No** `'use client'` directive
- Run on the **server**
- Can access databases, file systems, APIs
- Cannot use React hooks
- Cannot handle user interactions
- SEO friendly

### Client Components

- **Has** `'use client'` directive
- Run in the **browser**
- Can use React hooks
- Can handle user interactions
- Can access browser APIs
- Requires JavaScript

## 💡 Tips for Learning

1. **Watch the Terminal** - Server logs appear in your terminal, not browser console
2. **View Page Source** - Right-click → View Page Source to see pre-rendered HTML
3. **Compare Examples** - Switch between server and client examples to see the difference
4. **Check Network Tab** - See how data is fetched on the server

## 🛠️ Next Steps

After understanding these basics, you can explore:

- **API Routes** - Create RESTful APIs
- **Middleware** - Handle requests before rendering
- **Route Handlers** - Alternative to API routes
- **Streaming** - Progressive rendering
- **Caching** - Optimize performance

## 📝 Notes

- All components in `app/` directory are **Server Components** by default
- Add `'use client'` at the top to make it a Client Component
- Server Components can import Client Components
- Client Components **cannot** import Server Components directly
- Use Server Actions for mutations from Client Components

## 🎓 Practice Exercises

1. Create a new page that fetches data from an external API
2. Build a form that uses Server Actions to save data
3. Create a component that combines server and client rendering
4. Add error handling to server-side data fetching

Happy learning! 🚀

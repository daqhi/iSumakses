# Supabase Integration

This monorepo uses a shared Supabase package (`@repo/supabase`) to provide type-safe, authenticated Supabase clients across all applications (e.g., `apps/website`, `apps/cms`).

## Installation

Ensure your app's `package.json` includes the shared dependency:
```json
{
  "dependencies": {
    "@repo/supabase": "*"
  }
}
```

## Environment Variables

Every application that uses Supabase needs the following environment variables in its `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your-anon-key
```

## Usage in Next.js App Router

The `@repo/supabase` package exposes three tailored client creation functions depending on where you are using it in Next.js:

### 1. Client Components
Use `createClient` from `@repo/supabase/client` when fetching data or listening to auth changes in the browser (Client Components).

```tsx
'use client';

import { createClient } from '@repo/supabase/client';
import { useEffect, useState } from 'react';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    }
    getUser();
  }, [supabase]);

  return <div>{user?.email}</div>;
}
```

### 2. Server Components, Route Handlers, and Server Actions
Use `createClient` from `@repo/supabase/server` when interacting with Supabase securely from the server. This function automatically handles reading and writing cookies.

```tsx
import { createClient } from '@repo/supabase/server';

export default async function PostsList() {
  const supabase = await createClient();
  
  // Fetch data securely on the server
  const { data: posts } = await supabase.from('posts').select('*');

  return (
    <ul>
      {posts?.map(post => <li key={post.id}>{post.title}</li>)}
    </ul>
  );
}
```

### 3. Middleware (Session Refreshing)
To ensure that user sessions are kept alive across server-side rendering routes, you must implement the `updateSession` middleware in every Next.js app that uses auth.

Create a `middleware.ts` in your app's root (or `src/` directory):

```typescript
import { updateSession } from '@repo/supabase/middleware';
import { type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // updateSession handles refreshing the user's auth token
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
```

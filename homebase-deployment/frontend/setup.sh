#!/bin/bash

# HomeBase Project Setup Script
echo "🏠 Initializing HomeBase Project..."

# Create Next.js 15 app with TypeScript and Tailwind
npx create-next-app@latest homebase --typescript --tailwind --app --no-src-dir --import-alias "@/*"

cd homebase

# Install core dependencies
echo "📦 Installing dependencies..."
npm install @supabase/supabase-js @supabase/ssr
npm install lucide-react
npm install framer-motion
npm install date-fns
npm install clsx tailwind-merge
npm install class-variance-authority

# Install shadcn/ui
npx shadcn@latest init -d

echo "✅ Setup complete! Next steps:"
echo "1. Configure Supabase credentials in .env.local"
echo "2. Run the database migration"
echo "3. Start the dev server with 'npm run dev'"

# CipherStudio Frontend

Browser-based React IDE built with Next.js and Sandpack.

## Features

- ✅ File Management (Create, delete, rename files)
- ✅ Monaco Code Editor via Sandpack
- ✅ Live Preview with Hot Reload
- ✅ Save/Load Projects (localStorage)
- ✅ Dark/Light Theme
- ✅ Autosave with Toggle
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Project Management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **React**: 18.3
- **TypeScript**: Full type safety
- **Editor**: Sandpack (CodeSandbox)
- **Styling**: Tailwind CSS
- **Theme**: next-themes

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/                  # Next.js app directory
│   ├── components/      # React components
│   │   ├── CipherStudio.tsx
│   │   ├── FileExplorer.tsx
│   │   ├── ProjectManager.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── AutosaveToggle.tsx
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── providers.tsx    # Theme provider
│   └── globals.css      # Global styles
├── lib/                 # Utilities
│   └── storage.ts       # localStorage helper
├── types/               # TypeScript types
│   └── index.ts
└── ...config files
```

## Usage

### Creating Projects
1. Click "Projects" in header
2. Enter project name
3. Click "Create" or "New Project"

### File Management
- **Add**: Click "+" in file explorer
- **Rename**: Hover file → click ✏️
- **Delete**: Hover file → click 🗑️
- **Switch**: Click file name

### Saving
- **Manual**: Click "Save"
- **Autosave**: Enabled by default
- **Toggle**: Click autosave button

### Theme
- Click 🌙/☀️ to switch dark/light mode

## Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000  # Optional, for backend
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Or connect GitHub repo to Vercel dashboard.

## License

MIT



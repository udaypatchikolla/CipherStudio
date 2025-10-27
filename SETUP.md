# CipherStudio - Setup Instructions

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. (Optional) Run Backend Server

```bash
cd server
npm install
# Create .env file with: MONGODB_URI=your_connection_string
npm run dev
```

## Project Structure

```
cipherstudio/
├── app/                     # Next.js app directory
│   ├── components/         # React components
│   │   ├── CipherStudio.tsx    # Main application
│   │   ├── FileExplorer.tsx   # File tree
│   │   ├── ProjectManager.tsx # Project CRUD
│   │   ├── ThemeToggle.tsx    # Dark/Light mode
│   │   └── AutosaveToggle.tsx # Autosave control
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # Theme provider
│   └── globals.css         # Global styles
├── lib/                    # Utilities
│   └── storage.ts          # localStorage utilities
├── types/                  # TypeScript types
│   └── index.ts
├── server/                 # Express backend
│   ├── index.js            # Main server file
│   └── package.json
└── ...config files
```


## Usage

### Creating Projects
1. Click "Projects" button
2. Enter project name
3. Click "Create" or "New Project"

### Managing Files
- **Add**: Click "+" in file explorer
- **Rename**: Hover file and click ✏️
- **Delete**: Hover file and click 🗑️
- **Switch**: Click on file name

### Saving Work
- **Manual**: Click "Save" button
- **Autosave**: Enabled by default (saves after 2s of inactivity)
- **Toggle**: Click autosave button to enable/disable

### Projects
- **Switch**: Click "Projects" → Select project
- **Create**: "New Project" or enter name + "Create"
- **Delete**: Projects menu → 🗑️ icon

### Theme
- Click 🌙/☀️ to toggle dark/light mode

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Sandpack (CodeSandbox)
- next-themes

### Backend (Optional)
- Express.js
- MongoDB/Mongoose
- CORS enabled

## Development

### Available Scripts

```bash
# Frontend
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server

# Backend (in server/)
npm run dev      # Development (nodemon)
npm start        # Production
```

### Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000  # Optional, for backend integration
```



## Customization

### Changing Default Files

Edit `lib/storage.ts` → `createDefaultFiles()`

### Adding More File Types

Edit `app/components/FileExplorer.tsx` → `getFileIcon()`

### Styling

Edit:
- `app/globals.css` - Global styles
- Component files - Tailwind classes

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Sandpack Not Loading
- Check internet connection (requires CDN)
- Verify bundler URL in CipherStudio.tsx

### Build Errors
```bash
npm run build
# Fix any TypeScript errors shown
```

## Production Deployment

See `DEPLOYMENT.md` for full deployment guide.

### Quick Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request



## Support

For issues or questions:
1. Check existing issues
2. Create new issue with details
3. Include error messages and steps to reproduce



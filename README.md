# CipherStudio - Browser-Based React IDE

A fully-featured browser-based React IDE where users can create, edit, and preview React projects directly in the browser with live reload.

## 🎯 Features

### Core Features
- ✅ **File Management**: Create, delete, rename, and organize project files
- ✅ **Code Editor**: Full-featured Monaco Editor via Sandpack
- ✅ **Live Preview**: Real-time React project preview with hot reload
- ✅ **Save & Load**: Save projects to localStorage and reload later
- ✅ **Clean UI/UX**: Modern, intuitive interface

### Bonus Features
- ✅ **Theme Switcher**: Dark/Light mode support
- ✅ **Rename Files**: Easy inline file renaming
- ✅ **Autosave**: Toggleable autosave (default: ON)
- ✅ **Responsive**: Works on desktop, tablet, and mobile
- ✅ **Project Management**: Create, switch, and manage multiple projects

## 📁 Project Structure

```
cipherstudio/
├── frontend/          # Next.js React Frontend
│   ├── app/          # App directory
│   ├── lib/          # Utilities
│   ├── types/        # TypeScript types
│   └── package.json
├── backend/          # Express Backend
│   ├── server.js     # Express server
│   └── package.json
└── README.md         # This file
```

## 🚀 Quick Start

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Backend Setup (Optional)

```bash
cd backend
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=your_connection_string" >> .env

npm run dev
```

Backend runs on [http://localhost:5000](http://localhost:5000)

## 📖 Usage

### Creating a Project
1. Click "Projects" button in header
2. Enter a project name
3. Click "Create" or "New Project" for default template

### File Management
- **Add File**: Click "+" in file explorer
- **Rename File**: Hover file and click ✏️
- **Delete File**: Hover file and click 🗑️
- **Switch File**: Click on file name

### Saving Work
- **Manual Save**: Click "Save" button
- **Autosave**: Enabled by default (saves after 2s)
- **Toggle**: Click autosave button to turn on/off

### Theme
- Click 🌙/☀️ icon to toggle dark/light mode

### Projects
- **Switch Projects**: Click "Projects" → Select project
- **Create New**: "New Project" or enter name + "Create"
- **Delete**: In projects menu → 🗑️ icon

## 🛠️ Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Sandpack (CodeSandbox)
- next-themes

### Backend (Optional)
- Express.js
- MongoDB / Mongoose
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (for backend)

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install

# Setup environment
cp .env.example .env
# Edit .env with your MongoDB URI

npm run dev
```

## 🎨 Features in Detail

### File Management
- Create new files with any extension
- Delete files with confirmation
- Rename files inline
- File type icons
- Active file highlighting

### Code Editor
- Full Monaco Editor features
- Syntax highlighting
- Auto-completion
- Line numbers
- Code folding
- Search & replace

### Live Preview
- Real-time hot reload
- Browser console integration
- Refresh button
- Responsive preview
- Full React support

### Projects
- Multiple project support
- Project switching
- Save to localStorage
- Load saved projects
- Project list view
- Created/updated timestamps

### Theme
- Dark mode (default)
- Light mode
- Persistent theme preference
- Smooth transitions
- Full UI coverage

### Autosave
- Toggleable feature
- 2-second debounce
- Visual indicator
- Status in button
- No data loss

## 🚢 Deployment

### Frontend to Vercel
```bash
cd frontend
npm i -g vercel
vercel
```

### Backend to Render
1. Connect GitHub repo
2. Set build: `npm install`
3. Set start: `npm start`
4. Add environment variables
5. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed guide.

## 📚 Documentation

- [Frontend README](./frontend/README.md) - Frontend details
- [Backend README](./backend/README.md) - Backend API docs
- [SETUP.md](./SETUP.md) - Complete setup guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment instructions
- [FEATURES.md](./FEATURES.md) - Full feature list

## 🎓 Learning Resources

### Next.js
- [Next.js Docs](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)

### Sandpack
- [Sandpack Docs](https://sandpack.codesandbox.io/)
- [CodeSandbox Blog](https://codesandbox.io/blog)

### MongoDB
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Mongoose Docs](https://mongoosejs.com/)

## 🐛 Troubleshooting

### Theme not switching?
Check that `next-themes` is installed and providers are set up correctly.

### Port already in use?
```bash
npx kill-port 3000  # Frontend
npx kill-port 5000  # Backend
```

### MongoDB connection failed?
- Check connection string
- Verify IP whitelist
- Check credentials

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines.

## 📧 Support

For issues or questions, create an issue on GitHub.

---

Built with ❤️ using Next.js and Sandpack

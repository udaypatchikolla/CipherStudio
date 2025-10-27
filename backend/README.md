# CipherStudio Backend

Express.js backend with MongoDB for project persistence.

## Features

- ✅ RESTful API for projects
- ✅ MongoDB integration
- ✅ CORS enabled
- ✅ CRUD operations
- ✅ Environment-based configuration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB / Mongoose
- **CORS**: Enabled for frontend

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Installation

```bash
cd backend
npm install
```

### Configuration

Create `.env` file:

```bash
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxx.mongodb.net/cipherstudio
```

For MongoDB Atlas:
1. Create cluster
2. Get connection string
3. Replace `<password>` with your password
4. Add database name: `/cipherstudio`

### Development

```bash
npm run dev  # With nodemon auto-reload
# or
npm start    # Without auto-reload
```

Server runs on `http://localhost:5000`

## API Endpoints

### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "projectId": "project_123",
  "name": "My Project",
  "files": [
    {
      "name": "App.jsx",
      "content": "import React from 'react'...",
      "type": "file"
    }
  ]
}
```

### Get All Projects
```http
GET /api/projects
```

### Get Single Project
```http
GET /api/projects/:projectId
```

### Update Project
```http
PUT /api/projects/:projectId
Content-Type: application/json

{
  "name": "Updated Name",
  "files": [...]
}
```

### Delete Project
```http
DELETE /api/projects/:projectId
```

## Database Schema

```javascript
{
  projectId: String (unique),
  name: String,
  files: [
    {
      name: String,
      content: String,
      type: "file"
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment

### Render

1. Create new Web Service
2. Connect GitHub repo
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables:
   - `PORT=10000`
   - `MONGODB_URI=your_connection_string`
6. Deploy

### Railway

1. Create new project
2. Connect repo
3. Add MongoDB service (or use Atlas)
4. Add environment variables
5. Deploy

## MongoDB Atlas Setup

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for all)
5. Get connection string
6. Update `.env` file

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |

## License

MIT



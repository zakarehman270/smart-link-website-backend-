# LinkSmart

LinkSmart is a powerful Node.js + Express web application with MongoDB that enables administrators to efficiently manage website links with comprehensive metadata including titles, descriptions, categories, and cover images. The platform features robust authentication system and AI-powered content generation capabilities.

## 🚀 Features

- **User Authentication**: Secure signup and login system using JWT tokens
- **Role-based Access Control**: Differentiated permissions for Admin and User roles
- **Link Management**: Complete CRUD operations for website links (Admin only)
- **Media Upload**: Cover image upload functionality for enhanced link presentation
- **AI-Powered Content**: Automated description generation using Google Gemini API
- **Pagination Support**: Efficient data loading with pagination for better performance
- **RESTful API**: Well-structured API endpoints for seamless integration

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js + Express** | Server-side runtime and web framework |
| **MongoDB + Mongoose** | Database and ODM for data modeling |
| **JWT Authentication** | Secure token-based authentication |
| **Multer** | File upload middleware for image handling |
| **Google Gemini AI API** | AI-powered content generation |

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file (or `.env.prod` for production) in the root directory:

```env
MONGO_URI=mongodb://localhost:27017
DB_NAME=LinkSmart
PORT=3001
NODE_ENV=development
ACCESS_TOKEN_SECRET=your-secret-key
REFRESH_TOKEN_SECRET=your-secret-key
JWT_ISSUER=LinkSmart.com
GEMINI_API_KEY=your-gemini-api-key
```

### 4. Run the Application

**Development Mode:**
```bash
npm install
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will be available at: `http://localhost:3001`

## 🔌 API Documentation

### Authentication Endpoints
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/auth/signup` | Register new user | Public |
| `POST` | `/api/auth/login` | User login | Public |

### Site Management Endpoints
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/sites` | Retrieve all sites (paginated) | Authenticated |
| `GET` | `/api/sites/:id` | Get specific site by ID | Authenticated |
| `POST` | `/api/sites` | Create new site | Admin Only |
| `PUT` | `/api/sites/:id` | Update existing site | Admin Only |
| `DELETE` | `/api/sites/:id` | Delete site | Admin Only |

### AI Integration Endpoints
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/ai/generate-description` | Generate AI-powered descriptions | Admin Only |

## 📋 Important Notes

- **File Storage**: Cover images are stored in the `/coverImage` directory
- **Admin Privileges**: Only users with admin role can manage sites and access AI description generation
- **Security**: All protected routes require valid JWT authentication
- **Environment**: Ensure all environment variables are properly configured before running

## 🔧 Project Structure
```
LinkSmart/
├── coverImage/          # Uploaded cover images
├── routes/             # API route definitions
├── models/             # MongoDB data models
├── middleware/         # Authentication & authorization
├── .env               # Environment variables
└── server.js          # Application entry point
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ using Node.js and Modern Web Technologies**
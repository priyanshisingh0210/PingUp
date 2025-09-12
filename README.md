<div align="center">

# PINGUP 📱

Connect, Share, and Engage in Real-Time

![Last Commit](https://img.shields.io/github/last-commit/elyse502/PingUp?style=flat-square)
![Languages](https://img.shields.io/github/languages/top/elyse502/PingUp?style=flat-square&color=blue)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![MERN](https://img.shields.io/badge/Stack-MERN-61DAFB?style=flat-square&logo=react&logoColor=black)

_Powered by cutting-edge technologies:_

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![ImageKit](https://img.shields.io/badge/ImageKit-FF0000?style=flat-square&logo=imagekit&logoColor=white)
![Inngest](https://img.shields.io/badge/Inngest-6C47FF?style=flat-square)
![Clerk](https://img.shields.io/badge/Clerk-6C47FF?style=flat-square&logo=clerk&logoColor=white)

## LIVE - DEMO 🌐

Visit the 👉 [_LINK 🔗_](https://ping-up-ashen.vercel.app/)

| Profile Page                 | Home Page              |
| ---------------------------- | ---------------------- |
| ![Profile](profile_page.png) | ![Home](home_page.png) |

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Core Functionality](#core-functionality)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Performance](#performance)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

---

## Overview

PINGUP is a full-featured social media platform that provides:

- 👥 **Social Networking**: Connect with friends and discover new people
- 💬 **Real-time Messaging**: Instant chat with typing indicators
- 📱 **Stories Feature**: Share ephemeral content that disappears in 24 hours
- 📸 **Media Sharing**: Upload and share images with optimized delivery
- 🔍 **Discoverability**: Find and connect with users based on interests
- ⚡ **Background Processing**: Efficient handling of async tasks with Inngest

Built with the MERN stack and designed for modern social interactions.

---

## Key Features

### 🔐 Authentication & Security

- **Clerk Integration**: Secure authentication with social login options
- **JWT Tokens**: Stateless authentication for API requests
- **Protected Routes**: Role-based access control
- **Session Management**: Secure user sessions

### 💬 Real-time Communication

- **Instant Messaging**: One-on-one and group chats
- **Typing Indicators**: Real-time feedback when users are typing
- **Message Status**: Read receipts and delivery confirmations
- **Online Presence**: User online/offline status

### 📱 Social Features

- **Post System**: Share text and image content with followers
- **Stories**: 24-hour ephemeral content with viewer tracking
- **Follow/Unfollow**: Build your social network
- **Friend Requests**: Manage connections with approval system
- **News Feed**: Personalized content based on connections
- **Notifications**: Real-time alerts for social interactions

### 🖼️ Media Management

- **ImageKit Integration**: Optimized image storage and delivery
- **File Uploads**: Support for multiple image formats
- **Image Optimization**: Automatic resizing and compression
- **CDN Delivery**: Fast global content delivery

### ⚙️ Background Processing

- **Inngest Integration**: Efficient background job processing
- **Scheduled Tasks**: Automated cleanup and maintenance
- **Email Notifications**: Welcome emails and alerts
- **Async Operations**: Non-blocking background processing

---

## Tech Stack

### Frontend (Client)

- **React 18+** - Modern React with hooks and context
- **Axios** - HTTP client for API communication
- **Redux Toolkit** - State management (store.js)
- **React Router** - Client-side navigation
- **Custom Hooks** - Feature-specific logic encapsulation

### Backend (Server)

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time bidirectional communication
- **Inngest** - Background job processing
- **ImageKit** - Image optimization and CDN
- **Nodemailer** - Email notification system
- **JWT** - Authentication tokens

### DevOps & Deployment

- **Vercel** - Frontend deployment platform
- **Render/Railway** - Backend deployment
- **MongoDB Atlas** - Cloud database service
- **ImageKit CDN** - Media content delivery

---

## Architecture

```groovy
PingUp/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── api/           # API configuration
│   │   │   └── axios.js   # Axios instance
│   │   ├── app/           # Redux store
│   │   │   └── store.js   # State management
│   │   ├── assets/        # Static assets
│   │   ├── components/    # Reusable UI components
│   │   │   ├── Loading.jsx
│   │   │   ├── MenuItems.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── PostCard.jsx
│   │   │   ├── ProfileModal.jsx
│   │   │   ├── RecentMessages.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StoriesBar.jsx
│   │   │   ├── StoryModal.jsx
│   │   │   ├── StoryViewer.jsx
│   │   │   ├── UserCard.jsx
│   │   │   └── UserProfileInfo.jsx
│   │   ├── features/      # Feature-based organization
│   │   │   ├── connections/
│   │   │   ├── messages/
│   │   │   └── user/
│   │   ├── pages/         # Route components
│   │   │   ├── ChatBox.jsx
│   │   │   ├── Connections.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── Discover.jsx
│   │   │   ├── Feed.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Messages.jsx
│   │   │   └── Profile.jsx
│   │   └── ...           # Config files
│
├── server/                # Express Backend
│   ├── configs/          # Configuration files
│   │   ├── db.js         # Database configuration
│   │   ├── imageKit.js   # ImageKit configuration
│   │   ├── multer.js     # File upload configuration
│   │   └── nodeMailer.js # Email configuration
│   ├── controllers/      # Business logic
│   │   ├── messageController.js
│   │   ├── postController.js
│   │   ├── storyController.js
│   │   └── userController.js
│   ├── inngest/          # Background jobs
│   │   └── index.js
│   ├── middlewares/      # Custom middlewares
│   │   └── auth.js
│   ├── models/           # Database models
│   │   ├── Connection.js
│   │   ├── Message.js
│   │   ├── Post.js
│   │   ├── Story.js
│   │   └── User.js
│   ├── routes/           # API routes
│   │   ├── messageRoutes.js
│   │   ├── postRoutes.js
│   │   ├── storyRoutes.js
│   │   └── userRoutes.js
│   └── server.js         # Server entry point
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)
- MongoDB Atlas account or local MongoDB
- ImageKit account
- Clerk account
- Inngest account

### Installation

1. Clone the repository:

```console
git clone https://github.com/elyse502/PingUp.git
cd PingUp
```

2. Install client dependencies:

```console
cd client && npm install
```

3. Install server dependencies:

```console
cd ../server && npm install
```

### Environment Variables

**Client (.env)**

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_API_BASE_URL=http://localhost:5000
VITE_IMAGEKIT_URL_ENDPOINT=your-imagekit-endpoint
VITE_IMAGEKIT_PUBLIC_KEY=your-imagekit-public-key
```

**Server (.env)**

```env
MONGODB_URI=your-mongodb-connection-string
CLERK_SECRET_KEY=sk_test_...
IMAGEKIT_PRIVATE_KEY=your-imagekit-private-key
INNGEST_EVENT_KEY=your-inngest-event-key
INNGEST_SIGNING_KEY=your-inngest-signing-key
EMAIL_SERVICE=your-email-service
EMAIL_USER=your-email-username
EMAIL_PASS=your-email-password
JWT_SECRET=your-jwt-secret
PORT=5000
```

4. Start the development servers:

```console
# Terminal 1 - Start backend
cd server && npm run dev

# Terminal 2 - Start frontend
cd client && npm run dev
```

---

## Core Functionality

### 🗂️ User Management

- User registration and authentication via Clerk
- Profile customization with avatars and bios
- Friend request system with approval workflow
- User search and discovery features

### 💬 Messaging System

- Real-time chat with Socket.io
- Conversation history persistence
- Typing indicators and read receipts
- Message notifications

### 📱 Content Sharing

- Create posts with text and images
- Like, comment, and share functionality
- News feed algorithm based on connections
- Hashtag and mention support

### 🎬 Stories Feature

- Upload images/videos as stories
- 24-hour expiration with auto-cleanup
- Viewer tracking and analytics
- Story reactions and replies

### ⚡ Background Jobs

- Email notifications for new messages
- Story expiration cleanup
- Periodic data backups
- Analytics and reporting generation

---

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint   | Description          |
| ------ | ---------- | -------------------- |
| POST   | `/verify`  | Verify Clerk session |
| GET    | `/profile` | Get user profile     |
| PUT    | `/profile` | Update user profile  |

### User Routes (`/api/users`)

| Method | Endpoint       | Description          |
| ------ | -------------- | -------------------- |
| GET    | `/search`      | Search for users     |
| POST   | `/follow`      | Follow a user        |
| DELETE | `/unfollow`    | Unfollow a user      |
| GET    | `/connections` | Get user connections |

### Post Routes (`/api/posts`)

| Method | Endpoint   | Description         |
| ------ | ---------- | ------------------- |
| GET    | `/feed`    | Get news feed       |
| POST   | `/create`  | Create a new post   |
| PUT    | `/like`    | Like a post         |
| POST   | `/comment` | Add comment to post |

### Message Routes (`/api/messages`)

| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| GET    | `/conversations`    | Get user conversations    |
| GET    | `/conversation/:id` | Get specific conversation |
| POST   | `/send`             | Send a message            |

### Story Routes (`/api/stories`)

| Method | Endpoint    | Description                  |
| ------ | ----------- | ---------------------------- |
| POST   | `/upload`   | Upload a story               |
| GET    | `/user/:id` | Get user stories             |
| GET    | `/feed`     | Get stories from connections |

---

## Deployment

### Frontend (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2FPingUp%2Ftree%2Fmain%2Fclient)

### Backend (Render/Railway)

Deploy with environment variables configured for:

- MongoDB Atlas connection
- Clerk authentication
- ImageKit integration
- Inngest background processing

### Database (MongoDB Atlas)

```bash
# Recommended: MongoDB Atlas Cloud
https://www.mongodb.com/atlas
```

### Real-time Services

- **Socket.io** for real-time features
- **Inngest** for background jobs
- **ImageKit** for media optimization

---

## Performance

- ⚡ Lighthouse Score: 90+
- 📦 Optimized Bundle Size with code splitting
- 🚀 Fast image loading with ImageKit CDN
- 📱 Mobile-first responsive design
- 🔒 Secure authentication with Clerk
- ⏱️ Efficient background processing with Inngest

---

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See [`LICENSE`](https://github.com/elyse502/PingUp/blob/main/LICENSE) for more information.

---

## Support

For support, email elyseniyibizi502@gmail.com or create an issue in the GitHub repository.

---

## 📞 Contact

For any questions or support, please contact:

- [**NIYIBIZI Elysée**](https://linktr.ee/niyibizi_elysee)👨🏿‍💻 | [Github](https://github.com/elyse502) | [Linkedin](https://www.linkedin.com/in/niyibizi-elys%C3%A9e/) | [Twitter](https://twitter.com/Niyibizi_Elyse).
- **Email**: <elyseniyibizi502@gmail.com>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/niyibizi-elys%C3%A9e/) [![@phenrysay](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/Niyibizi_Elyse) [![pH-7](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/elyse502)

---

<div align="center">

**PINGUP** - Where connections happen in real time! 🚀

_Built with ❤️ using the MERN stack and modern web technologies._

**Made with ❤️ by <i>[Elysée NIYIBIZI](https://elyse502.github.io/Elysee-Portfolio/)</i>**

[⬆ Back to Top](#table-of-contents)

</div>

<br />

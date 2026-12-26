# PingUp – Connect, Share & Chat 💬

PingUp is a social networking web application where users can connect with people, share posts, interact with their community, and communicate through messages.

Built using the MERN stack with React, Node.js, Express.js, and MongoDB, PingUp integrates Clerk for authentication and ImageKit for media uploads.

## ✨ Features

- **User Authentication:** Secure sign-in and user authentication using Clerk, including Google sign-in.
- **User Profiles:** Create and update profiles, including profile pictures and cover photos.
- **Social Feed:** Explore posts shared by users.
- **Create Posts:** Share content and images.
- **Like & Comment:** Interact with posts through likes and comments.
- **Share Posts:** Copy shareable post links and navigate directly to shared posts.
- **Stories:** Share temporary stories.
- **Connections:** Discover people and manage connection requests.
- **Messaging:** Communicate with connected users.
- **Notifications:** Receive in-app notifications for messages.
- **Media Uploads:** Upload profile images, cover photos, and post media using ImageKit.
- **Responsive UI:** Designed to work across different screen sizes.

## 🛠️ Tech Stack

**Frontend**
- React 19
- JavaScript
- HTML5 & CSS3
- Tailwind CSS
- Redux Toolkit
- React Router
- Clerk React
- Axios
- Vite
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Clerk Express
- Inngest
- ImageKit
- Nodemailer

## 📁 Project Structure

```text
PingUp/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── inngest/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/priyanshisingh0210/PingUp.git
cd PingUp
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd ~/Desktop/PingUp/client
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=4000
FRONTEND_URL=http://localhost:5173

MONGODB_URL=your_mongodb_connection_string

CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
SENDER_EMAIL=your_sender_email
```

Create another `.env` file inside the `client` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASEURL=http://localhost:4000
```

**Required services:**
- MongoDB Atlas – Database
- Clerk – Authentication
- ImageKit – Image and media uploads
- Inngest – Background functions

Replace the placeholder values with your own credentials. Never upload `.env` files or expose private keys on GitHub.

### 5. Run the application

**Start the backend:**

```bash
cd server
npm run server
```

The backend runs on:

`http://localhost:4000`

**Start the frontend:**

In another terminal:

```bash
cd client
npm run dev
```

Open the local development URL displayed by Vite, usually:

`http://localhost:5173`

Keep both terminals running while using the application.

## 🖼️ Application Screenshots

### 1. Login Page
![PingUp Login](screenshots/login.png)

### 2. Home Feed
![PingUp Home Feed](screenshots/feed.png)

### 3. User Profile
![PingUp Profile](screenshots/profile.png)

### 4. Create Post
![PingUp Create Post](screenshots/create-post.png)

### 5. Discover People
![PingUp Discover](screenshots/discover.png)

### 6. Connections
![PingUp Connections](screenshots/connection.png)

### 7. Messaging
![PingUp Messages](screenshots/message.png)

## 🔮 Future Improvements

- Improve real-time messaging experience.
- Enhance notification functionality.
- Add additional social interaction features.
- Improve performance and user experience.
- Deploy the application for public access.

## 📚 What I Learned

While working on PingUp, I gained experience with:

- Building a full-stack application using the MERN stack.
- Integrating third-party authentication using Clerk.
- Connecting React applications with Express APIs.
- Managing application state using Redux Toolkit.
- Working with MongoDB and Mongoose.
- Handling image uploads using ImageKit.
- Implementing social interactions such as likes, comments, and post sharing.
- Debugging frontend and backend integration issues.
- Using Git and GitHub for version control.

## 👩‍💻 Developer

**Priyanshi Singh**

- GitHub: [@priyanshisingh0210](https://github.com/priyanshisingh0210)
- LinkedIn: [Priyanshi Singh](https://linkedin.com/in/priyanshi-singh-8b4158313)

## 📄 License

This project is based on an open-source project originally distributed under the MIT License.

The original license and copyright notices are retained in the repository. Please refer to the `LICENSE` file for details.

---

⭐ If you find this project interesting, feel free to explore the repository!
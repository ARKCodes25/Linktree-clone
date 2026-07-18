# 🌳 Linktree Clone

A full-stack **Linktree Clone** built with **Next.js**, allowing users to create a personalized page with a unique handle and share multiple links from a single profile.

> ⚠️ **Note:** This project is currently **not responsive** and is best viewed on desktop screens.

---

## 📖 About the Project

This project replicates the core functionality of Linktree, where users can generate a custom profile page using a unique handle and display multiple social or website links.

The application uses **MongoDB** as the database and **Next.js App Router** for routing and API handling.

---

## ✨ Features

- 🔗 Create a personalized Linktree page
- 👤 Unique user handle support
- ➕ Add multiple links
- 📄 Dynamic profile pages
- 💾 MongoDB database integration
- ⚡ Built using Next.js App Router
- 🎨 Simple and clean UI

---

## 🛠️ Tech Stack

### Frontend
- Next.js 15
- React
- CSS

### Backend
- Next.js API Routes

### Database
- MongoDB

---

## 📂 Project Structure

```text
.
├── app
│   ├── [handle]
│   │   └── page.js
│   ├── api
│   │   └── add
│   │       └── route.js
│   ├── generate
│   ├── learn
│   ├── marketplace
│   ├── pricing
│   ├── products
│   ├── templates
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── component
│   └── Navbar.jsx
│
├── lib
│   └── mongodb.js
│
├── public
│   ├── Bannerlogin.webp
│   ├── Koy.webp
│   └── ...
│
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/yourusername/linktree-clone.git
```

### Navigate to the project

```bash
cd linktree-clone
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string
```

### Run the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```


---

## 📚 Learning Outcomes

Through this project, I gained experience with:

- Next.js App Router
- Dynamic Routing
- API Routes
- MongoDB Integration
- Server-side Rendering
- React Components
- Project Folder Organization
- CRUD Operations
- Environment Variables

---

## 🙏 Acknowledgements

This project was built as part of my web development learning journey.

I took guidance and inspiration from:

- YouTube tutorials
- AI-assisted learning tools

The project was developed to better understand full-stack development with Next.js and MongoDB.

---

## 📄 License

This project is intended for educational and portfolio purposes only.

---

## ⭐ Support

If you found this project useful or learned something from it, consider giving it a ⭐ on GitHub.

---

Made with ❤️ using **Next.js** and **MongoDB**.

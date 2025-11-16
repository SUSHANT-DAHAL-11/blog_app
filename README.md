---

# **BlogSphere – MERN Stack Blog Application**

BlogSphere is a simple yet powerful blogging platform built using the **MERN stack**.
Users can create, edit, and view blog posts on any topic they like. The focus is on simplicity, clean UI, and seamless CRUD operations.

---

## 📝 **Features**

### ✍️ **Create Blog Posts**

* Write blogs on any topic
* Rich-text or plain-text content (based on your app)
* Automatic timestamping

### 🔍 **Read & Explore**

* View all blog posts
* Open individual blog pages
* Clean reading layout

### ✏️ **Update & Edit**

* Edit your own blog posts
* Save changes instantly

### 🗑️ **Delete**

* Remove posts you no longer want

### 🧱 **Tech Stack**

**Frontend:** React, Axios, React Router
**Backend:** Node.js, Express.js
**Database:** MongoDB + Mongoose
**Auth (optional):** JWT + bcrypt

---

## 📂 **Project Structure**

```
/client
  ├── src
  ├── components
  ├── pages
  └── utils

/server
  ├── controllers
  ├── routes
  ├── models
  ├── middleware
  └── config (DB config)
```

---

## ⚙️ **Installation & Setup**

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/blogsphere.git
cd blogsphere
```

### 2️⃣ Install server dependencies

```bash
cd server
npm install
```

### 3️⃣ Install client dependencies

```bash
cd ../client
npm install
```

---

## 🔑 **Environment Variables**

Create a `.env` file inside **/server** with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key   # only if auth is used
```

---

## ▶️ **Running the App**

### Start backend:

```bash
cd server
npm run dev
```

### Start frontend:

```bash
cd client
npm start
```

---

## 📄 **API Endpoints (Basic)**

### **Posts**

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/posts     | Get all posts     |
| GET    | /api/posts/:id | Get single post   |
| POST   | /api/posts     | Create a new post |
| PUT    | /api/posts/:id | Update a post     |
| DELETE | /api/posts/:id | Delete a post     |

### **Auth (If included)**

| Method | Endpoint           | Description |
| ------ | ------------------ | ----------- |
| POST   | /api/auth/register | Create user |
| POST   | /api/auth/login    | Login       |

---

## 🔮 **Future Enhancements**

* Categories & tags
* Comments section
* User profiles and avatars
* Like/favorite system
* Search & filtering
* Markdown editor integration
* Dark mode

---

## 🤝 **Contributing**

Pull requests are welcome. For large changes, create an issue first to discuss what you’d like to modify.

---

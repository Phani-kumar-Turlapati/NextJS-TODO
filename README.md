# 📝 Phani Todo List App (Redux Toolkit + Tailwind CSS)

This is a simple yet fully functional **Todo List Application** built using **Next.js 13**, **Redux Toolkit**, and **Tailwind CSS**.  
It allows users to **add, delete, and mark tasks as completed**, demonstrating a clear understanding of **React state management**, **Next.js App Router**, and **Redux Toolkit**.

> 🚀 *Firebase Authentication (Email/Password login) will be integrated by the end of the day to add secure login and signup functionality.*

---

## 🌟 Features

✅ Add new todos  
✅ Delete existing todos  
✅ Mark todos as completed or incomplete  
✅ Global state management with Redux Toolkit  
✅ Clean folder structure for scalability  
✅ Modern UI with Tailwind CSS  
✅ Built with Next.js App Router (v13+)  

---

## 🧠 Learning Outcomes

Through this project, I gained strong hands-on experience with:
- Next.js App Router and folder-based routing  
- Redux Toolkit (store, slice, actions, reducers)  
- Client-side state management using `useSelector` and `useDispatch`  
- Component-based architecture in React  
- Styling with Tailwind CSS  
- Integration planning for Firebase Authentication  

---

## 🏗️ Tech Stack

| Technology | Purpose |
|-------------|----------|
| **Next.js 13** | React-based framework for building web apps |
| **Redux Toolkit** | Simplified global state management |
| **React** | UI development |
| **Tailwind CSS** | Utility-first CSS framework |
| **Firebase (Coming Soon)** | Authentication & backend integration |
| **JavaScript (ES6)** | Application logic |

---

## 📂 Folder Structure

src/
├── app/
│ ├── layout.js → Root layout & Redux Provider
│ ├── page.js → Main Todo UI
│ └── globals.css → Global styling
│
└── redux/
├── store.js → Configures Redux store
└── features/
└── todoSlice.js → Reducers & actions for todo management

yaml
Copy code

---

## ⚙️ Installation & Setup

1️⃣ **Clone the repository**
```bash
git clone https://github.com/<your-username>/nextjs-redux-todo.git
2️⃣ Navigate to the project

bash
Copy code
cd nextjs-redux-todo
3️⃣ Install dependencies

bash
Copy code
npm install
4️⃣ Run the development server

bash
Copy code
npm run dev
5️⃣ Open your browser

arduino
Copy code
http://localhost:3000
🧩 Firebase Authentication (In Progress)
🔒 Firebase Authentication (Email & Password) integration is currently being added.
This feature will include:

Signup & Login pages

Protected routes for authenticated users

Logout functionality

Firebase context for managing user sessions

Expected Completion: End of the day (today)

Once integrated, users will need to log in before accessing the Todo List, making this a secure, production-ready app.

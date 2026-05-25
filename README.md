# 🍜 DormFood — ระบบแชร์เมนูอาหารสำหรับหอพัก

> **React 18 + Node.js + Express + MongoDB** | Mobile-First Design

---

## 📁 โครงสร้างโปรเจกต์

```
DormFood/
│
├── 📂 frontend/                 ← React Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js             ← Entry point
│   │   └── App.js               ← ทุกหน้า + Component รวมไว้ที่นี่
│   ├── .env.example
│   └── package.json
│
├── 📂 backend/                  ← Express + MongoDB API
│   ├── src/
│   │   ├── server.js            ← Express entry point
│   │   ├── seed.js              ← สร้างข้อมูลตัวอย่าง
│   │   ├── models/
│   │   │   ├── User.js          ← Schema ผู้ใช้งาน
│   │   │   ├── Menu.js          ← Schema เมนูอาหาร
│   │   │   └── Category.js      ← Schema หมวดหมู่
│   │   ├── routes/
│   │   │   ├── auth.js          ← Register / Login / Profile
│   │   │   ├── menus.js         ← CRUD เมนู + Like / Save / Comment
│   │   │   ├── admin.js         ← Admin dashboard API
│   │   │   └── categories.js    ← จัดการหมวดหมู่
│   │   └── middleware/
│   │       └── auth.js          ← JWT verify + role guard
│   ├── uploads/                 ← รูปภาพที่อัปโหลด
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🚀 วิธีติดตั้งและรัน

### ข้อกำหนด
- **Node.js** v18+
- **MongoDB** (local หรือ Atlas)

---

### 1️⃣ ตั้งค่า Backend

```bash
# เข้าโฟลเดอร์ backend
cd backend

# คัดลอกและแก้ไข environment variables
cp .env.example .env
# แก้ไข MONGO_URI ใน .env ตามการตั้งค่าของคุณ

# ติดตั้ง dependencies
npm install

# (แนะนำ) สร้างข้อมูลตัวอย่าง
npm run seed

# รัน server
npm run dev     ← development mode (auto-restart)
npm start       ← production mode
```

✅ Server จะรันที่ **http://localhost:5000**

---

### 2️⃣ ตั้งค่า Frontend

```bash
# เปิด terminal ใหม่ เข้าโฟลเดอร์ frontend
cd frontend

# คัดลอก environment
cp .env.example .env

# ติดตั้ง dependencies
npm install

# รัน React app
npm start
```

✅ App จะเปิดที่ **http://localhost:3000**

---

## 🔑 บัญชีทดสอบ (หลัง seed)

| Role          | Email           | Password |
|---------------|-----------------|----------|
| 👨‍💼 Admin    | admin@dorm.com  | admin123 |
| 👩 สมาชิก    | min@dorm.com    | pass123  |
| 🧑 สมาชิก    | pim@dorm.com    | pass123  |

---

## 📡 API Reference

### 🔐 Auth
```
POST   /api/auth/register     สมัครสมาชิก
POST   /api/auth/login        เข้าสู่ระบบ → รับ JWT token
GET    /api/auth/me           ดูข้อมูลตัวเอง         [ต้อง login]
PUT    /api/auth/profile      แก้ไขโปรไฟล์            [ต้อง login]
```

### 🍽️ Menus (CRUD)
```
GET    /api/menus             ดูเมนูทั้งหมด  ?category=&search=&page=&limit=
GET    /api/menus/:id         ดูเมนูเดี่ยว
POST   /api/menus             เพิ่มเมนู                [ต้อง login]
PUT    /api/menus/:id         แก้ไขเมนู               [เจ้าของ/Admin]
DELETE /api/menus/:id         ลบเมนู                  [เจ้าของ/Admin]
POST   /api/menus/:id/like    ถูกใจ / เลิกถูกใจ      [ต้อง login]
POST   /api/menus/:id/save    บันทึก / เลิกบันทึก    [ต้อง login]
POST   /api/menus/:id/comments         เพิ่มความคิดเห็น  [ต้อง login]
DELETE /api/menus/:id/comments/:cId    ลบความคิดเห็น    [เจ้าของ/Admin]
```

### 📂 Categories
```
GET    /api/categories        ดูหมวดหมู่ทั้งหมด
POST   /api/categories        เพิ่มหมวดหมู่  [Admin]
DELETE /api/categories/:name  ลบหมวดหมู่    [Admin]
```

### 👨‍💼 Admin
```
GET    /api/admin/stats       สถิติระบบ     [Admin]
GET    /api/admin/users       รายชื่อสมาชิก [Admin]
DELETE /api/admin/users/:id   ลบสมาชิก     [Admin]
GET    /api/admin/menus       เมนูทั้งหมด  [Admin]
GET    /api/admin/comments    ความคิดเห็น  [Admin]
```

---

## 🔧 เชื่อม Frontend → Backend จริง

ใน `frontend/src/App.js` ให้แก้ส่วน "API layer" (หาจาก comment):

```js
const API = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// ตัวอย่าง login จริง:
const login = async (email, password) => {
  const res  = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }
};
```

---

## 🛠 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18, CSS-in-JS (inline)      |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB, Mongoose ODM             |
| Auth       | JWT, bcryptjs                     |
| File Upload| Multer                            |
| Fonts      | Playfair Display, Noto Sans Thai  |

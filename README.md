# 💳 Razorpay Payment Gateway Integration (Node.js + MongoDB)

A simple and secure payment gateway integration using **Razorpay**, built with **Node.js, Express, MongoDB, and vanilla frontend**.

---

## 🚀 Features

- Create Razorpay orders from backend
- Open Razorpay checkout popup
- Secure payment verification using HMAC SHA256
- Store payment details in MongoDB
- Payment success/failure handling
- Simple frontend UI for testing payments

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- Razorpay API
- HTML, CSS, JavaScript
- dotenv
- crypto (Node.js built-in module)

---

## 📁 Project Structure

payment-gateway/
│
├── models/
│ └── Payment.js
│
├── public/
│ ├── index.html
│ └── success.html
│
├── server.js
├── .env
└── package.json


---

## ⚙️ Environment Variables

Create a `.env` file in root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret


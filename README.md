# 🚀 AI & Robotics Summer Workshop — Kidrove

A responsive workshop landing page built with React.js and Node.js/Express for Kidrove.

## 🌐 Live Demo
- Frontend: [Deploy to Vercel]
- Backend: [Deploy to Render]

## 📁 Project Structure
```
kidrove-workshop/
├── frontend/         # React.js app
│   └── src/
│       └── components/
│           ├── Navbar.js
│           ├── Hero.js
│           ├── WorkshopDetails.js
│           ├── LearningOutcomes.js
│           ├── FAQ.js
│           ├── RegistrationForm.js
│           └── Footer.js
└── backend/          # Express.js API
    ├── models/
    │   └── Enquiry.js
    ├── server.js
    └── .env
```

## ⚙️ Setup

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
npm install
```

Create `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

```bash
npm run dev
```

## 🔗 API

### POST /api/enquiry
Accepts registration form data.

**Request Body:**
```json
{
  "name": "Parent Name",
  "email": "parent@email.com",
  "phone": "9876543210"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Registration submitted successfully!",
  "data": { "id": "...", "name": "...", "email": "...", "workshop": "..." }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": { "phone": "Valid 10-digit phone number is required" }
}
```

## 📝 Submission Note

**Approach:**
I built this as a clean, component-based React application modeled after Kidrove's colorful and child-friendly design style. The UI uses a blue/orange/green palette with rounded cards, emoji accents, and micro-animations to create an engaging experience for parents. The backend uses Express.js with MongoDB (Mongoose) for storing enquiries, with manual validation on both frontend and backend layers for robustness.

**Improvements with more time:**
I would add TypeScript for type safety, Tailwind CSS for faster styling, an admin dashboard to view all registrations, email confirmation using Nodemailer, a payment gateway integration (Razorpay), and proper rate limiting and security middleware (helmet, express-rate-limit) on the backend.

## 👩‍💻 Author
Radhika Dudam — github.com/radhikadudam

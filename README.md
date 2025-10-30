# 🌿 AyurSutra - AI-Powered Ayurveda Wellness Platform

A complete, production-ready MERN stack application for Ayurvedic wellness management with AI-powered recommendations, role-based dashboards, and comprehensive therapy management.

## 🚀 Features

### User Roles
- **Guest**: Browse home, therapies, resources, about, and contact pages
- **Patient**: Health assessments, AI recommendations, book consultations, manage appointments
- **Doctor**: View appointments, manage patients, add articles, monitor therapy sessions
- **Therapist**: View schedule, mark sessions complete, add therapy notes
- **Admin**: Manage users, doctors, inventory, view system reports

### Core Functionality
- ✅ JWT-based authentication with role-based access control
- ✅ AI-powered Dosha assessment and personalized recommendations
- ✅ Appointment booking and management
- ✅ Therapy session scheduling and tracking
- ✅ Inventory management for herbs and supplies
- ✅ Billing and invoice generation
- ✅ Feedback and rating system
- ✅ Resource library with Ayurvedic articles
- ✅ Contact form and inquiry management

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **React Router DOM** for navigation
- **TailwindCSS** for styling
- **Axios** for API calls
- **Framer Motion** for animations
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled

### Database
- MongoDB with 11 collections
- Comprehensive seed data included

## 📁 Project Structure

```
AyurSutra/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── assessmentController.js
│   │   ├── recommendationController.js
│   │   ├── appointmentController.js
│   │   ├── therapyController.js
│   │   ├── articleController.js
│   │   ├── feedbackController.js
│   │   ├── inventoryController.js
│   │   ├── billingController.js
│   │   ├── contactController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Patient.js
│   │   ├── TherapySession.js
│   │   ├── Assessment.js
│   │   ├── Recommendation.js
│   │   ├── Appointment.js
│   │   ├── Article.js
│   │   ├── Feedback.js
│   │   ├── Inventory.js
│   │   ├── Billing.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── assessment.js
│   │   ├── recommendation.js
│   │   ├── appointment.js
│   │   ├── therapy.js
│   │   ├── article.js
│   │   ├── feedback.js
│   │   ├── inventory.js
│   │   ├── billing.js
│   │   ├── contact.js
│   │   └── admin.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── DoctorDashboard.jsx
│   │   │   ├── TherapistDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Assessment.jsx
│   │   │   ├── Recommendations.jsx
│   │   │   ├── Therapies.jsx
│   │   │   ├── Consult.jsx
│   │   │   ├── Resources.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd AyurSutra
```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Update .env with your MongoDB URI
# MONGO_URI=mongodb://localhost:27017/ayursutra
# JWT_SECRET=your_secret_key_here
# PORT=5000

# Seed the database with demo data
npm run seed

# Start the backend server
npm run dev
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install

# Start the frontend development server
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 👤 Demo Credentials

### Patient Account
- Email: `rahul@ayursutra.com`
- Password: `password123`

### Doctor Account
- Email: `meera@ayursutra.com`
- Password: `password123`

### Therapist Account
- Email: `rajesh@ayursutra.com`
- Password: `password123`

### Admin Account
- Email: `admin@ayursutra.com`
- Password: `password123`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Assessment
- `POST /api/assessment` - Create health assessment
- `GET /api/assessment` - Get user assessments
- `GET /api/assessment/latest` - Get latest assessment

### Recommendations
- `GET /api/recommendations` - Get user recommendations
- `GET /api/recommendations/latest` - Get latest recommendation

### Appointments
- `GET /api/appointments/doctors` - Get all doctors
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/user` - Get user appointments
- `GET /api/appointments/doctor` - Get doctor appointments
- `PATCH /api/appointments/:id` - Update appointment status

### Therapy
- `GET /api/therapy/types` - Get therapy types
- `POST /api/therapy` - Create therapy session
- `GET /api/therapy/patient` - Get patient sessions
- `GET /api/therapy/therapist` - Get therapist sessions
- `GET /api/therapy/all` - Get all sessions (doctor/admin)
- `PATCH /api/therapy/:id` - Update session status

### Articles
- `GET /api/articles` - Get all articles
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Create article (doctor/admin)
- `PATCH /api/articles/:id` - Update article
- `DELETE /api/articles/:id` - Delete article

### Feedback
- `POST /api/feedback` - Create feedback
- `GET /api/feedback/all` - Get all feedback (admin/doctor)
- `GET /api/feedback/patient` - Get patient feedback

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/low-stock` - Get low stock items
- `POST /api/inventory` - Create inventory item
- `PATCH /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Delete inventory item

### Billing
- `GET /api/billing/all` - Get all bills (admin/doctor)
- `GET /api/billing/patient` - Get patient bills
- `POST /api/billing` - Create bill
- `PATCH /api/billing/:id` - Update bill status

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `PATCH /api/contact/:id` - Update contact status

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

## 🎨 Design System

### Colors
- Primary Green: `#9DC183`
- Dark Green: `#3D6B35`
- Light Green: `#F2F7F2`
- Beige: `#F9F5EB`
- Brown: `#4B3F30`

### Typography
- Font Family: Inter, Poppins

## 🔒 Security Features
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- CORS configuration
- Input validation

## 📦 Database Collections

1. **Users** - User accounts with roles
2. **Patients** - Patient profiles and medical history
3. **Assessments** - Health assessment data
4. **Recommendations** - AI-generated wellness recommendations
5. **Appointments** - Doctor-patient appointments
6. **TherapySessions** - Therapy session records
7. **Articles** - Educational content
8. **Feedback** - User feedback and ratings
9. **Inventory** - Herb and supply inventory
10. **Billing** - Payment and invoice records
11. **Contacts** - Contact form submissions

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Connect MongoDB Atlas
3. Deploy backend

### Frontend Deployment (Vercel/Netlify)
1. Build frontend: `npm run build`
2. Set VITE_API_URL environment variable
3. Deploy

## 📝 License

This project is licensed under the MIT License.

## 👥 Contributors

Built with ❤️ for Ayurvedic wellness

## 🙏 Acknowledgments

- Ayurvedic wisdom and traditional practices
- Modern web technologies
- Open-source community

---

**Note**: This is a demonstration project. For production use, ensure proper security audits, data validation, and compliance with healthcare regulations.

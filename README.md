# 🏨 Hotel Booking System

A full-stack hotel booking application built with **Angular 18** (frontend) and **Node.js/Express** (backend) with **MongoDB** database.

## 🌟 Features

### Frontend Features
- **🔍 Hotel Search**: Advanced search with location, dates, and guest selection
- **🏨 Hotel Listings**: Beautiful card-based display with gradient designs and glass morphism effects
- **👥 Guest Management**: Interactive guest selector with + and - controls
- **📅 Booking System**: Complete booking flow with form validation
- **💳 Payment Integration**: Secure payment component with modern UI
- **📖 My Bookings**: View and manage personal bookings
- **⭐ Feedback System**: Rate and review hotels
- **🔐 Authentication**: User registration and login system
- **📱 Responsive Design**: Mobile-friendly interface

### Backend Features
- **🗄️ MongoDB Integration**: Complete CRUD operations
- **🔒 User Authentication**: JWT-based authentication
- **🏨 Hotel Management**: Hotel CRUD operations
- **📋 Booking Management**: Handle booking lifecycle
- **💬 Feedback System**: Store and retrieve user reviews
- **🔐 Role-based Access**: User and manager roles
- **⚡ RESTful APIs**: Well-structured API endpoints

## 🚀 Tech Stack

### Frontend
- **Framework**: Angular 18 (Standalone Components)
- **Language**: TypeScript
- **Styling**: CSS3 with Gradients, Glass Morphism, Animations
- **UI Components**: Bootstrap 5, Bootstrap Icons
- **State Management**: Session Storage, Services
- **Routing**: Angular Router with Guards

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Password**: bcrypt for hashing
- **CORS**: Cross-origin resource sharing enabled

## 📁 Project Structure

```
Project_final-main/
├── backend/
│   ├── controllers/
│   │   ├── Feedback.js
│   │   ├── GuestBooking.js
│   │   ├── HotelController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Feedback.js
│   │   ├── GuestSchema.js
│   │   ├── Hotel.js
│   │   ├── User.js
│   │   └── UserCreds.js
│   ├── routes/
│   │   ├── hotelRoute.js
│   │   └── userRoute.js
│   ├── config/
│   │   ├── connectDb.js
│   │   └── passport_Config.js
│   ├── middleware/
│   │   ├── Role.js
│   │   └── Validators.js
│   ├── app.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   ├── services/
    │   │   ├── guards/
    │   │   └── interfaces/
    │   ├── assets/
    │   ├── index.html
    │   └── styles.css
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Angular CLI (`npm install -g @angular/cli`)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/hotel-booking
   JWT_SECRET=your-secret-key
   PORT=5000
   ```

4. **Start the server**
   ```bash
   npm start
   # or for development
   nodemon server.js
   ```

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```

4. **Access the application**
   Open your browser and navigate to `http://localhost:4200`

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Hotels
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels/:id` - Get hotel by ID
- `POST /api/hotels` - Create hotel (Manager only)
- `PUT /api/hotels/:id` - Update hotel (Manager only)
- `DELETE /api/hotels/:id` - Delete hotel (Manager only)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/:userId` - Get user bookings
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback/hotel/:hotelId` - Get hotel feedback

## 🎨 UI/UX Features

### Visual Enhancements
- **Gradient Backgrounds**: Beautiful blue gradient themes
- **Glass Morphism**: Frosted glass effects with backdrop blur
- **Hover Animations**: Smooth transitions and transform effects
- **Card Designs**: Modern card layouts with shadows and rounded corners
- **Responsive Grid**: Auto-fit grid layouts for different screen sizes

### Interactive Elements
- **Guest Selector**: + and - buttons for selecting adults, children, rooms
- **Search Persistence**: Form state maintained across navigation
- **Payment Flow**: Complete payment integration with data clearing
- **Booking Management**: View, cancel, and provide feedback on bookings

## 🔐 Authentication Flow

1. **Registration**: Users can register with email and password
2. **Login**: JWT token-based authentication
3. **Protected Routes**: AuthGuard protects authenticated routes
4. **Role Management**: Different access levels for users and managers

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Medium screen adaptations
- **Desktop**: Full-featured desktop experience
- **Touch Friendly**: Large buttons and touch targets

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas (recommended for production)
2. Deploy to platforms like Heroku, Railway, or DigitalOcean
3. Configure environment variables
4. Set up CORS for your frontend domain

### Frontend Deployment
1. Build the production version:
   ```bash
   ng build --prod
   ```
2. Deploy `dist/` folder to:
   - Netlify
   - Vercel
   - Firebase Hosting
   - AWS S3

## 🧪 Testing

Run tests for both frontend and backend:

```bash
# Frontend tests
cd frontend
ng test

# Backend tests (if available)
cd backend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jay Tiwari**
- GitHub: [@JayTiwari-Cog](https://github.com/JayTiwari-Cog)
- Email: 2439077@cognizant.com

## 🙏 Acknowledgments

- Angular team for the amazing framework
- Bootstrap for the UI components
- MongoDB for the robust database solution
- All contributors and testers

---

⭐ **If you find this project helpful, please give it a star!** ⭐
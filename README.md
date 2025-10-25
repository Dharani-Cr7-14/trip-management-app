# 🌍 Trip Management App

A full-stack web application for managing travel trips with user authentication, trip enrollment, and rating system.

## ✨ Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Trip Management**: Browse and manage available trips
- **Trip Enrollment**: Users can enroll in trips with preferences
- **Rating System**: Rate trips from 1-5 stars
- **Responsive Design**: Modern UI with gradient backgrounds
- **Database Integration**: MongoDB for data persistence

## 🚀 Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Security**: bcryptjs for password hashing

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd foodapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```
MONGO_URI=mongodb://localhost:27017/foodapp
PORT=3000
JWT_SECRET=your-secret-key-change-in-production
```

4. Start the server:
```bash
npm start
```

## 🌐 Usage

1. **Access the app**: Open `http://localhost:3000` in your browser
2. **Register**: Create a new account at `/register`
3. **Login**: Sign in with your credentials
4. **Browse Trips**: View available trips at `/trips`
5. **Enroll**: Click "Enroll" on any trip to join
6. **Rate**: Rate trips to help other users

## 📁 Project Structure

```
foodapp/
├── models/           # Database models
│   ├── User.js      # User schema
│   ├── Trip.js      # Trip schema
│   └── Enrollment.js # Enrollment schema
├── routes/           # API routes
│   ├── authRoutes.js # Authentication routes
│   └── tripRoutes.js # Trip management routes
├── public/           # Frontend files
│   ├── login.html    # Login page
│   ├── register.html # Registration page
│   ├── trips.html    # Trips page
│   └── style.css     # Styling
├── middleware/       # Custom middleware
├── server.js         # Main server file
└── package.json      # Dependencies
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create new trip
- `POST /api/trips/enroll` - Enroll in trip
- `POST /api/trips/rate` - Rate a trip

## 🎯 Sample Trips

The app comes with 5 pre-loaded sample trips:
- 🇫🇷 Paris Adventure
- 🇯🇵 Tokyo Cultural Experience
- 🦁 Safari Adventure
- 🏝️ Bali Beach Paradise
- 🗽 New York City Explorer

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- CORS enabled for cross-origin requests
- Input validation and sanitization

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

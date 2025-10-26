# 🏠 MyHome - Real Estate Web Application

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.1.0-blue.svg)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-lightgrey.svg)](https://www.sqlite.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

A modern, full-stack real estate web application that enables users to browse, search, and enquire about properties for **Buy**, **Rent**, and **Sold** listings. Built with Node.js, Express, SQLite, and vanilla HTML/CSS/JavaScript.

## 🌟 Features

### 🏡 Property Management
- **Property Listings**: Browse properties with advanced filtering (suburb, postcode, price range, bedrooms, property type)
- **Property Details**: Comprehensive property pages with image galleries, specifications, and pricing
- **Search & Filter**: Advanced search functionality with multiple filter options
- **Property Status**: Support for Buy, Rent, and Sold property listings

### 👤 User Management
- **User Authentication**: Secure login and registration system
- **User Profiles**: Manage personal information and preferences
- **Wishlist**: Save and manage favorite properties
- **Session Management**: Secure session handling with Express sessions

### 📅 Booking & Enquiries
- **Property Enquiries**: Contact agents directly through property listings
- **Inspection Booking**: Schedule property inspections with available time slots
- **Agent Directory**: Find and connect with real estate agents

### 📱 User Experience
- **Responsive Design**: Mobile-first design that works on all devices
- **Interactive UI**: Modern, clean interface with smooth navigation
- **Image Galleries**: High-quality property image displays
- **News Section**: Real estate news and market insights

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nguyenTran2706/ASD-Advanced-Software-Development.git
   cd ASD-Advanced-Software-Development
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Initialize the database**
   ```bash
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or for production
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
├── app.js                 # Express server configuration
├── database.js            # SQLite database setup and schema
├── package.json           # Project dependencies and scripts
├── azure-pipelines.yml    # CI/CD pipeline configuration
│
├── backend/               # Server-side logic
│   ├── auth.js           # Authentication routes
│   ├── listings.js       # Property listings API
│   ├── enquiries.js      # Enquiry management
│   ├── inspections.js    # Inspection booking
│   ├── profile.js        # User profile management
│   ├── properties.js     # Property operations
│   └── validation.js     # Input validation utilities
│
├── frontend/              # Client-side application
│   ├── index.html        # Homepage
│   ├── buy.html          # Buy listings page
│   ├── rent.html         # Rent listings page
│   ├── sold.html         # Sold listings page
│   ├── property.html     # Property details page
│   ├── enquire.html      # Enquiry form
│   ├── login.html        # User login
│   ├── signUp.html       # User registration
│   ├── profile.html      # User profile
│   ├── wishlist.html     # Saved properties
│   ├── bookInspection.html # Inspection booking
│   └── js/               # Client-side JavaScript
│
├── css/                   # Stylesheets
│   └── style.css         # Main stylesheet
│
├── Assets/                # Static assets
│   ├── Logo.png          # Application logo
│   └── [property-images] # Property and UI images
│
├── scripts/               # Utility scripts
│   ├── seed.js           # Database seeding
│   └── startup.js        # Application startup
│
└── test/                  # Test suites
    ├── enquiries.test.js  # Enquiry functionality tests
    ├── validation.test.js # Validation tests
    └── smoke.test.js      # Basic functionality tests
```

## 🔌 API Endpoints

### Property Listings
- `GET /api/listings` - Get filtered property listings
  - Query parameters: `status`, `q`, `type`, `minBeds`, `limit`, `offset`
- `GET /api/listings/:id` - Get specific property details
- `POST /api/listings` - Create new property listing

### User Management
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Enquiries & Inspections
- `POST /api/enquiries` - Submit property enquiry
- `POST /api/inspections` - Book property inspection
- `GET /api/inspections` - Get user's inspections

## 🛠 Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **SQLite3** - Lightweight database
- **Express Session** - Session management

### Frontend
- **HTML5** - Markup language
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - Client-side functionality
- **Responsive Design** - Mobile-first approach

### Development Tools
- **Nodemon** - Development server with auto-reload
- **Jest** - Testing framework
- **Azure Pipelines** - CI/CD pipeline

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- enquiries.test.js
```

## 📝 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run test suite
- `npm run db:seed` - Seed database with sample data
- `npm run db:reset` - Reset and reseed database

## 👥 Team & Contributors

| Team Member | Role | Responsibilities |
|-------------|------|------------------|
| **Dicky Evaldo** | Frontend Developer | Property Search, Filtering, Wishlist Features |
| **Ron Tran** | Full-Stack Developer | User Authentication, Profile Management, User Experience |
| **Khoi Nguyen Tran** | Backend Developer | Inspection Booking, Enquiry System, Agent Integration |
| **Tran Bao Khoi Le** | Frontend Developer | Property Listings, Map Integration, UI/UX Design |

## 🚧 Development Roadmap

### Current Features ✅
- Property listings with filtering
- User authentication and profiles
- Property enquiries and inspections
- Responsive web design
- Database integration

### Planned Features 🔄
- [ ] Advanced map integration
- [ ] Real-time notifications
- [ ] Property comparison tool
- [ ] Mobile application
- [ ] Payment integration
- [ ] Advanced analytics dashboard

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secret-key-here
DB_PATH=./database.db
```

### Database Schema
The application uses SQLite with the following main tables:
- `users` - User account information
- `listings` - Property listings
- `enquiries` - Property enquiries
- `inspections` - Inspection bookings

## 📞 Support

For support, email the development team or create an issue in the GitHub repository.

## 🙏 Acknowledgments

- Built as part of Advanced Software Development coursework
- Thanks to all team members for their contributions
- Special thanks to the open-source community for the tools and libraries used

---

**Made with ❤️ by the MyHome Development Team**
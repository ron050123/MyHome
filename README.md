# 🏠 MyHome — Real Estate Web App
A full-stack, **responsive** web app for browsing properties to **Buy**, **Rent**, and view **Sold** results, with a simple **enquiry** flow to contact agents. Built with **Node.js + Express**, **SQLite**, and **vanilla HTML/CSS/JS**.

## 🔗 Repository
https://github.com/nguyenTran2706/ASD-Advanced-Software-Development

## 🚀 How to Run (Step-by-Step)

1) **Clone & install**
```bash
git clone https://github.com/nguyenTran2706/ASD-Advanced-Software-Development.git
cd ASD-Advanced-Software-Development
npm install
```

2) **Start the server** (choose one)
```bash
nodemon app.js
# or
node app.js
```

3) **Open**: http://localhost:3000

## ✨ Key Features

### 🎨 Responsive Design
- Fully responsive layout that adapts to desktop, tablet, and mobile screens
- Touch-friendly navigation and carousel controls
- Optimized grid layouts for different screen sizes

### 🏠 Home Page (index.html)
- **Hero Section** with property search (Rent, Buy, Address, Agent tabs)
- **Best Optimization** carousel showing top 3 featured properties
- **Newest Developments** carousel with scrollable property images
- **Latest News** carousel with real estate news and updates
- Interactive dot indicators and arrow navigation
- Responsive property cards with equal-sized action buttons

### 🔐 User Authentication
- Sign up and login functionality with secure password handling
- User profile management
- Welcome dropdown showing:
  - User's full name
  - Quick access to "My Profile"
  - Quick access to "My Wishlist"
  - Logout button
- Persistent login state using localStorage

### 🛒 Buy / 🏡 Rent / 🧾 Sold
- **Pages**: `frontend/buyResults.html`, `frontend/rentResults.html`, `frontend/soldResults.html`
- Advanced filtering system (type, beds, state, price ranges)
- Filter chips showing active search criteria
- Property cards with:
  - Equal-sized "Enquire" and "Book Inspection" buttons
  - Wishlist heart icon (add/remove favorites)
  - Property details (bedrooms, bathrooms, car spaces)
  - Property images and badges
- Responsive grid layout (4, 3, 2, or 1 columns based on screen size)

### 🏷️ Property Details
- Page: `frontend/property.html`
- Full photo gallery with carousel navigation
- Complete property specifications
- Price label (buy/rent/sold aware)
- Direct "Enquire" and "Book Inspection" buttons

### ✉️ Enquire (Contact Agent)
- Page: `frontend/enquire.html`
- Contact form for property enquiries
- Auto-fills property details from URL parameters
- Submits to `POST /api/enquiries` and stores in SQLite
- Email validation and required fields

### 📅 Book Inspection
- Page: `frontend/bookInspection.html`
- Schedule property inspections
- Calendar integration
- Time slot selection
- Confirmation and management of bookings

### ❤️ Wishlist
- Page: `frontend/wishlist.html`
- Save favorite properties across sessions
- Remove properties from wishlist
- Persistent storage using localStorage
- Heart icon toggle on all property cards
- Cross-tab synchronization

### 👤 Find Agent
- Page: `frontend/findAgent.html`
- Agent search and filtering
- Agent profile cards with contact information
- Results page with agent listings

### 📰 News
- Page: `frontend/news.html`
- Real estate news and market updates
- Article cards with images and publication dates

## 📦 Project Structure

```
├── app.js                      → Express server + static hosting
├── database.js                 → SQLite connection & schema
├── database.db                 → SQLite database file
│
├── backend/
│   ├── listings.js             → /api/listings endpoints
│   ├── properties.js           → /api/properties endpoints
│   ├── enquiries.js            → /api/enquiries endpoints
│   ├── inspections.js          → /api/inspections endpoints
│   ├── auth.js                 → Authentication endpoints
│   ├── profile.js              → User profile endpoints
│   └── validation.js           → Input validation utilities
│
├── frontend/
│   ├── index.html              → Home page with carousels
│   ├── buy.html                → Buy search page
│   ├── buyResults.html         → Buy listings results
│   ├── rent.html               → Rent search page
│   ├── rentResults.html        → Rent listings results
│   ├── sold.html               → Sold search page
│   ├── soldResults.html        → Sold listings results
│   ├── property.html           → Property details page
│   ├── enquire.html            → Enquiry form
│   ├── bookInspection.html     → Book inspection form
│   ├── login.html              → User login
│   ├── signUp.html             → User registration
│   ├── profile.html            → User profile management
│   ├── wishlist.html           → Saved properties
│   ├── findAgent.html          → Agent search
│   ├── agentResults.html       → Agent listings
│   ├── news.html               → News and articles
│   └── js/
│       └── wishlist.js         → Wishlist utility functions
│
├── css/
│   └── style.css               → Complete responsive styles
│
├── Assets/                     → Images, logos, icons
├── scripts/
│   ├── seed_listings.js        → Database seeding script
│   └── delete_rows.js          → Database cleanup script
│
├── test/                       → Unit and integration tests
├── package.json                → Dependencies and scripts
└── README.md                   → This file
```

## 🔌 Key API Endpoints

### Listings
- `GET /api/listings?status=buy|rent|sold&q=&type=&minBeds=&state=&limit=&offset=`
- `GET /api/listings/:id`
- `POST /api/listings`
  - Body: `{ status, address, suburb, postcode, state, price, bedrooms, bathrooms, carspaces, type, image, images[] }`

### Enquiries
- `POST /api/enquiries`
  - Body: `{ property_id, name, email, phone, message }`

### Inspections
- `POST /api/inspections`
  - Body: `{ property_id, user_id, date, time, notes }`

### Authentication
- `POST /api/signup`
  - Body: `{ first_name, last_name, email, password }`
- `POST /api/login`
  - Body: `{ email, password }`

### User Profile
- `GET /api/profile/:userId`
- `PUT /api/profile/:userId`
  - Body: `{ first_name, last_name, email, phone }`

## 👥 Team & Responsibilities

| Member              | Responsibilities                                                                 |
|---------------------|---------------------------------------------------------------------------------|
| **Dicky Evaldo**    | Implemented **Property Search** (filters by suburb, postcode, budget, amenities) and **Wishlist** features (save/remove properties, view saved properties, localStorage integration). |
| **Ron Tran**        | Developed **User Login/Signup** and **User Management** (profile details, authentication, session handling, user dropdown, wishlist integration, bookings management). |
| **Khoi Nguyen Tran**| Built **Book Inspections** (schedule, manage, cancel inspections) and **Get in Touch with Agent / Enquiries** (contact forms, enquiry DB integration, form validation). |
| **Tran Bao Khoi Le**| Implemented **Property Listings** (Buy, Rent, Sold tabs, responsive grid view, filters, pagination, carousels) and **Responsive Design** (mobile-first approach, carousel navigation, equal-sized buttons). |

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Dev Tools**: Nodemon, Azure Pipelines
- **Design**: Responsive design with flexbox and grid
- **State Management**: localStorage for client-side persistence

## 🎨 UI/UX Features

### Responsive Carousels
Property listings, news articles, and developments use custom carousel components with:
- Arrow navigation (left/right)
- Dot indicators for current page
- Touch/swipe support
- Automatic resizing based on screen width

### Equal-Sized Buttons
All action buttons (Enquire, Book Inspection) maintain consistent sizing and styling across all pages

### Interactive Elements
- Hover effects on cards and buttons
- Active state indicators for navigation
- Dropdown menus for user profile
- Modal dialogs for filters

### Mobile-First Design
Optimized layouts for:
- **Mobile** (< 600px): 1 column
- **Tablet** (600-900px): 2 columns
- **Desktop** (900-1200px): 3 columns
- **Large Desktop** (> 1200px): 4 columns

## ✅ Notes / Tips

- **Database Seeding**: Run `node scripts/seed_listings.js` to populate the database with 50+ sample properties
- **Database Cleanup**: Run `node scripts/delete_rows.js` to clear test data
- **Default Server**: http://localhost:3000
- **Static Assets**: Images are served from `/Assets/` directory
- **Development**: Use `nodemon` for auto-restart on file changes
- **Testing**: Run `npm test` to execute unit tests

## 🔄 Recent Updates

- ✅ Implemented responsive design for all pages
- ✅ Added carousel/scrolling functionality for property listings and news
- ✅ Made Enquire and Book Inspection buttons equal size and functional
- ✅ Integrated user authentication dropdown with profile and wishlist links
- ✅ Added state filtering to search functionality
- ✅ Improved mobile navigation with burger menu
- ✅ Enhanced property cards with wishlist functionality
- ✅ Fixed merge conflicts and cleaned up codebase

## 📝 Future Enhancements

- [ ] Interactive map view for property locations
- [ ] Real-time chat with agents
- [ ] Advanced search with multiple filters
- [ ] Property comparison tool
- [ ] Email notifications for new listings
- [ ] Social sharing functionality
- [ ] Property valuation calculator
- [ ] Mortgage calculator integration

---

Happy hacking! 🎉

**License**: MIT  
**Contributors**: Welcome! Please see CONTRIBUTING.md for guidelines.

# Academic Facility Locator

A modern React.js web application that helps students locate academic facilities inside a college campus. The application provides an intuitive interface to explore departments, view facilities, and get location details with Google Maps integration.

## 🎯 Features

- **🔐 Secure Login**: Email-based authentication with password validation
- **🏫 Department Management**: Browse 6 academic departments (CSC, AIDS, ML, ECE, EEE, IT)
- **🔍 Smart Search**: Real-time search functionality to find departments
- **📍 Facility Locator**: View detailed information about labs, classrooms, and staff rooms
- **🗺️ Google Maps Integration**: Get directions and location information for each facility
- **💬 Contact & Support**: Help page with support information and contact form
- **📱 Mobile Responsive**: Fully responsive design optimized for all devices
- **🎨 Modern UI**: Beautiful Tailwind CSS styling with smooth transitions

## 🏗️ Project Structure

```
Academic Facility Locator/
├── src/
│   ├── pages/
│   │   ├── LoginPage.jsx           # Landing page with login form
│   │   ├── HomePage.jsx             # Department listing page
│   │   ├── DepartmentPage.jsx       # Department facilities page
│   │   ├── FacilityDetailsPage.jsx  # Facility details with map
│   │   └── ContactPage.jsx          # Help & support page
│   ├── components/
│   │   └── Navigation.jsx           # Navigation bar component
│   ├── data/
│   │   └── facilitiesData.js        # Static JSON data for departments & facilities
│   ├── utils/
│   │   └── validation.js            # Utility functions for validation
│   ├── App.jsx                      # Main app with routing
│   ├── index.css                    # Tailwind CSS styles
│   └── main.jsx                     # React entry point
├── public/                          # Static files
├── package.json                     # Project dependencies
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
└── README.md                        # This file
```

## 📄 Pages Description

### 1. **Login Page (Landing Page)**
- Clean, modern UI with gradient background
- Email validation with regex pattern
- Password validation (minimum 6 characters)
- Error messages for empty fields
- Demo credentials info for testing
- Navigates to Home page after successful login

**Fields:**
- Email (User ID)
- Password
- Login Button

### 2. **Home Page**
- Displays 6 department cards (CSC, AIDS, ML, ECE, EEE, IT)
- Real-time search bar to filter departments
- Department cards with color coding
- Statistics showing total departments, facilities, and staff
- Navigation bar with logout functionality
- Cards are clickable to view department details

**Features:**
- Search by department name or abbreviation
- Color-coded department cards
- Quick statistics display
- Smooth transitions and hover effects

### 3. **Department Page**
- Shows all facilities grouped by type (Labs, Classrooms, Staff Rooms)
- Displays facility name, type, description, and contact number
- Location information with building and floor details
- Clickable facility cards for detailed view
- Department header with color indication

**Facility Information Displayed:**
- Facility Name
- Type (Lab, Classroom, Staff Room, Meeting Room)
- Description
- Contact Number
- Location/Address

### 4. **Facility Details Page**
- Complete facility information with department context
- Google Maps integration for location viewing
- Directions link to navigate to the facility
- Contact information and location coordinates
- Sticky sidebar with map and action buttons
- "Get Directions" and "View on Google Maps" buttons

**Features:**
- Detailed facility information
- Google Maps integration (clickable links)
- Direction links for navigation
- How to reach information
- Contact shortcuts (phone call)

### 5. **Contact / Help Page**
- Campus contact information (address, phone, email, website)
- Emergency contact number
- Office hours display
- Contact form (name, email, message)
- Quick links section
- Success message on form submission
- Support information and FAQ links

**Features:**
- Complete college information
- Support contact details
- Contact form with validation
- Emergency information
- Quick links to guides and resources

## 🔑 Key Technology Stack

- **React 19**: Latest React with hooks and functional components
- **React Router DOM**: Client-side routing for navigation
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vite**: Fast build tool and development server
- **Google Maps API**: Location and directions integration
- **PostCSS**: CSS processing with autoprefixer

## 📊 Data Structure

### Departments (6 total)
1. CSC - Computer Science & Engineering
2. AIDS - Artificial Intelligence & Data Science
3. ML - Machine Learning
4. ECE - Electronics & Communication Engineering
5. EEE - Electrical & Electronics Engineering
6. IT - Information Technology

### Facilities Per Department
Each department has **5-7 facilities** including:
- **Labs**: 2-4 specialized laboratories
- **Classrooms**: 2-3 theory classrooms
- **Staff Rooms**: 1 faculty office
- **Meeting Rooms**: 0-1 conference rooms

Each facility includes:
- ID and Name
- Type (Lab, Classroom, Staff Room, Meeting Room)
- Description
- Phone Number
- GPS Coordinates (Latitude, Longitude)
- Address/Location

### Total Facilities: 40+

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to Project Directory**
   ```bash
   cd Academic-Facility-Locator
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173/`

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🗂️ Sample Data

The application comes with pre-loaded sample data:
- 6 departments
- 40+ facilities (5-7 per department)
- Complete facility information with coordinates
- College contact and support information

### Sample Facility Data Structure
```javascript
{
  id: 101,
  name: "CSC Lab 1",
  type: "Lab",
  description: "Advanced Programming Lab with modern workstations",
  phone: "+91-9876543210",
  lat: 13.0186,
  lng: 80.2141,
  address: "Building A, Floor 2"
}
```

## 🔐 Authentication

- Simple login system (no backend required)
- Email validation using regex
- Password minimum length validation (6 characters)
- User session stored in localStorage
- Automatic logout functionality

**Demo Credentials:**
- Use any valid email format
- Password: any 6+ character string
- Example: test@college.edu | password123

## 📱 Mobile Responsive Design

- Responsive grid layouts (1 column on mobile, 3 on desktop)
- Mobile-friendly navigation menu (hamburger menu)
- Touch-optimized buttons and interactive elements
- Tailwind CSS responsive utilities
- Optimized for all screen sizes (320px to 2560px+)

### Breakpoints
- **Mobile**: Less than 768px (Tailwind `md` breakpoint)
- **Tablet**: 768px to 1024px (Tailwind `lg` breakpoint)
- **Desktop**: 1024px and above

## 🗺️ Google Maps Integration

The application integrates with Google Maps API in two ways:

1. **View on Map**: Opens the facility location on Google Maps
2. **Get Directions**: Provides turn-by-turn directions to the facility

Note: To enable full Google Maps functionality:
1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Add the API key to environment variables
3. Initialize the Google Maps component with your API key

## 🎨 Colors and Styling

- **Primary Color**: #2563eb (Blue)
- **Secondary Color**: #1e40af (Dark Blue)
- **Accent Color**: #3b82f6 (Light Blue)
- Department Colors:
  - CSC: Blue (#2563eb)
  - AIDS: Purple (#9333ea)
  - ML: Green (#16a34a)
  - ECE: Yellow (#ca8a04)
  - EEE: Orange (#ea580c)
  - IT: Red (#dc2626)

## 🔧 Utility Functions

### Validation Utilities
- `validateEmail()`: Validates email format
- `validatePassword()`: Checks password length
- `getFacilityById()`: Retrieves facility data
- `getDepartmentById()`: Retrieves department data

### Location Services
- Google Maps link generation
- Directions link generation
- Coordinate-based searches

## 📋 Routing Map

| Route | Component | Protected | Description |
|-------|-----------|-----------|-------------|
| `/` | LoginPage | No | Login/Landing page |
| `/home` | HomePage | Yes | Department listing |
| `/department/:deptId` | DepartmentPage | Yes | Facilities by department |
| `/facility/:deptId/:facilityId` | FacilityDetailsPage | Yes | Detailed facility info |
| `/contact` | ContactPage | Yes | Help & support |
| `*` | Redirect to `/` | - | Not found redirect |

## 🛡️ Security Features

- Email format validation
- Password strength requirements
- Protected routes (require login)
- Session management with localStorage
- XSS prevention through React
- CSRF protection ready

## 💡 Usage Tips

1. **Search Departments**: Use the search bar on the home page to filter departments
2. **View Facilities**: Click on any department card to see all facilities
3. **Get Directions**: Click "Get Directions" on facility details to navigate
4. **Contact Support**: Use the Help & Support page for assistance
5. **Mobile Navigation**: Use the hamburger menu on mobile devices

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔄 State Management

- **React Hooks**: useState for local component state
- **React Router**: Navigation and route parameters
- **localStorage**: User session and preferences
- **Context Ready**: Can be easily converted to useContext or Redux

## 🚀 Deployment Options

### Vercel
```bash
npm run build
# Deploy dist folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
VITE_API_BASE_URL=http://localhost:3000
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 5174
```

### Build Errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styling Issues
Ensure Tailwind CSS is properly installed:
```bash
npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [Google Maps API Documentation](https://developers.google.com/maps)

## 🤝 Contributing

Feel free to enhance this project with:
- Additional departments/facilities
- User authentication with backend
- Database integration
- Advanced search and filtering
- Real Google Maps implementation
- Backend API integration

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a comprehensive React.js learning project demonstrating:
- Component-based architecture
- Client-side routing
- Modern CSS with Tailwind
- State management with hooks
- Responsive web design
- Real-world application structure

---

**Last Updated**: April 2026  
**Version**: 1.0.0  
**Status**: ✅ Production Ready

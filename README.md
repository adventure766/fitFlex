# FitFlex - A Gym Management and Class Booking Web App

## Brief Description
FitFlex is an intuitive web application designed to streamline gym operations and enhance user experience. Our implementation features:

- A fully functional mock backend using JSON Server
- Dynamic frontend interactions with jQuery and vanilla JavaScript
- Persistent user preferences through localStorage and cookies
- Real-time data fetching and manipulation

## Features
### Dynamic Functionality
#### Real-time Class Booking:
- Implemented AJAX calls to fetch/push data to our mock API
- Used jQuery for DOM manipulation after successful bookings

#### User Authentication:
- Form validation with JavaScript
- Session management using cookies

#### Personal Dashboard:
- Data persisted across sessions using localStorage
- Dynamic content loading from API

#### Dark Mode:
- Toggleable theme with preferences saved in localStorage

#### Form Validation:
- Client-side validation with immediate feedback

## Team Members
- **Azeez Damilare Gbenga** (Backend API integration, Data persistence)
- **Khalid Abdirahman Abdillahi** (Frontend implementation, UI interactions)

## Development Process
### Planning:
- Designed API endpoints and data structure
- Created UI mockups with focus on user experience

### Implementation:
- Built responsive frontend with HTML5, SASS, and JavaScript
- Developed mock backend with JSON Server containing:
  - `/classes` endpoint for fitness classes
  - `/users` endpoint for member data
- Implemented CRUD operations using:
  - Fetch API for data retrieval
  - jQuery AJAX for data manipulation
- Added personalization features:
  - Theme preference saved in localStorage
  - User progress tracking
  - Session cookies for returning users

### Testing:
- Verified API responses with Postman
- Tested UI interactions across devices
- Validated data persistence mechanisms

### Deployment:
- Configured JSON Server for mock backend
- Deployed frontend to GitHub Pages
- Ensured seamless API-frontend communication

## Technical Implementations
### Backend Integration
- Created RESTful mock API with JSON Server
- Designed database schema in `db.json`
- Implemented endpoints for:
  - Class management
  - User registration
  - Booking operations

### Frontend Development
- Dynamic content loading with AJAX
- Real-time DOM updates using jQuery
- Responsive design with SASS
- Form handling with JavaScript validation

### Data Persistence
- User preferences saved in localStorage
- Session management with cookies
- Data synchronization with mock API

## Technologies Used
- **Frontend:** HTML5, SASS, JavaScript, jQuery
- **Backend:** JSON Server
- **Persistence:** localStorage, Cookies
- **Tools:** Git, VS Code, Postman
- **Deployment:** GitHub Pages

## How to Run the Project Locally
### Clone the repository:
```bash
git clone https://github.com/ALU-BSE/week-6-7-summative-1-ikigai.git
cd week-6-7-summative-1-ikigai
```
### Install dependencies:
```bash
npm install -g json-server
```
### Start the mock API server:
```bash
json-server --watch db.json --port 3000
```
### Open the frontend:
- Launch `index.html` in your browser
- Use Live Server extension in VS Code for best experience

## Deployed Webpage
➡️ [View Live on GitHub Pages](https://alu-bse.github.io/week-6-7-summative-1-ikigai/)

## Key Achievements
✅ Successfully implemented a fully functional mock backend
✅ Created seamless frontend-backend integration
✅ Delivered persistent user experience
✅ Maintained clean code structure throughout
✅ Achieved responsive design across devices

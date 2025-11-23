# Support Ticketing System

A modern Customer Support Ticketing System built with React (Create React App) and Flask.

## Tech Stack

### Frontend
- **React** - Initialized via Create React App
- **Tailwind CSS** - For styling with Deep Dark Mode theme
- **React Router DOM** - For routing
- **Lucide React** - For icons
- **Axios** - For API calls

### Backend
- **Flask** - Python web framework
- **Flask-CORS** - For handling Cross-Origin Resource Sharing

## Features

- ✨ Modern Dark UI with Slate-900/Gray-900 palette and Royal Blue accents
- 📊 Dashboard with ticket statistics
- 🎫 Ticket management (View, Create)
- 🔍 Search and filter tickets by status, priority, and agent
- 📝 Create new tickets with file upload support
- 🎨 Status badges (Open, Pending, Closed) with color coding
- 🚨 Priority levels (High, Medium, Low) with distinct colors
- 👤 Sidebar navigation with user profile

## Project Structure

```
support-ticketing-system/
├── src/
│   ├── components/
│   │   ├── Layout.js         # Layout wrapper
│   │   └── Sidebar.js        # Sidebar navigation
│   ├── pages/
│   │   ├── Dashboard.js      # Dashboard page
│   │   ├── TicketList.js     # Tickets list page
│   │   ├── CreateTicket.js   # Create ticket form
│   │   ├── Customers.js      # Customers page (placeholder)
│   │   ├── Reports.js        # Reports page (placeholder)
│   │   └── Settings.js       # Settings page (placeholder)
│   ├── App.js                # Main app with routing
│   ├── index.js              # React entry point
│   └── index.css             # Global styles with Tailwind
├── app.py                    # Flask backend
├── requirements.txt          # Python dependencies
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── package.json              # Node dependencies
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Python 3.7+
- npm or yarn

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the React Development Server**
   ```bash
   npm start
   ```
   
   The application will open at `http://localhost:3000`

### Backend Setup

1. **Create a Virtual Environment (Recommended)**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install Flask Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the Flask Server**
   ```bash
   python app.py
   ```
   
   The Flask server will run at `http://127.0.0.1:5000`

### Running the Full Application

1. **Terminal 1 - Start Flask Backend:**
   ```bash
   python app.py
   ```

2. **Terminal 2 - Start React Frontend:**
   ```bash
   npm start
   ```

3. **Access the Application:**
   Open your browser to `http://localhost:3000`

## API Endpoints

### GET /api/tickets
Retrieves all tickets.

**Response:**
```json
[
  {
    "id": "#TKT-12345",
    "subject": "Login button not working on Safari",
    "customer": "Jane Cooper",
    "agent": "Alex Johnson",
    "status": "Open",
    "priority": "High",
    "lastUpdated": "2 hours ago"
  }
]
```

### POST /api/tickets
Creates a new ticket.

**Request Body:**
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "issueType": "Technical",
  "priorityLevel": "High",
  "issueDescription": "Detailed description of the issue...",
  "fileName": "screenshot.png"
}
```

**Response:**
```json
{
  "message": "Ticket created successfully",
  "ticket": {
    "id": "#TKT-12350",
    "subject": "Technical - John Doe",
    "customer": "John Doe",
    "agent": "Unassigned",
    "status": "Open",
    "priority": "High",
    "lastUpdated": "Just now"
  }
}
```

## Tailwind CSS Configuration for CRA

The project uses Tailwind CSS v4. Here's how it's configured:

1. **tailwind.config.js:**
   ```javascript
   module.exports = {
     content: [
       "./src/**/*.{js,jsx,ts,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

2. **postcss.config.js:**
   ```javascript
   module.exports = {
     plugins: {
       tailwindcss: {},
       autoprefixer: {},
     },
   }
   ```

3. **index.css:** (Tailwind directives added)
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

## Key Features Breakdown

### Sidebar Navigation
- Fixed left sidebar with dark background
- Navigation links: Dashboard, Tickets, Customers, Reports, Settings
- Icons from `lucide-react`
- User profile section at bottom with logout option
- Active state highlighting

### Tickets Dashboard (TicketList.js)
- **Stats Cards:** Displays Open Tickets, Pending, and Closed Today with percentage changes
- **Search & Filters:** Search bar with status, priority, and agent filters
- **Data Table:** Shows all tickets with proper formatting
  - Status badges (Green for Open, Orange for Pending, Gray for Closed)
  - Priority colors (Red for High, Yellow for Medium, Green for Low)
  - Responsive hover effects
- **Pagination:** Navigation between pages

### Create Ticket Form (CreateTicket.js)
- **Customer Information:** Name and Email fields
- **Ticket Details:** Issue Type and Priority Level dropdowns, Description textarea
- **File Upload:** Drag-and-drop area for attachments (PNG, JPG, PDF up to 10MB)
- **Form Validation:** Required fields validation
- **Submit/Cancel Actions:** Buttons with loading states

### Flask Backend
- CORS enabled for `http://localhost:3000`
- Mock data for demonstration
- Console logging for debugging
- RESTful API structure

## Color Scheme

- **Background:** `bg-slate-900` (#0f172a)
- **Cards/Panels:** `bg-slate-800`
- **Borders:** `border-slate-700`
- **Primary Action:** `bg-blue-600` (Royal Blue)
- **Text:** White and Gray variations
- **Status Colors:**
  - Open: Green (`text-green-500`)
  - Pending: Orange (`text-orange-500`)
  - Closed: Gray (`text-gray-400`)
- **Priority Colors:**
  - High: Red (`text-red-500`)
  - Medium: Yellow (`text-yellow-500`)
  - Low: Green (`text-green-500`)

## Development Notes

- The project uses **Create React App** (not Vite)
- The `proxy` field in `package.json` is set to `http://127.0.0.1:5000` to avoid CORS issues during development
- React Router DOM v7 is used for client-side routing
- Flask runs in debug mode for development

## Future Enhancements

- User authentication and authorization
- Real database integration (PostgreSQL, MongoDB)
- Ticket assignment and status updates
- Email notifications
- File upload to cloud storage
- Advanced filtering and sorting
- Customer management
- Analytics and reporting dashboard
- Real-time updates with WebSockets

## Troubleshooting

### CORS Issues
If you encounter CORS errors, make sure:
1. Flask server is running on `http://127.0.0.1:5000`
2. React app is running on `http://localhost:3000`
3. Flask-CORS is properly installed

### Tailwind Styles Not Loading
1. Restart the React development server
2. Clear the build cache: `rm -rf node_modules/.cache`
3. Reinstall dependencies: `npm install`

### Port Already in Use
If port 3000 or 5000 is already in use:
- React: Set a different port with `PORT=3001 npm start`
- Flask: Change the port in `app.py`: `app.run(port=5001)`

---

## Create React App Documentation


### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

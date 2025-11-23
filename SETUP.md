# SETUP GUIDE - Support Ticketing System

## Quick Start (Automated)

If you're on Linux/Mac, you can use the automated start script:

```bash
./start.sh
```

This will:
1. Create a Python virtual environment
2. Install all Python dependencies
3. Install all Node.js dependencies
4. Start both Flask and React servers

---

## Manual Setup (Step by Step)

### Step 1: Install Python Dependencies

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install requirements
pip install -r requirements.txt
```

### Step 2: Install Node.js Dependencies

```bash
npm install
```

### Step 3: Configure Tailwind CSS (Already Done)

Tailwind is already configured with these files:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `src/index.css` - Tailwind directives included

### Step 4: Start the Application

**Terminal 1 - Flask Backend:**
```bash
# Make sure virtual environment is activated
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Start Flask
python app.py
```

You should see:
```
==================================================
Flask Server Starting...
Server running on http://127.0.0.1:5000
CORS enabled for http://localhost:3000
==================================================
```

**Terminal 2 - React Frontend:**
```bash
npm start
```

The React app will automatically open at `http://localhost:3000`

---

## Verification

### Test Flask API

Open another terminal and run:

```bash
# Test GET endpoint
curl http://127.0.0.1:5000/api/tickets

# Test POST endpoint
curl -X POST http://127.0.0.1:5000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test User",
    "customerEmail": "test@example.com",
    "issueType": "Technical",
    "priorityLevel": "High",
    "issueDescription": "Test ticket"
  }'
```

### Test React App

1. Open `http://localhost:3000` in your browser
2. You should see the Dashboard with sidebar navigation
3. Click on "Tickets" in the sidebar to view the tickets list
4. Click "Create New Ticket" button to test the form

---

## Tailwind CSS Commands (if needed)

The Tailwind configuration is already set up for Create React App. The CSS is automatically compiled when you run `npm start`.

If you need to rebuild Tailwind manually:

```bash
# This is NOT needed for CRA, but here for reference
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

**Note:** With Create React App, Tailwind is integrated into the build process via PostCSS, so no manual compilation is needed.

---

## Project Configuration Files

### tailwind.config.js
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

### postcss.config.js
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### package.json (Proxy Configuration)
```json
{
  "proxy": "http://127.0.0.1:5000"
}
```

This allows the React app to make API calls to `/api/tickets` without specifying the full URL.

---

## Common Issues & Solutions

### Issue 1: Tailwind styles not loading

**Solution:**
```bash
# Stop the React server (Ctrl+C)
# Clear cache
rm -rf node_modules/.cache

# Restart
npm start
```

### Issue 2: CORS errors

**Solution:**
- Make sure Flask is running on `http://127.0.0.1:5000`
- Make sure React is running on `http://localhost:3000`
- Check that `flask-cors` is installed: `pip install flask-cors`

### Issue 3: Port already in use

**For React (port 3000):**
```bash
# Use a different port
PORT=3001 npm start
```

**For Flask (port 5000):**
Edit `app.py` and change:
```python
app.run(debug=True, host='127.0.0.1', port=5001)
```

### Issue 4: Module not found errors

**Python:**
```bash
# Activate venv and reinstall
source venv/bin/activate
pip install -r requirements.txt
```

**Node:**
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Development Workflow

1. **Start both servers** (Flask and React)
2. **Make changes** to your code
3. **React auto-reloads** when you save files
4. **Flask auto-reloads** (debug mode enabled)
5. **Test changes** in the browser

---

## API Integration

The React app communicates with Flask via these endpoints:

### Frontend (React) → Backend (Flask)

**Fetch tickets:**
```javascript
import axios from 'axios';

const response = await axios.get('http://127.0.0.1:5000/api/tickets');
const tickets = response.data;
```

**Create ticket:**
```javascript
import axios from 'axios';

const ticketData = {
  customerName: 'John Doe',
  customerEmail: 'john@example.com',
  issueType: 'Technical',
  priorityLevel: 'High',
  issueDescription: 'Issue details...'
};

await axios.post('http://127.0.0.1:5000/api/tickets', ticketData);
```

---

## Next Steps

After setup, you can:

1. **Explore the UI** - Navigate through Dashboard, Tickets, Create Ticket
2. **Test ticket creation** - Fill the form and submit
3. **Check Flask console** - See the logged ticket data
4. **Customize the design** - Modify Tailwind classes
5. **Add features** - Extend functionality

---

## Tech Stack Summary

### Frontend
- **React 19.2.0** via Create React App
- **Tailwind CSS 4.1.17** for styling
- **React Router DOM 7.9.6** for routing
- **Lucide React 0.554.0** for icons
- **Axios 1.13.2** for HTTP requests

### Backend
- **Flask** (Python web framework)
- **Flask-CORS** (CORS handling)

---

## Folder Structure Explained

```
src/
├── components/       # Reusable components
│   ├── Layout.js    # Layout wrapper
│   └── Sidebar.js   # Navigation sidebar
├── pages/           # Page components (routes)
│   ├── Dashboard.js
│   ├── TicketList.js
│   ├── CreateTicket.js
│   └── ...
├── App.js           # Main app with routing
├── index.js         # React entry point
└── index.css        # Global styles + Tailwind
```

---

## Additional Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Router Documentation](https://reactrouter.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Happy Coding! 🚀**

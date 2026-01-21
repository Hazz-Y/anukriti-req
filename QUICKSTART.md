# Quick Start Guide - AnukritiREQ

## Prerequisites Check

Before starting, ensure you have:
- ✅ Python 3.9 or higher
- ✅ Node.js 18 or higher
- ✅ npm or yarn

## Installation Steps

### 1. Backend Setup (5 minutes)

```powershell
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Verify installation
python -c "import fastapi; print('FastAPI installed successfully')"
```

### 2. Frontend Setup (5 minutes)

```powershell
# Navigate to frontend directory
cd frontend

# Install Node dependencies (already done during setup)
npm install

# Verify installation
npm list next
```

## Running the Application

### Option 1: Automated Startup (Recommended)

```powershell
# From the project root directory
.\start.ps1
```

This will:
- Start the backend API on http://localhost:8000
- Start the frontend on http://localhost:3000
- Open two terminal windows for monitoring

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```powershell
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

## Accessing the Application

1. **Frontend Application**: http://localhost:3000
2. **Backend API**: http://localhost:8000
3. **API Documentation**: http://localhost:8000/docs

## Default Login

```
Email: engineer@medical.com
Password: demo123
```

## Testing the Application

### 1. Login
- Navigate to http://localhost:3000
- Use the demo credentials above
- You should be redirected to the dashboard

### 2. View Dashboard
- See sample projects and statistics
- View charts and compliance metrics

### 3. Generate Requirements
- Click "New Requirement" in the sidebar
- Fill in device information (e.g., "Advanced ICU Ventilator")
- Select device class and category
- Add clinical purpose and functional requirements
- Click "Generate Requirements"
- Wait for AI processing (~2 seconds)

### 4. View Requirements
- Browse generated requirements by category
- Use search and filter functions
- View compliance mapping
- Export to JSON
- Send to AnukritiSIM

### 5. Manage Projects
- Go to Projects page
- View all projects in grid layout
- Update project status
- Delete projects

## Troubleshooting

### Backend won't start
```powershell
# Check Python version
python --version

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend won't start
```powershell
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Port already in use
```powershell
# Backend (change port)
python -m uvicorn app.main:app --reload --port 8001

# Frontend (change port)
# Edit package.json dev script to: "next dev -p 3001"
```

### CORS errors
- Ensure backend is running on port 8000
- Check `.env.local` in frontend has correct API URL
- Restart both servers

## Project Structure

```
anukriti_req/
├── backend/              # FastAPI backend
│   ├── app/
│   │   ├── main.py      # API endpoints
│   │   ├── models.py    # Data models
│   │   └── services/    # Business logic
│   └── requirements.txt
├── frontend/            # Next.js frontend
│   ├── app/            # Pages
│   ├── components/     # UI components
│   └── lib/           # API client
└── README.md
```

## Next Steps

1. ✅ Start the application
2. ✅ Login and explore the dashboard
3. ✅ Generate your first requirement set
4. ✅ Export requirements
5. ✅ Send to simulation pipeline

## Support

For issues or questions:
- Check the main README.md
- Review API documentation at http://localhost:8000/docs
- Verify all dependencies are installed

---

**Ready to revolutionize medical device requirement generation!** 🚀

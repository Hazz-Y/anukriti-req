# AnukritiREQ - Medical Requirement Intelligence

**Part of the Anukriti AI Ecosystem for Medical Device Digital Twins**

## 🚀 Live Demo
**[https://anukriti-req.vercel.app/](https://anukriti-req.vercel.app/)**

*Log in with:*
- **Email:** `engineer@medical.com`
- **Password:** `demo123`

## System Flow
```
AnukritiREQ (Requirements) → AnukritiSIM (Simulation) → Anukriti3D (Digital Twin)
```

## Overview

AnukritiREQ is an enterprise-grade platform that converts functional and non-functional medical device intent into structured, validated, simulation-ready system requirements.

### Key Features

- **AI-Powered Requirement Generation**: Intelligent analysis of medical device design intent
- **Compliance Mapping**: Automated mapping to ISO 60601-1, ISO 14971, ISO 62366-2
- **Traceability**: Full requirement traceability for simulation and digital twin workflows
- **Multi-Category Support**: System, Hardware, Electrical, Software, and Safety requirements
- **Export Capabilities**: JSON and PDF export for downstream processes
- **Simulation Pipeline Integration**: Direct handoff to AnukritiSIM

### Target Users

- Medical Device System Engineers
- Electronics Engineers
- Compliance Teams
- Product Architects

## Tech Stack

### Frontend
- **Framework**: Next.js 14 with React
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **UI Components**: Custom component library

### Backend
- **Framework**: FastAPI (Python)
- **API**: RESTful architecture
- **Storage**: In-memory with JSON persistence
- **AI Engine**: Dummy logic with realistic medical device requirements

## Project Structure

```
anukriti_req/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # Reusable components
│   │   ├── lib/             # Utilities and API clients
│   │   └── styles/          # Global styles
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # FastAPI application
│   ├── app/
│   │   ├── main.py         # FastAPI entry point
│   │   ├── models.py       # Data models
│   │   ├── api/            # API routes
│   │   └── services/       # Business logic
│   ├── requirements.txt
│   └── data/               # Sample data
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- pip

### Installation

#### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Default Login Credentials
- Email: `engineer@medical.com`
- Password: `demo123`

## Features

### 1. Dashboard
- Active projects overview
- Total requirements generated
- Compliance coverage metrics
- Recent project activity
- Visual analytics with charts

### 2. Requirement Generator
- Device information capture
- Clinical purpose definition
- Functional requirements selection
- Non-functional constraints
- Regulatory standards mapping
- AI-powered requirement generation

### 3. Requirement Output
- Tabbed view by category
- Search and filter capabilities
- Export to JSON/PDF
- Send to AnukritiSIM

### 4. Project Management
- Project listing and filtering
- Status tracking (Draft/Validated/Sent to Simulation)
- Requirement validation

### 5. Settings
- User profile management
- Organization configuration
- Theme selection (Light/Dark)
- API status monitoring

## API Endpoints

### Authentication
- `POST /api/auth/login` - User authentication

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/{id}` - Get project details
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Requirements
- `POST /api/generate-requirements` - Generate requirements from device intent
- `GET /api/requirements/{project_id}` - Get project requirements
- `PUT /api/requirements/{id}` - Update requirement
- `POST /api/requirements/export` - Export requirements

## Data Models

### Project
```json
{
  "id": "string",
  "name": "string",
  "device_class": "II | III",
  "category": "Ventilator | CGM | ECG | Dialysis | MRI",
  "region": "string",
  "status": "Draft | Validated | Sent to Simulation",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### Requirement
```json
{
  "id": "string",
  "category": "System | Hardware | Electrical | Software | Safety",
  "description": "string",
  "priority": "High | Medium | Low",
  "risk_level": "Critical | High | Medium | Low",
  "verification_method": "Test | Analysis | Inspection | Demonstration",
  "compliance_tags": ["ISO60601", "ISO14971", "ISO62366"]
}
```

## Compliance Standards

- **ISO 60601-1**: Medical electrical equipment safety
- **ISO 14971**: Risk management for medical devices
- **ISO 62366-2**: Usability engineering for medical devices

## Deployment

### Production Build

#### Frontend
```bash
cd frontend
npm run build
npm start
```

#### Backend
```bash
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Demo Scenarios

### Scenario 1: Ventilator Requirements
- Device Class: III
- Category: Ventilator
- Environment: ICU
- Generates 50+ requirements across all categories

### Scenario 2: Continuous Glucose Monitor
- Device Class: II
- Category: CGM
- Environment: Home
- Focus on safety and usability requirements

## License

Proprietary - Anukriti AI Ecosystem

## Contact

For demo inquiries: [Contact Information]

---

**Built for Medical Device Innovation**

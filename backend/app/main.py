from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from typing import List, Dict
import uuid

from app.models import (
    LoginRequest,
    LoginResponse,
    RequirementGenerationRequest,
    RequirementGenerationResponse,
    Project,
    ProjectCreate,
    ProjectUpdate,
    ProjectStatus,
    DashboardStats,
    DashboardCharts,
    DeviceTypeStats,
    CategoryStats,
    UserProfile
)
from app.services.requirement_generator import RequirementGeneratorService

app = FastAPI(
    title="AnukritiREQ API",
    description="Medical Requirement Intelligence - API for generating simulation-ready medical device requirements",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage
projects_db: Dict[str, Project] = {}
requirements_db: Dict[str, RequirementGenerationResponse] = {}
users_db = {
    "engineer@medical.com": {
        "email": "engineer@medical.com",
        "password": "demo123",
        "name": "Dr. Sarah Johnson",
        "organization": "Medical Innovations Inc.",
        "role": "Senior Systems Engineer"
    }
}

# Initialize service
requirement_service = RequirementGeneratorService()

@app.get("/")
async def root():
    return {
        "message": "AnukritiREQ API - Medical Requirement Intelligence",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "AnukritiREQ"
    }

# Authentication
@app.post("/api/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    user = users_db.get(request.email)
    if not user or user["password"] != request.password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
    
    return LoginResponse(
        access_token=str(uuid.uuid4()),
        user={
            "email": user["email"],
            "name": user["name"],
            "organization": user["organization"],
            "role": user["role"]
        }
    )

@app.get("/api/auth/profile", response_model=UserProfile)
async def get_profile():
    user = users_db["engineer@medical.com"]
    return UserProfile(
        email=user["email"],
        name=user["name"],
        organization=user["organization"],
        role=user["role"]
    )

# Dashboard
@app.get("/api/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats():
    total_projects = len(projects_db)
    active_projects = sum(1 for p in projects_db.values() if p.status == ProjectStatus.DRAFT)
    simulation_ready = sum(1 for p in projects_db.values() if p.status == ProjectStatus.SENT_TO_SIMULATION)
    total_requirements = sum(p.requirements_count for p in projects_db.values())
    avg_compliance = sum(p.compliance_coverage for p in projects_db.values()) / total_projects if total_projects > 0 else 0
    
    return DashboardStats(
        active_projects=active_projects,
        total_requirements=total_requirements,
        compliance_coverage=round(avg_compliance, 1),
        simulation_ready_projects=simulation_ready
    )

@app.get("/api/dashboard/charts", response_model=DashboardCharts)
async def get_dashboard_charts():
    # Count by device type
    device_counts = {}
    category_counts = {
        "System": 0,
        "Hardware": 0,
        "Electrical": 0,
        "Software": 0,
        "Safety": 0
    }
    
    for project in projects_db.values():
        device_type = project.category.value
        device_counts[device_type] = device_counts.get(device_type, 0) + 1
        
        # Count requirements by category
        if project.id in requirements_db:
            reqs = requirements_db[project.id]
            category_counts["System"] += len(reqs.system_requirements)
            category_counts["Hardware"] += len(reqs.hardware_requirements)
            category_counts["Electrical"] += len(reqs.electrical_requirements)
            category_counts["Software"] += len(reqs.software_requirements)
            category_counts["Safety"] += len(reqs.safety_requirements)
    
    requirements_by_device = [
        DeviceTypeStats(device_type=k, count=v) for k, v in device_counts.items()
    ]
    
    requirements_by_category = [
        CategoryStats(category=k, count=v) for k, v in category_counts.items()
    ]
    
    compliance_coverage = {
        "ISO60601": 85,
        "ISO14971": 92,
        "ISO62366": 78
    }
    
    return DashboardCharts(
        requirements_by_device=requirements_by_device,
        requirements_by_category=requirements_by_category,
        compliance_coverage=compliance_coverage
    )

# Projects
@app.get("/api/projects", response_model=List[Project])
async def get_projects(status: str = None):
    projects = list(projects_db.values())
    if status:
        projects = [p for p in projects if p.status.value == status]
    return sorted(projects, key=lambda x: x.updated_at, reverse=True)

@app.post("/api/projects", response_model=Project)
async def create_project(project: ProjectCreate):
    project_id = str(uuid.uuid4())
    now = datetime.now()
    
    new_project = Project(
        id=project_id,
        name=project.name,
        device_class=project.device_class,
        category=project.category,
        region=project.region,
        status=ProjectStatus.DRAFT,
        created_at=now,
        updated_at=now,
        requirements_count=0,
        compliance_coverage=0.0
    )
    
    projects_db[project_id] = new_project
    return new_project

@app.get("/api/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    return projects_db[project_id]

@app.put("/api/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, update: ProjectUpdate):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project = projects_db[project_id]
    if update.name:
        project.name = update.name
    if update.status:
        project.status = update.status
    project.updated_at = datetime.now()
    
    return project

@app.delete("/api/projects/{project_id}")
async def delete_project(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    del projects_db[project_id]
    if project_id in requirements_db:
        del requirements_db[project_id]
    
    return {"message": "Project deleted successfully"}

# Requirements Generation
@app.post("/api/generate-requirements", response_model=RequirementGenerationResponse)
async def generate_requirements(request: RequirementGenerationRequest):
    # Generate requirements using AI service
    result = requirement_service.generate_requirements(request)
    
    # Store requirements
    requirements_db[result.project_id] = result
    
    # Create or update project
    total_reqs = (
        len(result.system_requirements) +
        len(result.hardware_requirements) +
        len(result.electrical_requirements) +
        len(result.software_requirements) +
        len(result.safety_requirements)
    )
    
    # Calculate compliance coverage
    all_compliance_tags = set()
    for req_list in [result.system_requirements, result.hardware_requirements, 
                     result.electrical_requirements, result.software_requirements, 
                     result.safety_requirements]:
        for req in req_list:
            all_compliance_tags.update(req.compliance_tags)
    
    compliance_coverage = (len(all_compliance_tags) / 3) * 100  # 3 standards
    
    now = datetime.now()
    project = Project(
        id=result.project_id,
        name=request.device_info.device_name,
        device_class=request.device_info.device_class,
        category=request.device_info.device_category,
        region=request.device_info.target_region,
        status=ProjectStatus.DRAFT,
        created_at=now,
        updated_at=now,
        requirements_count=total_reqs,
        compliance_coverage=round(compliance_coverage, 1)
    )
    
    projects_db[result.project_id] = project
    
    return result

@app.get("/api/requirements/{project_id}", response_model=RequirementGenerationResponse)
async def get_requirements(project_id: str):
    if project_id not in requirements_db:
        raise HTTPException(status_code=404, detail="Requirements not found")
    return requirements_db[project_id]

@app.post("/api/requirements/export")
async def export_requirements(project_id: str, format: str = "json"):
    if project_id not in requirements_db:
        raise HTTPException(status_code=404, detail="Requirements not found")
    
    requirements = requirements_db[project_id]
    
    if format == "json":
        return requirements.dict()
    elif format == "pdf":
        # In a real implementation, this would generate a PDF
        return {"message": "PDF export not implemented in demo", "data": requirements.dict()}
    else:
        raise HTTPException(status_code=400, detail="Invalid export format")

@app.post("/api/requirements/send-to-simulation")
async def send_to_simulation(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project = projects_db[project_id]
    project.status = ProjectStatus.SENT_TO_SIMULATION
    project.updated_at = datetime.now()
    
    return {
        "message": "Requirements sent to AnukritiSIM successfully",
        "project_id": project_id,
        "simulation_pipeline_url": "https://anukriti-sim.example.com/import"
    }

# Initialize with sample data
def init_sample_data():
    """Initialize with sample projects for demo"""
    sample_projects = [
        {
            "name": "ICU Ventilator System",
            "device_class": "III",
            "category": "Ventilator",
            "region": "EU/US",
            "status": "Validated",
            "requirements_count": 47,
            "compliance_coverage": 95.0
        },
        {
            "name": "Continuous Glucose Monitor",
            "device_class": "II",
            "category": "CGM",
            "region": "US",
            "status": "Draft",
            "requirements_count": 38,
            "compliance_coverage": 87.0
        },
        {
            "name": "Portable ECG Device",
            "device_class": "II",
            "category": "ECG",
            "region": "Global",
            "status": "Sent to Simulation",
            "requirements_count": 42,
            "compliance_coverage": 92.0
        }
    ]
    
    for proj_data in sample_projects:
        project_id = str(uuid.uuid4())
        now = datetime.now()
        
        from app.models import DeviceClass, DeviceCategory, ProjectStatus
        
        project = Project(
            id=project_id,
            name=proj_data["name"],
            device_class=DeviceClass(proj_data["device_class"]),
            category=DeviceCategory(proj_data["category"]),
            region=proj_data["region"],
            status=ProjectStatus(proj_data["status"]),
            created_at=now,
            updated_at=now,
            requirements_count=proj_data["requirements_count"],
            compliance_coverage=proj_data["compliance_coverage"]
        )
        
        projects_db[project_id] = project

# Initialize sample data on startup
@app.on_event("startup")
async def startup_event():
    init_sample_data()
    print("✓ AnukritiREQ API started successfully")
    print("✓ Sample data initialized")
    print("✓ API documentation available at http://localhost:8000/docs")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

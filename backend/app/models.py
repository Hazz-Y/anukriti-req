from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime
from enum import Enum

# Enums
class DeviceClass(str, Enum):
    CLASS_II = "II"
    CLASS_III = "III"

class DeviceCategory(str, Enum):
    VENTILATOR = "Ventilator"
    CGM = "CGM"
    ECG = "ECG"
    DIALYSIS = "Dialysis"
    MRI = "MRI"

class ProjectStatus(str, Enum):
    DRAFT = "Draft"
    VALIDATED = "Validated"
    SENT_TO_SIMULATION = "Sent to Simulation"

class UsageEnvironment(str, Enum):
    ICU = "ICU"
    HOME = "Home"
    HOSPITAL = "Hospital"
    AMBULATORY = "Ambulatory"

class Priority(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

class RiskLevel(str, Enum):
    CRITICAL = "Critical"
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

class VerificationMethod(str, Enum):
    TEST = "Test"
    ANALYSIS = "Analysis"
    INSPECTION = "Inspection"
    DEMONSTRATION = "Demonstration"

class RequirementCategory(str, Enum):
    SYSTEM = "System"
    HARDWARE = "Hardware"
    ELECTRICAL = "Electrical"
    SOFTWARE = "Software"
    SAFETY = "Safety"

# Request Models
class LoginRequest(BaseModel):
    email: str
    password: str

class DeviceInformation(BaseModel):
    device_name: str
    device_class: DeviceClass
    device_category: DeviceCategory
    target_region: str

class ClinicalPurpose(BaseModel):
    description: str
    patient_type: str
    usage_environment: UsageEnvironment

class FunctionalRequirements(BaseModel):
    selected_functions: List[str]
    custom_functions: List[str] = []

class NonFunctionalConstraints(BaseModel):
    power_limit: Optional[str] = None
    size_limit: Optional[str] = None
    reliability_target: Optional[str] = None
    cost_range: Optional[str] = None
    environmental_constraints: Optional[str] = None

class RegulatoryStandards(BaseModel):
    iso_60601: bool = False
    iso_14971: bool = False
    iso_62366: bool = False

class RequirementGenerationRequest(BaseModel):
    device_info: DeviceInformation
    clinical_purpose: ClinicalPurpose
    functional_requirements: FunctionalRequirements
    non_functional_constraints: NonFunctionalConstraints
    regulatory_standards: RegulatoryStandards

# Response Models
class Requirement(BaseModel):
    id: str
    category: RequirementCategory
    description: str
    priority: Priority
    risk_level: RiskLevel
    verification_method: VerificationMethod
    compliance_tags: List[str]
    traceability_id: Optional[str] = None

class ComplianceMapping(BaseModel):
    ISO60601: List[str] = []
    ISO14971: List[str] = []
    ISO62366: List[str] = []

class RequirementGenerationResponse(BaseModel):
    project_id: str
    system_requirements: List[Requirement]
    hardware_requirements: List[Requirement]
    electrical_requirements: List[Requirement]
    software_requirements: List[Requirement]
    safety_requirements: List[Requirement]
    compliance_mapping: ComplianceMapping
    simulation_readiness_score: float

class Project(BaseModel):
    id: str
    name: str
    device_class: DeviceClass
    category: DeviceCategory
    region: str
    status: ProjectStatus
    created_at: datetime
    updated_at: datetime
    requirements_count: int = 0
    compliance_coverage: float = 0.0

class ProjectCreate(BaseModel):
    name: str
    device_class: DeviceClass
    category: DeviceCategory
    region: str

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    status: Optional[ProjectStatus] = None

class DashboardStats(BaseModel):
    active_projects: int
    total_requirements: int
    compliance_coverage: float
    simulation_ready_projects: int

class DeviceTypeStats(BaseModel):
    device_type: str
    count: int

class CategoryStats(BaseModel):
    category: str
    count: int

class DashboardCharts(BaseModel):
    requirements_by_device: List[DeviceTypeStats]
    requirements_by_category: List[CategoryStats]
    compliance_coverage: dict

class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class UserProfile(BaseModel):
    email: str
    name: str
    organization: str
    role: str

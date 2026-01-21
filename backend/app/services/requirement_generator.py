import uuid
from datetime import datetime
from typing import List, Dict
from app.models import (
    RequirementGenerationRequest,
    RequirementGenerationResponse,
    Requirement,
    ComplianceMapping,
    RequirementCategory,
    Priority,
    RiskLevel,
    VerificationMethod,
    DeviceCategory
)

class RequirementGeneratorService:
    """
    Dummy AI engine that generates realistic medical device requirements
    based on device intent and constraints.
    """
    
    def generate_requirements(self, request: RequirementGenerationRequest) -> RequirementGenerationResponse:
        """Generate structured requirements from device intent"""
        project_id = str(uuid.uuid4())
        
        # Generate requirements based on device category
        system_reqs = self._generate_system_requirements(request)
        hardware_reqs = self._generate_hardware_requirements(request)
        electrical_reqs = self._generate_electrical_requirements(request)
        software_reqs = self._generate_software_requirements(request)
        safety_reqs = self._generate_safety_requirements(request)
        
        # Generate compliance mapping
        compliance_mapping = self._generate_compliance_mapping(
            system_reqs + hardware_reqs + electrical_reqs + software_reqs + safety_reqs
        )
        
        # Calculate simulation readiness score
        simulation_score = self._calculate_simulation_readiness(request)
        
        return RequirementGenerationResponse(
            project_id=project_id,
            system_requirements=system_reqs,
            hardware_requirements=hardware_reqs,
            electrical_requirements=electrical_reqs,
            software_requirements=software_reqs,
            safety_requirements=safety_reqs,
            compliance_mapping=compliance_mapping,
            simulation_readiness_score=simulation_score
        )
    
    def _generate_system_requirements(self, request: RequirementGenerationRequest) -> List[Requirement]:
        """Generate system-level requirements"""
        device_name = request.device_info.device_name
        category = request.device_info.device_category
        
        base_requirements = [
            {
                "description": f"The {device_name} shall operate continuously for a minimum of 24 hours without failure",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": f"The system shall provide real-time monitoring of all critical parameters",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO62366"]
            },
            {
                "description": f"The {device_name} shall maintain accuracy within ±2% of specified range",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "The system shall provide audible and visual alarms for all critical conditions",
                "priority": Priority.CRITICAL,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971", "ISO62366"]
            },
            {
                "description": "The system shall log all events with timestamp and user identification",
                "priority": Priority.MEDIUM,
                "risk_level": RiskLevel.MEDIUM,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO14971"]
            }
        ]
        
        # Add category-specific requirements
        if category == DeviceCategory.VENTILATOR:
            base_requirements.extend([
                {
                    "description": "The ventilator shall deliver tidal volumes between 50ml and 2000ml",
                    "priority": Priority.HIGH,
                    "risk_level": RiskLevel.CRITICAL,
                    "verification_method": VerificationMethod.TEST,
                    "compliance_tags": ["ISO60601"]
                },
                {
                    "description": "The system shall support multiple ventilation modes (Volume Control, Pressure Control, SIMV)",
                    "priority": Priority.HIGH,
                    "risk_level": RiskLevel.HIGH,
                    "verification_method": VerificationMethod.DEMONSTRATION,
                    "compliance_tags": ["ISO60601", "ISO62366"]
                }
            ])
        elif category == DeviceCategory.CGM:
            base_requirements.extend([
                {
                    "description": "The CGM shall measure glucose levels in the range of 40-400 mg/dL",
                    "priority": Priority.HIGH,
                    "risk_level": RiskLevel.CRITICAL,
                    "verification_method": VerificationMethod.TEST,
                    "compliance_tags": ["ISO60601"]
                },
                {
                    "description": "The system shall provide glucose readings every 5 minutes",
                    "priority": Priority.HIGH,
                    "risk_level": RiskLevel.HIGH,
                    "verification_method": VerificationMethod.TEST,
                    "compliance_tags": ["ISO60601"]
                }
            ])
        
        return [self._create_requirement(req, RequirementCategory.SYSTEM) for req in base_requirements]
    
    def _generate_hardware_requirements(self, request: RequirementGenerationRequest) -> List[Requirement]:
        """Generate hardware requirements"""
        requirements = [
            {
                "description": "All patient-contacting parts shall be biocompatible per ISO 10993",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": "The device shall withstand mechanical shock of 30g in all axes",
                "priority": Priority.MEDIUM,
                "risk_level": RiskLevel.MEDIUM,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "All connectors shall be keyed to prevent incorrect connections",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.INSPECTION,
                "compliance_tags": ["ISO60601", "ISO62366"]
            },
            {
                "description": "The enclosure shall provide IP42 protection rating minimum",
                "priority": Priority.MEDIUM,
                "risk_level": RiskLevel.MEDIUM,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "The display shall be readable in ambient light conditions up to 10,000 lux",
                "priority": Priority.MEDIUM,
                "risk_level": RiskLevel.LOW,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO62366"]
            }
        ]
        
        return [self._create_requirement(req, RequirementCategory.HARDWARE) for req in requirements]
    
    def _generate_electrical_requirements(self, request: RequirementGenerationRequest) -> List[Requirement]:
        """Generate electrical requirements"""
        requirements = [
            {
                "description": "The device shall operate from AC mains 100-240V, 50/60Hz",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "The device shall include battery backup for minimum 2 hours operation",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": "Leakage current shall not exceed 100μA in normal condition",
                "priority": Priority.CRITICAL,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "The device shall meet Class I or Class II electrical safety requirements",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "EMC compliance per IEC 60601-1-2 for medical electrical equipment",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            },
            {
                "description": "Power consumption shall not exceed specified limits during all operating modes",
                "priority": Priority.MEDIUM,
                "risk_level": RiskLevel.MEDIUM,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601"]
            }
        ]
        
        return [self._create_requirement(req, RequirementCategory.ELECTRICAL) for req in requirements]
    
    def _generate_software_requirements(self, request: RequirementGenerationRequest) -> List[Requirement]:
        """Generate software requirements"""
        requirements = [
            {
                "description": "Software shall be developed per IEC 62304 medical device software lifecycle",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO14971"]
            },
            {
                "description": "The software shall validate all user inputs before processing",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO62366", "ISO14971"]
            },
            {
                "description": "The system shall implement watchdog timer with maximum 5-second timeout",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO14971"]
            },
            {
                "description": "All critical algorithms shall include self-test routines",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO14971"]
            },
            {
                "description": "The software shall maintain data integrity during power loss",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO14971"]
            }
        ]
        
        return [self._create_requirement(req, RequirementCategory.SOFTWARE) for req in requirements]
    
    def _generate_safety_requirements(self, request: RequirementGenerationRequest) -> List[Requirement]:
        """Generate safety requirements"""
        requirements = [
            {
                "description": "Risk management shall be performed per ISO 14971",
                "priority": Priority.CRITICAL,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO14971"]
            },
            {
                "description": "The device shall fail to a safe state in case of any critical failure",
                "priority": Priority.CRITICAL,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": "All alarms shall be tested and verified per IEC 60601-1-8",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.TEST,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": "Usability engineering shall be performed per IEC 62366",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO62366", "ISO14971"]
            },
            {
                "description": "The device shall include protection against single fault conditions",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO60601", "ISO14971"]
            },
            {
                "description": "All safety-critical components shall have redundancy or fail-safe mechanisms",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.CRITICAL,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO14971"]
            },
            {
                "description": "Clinical evaluation shall be performed per MEDDEV 2.7/1",
                "priority": Priority.HIGH,
                "risk_level": RiskLevel.HIGH,
                "verification_method": VerificationMethod.ANALYSIS,
                "compliance_tags": ["ISO14971"]
            }
        ]
        
        return [self._create_requirement(req, RequirementCategory.SAFETY) for req in requirements]
    
    def _create_requirement(self, req_data: dict, category: RequirementCategory) -> Requirement:
        """Create a requirement object with unique ID and traceability"""
        req_id = f"REQ-{category.value[:3].upper()}-{str(uuid.uuid4())[:8].upper()}"
        trace_id = f"TRACE-{str(uuid.uuid4())[:12].upper()}"
        
        return Requirement(
            id=req_id,
            category=category,
            description=req_data["description"],
            priority=req_data["priority"],
            risk_level=req_data["risk_level"],
            verification_method=req_data["verification_method"],
            compliance_tags=req_data["compliance_tags"],
            traceability_id=trace_id
        )
    
    def _generate_compliance_mapping(self, all_requirements: List[Requirement]) -> ComplianceMapping:
        """Map requirements to compliance standards"""
        iso60601_reqs = []
        iso14971_reqs = []
        iso62366_reqs = []
        
        for req in all_requirements:
            if "ISO60601" in req.compliance_tags:
                iso60601_reqs.append(req.id)
            if "ISO14971" in req.compliance_tags:
                iso14971_reqs.append(req.id)
            if "ISO62366" in req.compliance_tags:
                iso62366_reqs.append(req.id)
        
        return ComplianceMapping(
            ISO60601=iso60601_reqs,
            ISO14971=iso14971_reqs,
            ISO62366=iso62366_reqs
        )
    
    def _calculate_simulation_readiness(self, request: RequirementGenerationRequest) -> float:
        """Calculate simulation readiness score (0-100)"""
        score = 60.0  # Base score
        
        # Add points for completeness
        if request.clinical_purpose.description:
            score += 10
        if request.functional_requirements.selected_functions:
            score += 10
        if request.non_functional_constraints.power_limit:
            score += 5
        if request.non_functional_constraints.reliability_target:
            score += 5
        if request.regulatory_standards.iso_60601:
            score += 5
        if request.regulatory_standards.iso_14971:
            score += 5
        
        return min(score, 100.0)

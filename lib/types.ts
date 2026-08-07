export type DamageType =
  | 'Pothole'
  | 'Longitudinal Crack'
  | 'Transverse Crack'
  | 'Alligator Crack'
  | 'Surface Damage'
  | 'Road Edge Damage'
  | 'Other';

export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type ReportStatus = 'Reported' | 'Verified' | 'Assigned' | 'In Progress' | 'Completed';
export type MaintenanceTaskStatus = 'Pending' | 'Assigned' | 'In Progress' | 'Completed';

export interface DamageDetectionResult {
  damageType: DamageType;
  confidence: number;
  severity: SeverityLevel;
  severityScore: number;
  boundingBox?: { x: number; y: number; width: number; height: number };
}

export interface AIAnalysisOutput {
  damageDetected: boolean;
  damageType: DamageType;
  confidence: number;
  severity: SeverityLevel;
  severityScore: number;
  estimatedAffectedArea: string;
  roadCondition: string;
  priority: PriorityLevel;
  priorityScore: number;
  recommendedAction: string;
  explanation: string;
  estimatedRepairUrgency: string;
  detections?: DamageDetectionResult[];
}

export interface RoadReportItem {
  id: string;
  reportNumber: string;
  imageUrl: string;
  description?: string | null;
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  damageType: DamageType;
  confidence: number;
  severity: SeverityLevel;
  severityScore: number;
  priority: PriorityLevel;
  priorityScore: number;
  roadCondition: string;
  affectedArea: string;
  aiExplanation: string;
  recommendedAction: string;
  repairUrgency: string;
  status: ReportStatus;
  reporterName?: string | null;
  reporterEmail?: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
  maintenanceTask?: MaintenanceTaskItem | null;
  detections?: DamageDetectionResult[];
}

export interface MaintenanceTaskItem {
  id: string;
  reportId: string;
  assignedTeam: string;
  assignedTo?: string | null;
  startDate?: string | Date | null;
  expectedCompletion?: string | Date | null;
  completedDate?: string | Date | null;
  status: MaintenanceTaskStatus;
  notes?: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface DashboardStats {
  totalReports: number;
  criticalIssues: number;
  pendingRepairs: number;
  completedRepairs: number;
  avgConfidence: number;
  avgResolutionDays: number;
}

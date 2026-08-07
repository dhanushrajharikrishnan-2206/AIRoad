# AI-Powered Road Damage Detection and Smart Road Maintenance System

An enterprise-grade full-stack web application designed for municipal road infrastructure inspection and smart city management. The platform leverages Artificial Intelligence (Gemini Vision 1.5 Multimodal API with fallback computer vision simulation), geospatial Leaflet mapping, smart multi-factor priority scoring, and administrative dispatch workflows to detect, categorize, prioritize, and track road surface repairs.

---

## 🌟 Key Features

### 1. Citizen Reporting & AI Inspection (`/report`)
- **Drag & Drop Photo Uploader**: Upload road surface photos with drag-and-drop or camera capture.
- **Geospatial Location Tagging**: Address search, browser GPS auto-detect, or interactive click-to-pin mapping.
- **Real-Time AI Processing Animation**: Step-by-step pipeline loading visual (Pre-processing → Neural Detection → Severity Scoring → Priority Rating → Storage).

### 2. Computer Vision & Gemini AI Layer (`/api/analyze`)
- **Multimodal AI Analysis**: Identifies defect type (Pothole, Longitudinal Crack, Transverse Crack, Alligator Crack, Surface Damage, Road Edge Damage), confidence score (e.g. 94%), severity grade (Low, Medium, High, Critical), severity score out of 10, estimated affected area in $m^2$, and repair urgency.
- **Intelligent Fallback Engine**: Runs seamlessly in **Demo AI Mode** if `GEMINI_API_KEY` is omitted, guaranteeing zero downtime.

### 3. Smart Priority Engine
Calculates an automated priority score (0.0 to 10.0) using the multi-factor weighted formula:
$$\text{PriorityScore} = (\text{SeverityScore} \times 0.45) + (\text{SafetyImpact} \times 0.25) + (\text{DamageFrequency} \times 0.15) + (\text{TrafficImportance} \times 0.15)$$

### 4. Interactive GIS Road Damage Map (`/dashboard/map`)
- **Leaflet & React Leaflet**: Displays damage locations with custom color-coded pins by priority level (Rose=Critical, Amber=High, Indigo=Medium, Emerald=Low).
- **Popup Detail Previews**: Click any pin to preview defect thumbnail, report ID, severity badge, and status.
- **Heatmap Layer**: Toggle intensity heat circles to visualize municipal defect concentration zones.

### 5. Administrative Dispatch & Management (`/dashboard`)
- **Telemetry Overview (`/dashboard`)**: KPI metric cards (Total Reports, Critical Issues, Pending Repairs, Completed Repairs, Avg AI Confidence, Avg Resolution Days).
- **Report Management Table (`/dashboard/reports`)**: Search, multi-criteria filtering (Damage Type, Severity, Priority, Status), and status lifecycle transitions.
- **Status Workflow**: Interactive transitions (`Reported` → `Verified` → `Assigned` → `In Progress` → `Completed`).
- **Maintenance Task Dispatch (`/dashboard/maintenance`)**: Assign municipal crews, lead engineers, target completion dates, and dispatch notes.

### 6. Public Report Tracking (`/track`)
- Track repair progress by unique Report ID (e.g., `RDM-2026-00101`).
- Interactive 5-stage timeline stepper with assigned engineering team details and completion estimates.

---

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 14 (App Router, React 18, TypeScript)
- **Styling**: Tailwind CSS (Smart City Dark Navy aesthetic)
- **Icons**: Lucide React
- **Geospatial Mapping**: Leaflet, React Leaflet, CartoDB Tile Layer
- **Charts & Analytics**: Recharts
- **Database & ORM**: SQLite with Prisma ORM
- **AI & Computer Vision**: Gemini 1.5 Flash Vision Multimodal API & Fallback Mock CV Engine

---

## 🚀 Quick Start & Installation Guide

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 1. Clone & Install Dependencies
```bash
cd roadAI
npm install
```

### 2. Environment Variables Configuration
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL="file:./dev.db"
```
*(Note: If `GEMINI_API_KEY` is not provided, the application automatically runs in Intelligent Mock CV Demo Mode).*

### 3. Database Generation & Seeding
Initialize the database schema and seed 15+ realistic South Indian city road defect records (Chennai, Bengaluru, Hyderabad, Coimbatore, Madurai):
```bash
npx prisma db push
node prisma/seed.js
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Credentials

- **Admin Account**: `admin@smartroads.gov` (Role: Admin)
- **Citizen Account**: `rohan.s@smartroads.gov` (Role: Citizen)
- **Sample Report IDs to Track**: `RDM-2026-00101`, `RDM-2026-00102`, `RDM-2026-00104`

---

## 📁 Project Structure

```
roadAI/
├── app/
│   ├── api/
│   │   ├── analyze/        # AI Image inspection endpoint
│   │   ├── reports/        # GET/POST reports & single report PATCH/DELETE
│   │   ├── maintenance/    # Maintenance task assignment endpoint
│   │   └── stats/          # Dashboard telemetry aggregate endpoint
│   ├── dashboard/          # Admin Portal
│   │   ├── analytics/      # Recharts graphs
│   │   ├── map/            # Full page GIS Leaflet map
│   │   ├── maintenance/    # Task dispatch board
│   │   ├── reports/        # Reports data table & detail view
│   │   ├── settings/       # AI & DB config
│   │   └── users/          # Role management
│   ├── report/             # Citizen photo upload form
│   ├── results/[id]/       # Inspection detail results
│   ├── track/              # Public tracker by Report ID
│   ├── globals.css         # Styling & Leaflet overrides
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing Page
├── components/
│   ├── AIProcessingModal.tsx
│   ├── HeroIllustration.tsx
│   ├── ImageUploader.tsx
│   ├── LocationPicker.tsx
│   ├── MapView.tsx
│   ├── Navbar.tsx
│   ├── NotificationsDropdown.tsx
│   ├── PriorityBadge.tsx
│   ├── SeverityBadge.tsx
│   ├── Sidebar.tsx
│   └── StatusBadge.tsx
├── lib/
│   ├── ai-analysis.ts     # AI processing & fallback engine
│   ├── demo-auth.tsx       # Citizen/Admin demo context
│   ├── gemini.ts          # Gemini Vision API integration
│   ├── priority.ts        # Priority weighting algorithm
│   ├── prisma.ts          # Prisma singleton
│   └── types.ts           # TypeScript definitions
└── prisma/
    ├── schema.prisma      # Prisma SQLite models
    └── seed.js            # 15+ seed records script
```

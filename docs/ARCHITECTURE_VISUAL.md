# CareerLens Architecture Overview

## 🏗️ Complete Project Structure

```
careerlens/
│
├── 📱 mobile/                          # React Native Mobile App (Expo)
│   ├── app/                            # Expo Router - File-based Navigation
│   │   ├── _layout.tsx                # Root layout (navigation structure)
│   │   └── (tabs)/                     # Tab Navigation Group
│   │       ├── _layout.tsx            # Tab navigation config
│   │       ├── index.tsx             # Home Screen (/)
│   │       ├── explore.tsx           # Explore Screen (/explore)
│   │       └── predictions.tsx       # Predictions Screen (/predictions)
│   │
│   ├── src/
│   │   ├── components/                 # Reusable UI Components
│   │   │   ├── charts/                # Data Visualization
│   │   │   │   ├── PieChart.tsx       # Pie chart for placement ratios
│   │   │   │   ├── BarChart.tsx       # Bar chart for comparisons
│   │   │   │   └── LineChart.tsx      # Line chart for trends over time
│   │   │   ├── cards/                 # Card Components
│   │   │   │   ├── DepartmentCard.tsx # Department info card
│   │   │   │   └── StatCard.tsx       # Statistics display card
│   │   │   ├── filters/               # Filter Components
│   │   │   │   ├── YearFilter.tsx     # Year selection filter
│   │   │   │   └── DepartmentFilter.tsx # Department selection filter
│   │   │   └── common/                # Common UI Elements
│   │   │       ├── Button.tsx         # Reusable button
│   │   │       ├── Loading.tsx        # Loading spinner
│   │   │       └── Error.tsx          # Error display
│   │   │
│   │   ├── screens/                    # Full Screen Components
│   │   │   ├── HomeScreen.tsx         # Main landing screen
│   │   │   ├── DepartmentDetailScreen.tsx # Department details
│   │   │   ├── ComparisonScreen.tsx  # Compare departments
│   │   │   └── PredictionScreen.tsx   # AI predictions view
│   │   │
│   │   ├── services/                   # API & Business Logic
│   │   │   ├── api/                    # API Client Layer
│   │   │   │   ├── client.ts          # API client setup
│   │   │   │   ├── departments.ts     # Department endpoints
│   │   │   │   ├── statistics.ts      # Statistics endpoints
│   │   │   │   └── predictions.ts     # Prediction endpoints
│   │   │   └── storage/                # Local Storage
│   │   │       └── cache.ts           # Caching logic
│   │   │
│   │   ├── hooks/                      # Custom React Hooks
│   │   │   ├── useDepartments.ts      # Fetch departments
│   │   │   ├── useStatistics.ts       # Fetch statistics
│   │   │   └── usePredictions.ts      # Fetch predictions
│   │   │
│   │   ├── types/                      # TypeScript Type Definitions
│   │   │   ├── department.ts          # Department types
│   │   │   ├── statistics.ts          # Statistics types
│   │   │   └── api.ts                 # API response types
│   │   │
│   │   ├── utils/                      # Helper Functions
│   │   │   ├── formatters.ts          # Data formatting
│   │   │   ├── validators.ts          # Input validation
│   │   │   └── constants.ts           # App constants
│   │   │
│   │   └── theme/                      # Design System
│   │       ├── colors.ts              # Color palette
│   │       ├── typography.ts          # Font styles
│   │       └── spacing.ts             # Spacing values
│   │
│   ├── app.json                        # Expo configuration
│   ├── package.json                    # Mobile app dependencies
│   └── tsconfig.json                   # TypeScript config
│
├── 🔧 backend/                         # Node.js Backend API
│   ├── src/
│   │   ├── routes/                     # API Endpoints
│   │   │   ├── departments.ts         # /api/departments
│   │   │   ├── statistics.ts          # /api/statistics
│   │   │   └── predictions.ts         # /api/predictions
│   │   │
│   │   ├── controllers/                # Request Handlers
│   │   │   ├── departmentController.ts # Department request logic
│   │   │   ├── statisticsController.ts  # Statistics request logic
│   │   │   └── predictionController.ts # Prediction request logic
│   │   │
│   │   ├── services/                   # Business Logic Layer
│   │   │   ├── departmentService.ts    # Department operations
│   │   │   ├── statisticsService.ts    # Statistics operations
│   │   │   └── predictionService.ts    # Calls ML service
│   │   │
│   │   ├── models/                     # TypeScript Model Types
│   │   │   ├── Department.ts          # Department model
│   │   │   ├── Statistics.ts          # Statistics model
│   │   │   └── Prediction.ts          # Prediction model
│   │   │
│   │   ├── middleware/                 # Express Middleware
│   │   │   ├── errorHandler.ts        # Global error handling
│   │   │   ├── logger.ts              # Request logging
│   │   │   └── validator.ts           # Request validation
│   │   │
│   │   ├── utils/                      # Helper Functions
│   │   │   └── helpers.ts             # Utility functions
│   │   │
│   │   └── server.ts                   # Express App Entry Point
│   │
│   ├── prisma/
│   │   └── schema.prisma              # Database Schema (PostgreSQL)
│   │
│   ├── env.example                     # Environment variables template
│   ├── package.json                    # Backend dependencies
│   └── tsconfig.json                   # TypeScript config
│
├── 🤖 ml-service/                      # Python ML Service
│   ├── src/
│   │   ├── models/                     # ML Model Implementations
│   │   │   ├── time_series.py         # Time series forecasting
│   │   │   └── regression.py         # Regression models
│   │   │
│   │   ├── services/                   # ML Business Logic
│   │   │   ├── predictor.py           # Main prediction logic
│   │   │   └── data_processor.py      # Data preprocessing
│   │   │
│   │   ├── api/                        # FastAPI Routes
│   │   │   └── routes.py              # Prediction endpoints
│   │   │
│   │   └── main.py                     # FastAPI App Entry Point
│   │
│   ├── data/                           # Training Data
│   │   ├── raw/                        # Raw data files
│   │   └── processed/                  # Cleaned data
│   │
│   ├── requirements.txt                # Python dependencies
│   └── README.md                       # ML service docs
│
├── 📊 data/                            # Data Files (CSV/JSON)
│   ├── engineering/                    # Engineering departments
│   │   ├── cse/                        # Computer Science
│   │   ├── ece/                        # Electronics & Communication
│   │   └── mechanical/                 # Mechanical Engineering
│   ├── mbbs/                           # Medical data (future)
│   ├── commerce/                       # Commerce data (future)
│   ├── arts/                           # Arts data (future)
│   ├── mba/                            # MBA data (future)
│   └── govt-jobs/                      # Government jobs (future)
│
├── 📚 docs/                            # Documentation
│   ├── architecture.md                 # Architecture details
│   ├── api.md                          # API documentation
│   ├── setup.md                        # Setup instructions
│   └── ARCHITECTURE_VISUAL.md          # This file
│
├── .gitignore                          # Git ignore rules
├── package.json                        # Root workspace config
└── README.md                           # Project overview
```

## 🔄 Data Flow Architecture

```
┌─────────────────┐
│   Mobile App    │  (React Native + Expo)
│   (User)        │
└────────┬────────┘
         │
         │ HTTP Requests
         │
         ▼
┌─────────────────┐
│  Backend API    │  (Node.js + Express)
│  (Port 3000)    │
└────────┬────────┘
         │
         ├──────────────┐
         │              │
         ▼              ▼
┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │  ML Service  │
│  Database    │  │  (Python)    │
│              │  │  (Port 8000) │
└──────────────┘  └──────────────┘
```

## 📦 Tech Stack Summary

### Mobile App
- **Framework**: React Native + Expo
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based)
- **State Management**: React Hooks + React Query
- **Charts**: Recharts / React Native Chart Kit

### Backend API
- **Framework**: Node.js + Express
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Port**: 3000

### ML Service
- **Framework**: FastAPI
- **Language**: Python
- **Libraries**: scikit-learn, Prophet, pandas, numpy
- **Port**: 8000

## 🎯 Key Architectural Principles

1. **Separation of Concerns**: Mobile, Backend, and ML are separate services
2. **Type Safety**: TypeScript throughout mobile and backend
3. **Scalability**: Easy to add new departments and career paths
4. **Modularity**: Each feature is self-contained
5. **Maintainability**: Clear folder structure with comments

## 🚀 Request Flow Example

**User wants to see CSE statistics for 2023:**

1. User taps on CSE department in mobile app
2. Mobile app calls `GET /api/statistics?departmentId=cse&year=2023`
3. Backend receives request → `statisticsController`
4. Controller calls `statisticsService.getStatistics()`
5. Service queries PostgreSQL via Prisma
6. Data returned to controller → formatted response
7. Mobile app receives data → displays in charts

**User wants predictions for next 5 years:**

1. User requests predictions in mobile app
2. Mobile app calls `GET /api/predictions?departmentId=cse&years=[2024,2025,2026,2027,2028]`
3. Backend receives request → `predictionController`
4. Controller calls `predictionService.getPredictions()`
5. Service makes HTTP request to ML service
6. ML service runs prediction models
7. Predictions returned to backend → mobile app
8. Mobile app displays predictions in charts

## 📈 Scalability Path

### Current (Phase 1)
- Engineering departments only
- National-level data
- Basic predictions

### Future (Phase 2+)
- Add MBBS, Commerce, Arts, MBA, Govt Jobs
- State-level data
- University-specific data
- Advanced ML models
- Real-time data updates


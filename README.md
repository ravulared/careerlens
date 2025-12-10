# CareerLens 📊

A mobile application that helps students and parents make informed career decisions by visualizing graduation and placement statistics for various departments and career paths in India.

## 🎯 Project Overview

CareerLens projects graduation numbers and placement statistics (placed vs unplaced) year by year, department-wise. Students can view historical data (last 5 years) and AI-predicted trends (next 5 years) to make informed career choices.

## 📱 Current Focus

- **Engineering Departments** (CSE, ECE, Mechanical, Electrical, Civil, Chemical)
- **Future Expansion**: MBBS, Commerce, Arts, MBA, Government Jobs, and more

## 🏗️ Architecture

### Tech Stack

- **Mobile App**: React Native + Expo + TypeScript
- **Backend API**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **ML Service**: Python + FastAPI

### Project Structure

```
careerlens/
├── mobile/          # React Native mobile app
├── backend/         # Node.js/Express API
├── ml-service/      # Python ML prediction service
├── data/            # Data files organized by career path
└── docs/            # Documentation
```

## 📂 Folder Structure Explained

### Mobile App (`mobile/`)

- `app/` - Expo Router navigation (file-based routing)
- `src/components/` - Reusable UI components (charts, cards, filters)
- `src/screens/` - Full-screen page components
- `src/services/` - API calls and business logic
- `src/hooks/` - Custom React hooks for data fetching
- `src/types/` - TypeScript type definitions
- `src/utils/` - Helper functions
- `src/theme/` - Design system (colors, typography, spacing)

### Backend (`backend/`)

- `src/routes/` - API endpoints
- `src/controllers/` - Request handlers
- `src/services/` - Business logic
- `src/models/` - Database model types
- `src/middleware/` - Express middleware (error handling, logging)
- `prisma/` - Database schema and migrations

### ML Service (`ml-service/`)

- `src/models/` - ML model implementations
- `src/services/` - Prediction logic
- `src/api/` - FastAPI routes
- `data/` - Training data

### Data (`data/`)

- Organized by career path (engineering, mbbs, commerce, etc.)
- Each department has its own folder for data files

## 🚀 Getting Started

See `docs/setup.md` for detailed setup instructions.

## 📚 Documentation

- [Architecture](./docs/architecture.md)
- [API Documentation](./docs/api.md)
- [Setup Guide](./docs/setup.md)

## 🎓 Learning Path

This project is designed for learning. Each folder and file includes comments explaining its purpose and why it exists in that location.

## 📝 License

MIT

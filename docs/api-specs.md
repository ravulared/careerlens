# API Specifications

## Backend API Routes

### Departments

- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get specific department

### Statistics

- `GET /api/statistics` - Get statistics with filters
  - Query params: `departmentId`, `year`
- `GET /api/statistics/department/:id` - Get statistics for a department

### Predictions

- `GET /api/predictions` - Get AI predictions
  - Query params: `departmentId`, `years` (JSON array)

## ML Service API

- `POST /predict` - Get predictions
  - Body: `{ departmentId: string, years: number[] }`
- `GET /health` - Health check

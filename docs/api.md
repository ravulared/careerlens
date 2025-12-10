# API Documentation

## Endpoints

### Departments

- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get specific department

### Statistics

- `GET /api/statistics` - Get statistics with filters
- `GET /api/statistics/department/:id` - Get department statistics

### Predictions

- `GET /api/predictions` - Get AI predictions

## ML Service Endpoints

- `POST /predict` - Get predictions for department and years
- `GET /health` - Health check

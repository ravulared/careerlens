# Data Format Documentation

## JSON Format for Datasets

### Department Data Format

```json
{
  "id": "cse",
  "name": "Computer Science Engineering",
  "category": "engineering"
}
```

### Statistics Data Format

```json
{
  "id": "stat-1",
  "departmentId": "cse",
  "year": 2023,
  "totalGraduated": 10000,
  "placed": 8500,
  "unplaced": 1500,
  "placementRate": 0.85
}
```

### Prediction Data Format

```json
{
  "id": "pred-1",
  "departmentId": "cse",
  "year": 2024,
  "predictedPlaced": 9000,
  "predictedUnplaced": 1000,
  "confidence": 0.92
}
```

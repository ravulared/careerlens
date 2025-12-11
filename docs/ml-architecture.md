# ML Architecture Documentation

## ML Service Structure

### Models

- **Time Series**: ARIMA, Prophet for trend forecasting
- **Regression**: Linear regression, Random Forest for placement rate prediction

### Pipelines

- **Data Pipeline**: Load, clean, transform data
- **Feature Engineering**: Create features for models

### Services

- **Predictor Service**: Main prediction logic
- **Data Processor**: Data preprocessing

### API Endpoints

- `/predict` - Generate predictions
- `/trend` - Get trend analysis
- `/forecast` - Get forecasts

## Model Training

Models are trained on historical data and saved for inference.

## Prediction Flow

1. Receive request with department and years
2. Load historical data for department
3. Preprocess data through pipeline
4. Run prediction models
5. Return predictions with confidence scores

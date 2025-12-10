# Architecture Documentation

## Overview

This document explains the architecture of the CareerLens application.

## Project Structure

See the main README.md for detailed folder structure.

## Tech Stack

- **Mobile**: React Native + Expo
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma
- **ML Service**: Python + FastAPI

## Data Flow

1. User interacts with mobile app
2. Mobile app makes API request to backend
3. Backend queries database or calls ML service
4. Response sent back to mobile app
5. Mobile app displays data in charts/graphs

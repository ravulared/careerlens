# Backend Package.json

This file defines dependencies and scripts for the Node.js backend.

## Purpose

- Lists all npm packages needed (Express, Prisma, TypeScript, etc.)
- Defines scripts for development, building, and running the server
- Manages backend dependencies

## Why here

Node.js/npm requires this file to manage dependencies. This is where you declare what libraries your backend uses.

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations

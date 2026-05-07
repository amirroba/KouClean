# Nettoyage Management System

A full-stack web application for managing cleaning company operations.

## Architecture

- **Frontend**: React
- **Backend**: Spring Boot with Spring Data JPA
- **Database**: PostgreSQL (H2 for development)

## Features

- Client management
- Agent management
- Site management
- Intervention planning
- Contract management
- Invoice generation
- Product stock management

## Backend Setup

1. Ensure Java 17 and Maven are installed.
2. Navigate to `backend` directory.
3. Run `mvn spring-boot:run`

## Frontend Setup

1. Ensure Node.js is installed.
2. Navigate to `frontend` directory.
3. Run `npm install`
4. Run `npm start`

## API Endpoints

- GET/POST/PUT/DELETE /clients
- GET/POST/PUT/DELETE /agents
- GET/POST/PUT/DELETE /sites
- GET/POST/PUT/DELETE /interventions
- etc.

## Database Schema

Entities: Agent, Client, Site, Intervention, Contrat, Facture, Produit
# DrugAI Discovery Architecture

This project is scaffolded as a split frontend/backend application for the Cognizant Hackathon.

## Root
- `frontend/`: React Vite frontend application.
- `backend/`: FastAPI backend placeholders and deployment scaffolding.
- `ARCHITECTURE.md`: High-level folder and architecture explanation.

## Frontend Architecture
- `src/api/`: API integration layer for disease, protein, drug, and report endpoints.
- `src/components/`: Reusable UI components and layout primitives.
- `src/context/`: Application context stores, theme management, and global state providers.
- `src/hooks/`: Reusable hooks for data fetch, theme, and notifications.
- `src/pages/`: Page-level route placeholders.
- `src/routes/`: React Router route definitions.
- `src/services/`: Client-side services such as API client and export utilities.
- `src/styles/`: Tailwind and global stylesheet configuration.
- `src/utils/`: Utility helpers and mock data for development.

## Backend Architecture
- `app/main.py`: FastAPI application entrypoint.
- `app/api/`: API route modules grouped by domain.
- `app/core/`: Shared configuration and logging utilities.
- `app/schemas/`: Pydantic request and response schemas.
- `app/models/`: Placeholder data model definitions.
- `app/services/`: Backend service layer skeletons.
- `requirements.txt`: Backend dependency manifest.
- `Dockerfile`: Containerization support.

## Design Goals
- Premium SaaS UX compatible with Vercel, Stripe, OpenAI, and Linear styling.
- Glassmorphism, gradients, soft shadows, smooth animations, and responsive layouts.
- Scalable code organization with separation of concerns and reusable modules.
- API-first backend placeholders to support future AI/drug discovery business logic.

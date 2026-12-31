# Team Sync

An Employee Management System designed to simplify employee management and streamline organizational workflows.

## About

Team Sync is a project currently under development. The goal is to build a centralized platform for managing employees and organizational operations.

## Tech Stack

### Frontend

- React.js
- React Router
- Redux Toolkit
- Tailwind CSS

### Backend

- Under development

## Frontend Architecture

The frontend follows a feature-based, four-layer architecture to maintain separation of concerns, modularity, and scalability.

### Folder Structure

```text
frontend/
└── src/
    ├── app/
    │   ├── routes/
    │   │   └── AppRouter.jsx
    │   └── store.jsx
    │
    ├── features/
    │   ├── auth/
    │   │   ├── apis/
    │   │   ├── hooks/
    │   │   ├── state/
    │   │   │   └── auth/
    │   │   │       ├── authAction.jsx
    │   │   │       └── authSlice.jsx
    │   │   └── ui/
    │   │
    │   ├── department/
    │   └── employee/
    │
    └── ...
```

### Architecture Layers

- **APIs:** Handles communication with backend services.
- **Hooks:** Contains reusable custom React hooks.
- **State:** Manages feature-specific state using Redux Toolkit.
- **UI:** Contains feature-specific components and user interfaces.

## Current Progress

- [x] Initial frontend project setup
- [x] React Router setup
- [x] Redux Toolkit setup
- [x] Tailwind CSS setup
- [x] Four-layer feature-based architecture
- [x] Redux store configuration
- [x] Initial authentication slice
- [ ] Authentication UI
- [ ] Authentication API integration
- [ ] Async state management using Redux Thunk

## Project Structure

```text
team-sync/
├── backend/
├── frontend/
└── README.md
```

## Project Status

🚧 Currently under active development.

More features and documentation will be added as the project evolves.

## Author

Nikhil Gupta

# BlueCarbon Registry - Database Setup

## Overview
The BlueCarbon Registry application now includes a MongoDB database backend for storing project registration data. The frontend has been updated to save and retrieve data from the database instead of localStorage.

## Setup Instructions

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   The server will run on http://localhost:5000

### 2. Frontend Setup
1. In a new terminal, navigate to the root directory
2. Start the frontend:
   ```bash
   npm start
   ```
   The app will run on http://localhost:4028

### 3. MongoDB Atlas Setup
The application is configured to use MongoDB Atlas. The connection string is already set in `backend/.env`.

## API Endpoints

- `GET /api/projects` - Fetch all projects
- `GET /api/projects/:id` - Fetch single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Features

### Project Registration
- Auto-save functionality saves drafts to database
- Form validation before submission
- Projects are saved with status: 'draft', 'submitted', 'under_review', 'approved', 'rejected'

### Project Management
- Displays all projects from database
- Falls back to mock data if database is empty
- Real-time updates when new projects are added

## Testing the Database Connection

1. Open the application at http://localhost:4028
2. Go to Project Registration
3. Fill out the form and submit
4. Check Project Management page - the new project should appear
5. Data is now stored in MongoDB Atlas

## Troubleshooting

- If backend fails to start: Check MongoDB Atlas connection string in `backend/.env`
- If frontend can't connect to backend: Ensure backend is running on port 5000
- If data doesn't save: Check browser console for API errors

# Task Management System (REST API)

A backend REST API to create, view, update, delete, search, filter and sort tasks.
Built with **Node.js, Express.js, MongoDB and Mongoose**.

**Live API:** `<add your Render/Railway URL here>`

## Features
- Full CRUD for tasks (single MongoDB collection)
- Schema validation (required title, allowed status/priority values, valid dates)
- Central error handling with proper HTTP status codes (200, 201, 400, 404, 500)
- Filter by status and priority, search by title, sort by creation/due date
- Task summary endpoint (total, pending, in-progress, completed)
- Bonus: pagination, overdue tasks

## Tech stack
Node.js, Express.js, MongoDB (Atlas for deployment), Mongoose, dotenv, Nodemon, Postman

## Folder structure
```
task-management-system/
├── config/db.js                  # MongoDB connection
├── models/taskModel.js           # Mongoose schema
├── controllers/taskController.js # Business logic
├── routes/taskRoutes.js          # Express Router
├── middleware/                   # Error handling + ObjectId validation
├── postman/                      # Exported Postman collection
├── server.js
├── .env.example
└── README.md
```

## Setup
1. Clone the repo and install dependencies
   ```bash
   npm install
   ```
2. Create your environment file and add your values
   ```bash
   cp .env.example .env
   ```
3. Start MongoDB locally (or paste a MongoDB Atlas URI into `.env`), then run
   ```bash
   npm run dev      # development (nodemon)
   npm start        # production
   ```

## Environment variables
| Variable | Description |
|---|---|
| `PORT` | Port the server listens on (default 5000) |
| `MONGO_URI` | MongoDB connection string |

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task summary |

**Query parameters for `GET /api/tasks`**

| Param | Example | Meaning |
|---|---|---|
| `status` | `?status=Pending` | Pending / In Progress / Completed |
| `priority` | `?priority=High` | Low / Medium / High |
| `search` | `?search=assignment` | Case-insensitive title search |
| `sort` | `?sort=latest` | `latest`, `oldest`, `dueDate` |
| `page`, `limit` | `?page=2&limit=5` | Pagination (bonus) |
| `overdue` | `?overdue=true` | Past due and not completed (bonus) |

**Sample request body**
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

## Testing
Import `postman/Task_Management_API.postman_collection.json` into Postman, set the
`baseUrl` variable (and `taskId` after creating a task).

## Screenshots
Add Postman screenshots of successful CRUD operations and error responses here.

## AI usage note
<!-- Write this yourself, honestly. Example: "ChatGPT/Claude helped me with the
initial project structure and explained asyncHandler and aggregation pipelines.
I wrote/modified ___ and tested all endpoints myself." -->
TODO: describe exactly where AI helped.

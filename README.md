```markdown
# Helpdesk Assignment

## Overview
This is my submission for the Helpdesk system assignment.  
It is a Node.js + Express + MongoDB project where users can register/login, create support tickets, and admins can manage knowledge base articles.  
There is also a simple “AI stub” that tries to classify tickets and sometimes auto-closes them.

## Features
- User authentication (Register + Login with JWT)
- Role based access (admin, agent, user)
- Knowledge Base CRUD (for admins)
- Ticket creation
  - User creates a ticket
  - AI stub suggests a category and draft reply
  - If confidence is high, ticket is auto-closed
  - Otherwise, ticket waits for human agent
- Audit logs to record system actions

## Tech Stack
- Node.js, Express
- MongoDB with Mongoose
- bcryptjs for password hashing
- jsonwebtoken for JWT auth

## How to Run
1. Clone the project and go to the `api` folder.
2. Install dependencies:
```

npm install

```
3. Create a `.env` file with:
```

PORT=5000
MONGO\_URI=mongodb://127.0.0.1:27017/helpdesk
JWT\_SECRET=supersecret

```
4. Start the server:
```

npm run dev

```

## API Examples
### Auth
- Register: `POST /api/auth/register`
- Login: `POST /api/auth/login`

### Knowledge Base
- Create: `POST /api/kb` (admin only)
- Search: `GET /api/kb?query=...`

### Tickets
- Create: `POST /api/tickets` (user only)
- List: `GET /api/tickets`
- Detail: `GET /api/tickets/:id`
- Audit log: `GET /api/tickets/:id/audit`

## Notes
- The AI logic is just a stub (simple keyword matching).
- Enough to show the flow, not production-ready.
```

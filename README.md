# 🌐 RealmSync
### Real-Time 2D Multiplayer Virtual Worlds

RealmSync is a real-time multiplayer virtual world platform where users can create, join, and interact inside shared 2D environments.

Inspired by platforms like Gather Town and Zep, RealmSync aims to bring people together through interactive virtual spaces, real-time avatar movement, and proximity-based communication.

The project focuses on backend engineering, WebSocket communication, scalable architecture, and reliable real-time state synchronization.

## ✨ Core Features

### Authentication & User Management
- User registration and login.
- JWT-based authentication.
- User profiles and avatar customization.
- Protected API endpoints.

### Virtual Spaces
- Create and manage virtual spaces.
- Join existing spaces.
- Support multiple users in shared environments.
- Space-specific map configurations.

### Real-Time Multiplayer
- Real-time avatar movement using WebSockets.
- Join and leave room notifications.
- Live player presence.
- Synchronization of player positions.
- Server-side movement validation.

### Map & Element Management
- Create and configure maps.
- Place objects such as walls, tables, chairs, and decorations.
- Manage map elements.
- Collision and boundary detection.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | ODM |
| WebSocket (`ws`) | Real-time communication |
| JWT | Authentication |
| Zod | Request validation |
| Jest | Testing |
| Axios | API testing |
| Turborepo | Monorepo management |

## 🏗️ Architecture

RealmSync uses a hybrid communication architecture.

- **HTTP:** Authentication, user management, space creation, map management, and CRUD operations.
- **WebSocket:** Real-time movement, room events, player presence, and state synchronization.
- **Database:** Persistent storage for users, spaces, maps, and elements.

```text
                 React Frontend
                       |
             ---------------------
             |                   |
          HTTP API           WebSocket
             |                   |
        Express Server      WS Server
             |                   |
             ---------+-----------
                      |
                   MongoDB
                      |
                   Mongoose
```

## 📡 WebSocket Protocol

Messages follow a structured `type` and `payload` format.

### Join a space

```json
{
  "type": "join",
  "payload": {
    "spaceId": "space_123"
  }
}
```

### Player movement

```json
{
  "type": "move",
  "payload": {
    "x": 120,
    "y": 240
  }
}
```

### Movement response

```json
{
  "type": "movement",
  "payload": {
    "userId": "user_123",
    "x": 120,
    "y": 240
  }
}
```

### Player joined

```json
{
  "type": "user-joined",
  "payload": {
    "userId": "user_456"
  }
}
```

All incoming movement must be validated by the server before broadcasting accepted positions.

## 🗂️ Project Structure

Proposed monorepo structure:

```text
realmsync/
│
├── apps/
│   ├── frontend/
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── http-backend/
│   │   ├── src/
│   │   │   ├── routes/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── middlewares/
│   │   │   └── config/
│   │   └── package.json
│   │
│   └── ws-backend/
│       ├── src/
│       │   ├── handlers/
│       │   ├── rooms/
│       │   ├── services/
│       │   └── index.js
│       └── package.json
│
├── packages/
│   ├── common/
│   │   ├── schemas/
│   │   └── types/
│   │
│   └── config/
│
├── package.json
├── turbo.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/signin` | Login user |
| GET | `/api/user/me` | Get current user |
| POST | `/api/space` | Create a space |
| GET | `/api/space/:id` | Get space details |
| DELETE | `/api/space/:id` | Delete a space |
| GET | `/api/space/all` | List spaces |
| POST | `/api/admin/element` | Create map element |

*These are proposed API routes and can evolve during implementation.*

## 🧪 Testing Strategy

The project follows a test-driven development approach.

Tests should cover:

- Authentication and authorization.
- User profile operations.
- Space creation and management.
- Map element management.
- WebSocket connections.
- Joining and leaving rooms.
- Movement validation.
- Collision and boundary handling.
- Multiple users interacting simultaneously.

## 🚀 Development Roadmap

- [ ] Phase 1: Monorepo and project setup.
- [ ] Phase 2: Authentication and user management.
- [ ] Phase 3: Space and map management.
- [ ] Phase 4: Map elements and collision logic.
- [ ] Phase 5: WebSocket server and room management.
- [ ] Phase 6: Real-time multiplayer movement.
- [ ] Phase 7: Frontend virtual world.
- [ ] Phase 8: Testing and optimization.
- [ ] Phase 9: Redis-based distributed state management.
- [ ] Phase 10: WebRTC audio/video and SFU integration.

## 📈 Future Improvements

- Proximity-based voice and video communication.
- WebRTC and SFU media infrastructure.
- Redis Pub/Sub for cross-server communication.
- Horizontal scaling of WebSocket servers.
- Sticky sessions and distributed room management.
- Docker-based deployment and CI/CD.
- Monitoring, logging, and performance optimization.

## 🎯 Learning Objectives

This project explores practical backend engineering concepts:

- HTTP vs WebSocket communication.
- Stateful vs stateless systems.
- Event-driven architecture.
- Real-time state synchronization.
- Concurrency and race conditions.
- Collision detection and server-side validation.
- Authentication across HTTP and WebSocket connections.
- Database schema design.
- Test-driven development.
- Distributed systems and horizontal scaling.

---

**RealmSync | Build virtual worlds. Connect people in real time.**

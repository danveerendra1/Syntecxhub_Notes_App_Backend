# 📝 Syntecxhub_Notes_App_Backend

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express.js](https://img.shields.io/badge/Express.js-Framework-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![JWT](https://img.shields.io/badge/JWT-Authentication-blue)
![License](https://img.shields.io/badge/License-Educational-orange)

A secure, scalable RESTful API built during the **Syntecxhub Back-End Development Internship**. This backend platform allows users to manage their personal collections of notes securely. By employing strict state validation, JSON Web Token (JWT) stateless authorization, and transactional data relationships, it ensures that users can interact exclusively with their own records.

---

## 🚀 Features Implemented

### 🔐 Authentication & Security
- [x] **User Registration API:** Secure sign-up with dynamic input verification.
- [x] **User Login API:** Generates stateless JWT authorization payloads upon verification.
- [x] **Password Hashing:** One-way password salting and hashing powered by `bcryptjs`.
- [x] **Protected Routes:** Global middleware blockages to guard operational routes from unauthenticated access.

### 📝 Notes Management (CRUD + Lifecycle)
- [x] **Create Note API:** Saves notes linked natively to the author's reference footprint.
- [x] **Get All Notes API:** Displays structured lists of active user-owned documents.
- [x] **Get Single Note API:** Targets a precise resource via parameter identification, verifying tenant isolation.
- [x] **Update Note API:** Modifies content dynamically using selective field patches.
- [x] **Delete Note API:** Performs absolute removal of target notes.
- [x] **Archive Note API:** Implements soft deletion mechanics for flexible data lifecycle flows.

### 🏗️ Architecture & Database Design
- [x] **MongoDB Relational Mapping:** Leverages Mongoose ObjectId referencing schema patterns.
- [x] **Mongoose Populate:** Resolves virtual pointer lookups to dynamically bind user traits to structural notes.
- [x] **Centralized Error Handling:** Consistent operational exception reporting formats.
- [x] **Cloud Scaling:** Cloud deployments managed via live MongoDB Atlas instances.

---

## 🛠️ Tech Stack

| Component | Technology | Use Case |
| :--- | :--- | :--- |
| **Runtime Environment** | Node.js | Fast, asynchronous event-driven I/O execution |
| **Server Framework** | Express.js | Structured routing, middleware chaining, and REST controller handling |
| **Database** | MongoDB Atlas | Cloud-hosted NoSQL document platform for dynamic json structures |
| **ODM Mapping** | Mongoose | Strict object schema design, structural validation, and internal pointer bindings |
| **Security Layer** | JWT & Bcryptjs | Cryptographic payload distribution and high-entropy hashing algorithms |
| **API Compliance Verification**| Postman | Verification of route payloads and endpoint integration flows |

---

## 📂 Project Structure

```text
Syntecxhub_Notes_App_Backend/
├── config/
│   └── db.js              # Database connection manager using Mongoose
├── controllers/
│   ├── authController.js  # Controller handling registration and login
│   └── noteController.js  # Controller handling note-based operations (CRUD + Archive)
├── middleware/
│   └── authMiddleware.js  # JWT payload verification and authorization checks
├── models/
│   ├── User.js            # User data schema & validation models
│   └── Note.js            # Note data schema with User referencing rules
├── routes/
│   ├── authRoutes.js      # Public routes for authentication endpoints
│   └── noteRoutes.js      # Guarded routes for notes operations
├── .gitignore             # Exclusion matrix for logs and environment assets
├── package.json           # Application manifest, engine definitions, and dependency lockouts
├── server.js              # Server bootstrapper and application core architecture entrypoint
└── README.md              # System deployment and developer blueprint manual
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js installed locally
- A MongoDB Atlas cluster running in the cloud

### Steps to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Syntecxhub_Notes_App_Backend
   ```

2. **Install application dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory. Follow the configurations outlined in the **Environment Variables** section below.

4. **Start the Development Server:**
   ```bash
   npm start
   ```
   *(Or `npm run dev` if you have configured Nodemon)*

---

## 🔑 Environment Variables

To protect your secrets, create a `.env` file in the root folder and add the following keys:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/notes_db?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_high_entropy_alphanumeric_string_key
```

---

## 🛣️ API Endpoints

### Authentication Router (Public)

| Method | Endpoint | Description | Payload Requirements |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registers a new user account | `{ username, email, password }` |
| `POST` | `/api/auth/login` | Authenticates user and returns a token | `{ email, password }` |

### Notes Router (Guarded - Requires HTTP Bearer Authorization Header)

| Method | Endpoint | Description | Payload / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/notes` | Creates a new note linked to the active user | `{ title, content }` |
| `GET` | `/api/notes` | Retrieves all active notes for the logged-in user | None |
| `GET` | `/api/notes/:id` | Fetches a specific note by its ID | `req.params.id` |
| `PUT` | `/api/notes/:id` | Modifies an existing note | `{ title, content }` |
| `PATCH` | `/api/notes/:id/archive` | Toggles the note's archive status (Soft delete) | `req.params.id` |
| `DELETE` | `/api/notes/:id` | Permanently deletes a note from the collection | `req.params.id` |

---

## 🔒 Authentication Workflow

```text
 [ Client ]                                              [ Express Backend ]
     │                                                            │
     │ 1. POST /api/auth/login (Credentials)                      │  ──┐
     ├───────────────────────────────────────────────────────────>┤    | Verify credentials
     │                                                            │    │ using bcryptjs.
     │ 2. Returns Stateless Bearer Token                          │  ──┘
     X<───────────────────────────────────────────────────────────┤
     │
     │ 3. GET /api/notes (Headers: Authorization = Bearer <token>)│  ──┐
     ├───────────────────────────────────────────────────────────>┤    | Decrypt & validate payload;
     │                                                            │    │ attach user context to req.user
     │ 4. Responds with JSON payload containing requested data    │  ──┘
     v<───────────────────────────────────────────────────────────┤
```

1. **Client Submission:** The client posts username/password credentials to the auth route.
2. **Token Issuance:** The controller validates the account, hashes incoming data to compare records with `bcryptjs`, and returns a JWT signed with a secret hash.
3. **Guard Intervention:** Submitting requests to protected routes requires placing the string inside an `Authorization: Bearer <TOKEN>` request header.
4. **Context Injection:** The `authMiddleware.js` script decodes valid signatures, extracts the user ID, and appends it directly onto `req.user` to secure deep downstream lookups.

---

## 🗄️ MongoDB Data Relationships

The project implements a **One-to-Many relationship** between the `User` and `Note` schemas. The `Note` model uses a referenced identifier pointing to the `User` collection.

```javascript
// A conceptual look inside the Note Schema Model architecture
const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  isArchived: { type: Boolean, default: false },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Establishes a direct relational binding to the User Model
    required: true
  }
}, { timestamps: true });
```

When fetching a note, the system can use Mongoose `.populate('user', 'username email')` to automatically resolve user records. This avoids nesting massive, unindexed documents inside user profiles.

---

## 📊 Sample API Responses

### 1. User Registration Success (`POST /api/auth/register`)
```json
{
  "success": true,
  "message": "User registered successfully.",
  "user": {
    "id": "64b0f1a2c3d4e5f6a7b8c9d0",
    "username": "VeerTech",
    "email": "veer@example.com"
  }
}
```

### 2. Login Token Issuance Success (`POST /api/auth/login`)
```json
{
  "success": true,
  "message": "Authentication successful.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0YjBmMWEyYzNkNGU1ZjZhN2I4YzlkMCIsImlhdCI6MTY4OTI2NDA4MCwiZXhwIjoxNjg5MzUwNDgwfQ..."
}
```

### 3. Fetching User-Specific Notes (`GET /api/notes`)
```json
[
  {
    "_id": "64b102b3c4d5e6f7a8b9c0d1",
    "title": "Syntecxhub Internship Task",
    "content": "Complete the backend architecture for the notes application by Tuesday.",
    "isArchived": false,
    "user": "64b0f1a2c3d4e5f6a7b8c9d0",
    "createdAt": "2026-06-21T10:00:00.000Z",
    "updatedAt": "2026-06-21T10:15:00.000Z"
  }
]
```

---

## 🎯 Learning Outcomes

- **RESTful Design Patterns:** Learned to decouple route implementations using the model-view-controller separation method.
- **Stateless Session Management:** Mastered authorization lifecycle operations with signature-signed tokens.
- **Relational Integrity:** Implemented referencing patterns across NoSQL engines to prevent multi-tenant data leaks.
- **Defensive Error Handling:** Standardized error-handling wrappers to avoid revealing server stack traces.

---

## ✍️ Author

### Lella Dan Veerendra

**GitHub:** [@danveerendra1](https://github.com)  

---

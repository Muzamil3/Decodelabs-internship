# Karigar API — Project 2 (Backend)

A small Express REST API for the Karigar directory. No database yet — data lives
in memory in `data/providers.js` and `data/enquiries.js`, exactly as Project 2 asks for
("before you scale into complex databases, master the art of building robust endpoints").

## 1. Install

```bash
cd karigar-backend
npm install
```

## 2. Run

```bash
npm start        # plain node
# or
npm run dev       # auto-restarts on file changes (requires nodemon, already in devDependencies)
```

You should see:
```
Karigar API running on http://localhost:5000
```

## 3. Endpoints

| Method | Route                          | Description                                  |
|--------|---------------------------------|-----------------------------------------------|
| GET    | `/api/health`                   | Server status check                           |
| GET    | `/api/providers`                | List providers. Query: `?category=&area=&q=`  |
| GET    | `/api/providers/:id`            | Get one provider by id                        |
| POST   | `/api/providers`                | Create a new provider (validated)             |
| GET    | `/api/providers/categories`     | List all categories                           |
| GET    | `/api/enquiries`                | List all enquiries (demo — no auth)           |
| POST   | `/api/enquiries`                | Send an enquiry to a provider (validated)     |

### Example: create a provider
```bash
curl -X POST http://localhost:5000/api/providers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anita Rao",
    "category": "tutor",
    "area": "Gomti Nagar",
    "phone": "+919876543210",
    "bio": "Physics tutor for grades 9-12, 6 years experience."
  }'
```
A bad request (e.g. missing `name`) returns `400` with an `errors` array instead of a crash —
this is the validation middleware in `middleware/validate.js` doing its job.

### Example: search
```
GET /api/providers?category=electrician&area=Gomti%20Nagar
GET /api/providers?q=tutor
```

## 4. How this connects to the frontend

`index.html` now talks to this API instead of using a hardcoded array:

```js
const API_BASE = "http://localhost:5000/api";
```

On page load, it calls `GET /api/providers/categories` and `GET /api/providers` and
renders whatever comes back. The **"List your service"** button opens a form that
`POST`s to `/api/providers` — a real create request, validated on the server, with
the new listing appearing in the grid immediately on success. The **"Message"**
button on a provider's profile sends a `POST /api/enquiries`.

**To run the full stack together:**
1. Start the backend: `npm start` (serves on port 5000)
2. Open `index.html` directly in your browser (double-click it, or use a tool like
   VS Code's Live Server extension so it runs on its own local port, e.g. 5500)
3. Because the frontend and backend are on different ports, the backend needs
   **CORS** enabled so the browser allows the request — that's what
   `app.use(cors())` in `server.js` does. Without it, the browser blocks every
   `fetch()` call with a CORS error in the console.

If you see "Couldn't reach the server" on the page, the backend isn't running —
start it and refresh.

## 5. Project structure

```
karigar-backend/
├── server.js                 # app entry point, middleware, route mounting
├── routes/
│   ├── providers.routes.js
│   └── enquiries.routes.js
├── controllers/
│   ├── providers.controller.js
│   └── enquiries.controller.js
├── middleware/
│   ├── validate.js           # input validation (the "gatekeeper")
│   └── errorHandler.js       # 404 + centralized error responses
└── data/
    ├── providers.js          # in-memory "database"
    └── enquiries.js
```

## 6. What's next (Project 3+)
Swap the in-memory arrays in `data/` for a real database (MongoDB or PostgreSQL),
without needing to change the routes or controllers much — that's the whole
point of separating routes → controllers → data.

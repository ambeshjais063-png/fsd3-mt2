# Campus Lost and Found Portal (`fsd3-mt2`)

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.


## Live Deployment

- **Frontend (Render):** https://fsd3-mt2-frontend-e5s9.onrender.com
- **Backend API (Render):** https://fsd3-mt2-backend-rn58.onrender.com

## Features

### Module 1: Report a Lost or Found Item
- Controlled React form with client-side validation.
- Supports all required fields: `itemName`, `description`, `reportType` (`Lost` / `Found`), `category` (`Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`), `location`, `reportDate`, `studentName`, `rollNumber`, `contactEmail`, and `status`.
- Every new report starts with status `Open`.

### Module 2: View and Manage Item Reports
- Dashboard showing live statistics: Total Reports, Lost Items, Found Items, Open Reports, and Returned Items, plus recent submissions.
- Browse all reported items with search by item name and filters by type, category, and status.
- Item Details view with full metadata, timestamps, edit details form, status updates (`Open`, `Claimed`, `Returned`), and delete report action.
- Footer on every page displaying the student's name and roll number.

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Database Configuration

- **Database name:** `CampusLostFoundDB`
- **Collection name:** `items`
- **Timestamps:** `createdAt` and `updatedAt` are automatically managed via Mongoose `timestamps: true`.

## REST API Endpoints

### Item APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report (status defaults to `Open`) |
| `GET` | `/api/items` | Get all item reports (supports `?search=`, `?reportType=`, `?category=`, `?status=`) |
| `GET` | `/api/items/:id` | Get full details of a single item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard API
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get report statistics (total, lost, found, open, claimed, returned, and recent items) |

## Local Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
FRONTEND_URL=http://localhost:5173
```
Run the backend server:
```bash
npm run dev
# or
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Verify `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
Run the frontend dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Student Footer Details
Update `STUDENT_NAME` and `ROLL_NUMBER` in `frontend/src/components/Footer.jsx` so your name and roll number appear in the footer of every page.

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** `MONGO_URI`, `FRONTEND_URL` (your deployed frontend URL), `PORT`

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variable:** `VITE_API_BASE_URL` = `https://<your-backend-service>.onrender.com/api`
- Add a rewrite rule: `/*` → `/index.html` (Rewrite) for client-side routing.

## GitHub Submission Checklist
- Do **not** commit `node_modules/` or `.env` files.
- Ensure `frontend/`, `backend/`, and `README.md` are visible at the root of `fsd3-mt2`.

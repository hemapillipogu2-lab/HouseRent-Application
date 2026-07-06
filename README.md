# HouseRent — Full Project

A MERN-stack (MongoDB, Express, React, Node.js) house rental platform built with the
MVC architectural pattern, supporting three roles: **Renter**, **Owner**, and **Admin**.

## Folder Structure

```
houserent-app/
├── backend/                        # Express + MongoDB API (MVC pattern)
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── models/                     # Model layer (Mongoose schemas)
│   │   ├── User.js                 # renter / owner / admin roles
│   │   ├── Property.js
│   │   └── Booking.js
│   ├── controllers/                # Controller layer (business logic)
│   │   ├── authController.js
│   │   ├── propertyController.js
│   │   ├── bookingController.js
│   │   └── adminController.js
│   ├── routes/                     # View/Routing layer (REST endpoints)
│   │   ├── authRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── auth.js                 # JWT verification
│   │   └── roleCheck.js            # role-based access control
│   ├── server.js                   # app entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/                       # React + Bootstrap + Material UI + Axios
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── common/
    │   │       ├── Navbar.js
    │   │       └── ProtectedRoute.js
    │   ├── context/
    │   │   └── AuthContext.js      # global auth/role state
    │   ├── services/
    │   │   └── api.js              # Axios instance + all API calls
    │   ├── pages/
    │   │   ├── Auth/
    │   │   │   ├── Login.js
    │   │   │   └── Register.js
    │   │   ├── Renter/
    │   │   │   ├── PropertyListing.js   # search + filters dashboard
    │   │   │   ├── PropertyDetail.js    # "Get Info" + booking form
    │   │   │   └── MyBookings.js
    │   │   ├── Owner/
    │   │   │   ├── MyProperties.js      # property CRUD + availability
    │   │   │   └── BookingRequests.js   # approve/reject renters
    │   │   └── Admin/
    │   │       └── AdminDashboard.js    # owner approvals, stats, users
    │   ├── App.js                  # all routes wired together
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## How the Roles Work

- **Renter** (default role on signup): browses/searches properties, views full
  details, submits a "Get Info" request which creates a Booking, and tracks
  status in "My Bookings".
- **Owner**: a renter requests owner access (`POST /api/auth/request-owner`);
  an Admin must approve it before the account can create/edit/delete
  properties or manage incoming booking requests.
- **Admin**: approves/rejects owner requests, views platform-wide stats,
  and can activate/disable any user account.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev             # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start                # starts on http://localhost:3000
```

### Creating the first Admin
There's no public admin signup — register normally, then in MongoDB set
that user's `role` field to `"admin"` directly (e.g. via `mongosh` or Compass).

## Tech Stack
- **Frontend:** React, React Router, Bootstrap, Material UI (@mui/material), Axios, moment
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Architecture:** MVC (Model / Controller / View-as-routes)

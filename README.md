# Farm Equipment Booking System

A beginner-friendly college mini-project built with one React + Vite frontend and one Node.js backend.

## Technology used

### Frontend
- React.js with Vite
- JavaScript
- React Router DOM
- Tailwind CSS
- Browser `fetch()`

### Backend
- Node.js built-in `http` module
- Mongoose ODM (`mongoose`)
- `dotenv`

### Database
- Local MongoDB Community Server
- MongoDB Compass
- Database name: `farm_equipment_booking`

This project does **not** use Express, Axios, JWT, bcrypt, MongoDB Atlas, online APIs, cloud storage, online image URLs, payment gateways, `concurrently`, or seed data.

---

## Folder structure

```text
farm-equipment-booking/
├── frontend/
│   ├── public/
│   │   └── images/
│   │       ├── tractor.jpg
│   │       ├── harvester.jpg
│   │       ├── plough.jpg
│   │       ├── seeder.jpg
│   │       ├── cultivator.jpg
│   │       └── sprayer.jpg
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserNavbar.jsx
│   │   │   ├── AdminNavbar.jsx
│   │   │   └── EquipmentCard.jsx
│   │   ├── user/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── EquipmentList.jsx
│   │   │   ├── EquipmentDetails.jsx
│   │   │   └── MyBookings.jsx
│   │   ├── admin/
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ManageEquipment.jsx
│   │   │   └── ManageBookings.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── controllers/
│   │   ├── bookingController.js
│   │   ├── equipmentController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Booking.js
│   │   ├── Equipment.js
│   │   └── User.js
│   ├── utils/
│   │   └── helpers.js
│   ├── db.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

There is no `seedData.js`, no root `package.json`, and no seed command.

---

# 1. Start MongoDB Community Server on Windows

MongoDB Community Server must be installed on your computer.

### Option A: Windows Services
1. Press `Win + R`.
2. Type `services.msc` and press Enter.
3. Find the MongoDB service.
4. Right-click it.
5. Click **Start**.

### Option B: Command Prompt as Administrator
If MongoDB was installed using the default Windows service name, run:

```bat
net start MongoDB
```

If Windows says the service is already running, that is fine.

---

# 2. Connect MongoDB Compass

Open MongoDB Compass and use this connection string:

```text
mongodb://127.0.0.1:27017
```

Click **Connect**.

Do not use MongoDB Atlas.

---

# 3. Manually create the database and first admin

The project intentionally has no admin registration page and no seed file.

In MongoDB Compass:

1. Connect to:

```text
mongodb://127.0.0.1:27017
```

2. Click **Create database**.

3. Database name:

```text
farm_equipment_booking
```

4. First collection name:

```text
admins
```

5. Open the `admins` collection.

6. Click **Add Data** → **Insert Document**.

7. Insert:

```json
{
  "name": "Admin",
  "email": "admin@farm.com",
  "password": "admin123",
  "role": "admin"
}
```

Do not type `_id`. MongoDB will generate it automatically.

The other collections are created automatically only when real actions happen:

- `users` → when the first user registers
- `equipment` → when the admin adds the first equipment
- `bookings` → when a user submits the first booking

---

# 4. Backend environment file

`backend/.env` already contains:

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017
DB_NAME=farm_equipment_booking
```

---

# 5. Install backend dependencies

Open the first terminal inside the project folder:

```bat
cd backend
npm install
```

Only these backend packages are used:

```text
mongodb
dotenv
```

---

# 6. Run the backend

In Terminal 1:

```bat
cd backend
npm run server
```

Expected output:

```text
MongoDB connected successfully
Server running at http://localhost:5000
```

The backend uses:

```js
const http = require("http");
```

and:

```js
http.createServer();
```

It does not use Express.

---

# 7. Frontend environment file

`frontend/.env` already contains:

```env
VITE_API_URL=http://localhost:5000
```

---

# 8. Install frontend dependencies

Open a second terminal:

```bat
cd frontend
npm install
```

---

# 9. Run the frontend

In Terminal 2:

```bat
cd frontend
npm run dev
```

Vite will run the frontend at:

```text
http://localhost:5173
```

Open that URL in your browser.

---

# Normal startup every time

You need two terminals.

### Terminal 1 — Backend

```bat
cd backend
npm run server
```

### Terminal 2 — Frontend

```bat
cd frontend
npm run dev
```

Then open:

```text
http://localhost:5173
```

Do not run `npm run seed`. There is no seed file and no seed script.

---

# User routes

```text
/
/register
/login
/equipment
/equipment/:id
/my-bookings
```

# Admin routes

```text
/admin/login
/admin/dashboard
/admin/equipment
/admin/bookings
```

---

# 10. Register a user

1. Open:

```text
http://localhost:5173/register
```

2. Enter name, email and password.
3. Click **Create Account**.
4. The backend inserts the user into:

```text
farm_equipment_booking → users
```

No sample user is inserted automatically.

---

# 11. Login as admin

Open:

```text
http://localhost:5173/admin/login
```

Use the manually-created Compass admin:

```text
Email: admin@farm.com
Password: admin123
```

The backend directly compares the entered email and password with the document in the `admins` collection.

---

# 12. Add equipment through the Admin panel

After admin login:

1. Open **Equipment**.
2. Fill in the equipment form.
3. Choose one of the local images.
4. Enter price per day and location.
5. Click **Add Equipment**.

The first equipment creates the `equipment` collection automatically.

You can also edit and delete equipment from the same page.

---

# 13. Submit a booking

1. Login as a user.
2. Open **Equipment**.
3. Click **View** on an equipment card.
4. Choose start date and end date.
5. Click **Send Booking Request**.

The backend:
- validates the user id and equipment id
- checks the dates
- calculates the number of booking days
- calculates `totalPrice = days × pricePerDay`
- checks whether the dates overlap an already confirmed booking
- inserts the request with `pending` status

The first booking creates the `bookings` collection automatically.

---

# 14. Confirm or reject a booking

1. Login as admin.
2. Open **Bookings**.
3. Click **Confirm** or **Reject**.

Before confirmation, the backend checks the same equipment for overlapping confirmed dates again.

If another confirmed booking overlaps, the backend returns an HTTP `409` error and does not confirm the second booking.

---

# 15. View booking status as user

Login as the user and open:

```text
http://localhost:5173/my-bookings
```

Each request shows:
- equipment name
- selected dates
- total days
- price per day
- total price
- `pending`, `confirmed`, or `rejected` status

---

# 16. View all data in MongoDB Compass

In MongoDB Compass open:

```text
farm_equipment_booking
```

You can inspect:

```text
admins
users
equipment
bookings
```

Remember: except for `admins`, a collection appears only after the first real record is inserted.

---

# Important password warning

This classroom mini-project intentionally stores passwords as normal plain text because the assignment specifically avoids password hashing, JWT, sessions and cookies.

**Plain-text passwords are unsafe and must never be used in a real application.**

A real project should use secure password hashing, authentication tokens or secure sessions, HTTPS, validation and proper authorization.

The frontend stores only non-sensitive logged-in user/admin information in `localStorage`. Passwords are not stored there and API login responses never return passwords.

---

# Backend API summary

```text
POST   /api/users/register
POST   /api/users/login
POST   /api/admin/login

GET    /api/equipment
GET    /api/equipment/:id
POST   /api/equipment
PUT    /api/equipment/:id
DELETE /api/equipment/:id

POST   /api/bookings
GET    /api/bookings
GET    /api/bookings/user/:userId
PATCH  /api/bookings/:id/status
```

The server allows CORS requests from:

```text
http://localhost:5173
```

and handles browser `OPTIONS` requests.

---

# Final testing checklist

Use this order for classroom testing:

1. Start MongoDB Community Server.
2. Connect MongoDB Compass.
3. Confirm the manual admin exists in `admins`.
4. Start backend with `npm run server`.
5. Confirm backend displays both required startup messages.
6. Start frontend with `npm run dev`.
7. Register a new user.
8. Confirm the new user appears in Compass.
9. Login as that user.
10. Login as admin.
11. Add an equipment item.
12. Confirm it appears in Compass and on the user equipment page.
13. Edit the equipment item.
14. Open its detail page.
15. Submit a booking request.
16. Confirm the backend-calculated total price is shown.
17. Confirm the booking appears in Compass.
18. Confirm the booking in Admin → Bookings.
19. Check that My Bookings shows `confirmed`.
20. Create another request for the same equipment with overlapping dates and verify the conflict is blocked when an existing booking is confirmed.
21. Test rejecting a different pending request.
22. Test equipment deletion.

---

# Project rules confirmed

- No `seedData.js`
- No `seed` script
- No `npm run seed`
- No Express
- No Mongoose
- No JWT
- No bcrypt
- No Axios
- No MongoDB Atlas
- No online API
- No online image URL
- No payment gateway
- No root `package.json`
- No `concurrently`
- User and Admin are inside the same React frontend
- Frontend and backend run separately

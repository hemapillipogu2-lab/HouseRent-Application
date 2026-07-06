# Setup Guide — Connect MongoDB & Run the Full Project

Follow these steps in order. This is written for someone doing this for the
first time — don't skip steps.

---

## Step 1: Create a free MongoDB database (MongoDB Atlas)

You don't need to install MongoDB on your computer. Use the free cloud version:

1. Go to **https://www.mongodb.com/cloud/atlas/register** and sign up (free).
2. When asked to create a cluster, choose the **FREE (M0)** tier. Pick any
   cloud provider/region close to you, then click **Create**.
3. **Create a database user:**
   - Go to *Database Access* (left sidebar) → *Add New Database User*
   - Choose a username and password (write these down — you'll need them).
   - Give it "Read and write to any database" permission.
4. **Allow your computer to connect:**
   - Go to *Network Access* (left sidebar) → *Add IP Address*
   - Click **"Allow Access from Anywhere"** (0.0.0.0/0) — easiest for
     development. Confirm.
5. **Get your connection string:**
   - Go to *Database* → click **Connect** on your cluster → **Drivers**
   - Copy the connection string. It looks like:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<username>` and `<password>` with the database user you made
     in step 3.
   - Add your database name before the `?`, e.g. `.../houserent?retryWrites=...`

That connection string is your `MONGO_URI`.

---

## Step 2: Configure the backend

```bash
cd backend
cp .env.example .env
```

Open the new `.env` file and fill it in:

```
PORT=5000
MONGO_URI=mongodb+srv://yourUser:yourPassword@cluster0.xxxxx.mongodb.net/houserent?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_you_make_up
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

- `MONGO_URI` → the string from Step 1.
- `JWT_SECRET` → just type any long random text, e.g. `houserent_super_secret_key_2026`.

---

## Step 3: Install and run the backend

```bash
cd backend
npm install
npm run dev
```

If it's working, your terminal will show:
```
MongoDB connected: cluster0-xxxxx.mongodb.net
Server running on port 5000
```

If you see a connection error instead, double-check:
- Your password in `MONGO_URI` doesn't have typos (special characters like
  `@` or `#` in your password need to be URL-encoded).
- Network Access in Atlas allows your IP (Step 1.4).

---

## Step 4: Create your Admin account

In a **new terminal window** (keep the backend running in the other one):

```bash
cd backend
node seed/createAdmin.js
```

This prints login credentials like:
```
Email:    admin@houserent.com
Password: Admin@123
```

Use these to log into the app as Admin. You can open `seed/createAdmin.js`
and change the email/password before running it, if you'd like different
credentials.

---

## Step 5: Install and run the frontend

In a **third terminal window**:

```bash
cd frontend
npm install
npm start
```

This opens the app automatically at **http://localhost:3000**.

---

## Step 6: Try the full flow

1. **Register** a normal account at `/register` → this becomes a Renter.
2. Log in as that Renter, browse properties (there won't be any yet).
3. To list properties, that renter needs to become an Owner. Right now there's
   no button for this in the UI yet — you can trigger it by calling the API
   directly, or I can add a "Become an Owner" button to the Renter's profile
   page if you want (just ask).
4. Log in as **Admin** (from Step 4) → go to `/admin` → approve the pending
   owner request.
5. Log back in as that user (now an approved Owner) → go to "My Properties"
   → Add Property.
6. Log in as a Renter (or register another account) → browse → click
   **Get Info** → submit a booking request.
7. Log in as the Owner → "Booking Requests" → Approve/Reject.

---

## Common issues

| Problem | Fix |
|---|---|
| `MongoServerError: bad auth` | Your username/password in `MONGO_URI` is wrong, or has special characters that need URL-encoding. |
| `ECONNREFUSED` on frontend | Backend isn't running, or is on a different port than `REACT_APP_API_URL` expects. |
| Frontend can't reach backend | Create `frontend/.env` with `REACT_APP_API_URL=http://localhost:5000/api` |
| CORS error in browser console | Make sure `CLIENT_URL` in backend `.env` matches where your frontend actually runs (`http://localhost:3000`). |

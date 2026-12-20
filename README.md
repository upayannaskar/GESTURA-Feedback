# GESTURA Feedback Portal

A lightweight, responsive feedback website. Visitors enter their name, choose a 1–5 star rating, and submit it to MongoDB.

## Requirements

- Node.js 18 or newer
- A MongoDB database (MongoDB Atlas recommended)

## Run locally

1. Extract the project ZIP and open the folder in a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file by copying `.env.example`.
4. Replace `MONGODB_URI` with your MongoDB connection string.
5. Start the server:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000`.

For development with automatic restart, run `npm run dev`.

## MongoDB Atlas setup

1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and keep its password private.
3. In Network Access, allow the IP address from which your deployed server connects. For a hosted service, follow that host's outbound-IP guidance. Avoid opening access to every IP unless you understand the security trade-off.
4. Choose **Connect → Drivers**, copy the Node.js connection string and put it in `.env` as `MONGODB_URI`.
5. Replace the username, password and database name as needed. URL-encode special characters in the password.

Never upload `.env` or publish your database credentials.

## Deploy

Deploy the project to a Node.js hosting provider such as Render or Railway:

- Build/install command: `npm install`
- Start command: `npm start`
- Add `MONGODB_URI` as a secret environment variable in the host dashboard.
- The app listens on the port supplied by the host (`process.env.PORT`).

After deployment, open the public HTTPS URL on a phone and test a submission.

## API

`POST /api/feedback`

JSON body:

```json
{
  "name": "A visitor",
  "rating": 5
}
```

Successful response: HTTP `201` with a confirmation message.

`GET /api/health` returns basic server and database connection status.

## Data

MongoDB collection: `feedbacks`

Each record contains `name`, `rating`, `createdAt`, and `updatedAt`.

## Notes

- The form intentionally collects only a name and star rating.
- Server-side validation enforces a non-empty name (maximum 60 characters) and an integer rating from 1 to 5.
- A basic per-IP submission rate limit is enabled.
- No public feedback listing or admin dashboard is included.

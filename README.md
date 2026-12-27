# Shiraz Hotel

Hotel reservation website, built as my graduation project in computer engineering (2025).

**Live demo:** https://shirazhotel.netlify.app

![Home page](screenshots/home.jpg)
![Rooms page](screenshots/rooms.jpg)

## Features

- Home, about, contact and rooms pages, with rooms filtered by type
- Booking flow: guest details, room and meal choice, total price by number of nights, payment form, confirmation
- Express API that saves reservations and payments to MySQL

## Tech

- **Frontend:** React 19, Vite, Material UI, React Router, Axios
- **Backend:** Node.js, Express, MySQL

## Run locally

1. Create the database: `mysql -u root -p < backend/schema.sql`
2. Start the API (port 5000):

   ```
   cd backend
   npm install
   npm start
   ```

   Database settings come from `DB_HOST`, `DB_USER`, `DB_PASSWORD` and `DB_NAME`.
3. Start the website in a second terminal:

   ```
   cd frontend
   npm install
   npm run dev
   ```

   Set `VITE_API_URL` if the API is not on `http://localhost:5000`.

## Limitations

- The live demo has no backend, so a booking cannot be completed there. Run the project locally for the full flow.
- Payment is a simulation: no bank is involved, and only the last four card digits are saved. Do not enter a real card.
- The login and sign-up pages are design only.

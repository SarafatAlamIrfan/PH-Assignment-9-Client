# DriveFleet - Car Rental Platform

DriveFleet is a full-stack car rental website. Users can explore cars, search and filter them, book a car with or without a driver, and list their own cars for rent.

**Live Site:** https://ph-assignment-9-client.vercel.app

## Features

- Email/password and Google login with BetterAuth. Password must have an uppercase letter, a lowercase letter and at least 6 characters.
- Explore all cars, search by car name and filter by car type (SUV, Sedan, Hatchback, Luxury and more).
- Car details page with a **Book Now** modal (Driver Needed and Special Note). Every booking increases the car's booking count.
- Logged in users can add a car, and update or delete their own cars (delete asks for confirmation first).
- My Bookings page shows the car name, total price, booking date and other booking info. Users can cancel a booking after confirming.
- Profile page shows the user's photo, email, joined date, number of added cars and bookings, and lets the user update name and photo.
- Private pages (Add Car, My Bookings, My Added Cars, Profile) are protected, and private APIs use a JWT token stored in an httpOnly cookie.
- Fully responsive design with loading spinners, toast messages and a custom 404 page.

## Technologies

- Next.js (App Router)
- Tailwind CSS and DaisyUI
- BetterAuth (MongoDB adapter, Google login)
- React Hot Toast
- React Icons
- Express.js and MongoDB (server)

## Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` file (see `.env.example`) and run the DriveFleet server first.

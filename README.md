<<<<<<< HEAD
# Event Booking System API

RESTful API built using Node.js (Express) and MySQL for managing events, ticket bookings and attendance tracking.

---

## Tech Stack

Node.js
Express.js
MySQL
UUID
dotenv

---

## Features

Create events
Book tickets with transaction support
Prevent overbooking
Generate unique booking code
Fetch user bookings
Attendance verification using booking code
Relational database with foreign keys
RESTful API design

---

## Project Structure

event-booking-system

src/
config/
db.js

controllers/
eventController.js
bookingController.js

routes/
eventRoutes.js
bookingRoutes.js

app.js

schema.sql
seed.sql
README.md
.env.example

---

## Setup Instructions

### 1. Clone repository

git clone <repo_url>

cd event-booking-system


### 2. Install dependencies

npm install


### 3. Configure environment variables

create .env file in root folder

example:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=event_booking
PORT=3000


### 4. Create database

mysql -u root -p < schema.sql


### 5. Insert sample data

mysql -u root -p < seed.sql


### 6. Start server

npm start


server will run at:

http://localhost:3000

---

## API Endpoints

### 1. Get all events

GET /events

returns all upcoming events


---

### 2. Create event

POST /events

request body:

{
"title":"Music Show",
"event_date":"2026-05-10 18:00:00",
"total_capacity":50
}

---

### 3. Book tickets

POST /bookings

request body:

{
"user_id":1,
"event_id":1,
"tickets":2
}

response:

{
"message":"Booking successful",
"booking_code":"uuid-generated-code"
}

Transaction ensures ticket count is updated safely.

---

### 4. Get bookings for user

GET /users/1/bookings

returns all bookings for given user id


---

### 5. Attendance check

POST /events/1/attendance

request body:

{
"code":"booking_code"
}

response:

{
"tickets_booked":2
}

Validates booking code and returns ticket count.


---

## How Booking Transaction Works

system checks available tickets using SQL row lock

SELECT remaining_tickets FROM events WHERE id=? FOR UPDATE

if tickets available:

booking created

remaining tickets updated

transaction committed

if error occurs:

transaction rollback happens

prevents overbooking

---

## Testing using Postman

import postman_collection.json

run APIs in order:

create event

book ticket

get user bookings

mark attendance


---

## Run using Docker

Make sure Docker Desktop is installed.

Start project:

docker-compose up

API will run at:

http://localhost:3000/events

MySQL runs internally in container.

No manual DB setup needed.

-----

## Author

Developed as part of backend assessment task.
=======
# event-booking-system
A backend application where users can book tickets for upcoming events 
>>>>>>> 6a36242ef8396de1b16ab8eba2849a161778bac3

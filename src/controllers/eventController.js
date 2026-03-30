const db = require("../config/db");

// GET /events
exports.getEvents = async (req, res) => {
 try {
  const [rows] = await db.query(
   "SELECT * FROM events WHERE event_date >= NOW()"
  );

  res.json(rows);

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// POST /events
exports.createEvent = async (req, res) => {
 try {
  const { title, event_date, total_capacity } = req.body;

  const [result] = await db.query(
   `INSERT INTO events
    (title, event_date, total_capacity, remaining_tickets)
    VALUES (?, ?, ?, ?)`,
   [title, event_date, total_capacity, total_capacity]
  );

  res.json({
   message: "Event created",
   event_id: result.insertId
  });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};

// POST /events/:id/attendance
exports.markAttendance = async (req, res) => {

 try {

  const { code } = req.body;
  const eventId = req.params.id;

  const [booking] = await db.query(

   `SELECT tickets_booked
    FROM bookings
    WHERE booking_code = ?
    AND event_id = ?`,

   [code, eventId]

  );

  if (booking.length === 0) {

   return res.status(404).json({
    message: "Invalid code"
   });

  }

  res.json({
   tickets_booked: booking[0].tickets_booked
  });

 } catch (err) {

  res.status(500).json({
   error: err.message
  });

 }

};
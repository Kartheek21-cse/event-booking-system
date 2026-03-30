const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");

// POST /bookings
exports.createBooking = async (req, res) => {

 const conn = await db.getConnection();

 try {

  const { user_id, event_id, tickets } = req.body;

  await conn.beginTransaction();

  const [event] = await conn.query(

   "SELECT remaining_tickets FROM events WHERE id=? FOR UPDATE",

   [event_id]

  );

  if (event.length === 0) {

   throw new Error("Event not found");

  }

  if (event[0].remaining_tickets < tickets) {

   throw new Error("Tickets not available");

  }

  const code = uuidv4();

  await conn.query(

   `INSERT INTO bookings
    (user_id,event_id,booking_code,tickets_booked)
    VALUES (?,?,?,?)`,

   [user_id,event_id,code,tickets]

  );

  await conn.query(

   `UPDATE events
    SET remaining_tickets =
    remaining_tickets - ?
    WHERE id=?`,

   [tickets,event_id]

  );

  await conn.commit();

  res.json({

   message:"Booking successful",
   booking_code:code

  });

 } catch(err) {

  await conn.rollback();

  res.status(400).json({

   error:err.message

  });

 } finally {

  conn.release();

 }

};


// GET /users/:id/bookings
exports.getUserBookings = async (req,res)=>{

 try{

  const userId=req.params.id;

  const [rows]=await db.query(

   `SELECT
    b.booking_code,
    b.tickets_booked,
    e.title,
    e.event_date

    FROM bookings b

    JOIN events e
    ON b.event_id=e.id

    WHERE b.user_id=?`,

   [userId]

  );

  res.json(rows);

 }catch(err){

  res.status(500).json({
   error:err.message
  });

 }

};
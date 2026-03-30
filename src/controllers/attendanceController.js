const db = require("../config/db");

exports.markAttendance = async (req, res) => {

    const { code } = req.body;

    const [booking] = await db.query(
        "SELECT tickets_booked FROM bookings WHERE booking_code=?",
        [code]
    );

    if(booking.length === 0)
        return res.status(404).json({ error: "Invalid code" });

    await db.query(
        "INSERT INTO attendance (booking_code) VALUES (?)",
        [code]
    );

    res.json({
        message: "Attendance marked",
        tickets_booked: booking[0].tickets_booked
    });
};
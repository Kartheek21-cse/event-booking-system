const router = require("express").Router();
const controller = require("../controllers/attendanceController");

router.post("/:id/attendance", controller.markAttendance);

module.exports = router;
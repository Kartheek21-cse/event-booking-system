const express=require("express");

const router=express.Router();

const eventController=require("../controllers/eventController");


router.get("/events",
 eventController.getEvents
);


router.post("/events",
 eventController.createEvent
);


router.post(
 "/events/:id/attendance",
 eventController.markAttendance
);


module.exports=router;
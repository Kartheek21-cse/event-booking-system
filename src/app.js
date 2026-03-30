const express=require("express");

const app=express();

require("dotenv").config();


app.use(express.json());


const eventRoutes=require("./routes/eventRoutes");

const bookingRoutes=require("./routes/bookingRoutes");


app.use(eventRoutes);

app.use(bookingRoutes);


const PORT=3000;


app.listen(PORT,()=>{

 console.log(

  "server running on port 3000"

 );

});
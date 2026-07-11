const express=require("express");

const cors=require("cors");

const userRoutes=require("./routes/userRoutes");

const donorRoutes = require("./routes/donorRoutes");

const donationRoutes = require("./routes/donationRoutes");

const testRoutes = require("./routes/testRoutes");

const inventoryRoutes = require("./routes/inventoryRoutes");

const hospitalRoutes = require("./routes/hospitalRoutes");

const requestRoutes = require("./routes/requestRoutes");

const staffRoutes=require("./routes/staffRoutes");

const issueRoutes=require("./routes/issueRoutes");

const campRoutes=require("./routes/campRoutes");

const app=express();


app.use(cors());

app.use(express.json());

app.use("/api/users",userRoutes);

app.use("/api/donors", donorRoutes);

app.use("/api/donations", donationRoutes);

app.use("/api/tests", testRoutes);

app.use("/api/inventory", inventoryRoutes);

app.use("/api/hospitals", hospitalRoutes);

app.use("/api/requests", requestRoutes);

app.use("/api/staff",staffRoutes);

app.use("/api/issues",issueRoutes);

app.use("/api/camps",campRoutes);

module.exports=app;
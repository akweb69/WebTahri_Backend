const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 5000;

// -------------------------------------------------------------------
// 1. Middleware
// -------------------------------------------------------------------
app.use(cors());
app.use(express.json());

// -------------------------------------------------------------------
// 2. MongoDB Connection Logic
// -------------------------------------------------------------------
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.55zpw2j.mongodb.net/?retryWrites=true&w=majority`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db;

async function connectDB() {
  if (db) return db; // Return existing connection if available
  try {
    await client.connect();
    // FIX: Use DB_NAME instead of DB_USER here.
    // Ensure you have DB_NAME=your_database_name in your .env file
    db = client.db(process.env.DB_NAME || "MY_AGENCY_DB");
    console.log("✅ MongoDB connected successfully");
    return db;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
}

// -------------------------------------------------------------------
// 3. Global Database Middleware
// This ensures every single request waits for the DB to be connected
// -------------------------------------------------------------------
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ error: "Database connection failed" });
  }
});

// -------------------------------------------------------------------
// 4. Routes
// -------------------------------------------------------------------

app.get("/", (req, res) => {
  res.send("✅ Server is running and connected to MongoDB!");
});

// all the routes will go here----------->
// landing page apis------->
app.post("/api/landing-page", async (req, res) => {
  const data = req.body;
  const result = await db.collection("landing-page").insertOne(data);
  res.send(result);
});
app.get("/api/landing-page", async (req, res) => {
  const result = await db
    .collection("landing-page")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  res.send(result);
});
app.patch("/api/landing-page/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const result = await db
    .collection("landing-page")
    .updateOne({ _id: new ObjectId(id) }, { $set: data });
  res.send(result);
});
app.delete("/api/landing-page/:id", async (req, res) => {
  const id = req.params.id;
  const result = await db
    .collection("landing-page")
    .deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});
// ------------------website_product management---------------->
app.post("/api/website-product", async (req, res) => {
  const data = req.body;
  const result = await db.collection("website-product").insertOne(data);
  res.send(result);
});
app.get("/api/website-product", async (req, res) => {
  const result = await db
    .collection("website-product")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  res.send(result);
});
app.patch("/api/website-product/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("website-product")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
app.delete("/api/website-product/:id", async (req, res) => {
  const id = req.params.id;
  const result = await db
    .collection("website-product")
    .deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});

// consultation api
app.post("/api/consultation", async (req, res) => {
  const data = req.body;
  const result = await db.collection("consultation").insertOne(data);
  res.send(result);
});

app.get("/api/consultation", async (req, res) => {
  const result = await db
    .collection("consultation")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  res.send(result);
});

app.patch("/api/consultation/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const result = await db
    .collection("consultation")
    .updateOne({ _id: new ObjectId(id) }, { $set: data });
  res.send(result);
});
app.delete("/api/consultation/:id", async (req, res) => {
  const id = req.params.id;
  const result = await db
    .collection("consultation")
    .deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});
// custome orders api--->
app.post("/api/custom-order", async (req, res) => {
  const data = req.body;
  const result = await db.collection("custom-order").insertOne(data);
  res.send(result);
});
app.get("/api/custom-order", async (req, res) => {
  const result = await db
    .collection("custom-order")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  res.send(result);
});
app.patch("/api/custom-order/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const result = await db
    .collection("custom-order")
    .updateOne({ _id: new ObjectId(id) }, { $set: data });
  res.send(result);
});
app.delete("/api/custom-order/:id", async (req, res) => {
  const id = req.params.id;
  const result = await db
    .collection("custom-order")
    .deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});

// massage apis--------->
app.post("/api/massage", async (req, res) => {
  const data = req.body;
  const result = await db.collection("massage").insertOne(data);
  res.send(result);
});
app.get("/api/massage", async (req, res) => {
  const result = await db
    .collection("massage")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  res.send(result);
});
app.patch("/api/massage/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const result = await db
    .collection("massage")
    .updateOne({ _id: new ObjectId(id) }, { $set: data });
  res.send(result);
});
app.delete("/api/massage/:id", async (req, res) => {
  const id = req.params.id;
  const result = await db
    .collection("massage")
    .deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});

module.exports = app;

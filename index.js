const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 5000;

// ======================================================
// Middleware
// ======================================================

app.use(cors());
app.use(express.json());

// ======================================================
// MongoDB Connection
// ======================================================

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
  try {
    await client.connect();

    // Ping MongoDB
    await client.db("admin").command({ ping: 1 });

    db = client.db(process.env.DB_NAME || "MY_AGENCY_DB");

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
}

// Connect Database Once
connectDB();

// ======================================================
// Root Route
// ======================================================

app.get("/", (req, res) => {
  res.send("🚀 Server is running successfully!");
});

// ======================================================
// Landing Page APIs
// ======================================================

// Create
app.post("/api/landing-page", async (req, res) => {
  try {
    const data = req.body;

    const result = await db.collection("landing-page").insertOne(data);

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Get All
app.get("/api/landing-page", async (req, res) => {
  try {
    const result = await db
      .collection("landing-page")
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Update
app.patch("/api/landing-page/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("landing-page")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Delete
app.delete("/api/landing-page/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .collection("landing-page")
      .deleteOne({ _id: new ObjectId(id) });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// ======================================================
// Website Product APIs
// ======================================================

// Create
app.post("/api/website-product", async (req, res) => {
  try {
    const data = req.body;

    const result = await db.collection("website-product").insertOne(data);

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Get All
app.get("/api/website-product", async (req, res) => {
  try {
    const result = await db
      .collection("website-product")
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Update
app.patch("/api/website-product/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("website-product")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Delete
app.delete("/api/website-product/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .collection("website-product")
      .deleteOne({ _id: new ObjectId(id) });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// ======================================================
// Consultation APIs
// ======================================================

// Create
app.post("/api/consultation", async (req, res) => {
  try {
    const data = req.body;

    const result = await db.collection("consultation").insertOne(data);

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Get All
app.get("/api/consultation", async (req, res) => {
  try {
    const result = await db
      .collection("consultation")
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Update
app.patch("/api/consultation/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("consultation")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Delete
app.delete("/api/consultation/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .collection("consultation")
      .deleteOne({ _id: new ObjectId(id) });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// ======================================================
// Custom Order APIs
// ======================================================

// Create
app.post("/api/custom-order", async (req, res) => {
  try {
    const data = req.body;

    const result = await db.collection("custom-order").insertOne(data);

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Get All
app.get("/api/custom-order", async (req, res) => {
  try {
    const result = await db
      .collection("custom-order")
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Update
app.patch("/api/custom-order/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("custom-order")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Delete
app.delete("/api/custom-order/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .collection("custom-order")
      .deleteOne({ _id: new ObjectId(id) });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// ======================================================
// Massage APIs
// ======================================================

// Create
app.post("/api/massage", async (req, res) => {
  try {
    const data = req.body;

    const result = await db.collection("massage").insertOne(data);

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Get All
app.get("/api/massage", async (req, res) => {
  try {
    const result = await db
      .collection("massage")
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Update
app.patch("/api/massage/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { _id, ...updateData } = req.body;

    const result = await db
      .collection("massage")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateData });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// Delete
app.delete("/api/massage/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .collection("massage")
      .deleteOne({ _id: new ObjectId(id) });

    res.send(result);
  } catch (error) {
    res.status(500).send({
      error: error.message,
    });
  }
});

// ======================================================
// Start Server
// ======================================================

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

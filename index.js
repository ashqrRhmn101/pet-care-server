const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.yaijel2.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


app.get("/", (req, res) => {
  res.send("Server is Running...........");
});

async function run() {
  try {
    const db = client.db("petCare_db");
    const serviceCollection = db.collection("services");

    // ---------------------------------------------
    // Get All Services
    // ---------------------------------------------
    app.get("/services", async (req, res) => {
      try {
        const query = {};
        const { email } = req.query;

        if (email) {
          query.providerEmail = email;
        }

        const result = await serviceCollection
          .find(query)
          .sort({ createdAt: -1 })
          .toArray();

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to fetch services" });
      }
    });

    // ----------------------------
    // Latest Services
    // ----------------------------
    app.get("/latest-services", async (req, res) => {
      try {
        const result = await serviceCollection
          .find()
          .sort({ createdAt: -1 })
          .limit(6)
          .toArray();

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to fetch latest services" });
      }
    });

    // ----------------------------
    //Get Service by ID
    // ----------------------------
    app.get("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const result = await serviceCollection.findOne({
          _id: new ObjectId(id),
        });

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to fetch service" });
      }
    });

    // ----------------------------
    // Create Service
    // ----------------------------
    app.post("/services", async (req, res) => {
      try {
        const service = req.body;
        service.createdAt = new Date();

        const result = await serviceCollection.insertOne(service);
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to create service" });
      }
    });

    // ----------------------------
    // Update Service
    // ----------------------------
    app.patch("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const updatedData = req.body;

        const query = { _id: new ObjectId(id) };
        const update = {
          $set: {
            serviceName: updatedData.serviceName,
            providerName: updatedData.providerName,
            providerEmail: updatedData.providerEmail,
            price: updatedData.price,
            rating: updatedData.rating,
            slotsAvailable: updatedData.slotsAvailable,
            description: updatedData.description,
            image: updatedData.image,
            category: updatedData.category,
          },
        };

        const result = await serviceCollection.updateOne(query, update);
        res.send({ success: true, result });
      } catch (error) {
        res.status(500).send({ success: false, error: "Update failed" });
      }
    });

    // ----------------------------
    // Delete Service
    // ----------------------------
    app.delete("/services/:id", async (req, res) => {
      try {
        const id = req.params.id;

        const result = await serviceCollection.deleteOne({
          _id: new ObjectId(id),
        });

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to delete service" });
      }
    });

    // Confirm connection
    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log(error);
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

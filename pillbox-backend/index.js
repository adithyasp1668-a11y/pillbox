import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
// at bottom of index.js
const PORT = process.env.PORT || 5184;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Setup DB
const adapter = new JSONFile("db.json");
const db = new Low(adapter, { comps: [] });
await db.read();
db.data ||= {
  comps: [
    { doses: [] },
    { doses: [] },
    { doses: [] },
    { doses: [] }
  ]
};

// ---------------------- API ROUTES ----------------------

// Get full status
app.get("/api/status", async (req, res) => {
  await db.read();
  res.json(db.data);
});

// Add a dose
app.post("/api/set", async (req, res) => {
  const { comp, ts, med } = req.body;
  if (comp === undefined || !ts) return res.status(400).send("Missing field");

  const dose = { id: Date.now(), ts, med: med || "Medicine" };

  db.data.comps[comp].doses.push(dose);
  await db.write();

  res.json({ ok: true, dose });
});

// Reset compartment
app.post("/api/resetComp", async (req, res) => {
  const { comp } = req.body;
  db.data.comps[comp].doses = [];
  await db.write();
  res.json({ ok: true });
});






// --------------------------------------------------------

app.listen(5184, () => {
  console.log("Backend running on http://localhost:5184");
});

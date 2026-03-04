import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/api/register", (req, res) => {
  const { email, password } = req.body;
  if (email && password) return res.json({ message: "Success" });
  return res.json({ message: "Failed" });
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected" });
});

app.listen(PORT, () =>
  console.log(`App listening on http://localhost:${PORT}`),
);

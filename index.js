import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/rss", async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).send("Missing url");

    const response = await axios.get(url);
    res.send(response.data);
  } catch (err) {
    res.status(500).send("Fetch RSS failed");
  }
});

app.listen(3000, () => {
  console.log("API running at http://localhost:3000");
});

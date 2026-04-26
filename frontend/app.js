const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/submit">
      <input name="name" placeholder="Enter name" required/>
      <button>Send</button>
    </form>
  `);
});

app.post("/submit", async (req, res) => {
  const r = await axios.post("http://backend:5000/process", {
    name: req.body.name
  });
  res.send(r.data.message);
});

app.listen(3000);
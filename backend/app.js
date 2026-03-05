const express = require("express");
const app = express();
require("dotenv").config();
const fs = require("fs");
const data = require("./data");

const PORT = process.env.PORT;

app.use(express.static("./public"));

app.get("/pet", (_, res) => {
  const rng = Math.round(Math.random() * 10) + 1;
  const pet = data[rng];

  const raw = fs.readFileSync(pet.image, { encoding: "base64" });
  res.json({ ...pet, image: raw });
});

app.listen(PORT, console.log(`server listening on ${PORT}`));

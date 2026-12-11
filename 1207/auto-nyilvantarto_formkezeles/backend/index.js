import fs from "node:fs/promises";
import express from "express";
import bodyParser, { json } from "body-parser";
import cors from "cors";

const app = express();

app.use(bodyParser.json());
app.use(
  cors({
    origin: "*",
  }),
);

app.get("/autok", async (req, res) => {
  const autok = await fs.readFile("./data.json");
  const autokData = JSON.parse(autok);
  res.status(200).json({ autok: autokData });
});

app.post("/uj-auto", async (req, res) => {
  const ujAuto = { ...req.body };

  const autok = await fs.readFile("./data.json");
  let autokData = JSON.parse(autok);

  autokData = [...autokData, ujAuto];

  await fs.writeFile("./data.json", JSON.stringify(autokData));

  res.status(201).json(ujAuto);
});

app.delete("/autok", async (req, res) => {
  console.log(req.body);
  const rendszam = req.body.rendszam;

  const autok = await fs.readFile("./data.json");
  const autokData = JSON.parse(autok);

  if (!autokData.find((a) => a.rendszam == rendszam))
    return res.status(404).json({ message: `Auto (${rendszam}) not found.` });

  const ujAutokData = autokData.filter((a) => a.rendszam != rendszam);

  await fs.writeFile("./data.json", JSON.stringify(ujAutokData));

  res.sendStatus(204);
});

app.listen(3000, () => {
  console.log("Server is running");
});

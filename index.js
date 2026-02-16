const express = require("express");
const app = express();
const { ejsRouter } = require("./routes/ejsroute");
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const PORT = 4001;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
const pLang = [];
app.get("/atik", (req, res) => {
  res.render("index", { data: pLang });
});
app.post("/atik", (req, res) => {
  const lang = req.body.pLang;
  pLang.push(lang);
  res.redirect("/atik");
});
app.get("/contact", (req, res) => {
  res.render("contact");
});
app.use((req, res) => {
  res.status(500).send("bad request");
});

app.use((error, req, res, next) => {
  res.status(500).json({ message: error.message });
});
app.listen(PORT, () => {
  console.log(`server run at http://localhost:${PORT}`);
});

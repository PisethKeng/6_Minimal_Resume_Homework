const express = require("express");
const path = require("path");
const { engine } = require("express-handlebars");

const resume = require("./data/resume");
const helpers = require("./views/helpers");

const app = express();
const PORT = process.env.PORT || 3000;

// Handlebars view engine
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views", "layouts"),
    partialsDir: path.join(__dirname, "views", "partials"),
    helpers
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Static assets
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  // Render context: passing data into template
  res.render("home", {
    title: `${resume.basics.name} — Resume`,
    resume,                // <-- main context object
    showProjects: true     // <-- example boolean for if/unless
  });
});

app.listen(PORT, () => {
  console.log(`Resume app running at http://localhost:${PORT}`);
});
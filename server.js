import express from "express";
import session from "express-session";
import mysql from "mysql2";
import bcrypt from "bcrypt";
import fs from "fs";

const app = express();

const dbConfig = JSON.parse(fs.readFileSync("dbconfig.json", "utf-8"));

app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");

// Tietokantayhteys
const db = mysql.createConnection(dbConfig);

db.connect((err) => {
  if (err) throw err;
  console.log("DB connected");
});

// ==========================
// TODO 1: Ota session käyttöön
// ==========================
// Vinkki:
// app.use(session({
//   secret: "...",
//   resave: false,
//   saveUninitialized: false
// }));
app.use(
  session({
    secret: "secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  }),
);

// ==========================
// TODO 2: Tee requireLogin-middleware
// ==========================
// Middleware tarkistaa, onko req.session.user olemassa.
// Jos ei ole, ohjaa käyttäjä etusivulle.
// Jos on, kutsu next().
const requireLogin = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect("/");
  }
};

// Login-sivu
app.get("/", (req, res) => {
  res.render("login", { message: "" });
});

// Login-lomakkeen käsittely
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ?";

  db.query(sql, [username], async (err, results) => {
    if (err) throw err;

    if (results.length === 0) {
      return res.render("login", { message: "Käyttäjää ei löytynyt" });
    }

    const user = results[0];

    // ==========================
    // TODO 3: Tarkista salasana bcryptillä
    // ==========================
    // Vertaa lomakkeelta tullutta salasanaa user.password-arvoon.
    // Jos salasana on väärin, näytä login-sivu virheilmoituksella.
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.render("login", { message: "Väärä salasana" });
    }

    // ==========================
    // TODO 4: Tallenna käyttäjä sessioon
    // ==========================
    // Tallenna vain id ja username.
    // Älä tallenna salasanaa sessioon.

    req.session.user = {
      id: user.id,
      username: user.username,
    };

    // ==========================
    // TODO 5: Ohjaa käyttäjä dashboardiin
    // ==========================

    res.redirect("/dashboard");
  });
});

// ==========================
// TODO 6: Suojaa tämä reitti requireLogin-middlewarella
// ==========================
app.get("/dashboard", requireLogin, (req, res) => {
  res.render("dashboard", {
    username: req.session.user.username,
  });
});

// ==========================
// Lisää tehtävä
// ==========================
app.get("/register", (req, res) => {
  res.render("register", { message: "" });
});

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, hashedPassword], (err) => {
      if (err) {
        return res.render("register", {
          message: "Tunnus on jo käytössä tai tapahtui virhe",
        });
      }
      res.redirect("/");
    });
  } catch (error) {
    res.render("register", { message: "Palvelinvirhe" });
  }
});

// ==========================
// TODO 7: Logout eli session tuhoaminen
// ==========================
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) throw err;
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

app.listen(3000, () => {
  console.log("Running on http://localhost:3000");
});

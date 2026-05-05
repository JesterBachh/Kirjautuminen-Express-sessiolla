# Tehtävä: Kirjautuminen Express-sessiolla

Tässä tehtävässä täydennät valmiiksi annetun Express-sovelluksen kirjautumisen toimivaksi.

Sovelluksessa käytetään:

- Express
- EJS
- MariaDB
- bcrypt
- express-session

## Tavoite

Toteuta kirjautuminen session avulla.

Valmiissa sovelluksessa:

- käyttäjä voi kirjautua sisään tunnuksella ja salasanalla
- väärä salasana estää kirjautumisen
- dashboard-sivulle pääsee vain kirjautunut käyttäjä
- dashboardissa näkyy kirjautuneen käyttäjän nimi
- käyttäjä voi kirjautua ulos
- uloskirjautuminen tuhoaa session

## Mitä sinun pitää tehdä?

Täydennä `server.js`-tiedostossa olevat TODO-kohdat.

### TODO 1: Ota express-session käyttöön

Lisää Expressiin session middleware.

Session tarvitsee ainakin:

- `secret`
- `resave`
- `saveUninitialized`

### TODO 2: Tee requireLogin-middleware

Middleware tarkistaa, löytyykö käyttäjä sessionista.

Jos käyttäjä ei ole kirjautunut, hänet ohjataan login-sivulle.

### TODO 3: Tarkista salasana bcryptillä

Vertaa lomakkeelta tullutta salasanaa tietokannassa olevaan hashattuun salasanaan.

Käytä:

```js
await bcrypt.compare(password, user.password)
```

### TODO 4: Tallenna käyttäjä sessioniin

Kun kirjautuminen onnistuu, tallenna sessioniin käyttäjän tiedot.

Älä tallenna salasanaa sessioniin.

### TODO 5: Ohjaa käyttäjä dashboardiin

Onnistuneen kirjautumisen jälkeen käyttäjä ohjataan `/dashboard`-reitille.

### TODO 6: Suojaa dashboard-reitti

Dashboardiin ei saa päästä ilman kirjautumista.

### TODO 7: Toteuta logout

Logout tuhoaa session ja ohjaa käyttäjän takaisin login-sivulle.

## Käynnistysohje

Asenna riippuvuudet:

```bash
npm install
```

Luo tietokanta ajamalla `schema.sql` MariaDB:ssä.

Käynnistä sovellus:

```bash
npm start
```

Avaa selaimessa:

```text
http://localhost:3000
```

## Testikäyttäjä

```text
username: admin
password: password123
```

## Palautus

Palauta tehtävä GitHubiin.

Repositoryn tulee sisältää:

- sovelluksen lähdekoodi
- `schema.sql`
- `README.md`

## Hyväksytyn työn kriteerit

Tehtävä on hyväksytty, kun:

- kirjautuminen onnistuu oikeilla tunnuksilla
- väärä salasana ei päästä sisään
- dashboard on suojattu
- kirjautuneen käyttäjän nimi näkyy dashboardissa
- logout toimii
- salasanaa ei tallenneta sessioniin

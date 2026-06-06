const express = require('express')
const app = express()
const port = 3000
const blog = require('./routes/blog')
const fs = require("fs")

// TYPE 1 : Built‑in Middleware
// app.use(express.static("public"))

// TYPE 2 : Router‑level Middleware (Present in blog.js)
app.use('/blog', blog)

// TYPE 3 : Application  Middlewares
// Middleware 1 - Logger for our application
app.use((req, res, next) => {
    console.log(req.headers)
    req.name = "I am kratu bhai";
    fs.appendFileSync("logs.txt", `${Date.now()} is a ${req.method}\n`)
    console.log(`${Date.now()} is a ${req.method}`)
    // res.send("Hacked by Middlware 1")
    next()
})

// Middleware 2 - Updater of the request object
app.use((req, res, next) => {
    console.log('m2')
    req.name = "I am kush bhai";
    next()
})

app.get("/error", (req, res, next) => {
  const err = new Error("Something went wrong!");
  next(err); // pass error to error-handling middleware
});

// TYPE 4 : Error‑handling Middleware (must have 4 arguments)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});

// TYPE 5 : Third‑party Middleware (body-parser, cookie-parser, cors, morgan, etc.)

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('Hello about!' + req.name)
})

app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
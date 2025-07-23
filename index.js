const express = require('express');
const nodemon = require('nodemon');
const app = express();
const port = 3333;

var path = require("path");
app.set("view engine", "ejs");
app.use(express.static (path.join (__dirname, 'public')));


app.get('/', (req, res) => {
  res.render('login');
});

app.get('/index', (req, res) => {
  res.render('index');
});

app.get("/home",  (req, res) => {
  res.render('index');
});

app.get('/401', (req, res) => {
  res.render('401');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/password', (req, res) => {
  res.render('password');
});

app.get('/tables', (req, res) => {
  res.render('tables');
});

app.get('/charts', (req, res) => {
  res.render('charts');
});

app.get('/layout-static', (req, res) => {
  res.render('layout-static');
});

app.get('/layout-sidenav-light', (req, res) => {
  res.render('layout-sidenav-light');
});

app.get('/500', (req, res) => {
  res.render('500');
});

app.get('/404', (req, res) => {
  res.render('404');
});





app.listen(port, () => {
  console.log(`Web corriendo en http://localhost:${port}`);
});
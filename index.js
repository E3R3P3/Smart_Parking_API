const express = require('express')
const app = express()

const port = process.env.PORT || 3333
const path = require('path')
const { getUser } = require('./public/src/DB/consultas')
const authRouter = require('./public/src/routers/auth')

app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())
app.use('/api', authRouter)

app.get('/1', async (req, res) => {
  try {
    const Data = await getUser('Juan')
    res.json(Data)

    const name = Data[0].name

    const password = Data[0].password

    console.log(`Name: ${name}, Password: ${password}`)
  } catch (err) {
    res.status(500).json({ error: 'Error fetching Carros data' })
  }
})

app.get('/', (req, res) => {
  res.render('login')
})

app.get('/index', (req, res) => {
  res.render('index')
})

app.get('/home', (req, res) => {
  res.render('index')
})

app.get('/401', (req, res) => {
  res.render('401')
})

app.get('/login', (req, res) => {
  res.render('login')
})

app.get('/register', (req, res) => {
  res.render('register')
})

app.get('/password', (req, res) => {
  res.render('password')
})

app.get('/tables', (req, res) => {
  res.render('tables')
})

app.get('/charts', (req, res) => {
  res.render('charts')
})

app.get('/layout-static', (req, res) => {
  res.render('layout-static')
})

app.get('/layout-sidenav-light', (req, res) => {
  res.render('layout-sidenav-light')
})

app.get('/500', (req, res) => {
  res.render('500')
})

app.get('/404', (req, res) => {
  res.render('404')
})

app.listen(port, () => {
  console.log(`Web corriendo en http://localhost:${port}`)
})
